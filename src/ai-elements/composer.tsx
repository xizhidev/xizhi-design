'use client';

import { AttachmentPrimitive, ComposerPrimitive, useAui, useAuiState } from '@assistant-ui/react';
import { Paperclip, Plus, X } from 'lucide-react';
import { useId, useRef, useState, type ReactNode } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '../components/dropdown-menu.js';
import { Button } from '../components/button.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/select.js';
import { SlashCommands, type SlashCommandsProps } from './composer-command-item.js';
import { ComposerBar, ComposerSend, ComposerToolbar, ComposerVoiceButton } from './upstream/composer.js';

export type ComposerTrigger = '/' | '@' | '#';
export interface ComposerSuggestion {
  id: string;
  label: string;
  description?: string;
  insertText?: string;
}

export interface ComposerProps {
  placeholder?: string;
  disabled?: boolean;
  running?: boolean;
  tools?: ReactNode;
  addActions?: ReactNode;
  /** Hide the add menu even when the runtime supports attachments. */
  showAddButton?: boolean;
  /** Hide the dictation button even when the runtime supports dictation. */
  showVoiceButton?: boolean;
  className?: string;
  models?: readonly { value: string; label: string }[];
  model?: string;
  onModelChange?: (value: string) => void;
  suggestions?: Partial<Record<ComposerTrigger, readonly ComposerSuggestion[]>>;
  onSuggestionSelect?: (trigger: ComposerTrigger, suggestion: ComposerSuggestion) => void;
  slashCommands?: {
    commands: SlashCommandsProps['commands'];
    collisionBoundary?: NonNullable<SlashCommandsProps['popover']>['collisionBoundary'];
    onSelect?: (name: string) => void;
  };
}

function dictationErrorMessage(code?: string) {
  switch (code) {
    case 'network': return '无法连接语音识别服务，请检查网络后重试。';
    case 'NotAllowedError':
    case 'not-allowed': return '麦克风访问被拒绝，请检查浏览器和系统的麦克风权限。';
    case 'audio-capture':
    case 'NotFoundError':
    case 'NotReadableError': return '无法使用麦克风，请检查设备连接后重试。';
    case 'language-not-supported':
    case 'language-unavailable': return '当前浏览器的本地语音识别语言包不可用。';
    default: return '语音识别失败，请重试。';
  }
}

function AttachmentChip() {
  return (
    <AttachmentPrimitive.Root className="inline-flex max-w-full items-center gap-1 rounded-md border border-border px-2 text-xs">
      <Paperclip aria-hidden="true" className="size-3 shrink-0" />
      <span className="truncate"><AttachmentPrimitive.Name /></span>
      <AttachmentPrimitive.Remove asChild>
        <Button variant="ghost" size="icon-xs" aria-label="移除附件"><X aria-hidden="true" /></Button>
      </AttachmentPrimitive.Remove>
    </AttachmentPrimitive.Root>
  );
}

/** 由宿主的会话运行时管理草稿、附件、听写和消息发送。 */
export function Composer({
  placeholder = '输入消息', disabled, running, tools, addActions, showAddButton = true, showVoiceButton = true,
  className, models, model, onModelChange, suggestions, onSuggestionSelect, slashCommands,
}: ComposerProps) {
  const aui = useAui();
  const isRunning = useAuiState((state) => state.thread.isRunning);
  const text = useAuiState((state) => state.composer.text);
  const attachmentCount = useAuiState((state) => state.composer.attachments.length);
  const canAttach = useAuiState((state) => state.thread.capabilities.attachments);
  const canDictate = useAuiState((state) => state.thread.capabilities.dictation);
  const dictation = useAuiState((state) => state.composer.dictation);
  const dictationEnd = useAuiState((state) => state.composer.lastDictationEnd);
  const isEditing = useAuiState((state) => state.composer.isEditing);
  const threadDisabled = useAuiState((state) => state.thread.isDisabled);
  const [stopRequested, setStopRequested] = useState(false);
  const [dictationStartText, setDictationStartText] = useState<string>();
  const [dictationStartFailed, setDictationStartFailed] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const listId = useId();
  const [cursor, setCursor] = useState(0);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const match = /(?:^|\s)([\/@#])([^\s/@#]*)$/.exec(text.slice(0, cursor));
  const trigger = match?.[1] as ComposerTrigger | undefined;
  const query = match?.[2]?.toLocaleLowerCase() ?? '';
  const slash = trigger === '/' ? slashCommands : undefined;
  const commands = slash?.commands.filter(({ name }) => name.toLocaleLowerCase().startsWith(query)) ?? [];
  const matches: readonly ComposerSuggestion[] = slash
    ? commands.map(({ name }) => ({ id: name, label: name }))
    : trigger ? (suggestions?.[trigger] ?? []).filter(({ label }) => label.toLocaleLowerCase().includes(query)) : [];
  const showMatches = (slash || focused) && !disabled && !dismissed && matches.length > 0;
  const active = Math.min(highlight, matches.length - 1);
  const stopping = !!dictation && stopRequested;
  const voiceLabel = stopping ? '正在停止语音输入' : dictation ? '停止语音输入' : '语音输入';
  const voiceStatus = dictation
    ? stopping ? '正在结束语音识别…' : dictation.status.type === 'starting' ? '正在启动语音识别…' : '正在听写…'
    : dictationStartFailed || dictationEnd?.reason === 'error' ? dictationErrorMessage(dictationEnd?.error?.code)
      : dictationEnd?.reason === 'stopped' && dictationStartText === text ? '未识别到文字，请重试。' : '';

  function toggleVoice() {
    const composer = aui.composer();
    if (dictation) {
      setStopRequested(true);
      composer.stopDictation();
      return;
    }
    setDictationStartText(text);
    setDictationStartFailed(false);
    setStopRequested(false);
    try {
      composer.startDictation();
    } catch {
      setDictationStartFailed(true);
    }
  }

  function insert(option: ComposerSuggestion) {
    if (!match || !trigger) return;
    const start = cursor - match[2].length - 1;
    const replacement = option.insertText ?? `${trigger}${option.label} `;
    aui.composer().setText(text.slice(0, start) + replacement + text.slice(cursor));
    setDismissed(true);
    requestAnimationFrame(() => {
      input.current?.focus();
      input.current?.setSelectionRange(start + replacement.length, start + replacement.length);
    });
    if (slash) slash.onSelect?.(option.id);
    else onSuggestionSelect?.(trigger, option);
  }

  return (
    <ComposerPrimitive.Root data-slot="composer" className="relative w-full">
      <ComposerPrimitive.AttachmentDropzone disabled={disabled || !canAttach}>
        <ComposerBar className={className} data-dictating={dictation ? '' : undefined}>
          {attachmentCount > 0 && (
            <div className="flex flex-wrap gap-1 px-2" aria-label="已选附件">
              <ComposerPrimitive.Attachments components={{ Attachment: AttachmentChip }} />
            </div>
          )}
          <ComposerPrimitive.Input ref={input} data-slot="composer-input" aria-label={placeholder}
            placeholder={placeholder} disabled={disabled}
            aria-autocomplete={suggestions ? 'list' : undefined}
            aria-haspopup={slash ? 'dialog' : undefined}
            aria-expanded={slash ? showMatches : undefined}
            cancelOnEscape={!showMatches}
            aria-controls={showMatches && !slash ? listId : undefined}
            aria-activedescendant={showMatches && !slash ? `${listId}-${active}` : undefined}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onSelect={(event) => setCursor(event.currentTarget.selectionStart)}
            onChange={(event) => {
              setCursor(event.currentTarget.selectionStart);
              setHighlight(0);
              setDismissed(false);
            }}
            onKeyDownCapture={(event) => {
              if (!showMatches || event.nativeEvent.isComposing || event.keyCode === 229) return;
              if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                setHighlight((active + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length);
              } else if ((event.key === 'Enter' || event.key === 'Tab') && !event.shiftKey) {
                event.preventDefault();
                event.stopPropagation();
                insert(matches[active]);
              } else if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                setDismissed(true);
              }
            }}
            className="max-h-40 min-h-10 w-full resize-none border-0 bg-transparent px-2 py-1 text-sm shadow-none outline-none" />
          {showMatches && slash && (
            <SlashCommands
              commands={commands}
              activeName={matches[active].id}
              onSelect={(name) => insert({ id: name, label: name })}
              popover={{
                anchor: input,
                open: true,
                onOpenChange: (open) => { if (!open) setDismissed(true); },
                collisionBoundary: slash.collisionBoundary,
              }}
            />
          )}
          {showMatches && !slash && (
            <div id={listId} role="listbox" aria-label="输入建议"
              className="absolute inset-x-0 bottom-full z-20 mb-2 grid max-h-52 gap-px overflow-auto rounded-lg border border-border bg-popover p-1 shadow-md">
              {matches.map((option, index) => (
                <div key={option.id} id={`${listId}-${index}`} role="option" aria-selected={index === active}
                  className="cursor-pointer rounded-md px-2 py-1.5 text-sm aria-selected:bg-accent"
                  onPointerMove={() => setHighlight(index)}
                  onPointerDown={(event) => event.preventDefault()} onClick={() => insert(option)}>
                  {option.label}
                  {option.description && <span className="ml-2 text-xs text-muted-foreground">{option.description}</span>}
                </div>
              ))}
            </div>
          )}
          {showVoiceButton && canDictate && voiceStatus && (
            <span role="status" className="px-2 text-xs text-muted-foreground">{voiceStatus}</span>
          )}
          <ComposerToolbar className="gap-1">
            <div className="flex flex-wrap items-center gap-1">
              {showAddButton && (canAttach || addActions) && <DropdownMenu>
                <DropdownMenuTrigger disabled={disabled}
                  render={<Button variant="ghost" size="icon-sm" aria-label="添加" title="添加" />}>
                  <Plus aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="start">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>添加</DropdownMenuLabel>
                    {canAttach && <DropdownMenuItem nativeButton className="w-full text-left" render={<ComposerPrimitive.AddAttachment />}>
                      <Paperclip aria-hidden="true" className="size-4" />添加文件
                    </DropdownMenuItem>}
                  </DropdownMenuGroup>
                  {addActions}
                </DropdownMenuContent>
              </DropdownMenu>}
              {tools}
            </div>
            <div className="ml-auto flex items-center gap-1">
              {models?.length ? (
                <Select items={models} value={model} defaultValue={models[0].value} disabled={disabled}
                  onValueChange={(value) => { if (value !== null) onModelChange?.(value); }}>
                  <SelectTrigger aria-label="选择模型" variant="borderless"><SelectValue /></SelectTrigger>
                  <SelectContent>{models.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent>
                </Select>
              ) : null}
              {((showVoiceButton && canDictate) || dictation) && (
                <ComposerVoiceButton active={!!dictation} aria-label={voiceLabel} title={voiceLabel}
                  disabled={dictation ? stopping : disabled || threadDisabled || !isEditing} onClick={toggleVoice} />
              )}
              {(running ?? isRunning)
                ? <ComposerPrimitive.Cancel asChild><ComposerSend streaming idle={false} aria-label="停止" /></ComposerPrimitive.Cancel>
                : <ComposerPrimitive.Send asChild><ComposerSend streaming={false} idle={!text.trim() && attachmentCount === 0} aria-label="发送" disabled={disabled} /></ComposerPrimitive.Send>}
            </div>
          </ComposerToolbar>
        </ComposerBar>
      </ComposerPrimitive.AttachmentDropzone>
    </ComposerPrimitive.Root>
  );
}
