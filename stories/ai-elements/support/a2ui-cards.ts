// The Storybook examples use the static subset of the A2UI v0.9.1 basic catalog.
type Component = { id: string } & (
  | { component: "Card"; child: string }
  | { component: "Row" | "Column"; children: string[] }
  | { component: "Text"; text: string; variant?: "h2" | "caption" }
);
type Message = { version: "v0.9.1" } & (
  | { createSurface: { surfaceId: string; catalogId: string } }
  | { updateComponents: { surfaceId: string; components: Component[] } }
);

function cardStream(surfaceId: string, layout: "Row" | "Column", title: string, sections: readonly { title: string; detail: string }[]): Message[] {
  const version = "v0.9.1";
  const update = (components: Component[]): Message => ({ version, updateComponents: { surfaceId, components } });
  return [
    { version, createSurface: { surfaceId, catalogId: "https://a2ui.org/specification/v0_9/catalogs/basic/catalog.json" } },
    update([
      { id: "root", component: "Card", child: "body" },
      { id: "body", component: "Column", children: ["title", "sections"] },
      { id: "title", component: "Text", variant: "h2", text: title },
      { id: "sections", component: layout, children: [] },
    ]),
    ...sections.map(({ title: heading, detail }, index) => update([
      { id: "sections", component: layout, children: sections.slice(0, index + 1).map((_, i) => `section-${i}`) },
      { id: `section-${index}`, component: "Card", child: `body-${index}` },
      { id: `body-${index}`, component: "Column", children: [`title-${index}`, `detail-${index}`] },
      { id: `title-${index}`, component: "Text", variant: "h2", text: heading },
      { id: `detail-${index}`, component: "Text", variant: "caption", text: detail },
    ])),
  ];
}

export const cardScenarios = [
  { name: "周末路线", messages: cardStream("weekend", "Column", "周六公园半日游", [
    { title: "09:30 · 沿湖散步", detail: "从东门出发，沿湖走到观鸟平台。" },
    { title: "11:00 · 草坪野餐", detail: "带上水和轻食，午后从地铁站返程。" },
    { title: "雨天备选", detail: "改去附近的城市自然博物馆。" },
  ]) },
  { name: "方案对比", messages: cardStream("comparison", "Row", "周五团建怎么选？", [
    { title: "陶艺工作坊", detail: "约 2 小时 · 每人 ¥120 · 适合 6–12 人" },
    { title: "室内攀岩", detail: "约 90 分钟 · 每人 ¥95 · 适合 4–10 人" },
  ]) },
  { name: "发布看板", messages: cardStream("release", "Row", "版本发布检查", [
    { title: "已完成 · 24 项", detail: "前端与接口回归通过。" },
    { title: "进行中 · 2 项", detail: "准备回滚脚本和数据核对。" },
    { title: "待确认 · 1 项", detail: "发布窗口等负责人确认。" },
  ]) },
];

/** Convert the example's flat surface updates to the Assistant UI component tree. */
export function toGenerativeNode(messages: readonly Message[]) {
  const components = new Map<string, Component>();
  const surface = messages.find((message) => "createSurface" in message);
  if (!surface || !("createSurface" in surface)) return null;

  for (const message of messages) {
    if ("updateComponents" in message && message.updateComponents.surfaceId === surface.createSurface.surfaceId) {
      for (const component of message.updateComponents.components) components.set(component.id, component);
    }
  }

  function resolve(id: string): unknown {
    const item = components.get(id);
    switch (item?.component) {
      case "Card":
        return { _type: "Card", children: resolve(item.child) };
      case "Column":
      case "Row":
        return { _type: item.component === "Column" ? "Col" : "Row", children: item.children.map(resolve) };
      case "Text":
        return item.variant === "h2"
          ? { _type: "Header", text: item.text }
          : { _type: item.variant === "caption" ? "Caption" : "Text", value: item.text };
    }
    return null;
  }

  return resolve("root");
}
