'use client';

import { JobProgress as JobProgressView } from './upstream/job-progress.js';
import { ArtifactCard as ElementArtifactCardView } from './upstream/artifact-card.js';
import { AgentCard as AgentCardView } from './upstream/agent-card.js';
import { AgentStatus as AgentStatusView } from './upstream/agent-status.js';
import { AgentPlan as AgentPlanView } from './upstream/agent-plan.js';
import { ScoreBreakdown as ScoreBreakdownView } from "./upstream/score-breakdown.js";
import { SubagentList as SubagentListView } from "./upstream/subagent-list.js";
import { TaskCard as TaskCardView } from "./upstream/task-card.js";
import { OptionList as OptionListView, type OptionListOption } from "./upstream/option-list.js";
import { QuestionFlow as QuestionFlowView } from "./upstream/question-flow.js";
import { RecommendationCard as RecommendationCardView } from "./upstream/recommendation-card.js";
import { TodoList as TodoListView } from "./upstream/todo-list.js";
import { type ComponentProps, type ReactNode } from 'react';
import { Check, Loader2, Minus, X } from 'lucide-react';
import { cn } from './cn.js';
import { ghostButton, mono, paper } from './surfaces.js';
import { announced, clamp, pct, progressOf } from './range.js';

function Card({ slot, className, children }: { slot: string; className?: string; children: ReactNode }) {
  return <div data-slot={slot} className={cn(paper, 'yw-element-card', className)}>{children}</div>;
}

export function JobProgress({ label, value, max = 100, detail, className }: {
  label: string; value: number; max?: number; detail?: string; className?: string;
}) {
  const progress = max > 0 ? value / max : 0;
  return <JobProgressView title={label} stages={[{ name: label, weight: 1 }]} stageIndex={0}
    stageProgress={progress} eta={detail ?? ''} className={className} />;
}

export function ScoreBreakdown({ title, total, items, outOf = 100, visibleCount = items.length, className }: {
  title: string; total?: number; items: readonly { label: string; score: number; weight?: number; note?: string }[];
  outOf?: number; visibleCount?: number; className?: string;
}) {
  return <ScoreBreakdownView verdict={title} total={total ?? items.reduce((sum, item) => sum + item.score, 0)} outOf={outOf}
    criteria={items.map((item) => ({ ...item, weight: item.weight ?? outOf / Math.max(1, items.length) }))}
    visibleCount={visibleCount} className={className} />;
}

export type AgentPlanStep = { id?: string; label: string; description?: string };

export function AgentPlan(props: ComponentProps<typeof AgentPlanView>) {
  return <AgentPlanView {...props} />;
}

export type Subagent = { id?: string; name: string; status: 'running' | 'done' | 'failed' | 'waiting'; detail?: string; progress?: number };

export function SubagentList({ title = '子智能体', agents, className }: { title?: string; agents: readonly Subagent[]; className?: string }) {
  const ordered = [...agents.filter((agent) => agent.status === 'done'), ...agents.filter((agent) => agent.status !== 'done')];
  return <SubagentListView aria-label={title} agents={ordered.map(({ name, detail, status }) => ({ name, model: detail ?? status }))}
    completedCount={ordered.filter(({ status }) => status === 'done').length}
    progress={ordered.map(({ status, progress }) => progress ?? (status === 'done' ? 100 : status === 'running' ? 45 : 0))}
    showSummary={false} summaryAgent={{ name: '', model: '' }} className={className} />;
}

export function TaskCard({ title, status, description, className }: {
  title: string; status: 'pending' | 'running' | 'done' | 'failed'; description?: string; className?: string;
}) {
  const state = status === 'running' ? 'working' : status === 'pending' ? 'waiting' : status;
  return <TaskCardView label={title} state={state} className={className}>{description && <p>{description}</p>}</TaskCardView>;
}

export type AgentStatusValue = 'idle' | 'running' | 'waiting' | 'done' | 'error';

export function AgentStatus({ name, status, detail, className }: { name: string; status: AgentStatusValue; detail?: string; className?: string }) {
  const state = ({ idle: 'waiting', running: 'working', waiting: 'waiting', done: 'done', error: 'failed' } as const)[status];
  return <AgentStatusView state={state} label={[name, detail].filter(Boolean).join(' · ')} className={className} />;
}

export function OptionList({ title, options, onSelect, onConfirm, ...props }: Omit<ComponentProps<typeof OptionListView>, 'options' | 'onSelect'> & {
  options: readonly (OptionListOption & { detail?: string })[];
  onSelect?: (id: string) => void;
}) {
  return <OptionListView {...props} aria-label={title ?? props['aria-label']}
    options={options.map(({ detail, description, ...option }) => ({ ...option, description: description ?? detail }))}
    onConfirm={onConfirm ?? (onSelect ? (selected) => { if (selected[0] !== undefined) onSelect(selected[0]); } : undefined)} />;
}

export type QuestionStep = { id: string; prompt: string; options: readonly { id: string; label: string }[] };

export function QuestionFlow({ questions, steps, onAnswer, onComplete, ...props }: Omit<ComponentProps<typeof QuestionFlowView>, 'steps'> & {
  questions?: readonly QuestionStep[];
  steps?: ComponentProps<typeof QuestionFlowView>['steps'];
  onAnswer?: (questionId: string, optionId: string) => void;
}) {
  return <QuestionFlowView {...props} steps={steps ?? questions?.map(({ id, prompt, options }) => ({ id, question: prompt, options })) ?? []}
    onStepAnswer={onAnswer ? (id, choices) => {
      for (const choice of choices) onAnswer(id, choice);
    } : undefined}
    onComplete={onComplete ?? (onAnswer ? () => {} : undefined)} />;
}

export function RecommendationCard({ title, reason, actionLabel, onAction, className, state = 'idle' }: {
  title: string; reason?: string; actionLabel?: string; onAction?: () => void; className?: string; state?: 'idle' | 'accepted';
}) {
  return <RecommendationCardView state={state} question={title} confidenceLabel={actionLabel ?? ''} acceptedLabel="已采用" onAccept={onAction} className={className}>
    {reason && <p>{reason}</p>}
  </RecommendationCardView>;
}

export function ElementArtifactCard({ title, kind, description, href, className, generating, words }: {
  title: string; kind?: string; description?: string; href?: string; className?: string; generating?: boolean; words?: number;
}) {
  const card = <ElementArtifactCardView title={title} meta={[kind, description].filter(Boolean).join(' · ')}
    generating={generating} words={words ?? 0} className={className} />;
  return href ? <a href={href} target="_blank" rel="noreferrer">{card}</a> : card;
}

export type TodoStatus = 'pending' | 'active' | 'done' | 'failed' | 'cancelled';
export type TodoItem = { id: string; text: string; status: TodoStatus; description?: string; reason?: string };

export function TodoList(props: ComponentProps<typeof TodoListView>) {
  return <TodoListView {...props} />;
}

export function AgentCard({ name, description, status, className, provider, model, version, endpoint, skills, onConnect }: {
  name: string; description?: string; status?: AgentStatusValue; className?: string;
} & Partial<Pick<ComponentProps<typeof AgentCardView>, 'provider' | 'version' | 'model' | 'endpoint' | 'skills' | 'onConnect'>>) {
  return <AgentCardView name={name} description={description ?? ''} provider={provider ?? '助手'}
    version={version ?? '—'} model={model ?? '—'} endpoint={endpoint ?? '—'} skills={skills ?? []}
    connected={status === 'done' || status === 'running'} onConnect={onConnect} className={className} />;
}
