'use client';

import { useId, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

type CellValue = string | number | boolean | null;
type Cell = { row: number; column: number };

function columnLabel(index: number) {
  let label = '';
  for (let value = index + 1; value > 0; value = Math.floor((value - 1) / 26)) {
    label = String.fromCharCode(65 + (value - 1) % 26) + label;
  }
  return label;
}

function address(cell: Cell) {
  return `${columnLabel(cell.column)}${cell.row + 1}`;
}

export function WorksheetGrid({ name, columns, rows }: {
  name: string;
  columns: readonly string[];
  rows: readonly (readonly CellValue[])[];
}) {
  const grid = useRef<HTMLDivElement>(null);
  const id = useId();
  const [anchor, setAnchor] = useState<Cell>({ row: 0, column: 0 });
  const [cursor, setCursor] = useState<Cell>(anchor);
  const [status, setStatus] = useState<'copied' | 'manual'>();
  const values = [columns, ...rows];
  const columnCount = rows.reduce((count, row) => Math.max(count, row.length), columns.length);
  if (!columnCount) return <p>工作表为空。</p>;

  const active = {
    row: Math.min(cursor.row, values.length - 1),
    column: Math.min(cursor.column, columnCount - 1),
  };
  const top = Math.min(anchor.row, active.row, values.length - 1);
  const bottom = Math.min(Math.max(anchor.row, active.row), values.length - 1);
  const left = Math.min(anchor.column, active.column, columnCount - 1);
  const right = Math.min(Math.max(anchor.column, active.column), columnCount - 1);
  const cellId = (cell: Cell) => `${id}-${cell.row}-${cell.column}`;
  const display = (value: CellValue | undefined) => String(value ?? '');
  const toTsv = () => values.slice(top, bottom + 1).map((row) =>
    Array.from({ length: right - left + 1 }, (_, index) => {
      const value = display(row[left + index]);
      return /["\t\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
    }).join('\t'),
  ).join('\n');

  function select(cell: Cell, extend: boolean) {
    if (!extend) setAnchor(cell);
    setCursor(cell);
    setStatus(undefined);
  }

  const gridStyle = { gridTemplateColumns: `2.75rem repeat(${columnCount}, minmax(8rem, 1fr))` };

  return (
    <div className="yd-worksheet">
      <div className="yd-worksheet-formula">
        <span aria-label="当前选区">{address({ row: top, column: left })}{(top !== bottom || left !== right) && `:${address({ row: bottom, column: right })}`}</span>
        <span aria-label="单元格内容">{display(values[active.row][active.column]) || ' '}</span>
        <button type="button" aria-label="复制选区" title="复制选区" onClick={async () => {
          const text = toTsv();
          try {
            await navigator.clipboard.writeText(text);
            setStatus('copied');
          } catch {
            const element = grid.current;
            element?.focus({ preventScroll: true });
            // Some embedded previews deny the Clipboard API but allow a user-initiated copy event.
            try {
              if (element?.ownerDocument.execCommand?.('copy')) return;
            } catch {
              // The browser may also block copy commands inside an iframe.
            }
            setStatus('manual');
          }
        }}>{status === 'copied' ? <Check size={15} /> : <Copy size={15} />}</button>
      </div>
      <div ref={grid} className="yd-artifact-sheet yd-worksheet-grid" tabIndex={0} role="grid" aria-label={name}
        aria-readonly="true" aria-multiselectable="true" aria-rowcount={values.length + 1} aria-colcount={columnCount + 1}
        aria-activedescendant={cellId(active)}
        onCopy={(event) => {
          event.preventDefault();
          event.clipboardData.setData('text/plain', toTsv());
          setStatus('copied');
        }}
        onKeyDown={(event) => {
          if (event.metaKey || event.ctrlKey || event.altKey) return;
          const moves: Record<string, Cell> = {
            ArrowUp: { row: active.row - 1, column: active.column },
            ArrowDown: { row: active.row + 1, column: active.column },
            ArrowLeft: { row: active.row, column: active.column - 1 },
            ArrowRight: { row: active.row, column: active.column + 1 },
            Home: { row: active.row, column: 0 },
            End: { row: active.row, column: columnCount - 1 },
          };
          if (!Object.hasOwn(moves, event.key)) return;
          event.preventDefault();
          const move = moves[event.key];
          const next = {
            row: Math.min(Math.max(0, move.row), values.length - 1),
            column: Math.min(Math.max(0, move.column), columnCount - 1),
          };
          select(next, event.shiftKey);
          grid.current?.ownerDocument.getElementById(cellId(next))?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }}>
        <div role="row" className="yd-worksheet-row yd-worksheet-columns" style={gridStyle}>
          <span role="columnheader" aria-label="行号" />
          {Array.from({ length: columnCount }, (_, column) => <span key={column} role="columnheader">{columnLabel(column)}</span>)}
        </div>
        {values.map((row, rowIndex) => (
          <div key={rowIndex} role="row" className="yd-worksheet-row" style={gridStyle}>
            <span role="rowheader">{rowIndex + 1}</span>
            {Array.from({ length: columnCount }, (_, column) => {
              const cell = { row: rowIndex, column };
              return (
                <span key={column} id={cellId(cell)} role="gridcell"
                  aria-selected={rowIndex >= top && rowIndex <= bottom && column >= left && column <= right}
                  data-active={rowIndex === active.row && column === active.column || undefined}
                  title={display(row[column])}
                  onPointerDown={(event) => {
                    if (event.button !== 0) return;
                    grid.current?.focus({ preventScroll: true });
                    select(cell, event.shiftKey);
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse' && event.buttons === 1 && grid.current === grid.current?.ownerDocument.activeElement) select(cell, true);
                  }}
                  onClick={(event) => { if (event.detail === 0) select(cell, event.shiftKey); }}>
                  {display(row[column])}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className="yd-worksheet-copy-feedback" role="status">
        {status === 'copied' && '选区已复制'}
        {status === 'manual' && '浏览器限制了自动复制。请复制下方已选中的内容。'}
      </div>
      {status === 'manual' && (
        <textarea className="yd-worksheet-copy-text" aria-label="选区内容" readOnly value={toTsv()}
          ref={(element) => { element?.focus({ preventScroll: true }); element?.select(); }} />
      )}
    </div>
  );
}
