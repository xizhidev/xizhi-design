import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { WorkflowGraph, type WorkflowGraphEdge, type WorkflowGraphNode } from '../src/index.js';

const steps = ['prepare_context', 'prepare', 'schema', 'pilot', 'extract', 'relate', 'assemble', 'publish', 'quality_check_summary'];
const nodes: WorkflowGraphNode[] = [
  { id: 'start', title: '开始', marker: true },
  ...steps.map((id) => ({
    id,
    title: id,
    type: id === 'quality_check_summary' ? 'Log' : 'Commands',
    description: id === 'quality_check_summary' ? '记录数据质量检查摘要' : '流程任务',
  })),
  { id: 'end', title: '结束', marker: true },
];
const edges: WorkflowGraphEdge[] = nodes.slice(1).map((node, index) => ({
  id: `step-${index}`, source: nodes[index].id, target: node.id,
}));

const meta = {
  title: '基础组件/WorkflowGraph',
  id: 'workflow-graph',
  component: WorkflowGraph,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { nodes, edges },
} satisfies Meta<typeof WorkflowGraph>;
export default meta;

export const Definition: StoryObj<typeof meta> = {
  name: '流程定义',
  render: function Example(args) {
    const [selected, setSelected] = useState('prepare_context');
    return (
      <>
        <div style={{ height: 360 }}>
          <WorkflowGraph {...args} selectedId={selected} onSelect={setSelected} />
        </div>
        <p aria-live="polite">当前节点 {selected}</p>
      </>
    );
  },
};

export const Execution: StoryObj<typeof meta> = {
  name: '执行状态与分支',
  args: {
    selectedId: 'extract',
    nodes: [
      { id: 'start', title: '开始', marker: true },
      { id: 'prepare', title: 'prepare', type: 'Commands', status: { label: '成功', tone: 'success' } },
      { id: 'extract', title: 'extract', type: 'Commands', status: { label: '运行中', tone: 'running' } },
      { id: 'validate', title: 'validate', type: 'Commands', status: { label: '等待', tone: 'waiting' } },
      { id: 'end', title: '结束', marker: true },
    ],
    edges: [
      { id: 'start-prepare', source: 'start', target: 'prepare' },
      { id: 'prepare-extract', source: 'prepare', target: 'extract' },
      { id: 'prepare-validate', source: 'prepare', target: 'validate' },
      { id: 'extract-end', source: 'extract', target: 'end' },
      { id: 'validate-end', source: 'validate', target: 'end' },
    ],
  },
  decorators: [(Story) => <div style={{ height: 420 }}><Story /></div>],
};
