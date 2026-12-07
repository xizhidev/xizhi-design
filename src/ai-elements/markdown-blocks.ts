export interface MarkdownBlock {
  readonly start: number;
  readonly raw: string;
  readonly closed: boolean;
  readonly hash: number;
}

const fenceStart = /^ {0,3}(\x60{3,}(?!\x60)[^\x60]*$|~{3,}.*$|\x24{2,}[^$]*$)/;
const listStart = /^ {0,3}(?:[-+*]|\d{1,9}[.)])(?:[ \t]|$)/;
const quoteStart = /^ {0,3}>/;
const definitionOrHtml = /^[ \t]*(?:>[ \t]*|(?:[-+*]|\d{1,9}[.)])[ \t]+)*(?:\[(?:\\.|[^\]])+\]:|<(?:[!/?]|[a-z][\w-]*(?:[\s/>]|$)))/i;
const atxHeading = /^ {0,3}#{1,6}(?:[ \t]|$)/;

export function markdownHash(raw: string) {
  let hash = 2166136261;
  for (let index = 0; index < raw.length; index++) {
    hash = Math.imul(hash ^ raw.charCodeAt(index), 16777619);
  }
  return hash >>> 0;
}

/** Scan original lines. Ambiguous containers stay together until a safe boundary. */
export function scanMarkdownBlocks(text: string, settled: boolean): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  let start = 0;
  let end = 0;
  let blank = false;
  let list = false;
  let quote = false;
  let singleHeading = false;
  let fenceEnd: RegExp | undefined;
  let documentScope = false;

  function push(to: number, closed: boolean) {
    const raw = text.slice(start, to);
    if (raw.trim()) blocks.push({ start, raw, closed, hash: closed ? markdownHash(raw) : 0 });
    start = to;
    blank = list = quote = singleHeading = false;
  }

  for (const match of text.matchAll(/[^\r\n]*(?:\r\n|\n|\r|$)/g)) {
    const fullLine = match[0];
    if (!fullLine) break;
    const from = match.index;
    end = from + fullLine.length;
    const line = fullLine.replace(/(?:\r\n|\n|\r)$/, '');
    const ended = line !== fullLine;

    if (fenceEnd) {
      if (fenceEnd.test(line) && (ended || settled)) {
        fenceEnd = undefined;
        push(end, true);
      }
      continue;
    }

    if (!line.trim()) {
      blank = true;
      continue;
    }

    if (definitionOrHtml.test(line)) documentScope = true;
    const isList = listStart.test(line);
    const isQuote = quoteStart.test(line);
    const isIndented = /^(?: {4}| {0,3}\t)/.test(line);
    const opening = fenceStart.exec(line);
    const canSplit = !isIndented && !(list && (isList || /^[ \t]/.test(line))) && !(quote && isQuote);
    if ((blank && canSplit) || singleHeading || (opening && !list && !quote)) push(from, true);

    if (opening && !list && !quote && !isIndented) {
      const marker = opening[1].match(/^[\x60~$]+/)![0];
      const character = marker[0] === '$' ? '\\$' : marker[0];
      fenceEnd = new RegExp('^ {0,3}' + character + '{' + marker.length + ',}[ \\t]*$');
      continue;
    }

    // A second line can turn a paragraph into a setext heading or table.
    singleHeading = from === start && atxHeading.test(line);
    list ||= isList;
    quote ||= isQuote;
  }

  push(end, settled && !fenceEnd);
  if (documentScope && blocks.length > 1) {
    const closed = settled && blocks.at(-1)!.closed;
    return [{ start: 0, raw: text, closed, hash: closed ? markdownHash(text) : 0 }];
  }
  return blocks;
}
