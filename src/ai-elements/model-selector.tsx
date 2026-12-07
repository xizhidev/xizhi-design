'use client';

import {
  ModelSelectorContent, ModelSelectorEffort, ModelSelectorEmpty, ModelSelectorGroup,
  ModelSelectorItem, ModelSelectorList, ModelSelectorRoot, ModelSelectorSearch,
  ModelSelectorTrigger, ModelSelectorValue, type ModelOption as BaseModelOption,
  type ModelSelectorProps as BaseModelSelectorProps,
} from './upstream/model-selector.js';

export type ModelOption = BaseModelOption & { provider?: string };

export type ModelSelectorProps = Pick<BaseModelSelectorProps,
  'defaultValue' | 'effort' | 'defaultEffort' | 'onEffortChange' | 'variant' | 'size' | 'align'
> & {
  models: readonly ModelOption[];
  value?: string | null;
  onValueChange?: (model: string) => void;
  disabled?: boolean;
};

export function ModelSelector({
  models, value, defaultValue, onValueChange, effort, defaultEffort, onEffortChange,
  disabled, variant, size, align,
}: ModelSelectorProps) {
  const groups = new Map<string, ModelOption[]>();
  for (const model of models) {
    const provider = model.provider ?? '';
    const group = groups.get(provider) ?? [];
    group.push(model);
    groups.set(provider, group);
  }

  return (
    <ModelSelectorRoot
      models={models} value={value ?? undefined} defaultValue={defaultValue}
      onValueChange={onValueChange} effort={effort} defaultEffort={defaultEffort}
      onEffortChange={onEffortChange}
    >
      <ModelSelectorTrigger
        aria-label="选择模型" disabled={disabled || models.length === 0}
        variant={variant} size={size}
      >
        <ModelSelectorValue placeholder="选择模型" showEffort />
      </ModelSelectorTrigger>
      <ModelSelectorContent
        searchable align={align} className="max-w-[calc(100vw-2rem)]"
      >
        <ModelSelectorSearch placeholder="搜索模型" aria-label="搜索模型" />
        <ModelSelectorList>
          <ModelSelectorEmpty>没有匹配的模型</ModelSelectorEmpty>
          {[...groups].map(([provider, options]) => (
            <ModelSelectorGroup key={provider} heading={provider || undefined}>
              {options.map((model) => <ModelSelectorItem key={model.id} model={model} />)}
            </ModelSelectorGroup>
          ))}
        </ModelSelectorList>
        <ModelSelectorEffort label="推理强度" />
      </ModelSelectorContent>
    </ModelSelectorRoot>
  );
}
