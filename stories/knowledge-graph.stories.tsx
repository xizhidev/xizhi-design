import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { KnowledgeGraph, type KnowledgeGraphEdge, type KnowledgeGraphNode } from '../src/index.js';

const nodes: KnowledgeGraphNode[] = [
  { id: 'station', label: '滨江站', core: true, focus: true },
  { id: 'line', label: '地铁 8 号线', tone: 1 },
  { id: 'district', label: '滨江区', tone: 2 },
  { id: 'exit', label: 'A 出口', tone: 3 },
  { id: 'mall', label: '滨江中心', tone: 4 },
  { id: 'bus', label: '公交枢纽', tone: 5 },
];
const edges: KnowledgeGraphEdge[] = [
  { id: 'route', source: 'station', target: 'line', label: '属于线路' },
  { id: 'location', source: 'station', target: 'district', label: '位于' },
  { id: 'access', source: 'station', target: 'exit', label: '设有出口' },
  { id: 'connect', source: 'exit', target: 'mall', label: '通往' },
  { id: 'transfer', source: 'station', target: 'bus', label: '可换乘' },
  { id: 'mall-location', source: 'mall', target: 'district', label: '位于' },
];

const meta = {
  title: '基础组件/KnowledgeGraph',
  id: 'knowledge-graph',
  component: KnowledgeGraph,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { nodes, edges, layout: 'ring' },
  argTypes: { layout: { control: 'select', options: ['burst', 'ring', 'skeleton'] } },
} satisfies Meta<typeof KnowledgeGraph>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  name: '实体与关系',
  render: function Example(args) {
    const [node, setNode] = useState('station');
    const [edge, setEdge] = useState('');
    const label = args.nodes.find(({ id }) => id === node)?.label
      ?? args.edges.find(({ id }) => id === edge)?.label;
    return (
      <>
        <div style={{ height: 440 }}>
          <KnowledgeGraph {...args} selectedId={node} selectedEdgeId={edge}
            onSelectNode={(id) => { setNode(id); setEdge(''); }}
            onSelectEdge={(id) => { setEdge(id); setNode(''); }}
            onClear={() => { setNode(''); setEdge(''); }} />
        </div>
        <p aria-live="polite">{label ? `已选择 ${label}` : '点击节点或关系查看选择结果'}</p>
      </>
    );
  },
};

export const Neo4jMapping: StoryObj = {
  name: 'Neo4j 数据映射与力导向布局',
  render: () => {
    const driverNodes = [
      { elementId: 'node:1', labels: ['项目'], properties: { name: '编辑器' } },
      { elementId: 'node:2', labels: ['组件'], properties: { name: '工具栏' } },
      { elementId: 'node:3', labels: ['组件'], properties: { name: '命令面板' } },
    ];
    const relationships = [
      { elementId: 'rel:1', startNodeElementId: 'node:1', endNodeElementId: 'node:2', type: '包含' },
      { elementId: 'rel:2', startNodeElementId: 'node:1', endNodeElementId: 'node:3', type: '包含' },
    ];
    return (
      <div style={{ height: 360 }}>
        <KnowledgeGraph layout="burst"
          nodes={driverNodes.map(({ elementId, labels, properties }) => ({ id: elementId, label: properties.name, core: labels.includes('项目') }))}
          edges={relationships.map(({ elementId, startNodeElementId, endNodeElementId, type }) => (
            { id: elementId, source: startNodeElementId, target: endNodeElementId, label: type }
          ))} />
      </div>
    );
  },
};
