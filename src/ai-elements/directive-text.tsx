'use client';

import { defaultDirectiveFormatter, type DirectiveFormatter, type DirectiveSegment } from '@assistant-ui/react';
import { Bot, FileText, Terminal, UserRound } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../components/popover.js';
import { createDirectiveText } from './directive-text-base.js';

// Older Work messages use localized directive types, which the SDK grammar limits to ASCII.
// Match their extent here and let the SDK decode the label and ID, including quoted values.
const quoted = String.raw`"(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[\da-fA-F]{4})){1,1024}"`;
const localized = String.raw`:([\p{L}\p{N}_-]{1,64})(\[[^\]\n]{1,1024}\](?:\{name=[^}\n]{1,1024}\})?|\{label=${quoted}(?: name=${quoted})?\})`;
const name = String.raw`[\p{L}\p{N}_-]+(?:\.[\p{L}\p{N}_-]+)*`;
const shorthand = String.raw`(?<!\S)(?:@(${name})(?::(\S+))?|\/(${name})(?:::(\S+))?|#(${name}))(?![\p{L}\p{N}_/-]|\.[\p{L}\p{N}])`;
const workTokens = new RegExp(`${localized}|${shorthand}`, 'gu');

function parseWorkText(text: string, atStart: boolean): DirectiveSegment[] {
  const segments: DirectiveSegment[] = [];
  let end = 0;
  for (const match of text.matchAll(workTokens)) {
    const [raw, localizedType, body, mention, mentionId, command, commandId, reference] = match;
    if (!localizedType && match.index === 0 && !atStart) continue;
    if (match.index > end) segments.push({ kind: 'text', text: text.slice(end, match.index) });
    if (localizedType) {
      const directive = defaultDirectiveFormatter.parse(':work' + body)[0];
      segments.push(directive?.kind === 'mention' ? { ...directive, type: localizedType } : { kind: 'text', text: raw });
    } else {
      const id = reference ?? commandId ?? command ?? mentionId ?? mention!;
      const type = reference ? 'reference' : command ? (commandId ? command : 'command') : (mentionId ? mention! : 'mention');
      segments.push({ kind: 'mention', type, id, label: id });
    }
    end = match.index + raw.length;
  }
  if (end < text.length) segments.push({ kind: 'text', text: text.slice(end) });
  return segments;
}

export const workDirectiveFormatter: DirectiveFormatter = {
  serialize: item => item.type === 'command' ? '/' + item.id : defaultDirectiveFormatter.serialize(item),
  parse: text => defaultDirectiveFormatter.parse(text).flatMap((segment, i) =>
    segment.kind === 'text' ? parseWorkText(segment.text, i === 0) : [segment]),
};

const directiveKinds = {
  mention: { icon: UserRound, title: '提及' },
  agent: { icon: Bot, title: '助手' },
  command: { icon: Terminal, title: '命令' },
  plugin: { icon: Terminal, title: '插件' },
  reference: { icon: FileText, title: '引用' },
};

export const DirectiveText = createDirectiveText(workDirectiveFormatter, {
  renderDirective(directive, { renderPopover }) {
    const kind = Object.hasOwn(directiveKinds, directive.type)
      ? directiveKinds[directive.type as keyof typeof directiveKinds]
      : { icon: Bot, title: directive.type };
    const { icon: Icon, title } = kind;
    const label = directive.label.replace(/^[@/#](?=.)/, '');

    return (
      <Popover>
        <PopoverTrigger
          type="button"
          data-slot="directive-text-trigger"
          data-directive-type={directive.type}
          data-directive-id={directive.id}
          className="inline cursor-pointer whitespace-normal rounded-sm text-inherit underline decoration-current/40 underline-offset-2 hover:decoration-current data-[popup-open]:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          <Icon aria-hidden="true" className="me-1 inline-block size-[0.9em] align-[-0.1em] opacity-75" />
          {label}
        </PopoverTrigger>
        <PopoverContent aria-label={label} align="start" className="w-max max-w-[min(18rem,calc(100vw-2rem))] break-words text-sm">
          <div className="flex items-center gap-2 font-medium">
            <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            {label}
          </div>
          <div className="mt-1 text-muted-foreground">{renderPopover?.(directive) ?? title}</div>
        </PopoverContent>
      </Popover>
    );
  },
});
