import { useEffect, useRef, useState } from 'react';
import {
  Background, Controls, Handle, MarkerType, Position, ReactFlow, ReactFlowProvider,
  useNodesInitialized, useReactFlow, type Node, type NodeProps,
} from '@xyflow/react';
import { Workflow } from 'lucide-react';
import ELK from 'elkjs/lib/elk.bundled.js';

export type FlowNode = {
  id: string;
  title: string;
  type?: string;
  description?: string;
  marker?: boolean;
  status?: { label: string; tone?: 'success' | 'running' | 'waiting' | 'failed' | 'neutral' };
};

export type FlowEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

export type FlowProps = {
  nodes: readonly FlowNode[];
  edges: readonly FlowEdge[];
  selectedId?: string;
  onSelect?: (id: string) => void;
};

type TaskNode = Node<{ task: FlowNode; select?: (id: string) => void }, 'task'>;
type Point = { x: number; y: number };
const taskWidth = 188;
const taskHeight = 148;
const markerSize = 42;

function Task({ data, selected }: NodeProps<TaskNode>) {
  const { task, select } = data;
  const incoming = <Handle type="target" position={Position.Left} />;
  const outgoing = <Handle type="source" position={Position.Right} />;
  if (task.marker) {
    return <div className="yd-workflow-marker">{incoming}{task.title}{outgoing}</div>;
  }
  return (
    <div className="yd-workflow-node">
      {incoming}
      <button type="button" className="yd-workflow-task" aria-pressed={selected}
        onClick={() => select?.(task.id)}>
        <span className="yd-workflow-task-header">
          <span className="yd-workflow-icon"><Workflow size={17} aria-hidden /></span>
          <span>{task.type}</span>
        </span>
        <strong title={task.title}>{task.title}</strong>
        {task.description && <span className="yd-workflow-description" title={task.description}>{task.description}</span>}
        {task.status && <span className="yd-workflow-status" data-tone={task.status.tone}>{task.status.label}</span>}
      </button>
      {outgoing}
    </div>
  );
}

const nodeTypes = { task: Task };

export function Flow(props: FlowProps) {
  return <ReactFlowProvider><WorkflowCanvas {...props} /></ReactFlowProvider>;
}

function WorkflowCanvas({ nodes, edges, selectedId, onSelect }: FlowProps) {
  const { fitView } = useReactFlow();
  const initialized = useNodesInitialized();
  const fitted = useRef<Map<string, Point> | undefined>(undefined);
  // 运行状态与选择变化只更新卡片，布局和视口由图结构决定。
  const signature = JSON.stringify({
    nodes: nodes.map(({ id, marker }) => ({ id, marker: !!marker })),
    edges: edges.map(({ id, source, target }) => ({ id, source, target })),
  });
  const [layout, setLayout] = useState<{ signature: string; positions?: Map<string, Point> }>();
  const current = layout?.signature === signature ? layout : undefined;
  const positions = current?.positions;

  useEffect(() => {
    if (!nodes.length) return;
    let active = true;
    const graph = JSON.parse(signature) as {
      nodes: { id: string; marker: boolean }[];
      edges: FlowEdge[];
    };
    async function arrange() {
      const elk = new ELK();
      const ids = new Set(graph.nodes.map(({ id }) => id));
      const result = await elk.layout({
        id: 'root',
        layoutOptions: {
          'elk.algorithm': 'layered',
          'elk.direction': 'RIGHT',
          'elk.spacing.nodeNode': '38',
          'elk.layered.spacing.nodeNodeBetweenLayers': '35',
        },
        children: graph.nodes.map(({ id, marker }) => ({
          id, width: marker ? markerSize : taskWidth, height: marker ? markerSize : taskHeight,
        })),
        edges: graph.edges.filter(({ source, target }) => ids.has(source) && ids.has(target))
          .map(({ id, source, target }) => ({ id, sources: [source], targets: [target] })),
      });
      if (active) {
        setLayout({
          signature,
          positions: new Map(result.children?.map(({ id, x, y }) => [id, { x: x ?? 0, y: y ?? 0 }])),
        });
      }
    }

    void arrange().catch(() => {
      if (active) setLayout({ signature });
    });
    return () => { active = false; };
  }, [signature, nodes.length]);

  useEffect(() => {
    if (!initialized || !positions || fitted.current === positions) return;
    fitted.current = positions;
    void fitView({ padding: 0.12, maxZoom: 1 });
  }, [fitView, initialized, positions]);

  const taskNodes: TaskNode[] = positions ? nodes.map((task) => ({
    id: task.id,
    type: 'task',
    position: positions.get(task.id) ?? { x: 0, y: 0 },
    data: { task, select: onSelect },
    selected: !task.marker && selectedId === task.id,
    selectable: false,
    focusable: false,
  })) : [];

  return (
    <div className="yd-workflow-graph" aria-label="流程图" aria-busy={nodes.length > 0 && !current}>
      {!nodes.length ? <p className="yd-workflow-message">暂无流程节点</p>
        : !current ? <p className="yd-workflow-message" role="status">正在排列流程…</p>
          : !positions ? <p className="yd-workflow-message" role="alert">流程布局失败</p>
            : (
              <ReactFlow
                nodes={taskNodes}
                edges={edges.filter(({ source, target }) => positions.has(source) && positions.has(target))
                  .map((edge) => ({ ...edge, markerEnd: { type: MarkerType.ArrowClosed } }))}
                nodeTypes={nodeTypes}
                nodesConnectable={false}
                nodesDraggable={false}
                proOptions={{ hideAttribution: true }}
                minZoom={0.1}
                maxZoom={1.8}
              >
                <Background gap={18} />
                <Controls showInteractive={false} />
              </ReactFlow>
            )}
    </div>
  );
}

export { Flow as WorkflowGraph, type FlowProps as WorkflowGraphProps, type FlowNode as WorkflowGraphNode, type FlowEdge as WorkflowGraphEdge };
