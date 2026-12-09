"use client";

import {
  useCallback,
  useId,
  useRef,
  useState,
  type ComponentProps,
} from "react";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect.js";
import { cn } from "../../lib/cn.js";
import { OptionList, type OptionListCustomOption, type OptionListOption } from "./option-list.js";
import { ghostButton, mono } from "../surfaces.js";
import { useReceiptFocus } from "./receipt-focus.js";

export interface QuestionFlowStep {
  id: string;
  question: string;
  description?: string | undefined;
  options: readonly OptionListOption[];
  selectionMode?: "single" | "multiple" | undefined;
  minSelections?: number | undefined;
  maxSelections?: number | undefined;
  customOption?: OptionListCustomOption | undefined;
}

export interface QuestionFlowProps extends Omit<
  ComponentProps<"div">,
  "children" | "defaultValue" | "onSubmit"
> {
  steps: readonly QuestionFlowStep[];
  defaultValue?: Readonly<Record<string, readonly string[]>> | undefined;
  defaultCustomAnswers?: Readonly<Record<string, string>> | undefined;
  choiceCustomAnswers?: Readonly<Record<string, string>> | undefined;
  onStepAnswer?: (id: string, choices: readonly string[], customText?: string) => void;
  onComplete?:
    | ((answers: Record<string, string[]>, customAnswers: Record<string, string>) => void | Promise<void>)
    | undefined;
  completeLabel?: string | undefined;
  choice?: Readonly<Record<string, readonly string[]>> | undefined;
}

export function QuestionFlow({
  steps,
  defaultValue,
  defaultCustomAnswers,
  choiceCustomAnswers,
  onComplete,
  onStepAnswer,
  completeLabel = "提交",
  choice,
  className,
  ...props
}: QuestionFlowProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    for (const [id, value] of Object.entries(defaultValue ?? {})) {
      initial[id] = [...value];
    }
    return initial;
  });
  const [confirmedAnswers, setConfirmedAnswers] = useState<
    Record<string, string[]> | undefined
  >();
  const [customAnswers, setCustomAnswers] = useState(() => ({ ...defaultCustomAnswers }));
  const [confirmedCustomAnswers, setConfirmedCustomAnswers] = useState<Record<string, string>>();
  const [isCompleting, setIsCompleting] = useState(false);
  const questionPrefix = useId();
  const optionListRef = useRef<HTMLDivElement>(null);
  const { receiptRef, focusHandlers } = useReceiptFocus<HTMLDivElement>(props);
  const forwardedRef = props.ref;
  const setReceiptRef = useCallback(
    (node: HTMLDivElement | null) => {
      receiptRef.current = node;
      if (typeof forwardedRef === "function") return forwardedRef(node);
      if (forwardedRef && typeof forwardedRef === "object")
        (forwardedRef as { current: HTMLDivElement | null }).current = node;
      return undefined;
    },
    [forwardedRef, receiptRef],
  );
  const currentIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[currentIndex];
  const previousStepId = useRef(currentStep?.id);

  useIsomorphicLayoutEffect(() => {
    if (previousStepId.current === currentStep?.id) return;
    previousStepId.current = currentStep?.id;
    optionListRef.current
      ?.querySelector<HTMLButtonElement>(
        'button:not([disabled]):not([aria-disabled="true"])',
      )
      ?.focus();
  }, [currentStep?.id]);

  const root = cn(
    "border border-border bg-card text-card-foreground",
    "flex w-full max-w-sm flex-col rounded-2xl p-2",
    className,
  );

  const controlledReceipt = choice !== undefined || choiceCustomAnswers !== undefined;
  const completedChoice = controlledReceipt ? choice ?? {} : confirmedAnswers;
  const completedText = controlledReceipt ? choiceCustomAnswers : confirmedCustomAnswers;

  if (completedChoice !== undefined) {
    return (
      <div
        {...props}
        {...focusHandlers}
        ref={setReceiptRef}
        tabIndex={-1}
        data-slot="question-flow"
        data-state="receipt"
        className={cn(root, "gap-3")}
      >
        {steps.flatMap((step) => {
          const selected = completedChoice[step.id];
          const text = completedText?.[step.id];
          if (!selected?.length && !text) return [];
          const labels = step.options
            .filter((option) => selected?.includes(option.id))
            .map((option) => option.label)
            .join(", ");
          return (
            <div key={step.id} className="flex flex-col gap-0.5 px-2 py-1">
              <span className="text-muted-foreground text-xs leading-4">
                {step.question}
              </span>
              {labels ? <span className="text-foreground/80 text-[13.5px] leading-5 break-words">{labels}</span> : null}
              {text ? <span className="text-foreground/80 text-[13.5px] leading-5 whitespace-pre-wrap break-words">{text}</span> : null}
            </div>
          );
        })}
      </div>
    );
  }

  if (!onComplete) {
    return (
      <div
        {...props}
        {...focusHandlers}
        data-slot="question-flow"
        data-state="open"
        className={cn(root, "gap-5")}
      >
        {steps.map((step) => {
          const questionId = `${questionPrefix}-${step.id}`;
          return (
            <div key={step.id} className="flex flex-col gap-3">
              <div className="flex flex-col gap-0.5 px-2 pt-1">
                <p
                  id={questionId}
                  className="text-[13.5px] leading-5 font-medium"
                >
                  {step.question}
                </p>
                {step.description ? (
                  <p className="text-muted-foreground text-xs leading-4">
                    {step.description}
                  </p>
                ) : null}
              </div>
              <OptionList
                aria-labelledby={questionId}
                options={step.options}
                className="max-w-none border-0 bg-transparent p-0 dark:bg-transparent"
              />
            </div>
          );
        })}
      </div>
    );
  }

  if (!currentStep) {
    return (
      <div
        {...props}
        {...focusHandlers}
        data-slot="question-flow"
        data-state="open"
        className={root}
      />
    );
  }

  const questionId = `${questionPrefix}-${currentStep.id}`;
  const currentAnswer = answers[currentStep.id];
  const finalStep = currentIndex === steps.length - 1;

  const confirm = (ids: string[], customText?: string) => {
    if (customText) onStepAnswer?.(currentStep.id, ids, customText);
    else onStepAnswer?.(currentStep.id, ids);
    const nextCustomAnswers = { ...customAnswers, [currentStep.id]: customText ?? "" };
    if (!customText) delete nextCustomAnswers[currentStep.id];
    const nextAnswers = { ...answers, [currentStep.id]: ids };
    if (!finalStep) {
      setAnswers(nextAnswers);
      setCustomAnswers(nextCustomAnswers);
      setStepIndex(currentIndex + 1);
      return;
    }
    const stepIds = new Set(steps.map((step) => step.id));
    const completedAnswers = Object.fromEntries(
      Object.entries(nextAnswers).filter(([id]) => stepIds.has(id)),
    );
    const completedCustomAnswers = Object.fromEntries(
      Object.entries(nextCustomAnswers).filter(([id]) => stepIds.has(id)),
    );
    setIsCompleting(true);
    try {
      return Promise.resolve(onComplete(completedAnswers, completedCustomAnswers)).then(
        () => {
          setAnswers(nextAnswers);
          setConfirmedAnswers(completedAnswers);
          setConfirmedCustomAnswers(completedCustomAnswers);
        },
        (error) => {
          setIsCompleting(false);
          throw error;
        },
      );
    } catch (error) {
      setIsCompleting(false);
      return Promise.reject(error);
    }
  };

  return (
    <div
      {...props}
      {...focusHandlers}
      data-slot="question-flow"
      data-state="open"
      className={cn(root, "gap-3")}
    >
      <div className="flex items-center justify-between gap-3 px-2 pt-1">
        <span className={cn(mono, "text-muted-foreground tabular-nums")}>
          {currentIndex + 1} / {steps.length}
        </span>
        {currentIndex > 0 ? (
          <button
            type="button"
            disabled={isCompleting}
            onClick={() => setStepIndex(currentIndex - 1)}
            className={cn(
              ghostButton,
              "h-7 px-2.5 text-xs font-medium",
              isCompleting && "cursor-default opacity-40",
            )}
          >
            上一步
          </button>
        ) : null}
      </div>
      <div
        role="progressbar"
        aria-valuenow={currentIndex + 1}
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuetext={`第 ${currentIndex + 1} 题，共 ${steps.length} 题`}
        className="bg-foreground/[0.08] inset-ring-border mx-2 h-[3px] overflow-hidden rounded-full inset-ring forced-colors:outline"
      >
        <div
          style={{ width: `${((currentIndex + 1) / steps.length) * 100}%` }}
          className="bg-primary h-full transition-[width] duration-200 forced-color-adjust-none motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-col gap-0.5 px-2">
        <p id={questionId} className="text-[13.5px] leading-5 font-medium">
          {currentStep.question}
        </p>
        {currentStep.description ? (
          <p className="text-muted-foreground text-xs leading-4">
            {currentStep.description}
          </p>
        ) : null}
      </div>
      <div ref={optionListRef}>
        <OptionList
          key={currentStep.id}
          aria-labelledby={questionId}
          options={currentStep.options}
          selectionMode={currentStep.selectionMode}
          defaultValue={currentAnswer}
          customOption={currentStep.customOption}
          defaultCustomText={customAnswers[currentStep.id]}
          minSelections={currentStep.minSelections}
          maxSelections={currentStep.maxSelections}
          onConfirm={confirm}
          confirmLabel={finalStep ? completeLabel : "下一步"}
          className="max-w-none border-0 bg-transparent p-0 dark:bg-transparent"
        />
      </div>
    </div>
  );
}
