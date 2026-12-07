'use client';

import { defaultDirectiveFormatter, type DirectiveFormatter, type DirectiveSegment } from '@assistant-ui/react';
import { AtSign, Bot, Slash } from 'lucide-react';
import { createDirectiveText } from './directive-text-base.js';

// Older Work messages use localized directive types, which the SDK grammar limits to ASCII.
// Match their extent here and let the SDK decode the label and ID, including quoted values.
const quoted = String.raw`"(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[\da-fA-F]{4})){1,1024}"`;
const localized = String.raw`:([\p{L}\p{N}_-]{1,64})(\[[^\]\n]{1,1024}\](?:\{name=[^}\n]{1,1024}\})?|\{label=${quoted}(?: name=${quoted})?\})`;
const shorthand = String.raw`(?<!\S)(?:@([a-zA-Z][\w.-]*)(?::(\S+))?|\/([\p{L}\p{N}_-]+)(?:::(\S+))?(?![\p{L}\p{N}_/-]|\.[\p{L}\p{N}]))`;
const workTokens = new RegExp(`${localized}|${shorthand}`, 'gu');

function parseWorkText(text: string, atStart: boolean): DirectiveSegment[] {
  const segments: DirectiveSegment[] = [];
  let end = 0;
  for (const match of text.matchAll(workTokens)) {
    const [raw, localizedType, body, mention, mentionId, command, commandId] = match;
    if (!localizedType && match.index === 0 && !atStart) continue;
    if (match.index > end) segments.push({ kind: 'text', text: text.slice(end, match.index) });
    if (localizedType) {
      const directive = defaultDirectiveFormatter.parse(':work' + body)[0];
      segments.push(directive?.kind === 'mention' ? { ...directive, type: localizedType } : { kind: 'text', text: raw });
    } else {
      const id = commandId ?? command ?? mentionId ?? mention!;
      const type = command ? (commandId ? command : 'command') : (mentionId ? mention! : 'mention');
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

export const DirectiveText = createDirectiveText(workDirectiveFormatter, {
  iconMap: { mention: AtSign, agent: Bot, command: Slash, plugin: Slash },
  fallbackIcon: Bot,
});
