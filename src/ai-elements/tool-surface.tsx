'use client';

import type { ReactNode } from 'react';
import {
  Chart, ComparisonCard, DataTable, Diagram, FlowGraph, ImageGeneration, InlineCitation, LinkPreview, MathBlock, NumberTicker, RetrievalChunks, SpecSheet, Timeline, WebPreview, WebSearch,
} from './content-elements.js';
import {
  AgentCard, AgentPlan, AgentStatus, ElementArtifactCard, JobProgress, OptionList, QuestionFlow, RecommendationCard, ScoreBreakdown, SubagentList, TaskCard, TodoList,
  type AgentPlanStep, type AgentStatusValue, type QuestionStep, type Subagent, type TodoItem, type TodoStatus,
} from './agent-elements.js';

const aliases: Record<string, string> = {
  'web-search': 'web-search', web_search: 'web-search', search_web: 'web-search',
  'link-preview': 'link-preview', link_preview: 'link-preview',
  'inline-citation': 'inline-citation',
  'image-generation': 'image-generation', image_generation: 'image-generation', generate_image: 'image-generation',
  'retrieval-chunks': 'retrieval-chunks', retrieval: 'retrieval-chunks', retrieval_chunks: 'retrieval-chunks',
  chart: 'chart',
  'data-table': 'data-table', data_table: 'data-table',
  'number-ticker': 'number-ticker',
  'web-preview': 'web-preview', web_preview: 'web-preview',
  diagram: 'diagram',
  'flow-graph': 'flow-graph', flow_graph: 'flow-graph',
  'math-block': 'math-block', math: 'math-block',
  'spec-sheet': 'spec-sheet', spec_sheet: 'spec-sheet',
  'comparison-card': 'comparison-card', comparison: 'comparison-card',
  timeline: 'timeline',
  'job-progress': 'job-progress', job_progress: 'job-progress',
  'score-breakdown': 'score-breakdown', score: 'score-breakdown',
  'agent-plan': 'agent-plan', plan: 'agent-plan',
  'subagent-list': 'subagent-list', subagents: 'subagent-list', subagent: 'subagent-list',
  'task-card': 'task-card', task: 'task-card',
  'agent-status': 'agent-status',
  'approval-card': 'approval-card',
  'option-list': 'option-list', options: 'option-list',
  'question-flow': 'question-flow', questions: 'question-flow',
  'recommendation-card': 'recommendation-card', recommendation: 'recommendation-card',
  'artifact-card': 'artifact-card',
  'todo-list': 'todo-list', todos: 'todo-list', todo: 'todo-list',
  'agent-card': 'agent-card',
};

export function elementNameForTool(toolName: string, payload: Record<string, unknown> | null) {
  const declared = typeof payload?.element === 'string' ? payload.element : typeof payload?._element === 'string' ? payload._element : '';
  if (declared && Object.hasOwn(aliases, declared)) return aliases[declared];
  const name = toolName.split('__').filter(Boolean).at(-1)?.replace(/[A-Z]/g, char => `-${char.toLowerCase()}`).replace(/^-/, '') ?? toolName;
  const normalized = name.replace(/_/g, '-');
  if (Object.hasOwn(aliases, name)) return aliases[name];
  return Object.hasOwn(aliases, normalized) ? aliases[normalized] : '';
}

function record(value: unknown): Record<string, unknown> | null {
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value) as unknown;
      return record(parsed);
    } catch { return null; }
  }
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function text(value: unknown, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function httpUrl(value: string) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}

function rows(value: unknown) {
  return Array.isArray(value) ? value : [];
}

export function createToolSurface({ toolName, args, result, onSend }: {
  toolName: string;
  args?: unknown;
  result?: unknown;
  onSend?: (text: string) => void;
}): ReactNode {
  const payload = record(result) ?? record(args);
  const name = elementNameForTool(toolName, payload);
  if (!name || !payload) return null;
  const send = (value: string) => onSend?.(value);
  switch (name) {
    case 'web-search': {
      const results = rows(payload.results).flatMap(item => {
        const row = record(item);
        const url = httpUrl(text(row?.url));
        return url ? [{ title: text(row?.title, url), url, snippet: text(row?.snippet) || undefined }] : [];
      });
      if (!results.length) return null;
      return <WebSearch query={text(payload.query ?? payload.q, toolName)} results={results} />;
    }
    case 'link-preview': {
      const url = httpUrl(text(payload.url));
      return url ? <LinkPreview url={url} title={text(payload.title) || undefined} description={text(payload.description) || undefined} image={text(payload.image) || undefined} /> : null;
    }
    case 'inline-citation': {
      const index = typeof payload.index === 'number' ? payload.index : 1;
      return <InlineCitation index={index} href={httpUrl(text(payload.href ?? payload.url)) || undefined} title={text(payload.title) || undefined} />;
    }
    case 'image-generation':
      return <ImageGeneration prompt={text(payload.prompt, toolName)} image={text(payload.image) || undefined} status={payload.status === 'running' || payload.status === 'error' ? payload.status : 'complete'} />;
    case 'retrieval-chunks': {
      const chunks = rows(payload.chunks ?? payload.results).flatMap(item => {
        const row = record(item);
        return row && typeof row.text === 'string' ? [{ id: text(row.id) || undefined, title: text(row.title, 'Source'), text: row.text, score: typeof row.score === 'number' ? row.score : undefined }] : [];
      });
      return chunks.length ? <RetrievalChunks query={text(payload.query) || undefined} chunks={chunks} /> : null;
    }
    case 'chart': {
      const points = rows(payload.points).filter((point): point is number => typeof point === 'number');
      if (!points.length) return null;
      return <Chart label={text(payload.label, toolName)} value={text(payload.value, String(points.at(-1)))} delta={text(payload.delta) || undefined} points={points} visibleCount={typeof payload.visibleCount === 'number' ? payload.visibleCount : points.length} variant={payload.variant === 'line' || payload.variant === 'bars' ? payload.variant : 'area'} />;
    }
    case 'data-table': {
      const columns = rows(payload.columns).filter((column): column is string => typeof column === 'string');
      const tableRows = rows(payload.rows).flatMap(row => Array.isArray(row) ? [row.filter((cell): cell is string | number => typeof cell === 'string' || typeof cell === 'number')] : []);
      return columns.length ? <DataTable title={text(payload.title) || undefined} columns={columns} rows={tableRows} /> : null;
    }
    case 'number-ticker':
      return typeof payload.value === 'number' ? <NumberTicker value={payload.value} prefix={text(payload.prefix)} suffix={text(payload.suffix)} decimals={typeof payload.decimals === 'number' ? payload.decimals : 0} label={text(payload.label) || undefined} /> : null;
    case 'web-preview':
      return text(payload.url) ? <WebPreview url={text(payload.url)} title={text(payload.title) || undefined} /> : null;
    case 'diagram':
      return text(payload.source ?? payload.diagram) ? <Diagram title={text(payload.title) || undefined} source={text(payload.source ?? payload.diagram)} /> : null;
    case 'flow-graph': {
      const nodes = rows(payload.nodes).flatMap(item => { const row = record(item); return row && typeof row.id === 'string' ? [{ id: row.id, label: text(row.label, row.id) }] : []; });
      const edges = rows(payload.edges).flatMap(item => { const row = record(item); return row && typeof row.from === 'string' && typeof row.to === 'string' ? [{ from: row.from, to: row.to, label: text(row.label) || undefined }] : []; });
      return nodes.length ? <FlowGraph title={text(payload.title) || undefined} nodes={nodes} edges={edges} /> : null;
    }
    case 'math-block':
      return text(payload.formula ?? payload.source) ? <MathBlock formula={text(payload.formula ?? payload.source)} /> : null;
    case 'spec-sheet': {
      const specRows = rows(payload.rows).flatMap(item => { const row = record(item); return row && typeof row.label === 'string' ? [{ label: row.label, value: text(row.value) }] : []; });
      return specRows.length ? <SpecSheet title={text(payload.title, 'Spec')} rows={specRows} /> : null;
    }
    case 'comparison-card': {
      const columns = rows(payload.columns).filter((column): column is string => typeof column === 'string');
      const comparisonRows = rows(payload.rows).flatMap(item => { const row = record(item); return row && typeof row.label === 'string' && Array.isArray(row.values) ? [{ label: row.label, values: row.values.map(value => String(value)) }] : []; });
      return columns.length ? <ComparisonCard title={text(payload.title) || undefined} columns={columns} rows={comparisonRows} /> : null;
    }
    case 'timeline': {
      const events = rows(payload.events).flatMap(item => { const row = record(item); return row && typeof row.title === 'string' ? [{ id: text(row.id) || undefined, time: text(row.time) || undefined, title: row.title, detail: text(row.detail) || undefined }] : []; });
      return events.length ? <Timeline title={text(payload.title) || undefined} events={events} /> : null;
    }
    case 'job-progress':
      return typeof payload.value === 'number' ? <JobProgress label={text(payload.label, toolName)} value={payload.value} max={typeof payload.max === 'number' ? payload.max : undefined} detail={text(payload.detail) || undefined} /> : null;
    case 'score-breakdown': {
      const items = rows(payload.items).flatMap(item => { const row = record(item); return row && typeof row.label === 'string' && typeof row.score === 'number' ? [{ label: row.label, score: row.score, max: typeof row.max === 'number' ? row.max : undefined }] : []; });
      return items.length ? <ScoreBreakdown title={text(payload.title, 'Score')} total={typeof payload.total === 'number' ? payload.total : undefined} items={items} /> : null;
    }
    case 'agent-plan': {
      const steps: (string | AgentPlanStep)[] = [];
      for (const item of rows(payload.steps)) {
        if (typeof item === 'string') steps.push(item);
        else {
          const row = record(item);
          if (row && typeof row.label === 'string') steps.push({ id: text(row.id) || undefined, label: row.label, description: text(row.description) || undefined });
        }
      }
      return steps.length ? <AgentPlan title={text(payload.title) || undefined} steps={steps} activeIndex={typeof payload.activeIndex === 'number' ? payload.activeIndex : 0} /> : null;
    }
    case 'subagent-list': {
      const agents: Subagent[] = [];
      for (const item of rows(payload.agents)) {
        const row = record(item);
        const status = row?.status === 'running' || row?.status === 'done' || row?.status === 'failed' || row?.status === 'waiting' ? row.status : null;
        if (row && typeof row.name === 'string' && status) agents.push({ id: text(row.id) || undefined, name: row.name, status, detail: text(row.detail) || undefined });
      }
      return agents.length ? <SubagentList title={text(payload.title) || undefined} agents={agents} /> : null;
    }
    case 'task-card': {
      const status = payload.status === 'pending' || payload.status === 'running' || payload.status === 'done' || payload.status === 'failed' ? payload.status : 'pending';
      return text(payload.title) ? <TaskCard title={text(payload.title)} status={status} description={text(payload.description) || undefined} /> : null;
    }
    case 'option-list': {
      const options = rows(payload.options).flatMap(item => typeof item === 'string' ? [{ id: item, label: item }] : record(item) && typeof record(item)?.label === 'string' ? [{ id: text(record(item)?.id, text(record(item)?.label)), label: text(record(item)?.label), detail: text(record(item)?.detail) || undefined }] : []);
      return options.length ? <OptionList title={text(payload.title) || undefined} options={options} onSelect={id => send(options.find(option => option.id === id)?.label ?? id)} /> : null;
    }
    case 'question-flow': {
      const questions: QuestionStep[] = [];
      for (const item of rows(payload.questions)) {
        const row = record(item);
        const options: { id: string; label: string }[] = [];
        for (const option of rows(row?.options)) {
          if (typeof option === 'string') options.push({ id: option, label: option });
          else {
            const parsed = record(option);
            if (parsed && typeof parsed.label === 'string') options.push({ id: text(parsed.id, parsed.label), label: parsed.label });
          }
        }
        if (row && typeof row.prompt === 'string' && options.length) questions.push({ id: text(row.id, row.prompt), prompt: row.prompt, options });
      }
      return questions.length ? <QuestionFlow questions={questions} onAnswer={(_question, optionId) => send(optionId)} /> : null;
    }
    case 'recommendation-card':
      return text(payload.title) ? <RecommendationCard title={text(payload.title)} reason={text(payload.reason) || undefined} actionLabel={text(payload.actionLabel) || undefined} onAction={payload.actionLabel ? () => send(text(payload.actionLabel)) : undefined} /> : null;
    case 'artifact-card':
      return text(payload.title) ? <ElementArtifactCard title={text(payload.title)} kind={text(payload.kind) || undefined} description={text(payload.description) || undefined} href={httpUrl(text(payload.href)) || undefined} /> : null;
    case 'todo-list': {
      const items: TodoItem[] = [];
      for (const item of rows(payload.items)) {
        const row = record(item);
        const status: TodoStatus | null = row?.status === 'pending' || row?.status === 'active' || row?.status === 'done' || row?.status === 'failed' || row?.status === 'cancelled' ? row.status : null;
        if (row && typeof row.text === 'string' && status) items.push({ id: text(row.id, row.text), text: row.text, status, description: text(row.description) || undefined, reason: text(row.reason) || undefined });
      }
      return items.length ? <TodoList title={text(payload.title) || undefined} items={items} revision={typeof payload.revision === 'number' ? payload.revision : undefined} /> : null;
    }
    case 'agent-status': {
      const status: AgentStatusValue | null = payload.status === 'idle' || payload.status === 'running' || payload.status === 'waiting' || payload.status === 'done' || payload.status === 'error' ? payload.status : null;
      return status && text(payload.name) ? <AgentStatus name={text(payload.name)} status={status} detail={text(payload.detail) || undefined} /> : null;
    }
    case 'agent-card':
      return text(payload.name) ? <AgentCard name={text(payload.name)} description={text(payload.description) || undefined} status={payload.status === 'idle' || payload.status === 'running' || payload.status === 'waiting' || payload.status === 'done' || payload.status === 'error' ? payload.status : undefined} /> : null;
    default:
      return null;
  }
}
