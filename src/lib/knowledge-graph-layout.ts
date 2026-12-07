export type GraphPoint = { x: number; y: number };

/**
 * 三种阅读方式，坐标只服务阅读，不表示地理位置，也不新增关系。
 * burst：整体图谱，以及展开了邻居的核心对象。力导向让高度数枢纽把关联对象弹成放射状。
 * ring：对象关系。所选对象固定在中心，同一圈是相同跳数。
 * skeleton：只看核心对象。拉开间距，让核心名称和核心之间的直接关系可读。
 */
export type GraphLayoutKind = "burst" | "ring" | "skeleton";

type Body = {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  core: boolean;
};

type Cell = {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  bodies: Body[];
  kids: Cell[] | null;
  cx: number;
  cy: number;
  count: number;
  radius: number;
};

type Box = { width: number; height: number; points: Map<string, GraphPoint> };

const ALPHA_DECAY = 1 - Math.pow(0.001, 1 / 300);
const VELOCITY_DECAY = 0.6;
const THETA2 = 0.81;
const DISTANCE_MIN2 = 1;

/** 与 d3.randomLcg 同一线性同余，布局不随刷新抖动。 */
function createJiggle(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return (state / 4294967296 - 0.5) * 1e-6;
  };
}

/**
 * 按视图选择布局。anchors 在 burst/skeleton 中是核心对象，在 ring 中是焦点对象。
 * 取消时抛出 AbortError，调用方不要把取消当成布局失败。
 */
export async function layoutGraph(
  ids: readonly string[],
  edges: readonly { source: string; target: string }[],
  anchors: ReadonlySet<string>,
  kind: GraphLayoutKind,
  signal: AbortSignal,
): Promise<Map<string, GraphPoint>> {
  signal.throwIfAborted();
  const ordered = [...new Set(ids)].sort();
  const present = new Set(ordered);
  const neighbors = new Map(ordered.map((id) => [id, new Set<string>()]));
  for (const edge of edges) {
    if (edge.source === edge.target || !present.has(edge.source) || !present.has(edge.target)) {
      continue;
    }
    neighbors.get(edge.source)?.add(edge.target);
    neighbors.get(edge.target)?.add(edge.source);
  }
  if (kind === "ring" && [...anchors].some((id) => present.has(id))) {
    return layoutRing(ordered, neighbors, anchors, signal);
  }
  return layoutForce(
    ordered,
    neighbors,
    anchors,
    kind === "skeleton" ? "skeleton" : "burst",
    signal,
  );
}

async function layoutForce(
  ids: readonly string[],
  neighbors: ReadonlyMap<string, ReadonlySet<string>>,
  anchors: ReadonlySet<string>,
  kind: "burst" | "skeleton",
  signal: AbortSignal,
): Promise<Map<string, GraphPoint>> {
  const components = connectedComponents(ids, neighbors);
  const connected = components.filter((component) => component.length > 1);
  const isolates = components.filter((component) => component.length === 1).flat();
  const boxes: Box[] = [];
  for (const component of connected) {
    signal.throwIfAborted();
    boxes.push(await simulateComponent(component, neighbors, anchors, kind, signal));
  }
  const coreIsolates = isolates.filter((id) => anchors.has(id));
  const leafIsolates = isolates.filter((id) => !anchors.has(id));
  if (coreIsolates.length > 0) {
    boxes.push(
      gridBox(coreIsolates, kind === "skeleton" ? 220 : 200, kind === "skeleton" ? 96 : 88, 4),
    );
  }
  if (leafIsolates.length > 0) {
    const columns = Math.max(1, Math.min(28, Math.ceil(Math.sqrt(leafIsolates.length * 2))));
    boxes.push(gridBox(leafIsolates, 36, 36, columns));
  }
  return packBoxes(boxes);
}

/**
 * 力导向：短弹簧把叶子吸到枢纽附近，电荷和碰撞再把它们撑开。
 * 核心与核心之间用更长的弹簧，避免名称挤在一起。
 */
async function simulateComponent(
  ids: readonly string[],
  neighbors: ReadonlyMap<string, ReadonlySet<string>>,
  anchors: ReadonlySet<string>,
  kind: "burst" | "skeleton",
  signal: AbortSignal,
): Promise<Box> {
  const charge = kind === "burst" ? -80 : -120;
  const ticks = kind === "burst" ? 240 : 200;
  const radiusOf = (body: Body) =>
    body.core ? (kind === "burst" ? 20 : 36) : kind === "burst" ? 6 : 16;
  const bodies = new Map<string, Body>();
  const golden = Math.PI * (3 - Math.sqrt(5));
  ids.forEach((id, index) => {
    const radius = 10 * Math.sqrt(0.5 + index);
    const angle = index * golden;
    bodies.set(id, {
      id,
      x: radius * Math.cos(angle),
      y: radius * Math.sin(angle),
      vx: 0,
      vy: 0,
      core: anchors.has(id),
    });
  });
  const degree = new Map(ids.map((id) => [id, neighbors.get(id)?.size ?? 0]));
  const links: Array<{
    source: Body;
    target: Body;
    bias: number;
    strength: number;
    distance: number;
  }> = [];
  for (const sourceId of ids) {
    for (const targetId of [...(neighbors.get(sourceId) ?? [])].sort()) {
      // 无向弹簧只计一次。平行关系不重复加力，避免同一对对象被拉得过近。
      if (sourceId >= targetId) continue;
      const source = bodies.get(sourceId);
      const target = bodies.get(targetId);
      if (!source || !target) continue;
      const sourceDegree = Math.max(1, degree.get(sourceId) ?? 1);
      const targetDegree = Math.max(1, degree.get(targetId) ?? 1);
      links.push({
        source,
        target,
        bias: sourceDegree / (sourceDegree + targetDegree),
        strength: 1 / Math.min(sourceDegree, targetDegree),
        // 核心之间留出名称空隙；叶子仍贴着枢纽，放射形状才读得出来。
        distance: kind === "skeleton" ? 168 : source.core && target.core ? 128 : 52,
      });
    }
  }
  const jiggle = createJiggle(42);
  const list = [...bodies.values()];
  let alpha = 1;
  for (let tick = 0; tick < ticks; tick += 1) {
    if (tick % 40 === 0) {
      signal.throwIfAborted();
      if (list.length > 400) await new Promise((resolve) => setTimeout(resolve, 0));
    }
    alpha += -alpha * ALPHA_DECAY;
    applyLinks(links, alpha, jiggle);
    applyCharge(list, alpha, charge, jiggle);
    centerBodies(list);
    applyCollide(list, radiusOf);
    for (const body of list) {
      body.vx *= VELOCITY_DECAY;
      body.vy *= VELOCITY_DECAY;
      body.x += body.vx;
      body.y += body.vy;
    }
  }
  return boundsBox(list);
}

function applyLinks(
  links: readonly {
    source: Body;
    target: Body;
    bias: number;
    strength: number;
    distance: number;
  }[],
  alpha: number,
  jiggle: () => number,
) {
  for (const link of links) {
    let x = link.target.x + link.target.vx - link.source.x - link.source.vx;
    let y = link.target.y + link.target.vy - link.source.y - link.source.vy;
    if (x === 0) x = jiggle();
    if (y === 0) y = jiggle();
    const length = Math.hypot(x, y) || 1;
    const scale = ((length - link.distance) / length) * alpha * link.strength;
    x *= scale;
    y *= scale;
    link.target.vx -= x * link.bias;
    link.target.vy -= y * link.bias;
    link.source.vx += x * (1 - link.bias);
    link.source.vy += y * (1 - link.bias);
  }
}

function applyCharge(bodies: readonly Body[], alpha: number, charge: number, jiggle: () => number) {
  if (bodies.length < 2) return;
  const root = buildTree(bodies);
  for (const body of bodies) visitCharge(root, body, alpha, charge, jiggle);
}

function visitCharge(cell: Cell, body: Body, alpha: number, charge: number, jiggle: () => number) {
  if (cell.count === 0) return;
  if (!cell.kids && cell.bodies.length === 1 && cell.bodies[0] === body) return;
  const width = cell.x1 - cell.x0;
  let x = cell.cx - body.x;
  let y = cell.cy - body.y;
  let length2 = x * x + y * y;
  if (length2 > 0 && (width * width) / THETA2 < length2) {
    if (x === 0) {
      x = jiggle();
      length2 += x * x;
    }
    if (y === 0) {
      y = jiggle();
      length2 += y * y;
    }
    if (length2 < DISTANCE_MIN2) length2 = Math.sqrt(DISTANCE_MIN2 * length2);
    const scale = (charge * cell.count * alpha) / length2;
    body.vx += x * scale;
    body.vy += y * scale;
    return;
  }
  if (cell.kids) {
    for (const kid of cell.kids) visitCharge(kid, body, alpha, charge, jiggle);
    return;
  }
  for (const other of cell.bodies) {
    if (other === body) continue;
    let dx = other.x - body.x;
    let dy = other.y - body.y;
    let dist2 = dx * dx + dy * dy;
    if (dx === 0) {
      dx = jiggle();
      dist2 += dx * dx;
    }
    if (dy === 0) {
      dy = jiggle();
      dist2 += dy * dy;
    }
    if (dist2 < DISTANCE_MIN2) dist2 = Math.sqrt(DISTANCE_MIN2 * dist2);
    const scale = (charge * alpha) / dist2;
    body.vx += dx * scale;
    body.vy += dy * scale;
  }
}

function applyCollide(bodies: readonly Body[], radiusOf: (body: Body) => number) {
  if (bodies.length < 2) return;
  const root = buildTree(bodies);
  accumulateRadius(root, radiusOf);
  for (const body of bodies) visitCollide(root, body, radiusOf(body), radiusOf);
}

function visitCollide(cell: Cell, body: Body, radius: number, radiusOf: (body: Body) => number) {
  const reach = radius + cell.radius;
  if (
    cell.count === 0 ||
    cell.x0 > body.x + reach ||
    cell.x1 < body.x - reach ||
    cell.y0 > body.y + reach ||
    cell.y1 < body.y - reach
  ) {
    return;
  }
  if (cell.kids) {
    for (const kid of cell.kids) visitCollide(kid, body, radius, radiusOf);
    return;
  }
  for (const other of cell.bodies) {
    if (other.id <= body.id) continue;
    let x = body.x - other.x;
    let y = body.y - other.y;
    let length2 = x * x + y * y;
    const limit = radius + radiusOf(other);
    if (length2 >= limit * limit) continue;
    if (length2 === 0) {
      x = 1e-6;
      y = 0;
      length2 = x * x;
    }
    const length = Math.sqrt(length2);
    const push = (limit - length) / length;
    const share = radiusOf(other) ** 2 / (radius ** 2 + radiusOf(other) ** 2);
    body.vx += x * push * share;
    body.vy += y * push * share;
    other.vx -= x * push * (1 - share);
    other.vy -= y * push * (1 - share);
  }
}

function centerBodies(bodies: readonly Body[]) {
  if (bodies.length === 0) return;
  let x = 0;
  let y = 0;
  for (const body of bodies) {
    x += body.x;
    y += body.y;
  }
  x /= bodies.length;
  y /= bodies.length;
  for (const body of bodies) {
    body.x -= x;
    body.y -= y;
  }
}

function buildTree(bodies: readonly Body[]): Cell {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const body of bodies) {
    minX = Math.min(minX, body.x);
    minY = Math.min(minY, body.y);
    maxX = Math.max(maxX, body.x);
    maxY = Math.max(maxY, body.y);
  }
  const pad = 1;
  const root: Cell = {
    x0: minX - pad,
    y0: minY - pad,
    x1: maxX + pad,
    y1: maxY + pad,
    bodies: [],
    kids: null,
    cx: 0,
    cy: 0,
    count: 0,
    radius: 0,
  };
  if (root.x1 - root.x0 < 1) root.x1 = root.x0 + 1;
  if (root.y1 - root.y0 < 1) root.y1 = root.y0 + 1;
  for (const body of bodies) insertBody(root, body, 0);
  accumulateMass(root);
  return root;
}

function insertBody(cell: Cell, body: Body, depth: number) {
  if (cell.kids) {
    insertBody(quadrant(cell, body.x, body.y), body, depth + 1);
    return;
  }
  if (cell.bodies.length === 0) {
    cell.bodies.push(body);
    return;
  }
  const width = cell.x1 - cell.x0;
  const height = cell.y1 - cell.y0;
  if (depth > 24 || width < 1e-6 || height < 1e-6) {
    cell.bodies.push(body);
    return;
  }
  const existing = cell.bodies;
  cell.bodies = [];
  cell.kids = splitCell(cell);
  for (const item of existing) insertBody(quadrant(cell, item.x, item.y), item, depth + 1);
  insertBody(quadrant(cell, body.x, body.y), body, depth + 1);
}

function quadrant(cell: Cell, x: number, y: number): Cell {
  const midX = (cell.x0 + cell.x1) / 2;
  const midY = (cell.y0 + cell.y1) / 2;
  const index = (y >= midY ? 2 : 0) + (x >= midX ? 1 : 0);
  return cell.kids?.[index] ?? cell;
}

function splitCell(cell: Cell): Cell[] {
  const midX = (cell.x0 + cell.x1) / 2;
  const midY = (cell.y0 + cell.y1) / 2;
  const make = (x0: number, y0: number, x1: number, y1: number): Cell => ({
    x0,
    y0,
    x1,
    y1,
    bodies: [],
    kids: null,
    cx: 0,
    cy: 0,
    count: 0,
    radius: 0,
  });
  return [
    make(cell.x0, cell.y0, midX, midY),
    make(midX, cell.y0, cell.x1, midY),
    make(cell.x0, midY, midX, cell.y1),
    make(midX, midY, cell.x1, cell.y1),
  ];
}

function accumulateMass(cell: Cell) {
  if (cell.kids) {
    let count = 0;
    let x = 0;
    let y = 0;
    for (const kid of cell.kids) {
      accumulateMass(kid);
      count += kid.count;
      x += kid.cx * kid.count;
      y += kid.cy * kid.count;
    }
    cell.count = count;
    if (count > 0) {
      cell.cx = x / count;
      cell.cy = y / count;
    }
    return;
  }
  cell.count = cell.bodies.length;
  if (cell.count === 0) return;
  cell.cx = cell.bodies.reduce((sum, body) => sum + body.x, 0) / cell.count;
  cell.cy = cell.bodies.reduce((sum, body) => sum + body.y, 0) / cell.count;
}

function accumulateRadius(cell: Cell, radiusOf: (body: Body) => number) {
  if (cell.kids) {
    cell.radius = 0;
    for (const kid of cell.kids) {
      accumulateRadius(kid, radiusOf);
      cell.radius = Math.max(cell.radius, kid.radius);
    }
    return;
  }
  cell.radius = cell.bodies.reduce((max, body) => Math.max(max, radiusOf(body)), 0);
}

/**
 * 焦点对象在中心。子节点按所属分支分扇区，跳数决定圈层，
 * 这样高度数邻居不会把正在查看的对象挤出画面中心。
 */
function layoutRing(
  ids: readonly string[],
  neighbors: ReadonlyMap<string, ReadonlySet<string>>,
  anchors: ReadonlySet<string>,
  signal: AbortSignal,
): Map<string, GraphPoint> {
  signal.throwIfAborted();
  const anchorList = ids.filter((id) => anchors.has(id));
  const hop = new Map<string, number>();
  const queue = [...anchorList];
  for (const id of queue) hop.set(id, 0);
  for (let index = 0; index < queue.length; index += 1) {
    const id = queue[index];
    const depth = hop.get(id) ?? 0;
    for (const next of [...(neighbors.get(id) ?? [])].sort()) {
      if (hop.has(next)) continue;
      hop.set(next, depth + 1);
      queue.push(next);
    }
  }
  const parent = new Map<string, string>();
  for (const id of ids) {
    const depth = hop.get(id);
    if (depth === undefined || depth === 0) continue;
    const candidates = [...(neighbors.get(id) ?? [])].filter((next) => hop.get(next) === depth - 1);
    candidates.sort();
    if (candidates[0]) parent.set(id, candidates[0]);
  }
  const children = new Map<string, string[]>();
  for (const [id, owner] of parent) {
    const items = children.get(owner) ?? [];
    items.push(id);
    children.set(owner, items);
  }
  for (const items of children.values()) items.sort();
  const weightCache = new Map<string, number>();
  const weight = (id: string): number => {
    const cached = weightCache.get(id);
    if (cached !== undefined) return cached;
    const value = 1 + (children.get(id) ?? []).reduce((sum, child) => sum + weight(child), 0);
    weightCache.set(id, value);
    return value;
  };
  const countAt = new Map<number, number>();
  for (const depth of hop.values()) countAt.set(depth, (countAt.get(depth) ?? 0) + 1);
  const maxHop = Math.max(0, ...hop.values());
  const radiusAt = new Map<number, number>();
  radiusAt.set(
    0,
    anchorList.length <= 1 ? 0 : Math.max(56, (anchorList.length * 28) / (2 * Math.PI)),
  );
  for (let depth = 1; depth <= maxHop; depth += 1) {
    const count = countAt.get(depth) ?? 1;
    const needed = (count * 28) / (2 * Math.PI);
    radiusAt.set(depth, Math.max((radiusAt.get(depth - 1) ?? 0) + 78, needed));
  }
  const points = new Map<string, GraphPoint>();
  const sector = new Map<string, { start: number; end: number }>();
  if (anchorList.length <= 1 && anchorList[0]) {
    points.set(anchorList[0], { x: 0, y: 0 });
    sector.set(anchorList[0], { start: -Math.PI / 2, end: (Math.PI * 3) / 2 });
  } else {
    anchorList.forEach((id, index) => {
      const sweep = (Math.PI * 2) / anchorList.length;
      const mid = (index / anchorList.length) * Math.PI * 2 - Math.PI / 2;
      const radius = radiusAt.get(0) ?? 0;
      points.set(id, { x: Math.cos(mid) * radius, y: Math.sin(mid) * radius });
      sector.set(id, { start: mid - sweep / 2, end: mid + sweep / 2 });
    });
  }
  const place = (id: string) => {
    const area = sector.get(id);
    const kids = children.get(id) ?? [];
    if (!area || kids.length === 0) return;
    const total = kids.reduce((sum, child) => sum + weight(child), 0) || 1;
    let cursor = area.start;
    for (const child of kids) {
      const sweep = (area.end - area.start) * (weight(child) / total);
      const mid = cursor + sweep / 2;
      const radius = radiusAt.get(hop.get(child) ?? 1) ?? 78;
      points.set(child, { x: Math.cos(mid) * radius, y: Math.sin(mid) * radius });
      sector.set(child, { start: cursor, end: cursor + sweep });
      cursor += sweep;
      place(child);
    }
  };
  for (const id of anchorList) place(id);
  const outside = ids.filter((id) => !points.has(id));
  const boxes: Box[] = [
    boundsBox([...points].map(([id, point]) => ({ id, ...point, vx: 0, vy: 0, core: false }))),
  ];
  if (outside.length > 0) {
    const columns = Math.max(1, Math.min(16, Math.ceil(Math.sqrt(outside.length))));
    boxes.push(gridBox(outside, 48, 48, columns));
  }
  return packBoxes(boxes);
}

function connectedComponents(
  ids: readonly string[],
  neighbors: ReadonlyMap<string, ReadonlySet<string>>,
): string[][] {
  const seen = new Set<string>();
  const components: string[][] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    const component = [id];
    seen.add(id);
    for (let index = 0; index < component.length; index += 1) {
      for (const next of neighbors.get(component[index]) ?? []) {
        if (seen.has(next)) continue;
        seen.add(next);
        component.push(next);
      }
    }
    components.push(component.sort());
  }
  components.sort((left, right) => right.length - left.length || left[0].localeCompare(right[0]));
  return components;
}

function gridBox(ids: readonly string[], gapX: number, gapY: number, columns: number): Box {
  const widthCount = Math.max(1, Math.min(columns, ids.length));
  return {
    width: widthCount * gapX + 48,
    height: Math.ceil(ids.length / widthCount) * gapY + 48,
    points: new Map(
      ids.map((id, index) => [
        id,
        {
          x: (index % widthCount) * gapX + gapX / 2 + 24,
          y: Math.floor(index / widthCount) * gapY + gapY / 2 + 24,
        },
      ]),
    ),
  };
}

function boundsBox(bodies: readonly { id: string; x: number; y: number }[]): Box {
  if (bodies.length === 0) return { width: 0, height: 0, points: new Map() };
  const minX = Math.min(...bodies.map((body) => body.x));
  const minY = Math.min(...bodies.map((body) => body.y));
  const maxX = Math.max(...bodies.map((body) => body.x));
  const maxY = Math.max(...bodies.map((body) => body.y));
  const pad = 36;
  return {
    width: maxX - minX + pad * 2,
    height: maxY - minY + pad * 2,
    points: new Map(
      bodies.map((body) => [body.id, { x: body.x - minX + pad, y: body.y - minY + pad }]),
    ),
  };
}

/** 大连通块在前，孤立对象另成一块，避免没有关系的对象插进放射簇。 */
function packBoxes(boxes: readonly Box[]): Map<string, GraphPoint> {
  const usable = boxes.filter((box) => box.points.size > 0);
  const rowWidth = Math.max(
    1,
    ...usable.map((box) => box.width),
    Math.sqrt(usable.reduce((sum, box) => sum + (box.width + 48) * (box.height + 48), 0) * 1.4),
  );
  const points = new Map<string, GraphPoint>();
  let x = 0;
  let y = 0;
  let rowHeight = 0;
  for (const box of usable) {
    if (x > 0 && x + box.width > rowWidth) {
      x = 0;
      y += rowHeight + 64;
      rowHeight = 0;
    }
    for (const [id, point] of box.points) points.set(id, { x: x + point.x, y: y + point.y });
    x += box.width + 64;
    rowHeight = Math.max(rowHeight, box.height);
  }
  return points;
}
