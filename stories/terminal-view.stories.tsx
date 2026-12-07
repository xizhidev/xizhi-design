import { useCallback, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { TerminalView } from '../src/components/terminal-view.js';
import '../src/terminal.css';

const prompt = '\x1b[32mdemo\x1b[0m $ ';
const initialOutput = '\x1b[1m终端预览\x1b[0m\r\n输入 help 或 clear，按 Enter。\r\n\r\n' + prompt;

function Interactive() {
  const output = useRef<((data: string) => void) | null>(null);
  const command = useRef('');
  const [size, setSize] = useState<{ cols: number; rows: number }>();
  const subscribeOutput = useCallback((write: (data: string) => void) => {
    output.current = write;
    return () => { output.current = null; };
  }, []);

  function handleData(data: string) {
    const write = output.current;
    if (!write) return;
    for (const character of data) {
      if (character === '\r') {
        const input = command.current.trim();
        command.current = '';
        if (input === 'clear') {
          write('\x1b[2J\x1b[H' + prompt);
        } else {
          const result = input === 'help' ? '可用命令：help、clear' : input ? `输入：${input}` : '';
          write('\r\n' + (result ? result + '\r\n' : '') + prompt);
        }
      } else if (character === '\x7f' && command.current) {
        command.current = command.current.slice(0, -1);
        write('\b \b');
      } else if (/^[ -~]$/.test(character) && !data.startsWith('\x1b')) {
        command.current += character;
        write(character);
      }
    }
  }

  return (
    <div className="w-full max-w-3xl">
      <div className="h-72 min-h-40 min-w-48 resize overflow-hidden rounded-md border p-2" style={{ background: 'var(--terminal-bg)' }}>
        <TerminalView
          aria-label="示例终端"
          initialOutput={initialOutput}
          subscribeOutput={subscribeOutput}
          onData={handleData}
          onResize={setSize}
        />
      </div>
      {size && <p className="mt-2 text-sm text-muted-foreground">{size.cols} 列 × {size.rows} 行</p>}
    </div>
  );
}

export default {
  id: 'ui-terminal-view',
  title: '基础组件/TerminalView',
  component: TerminalView,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof TerminalView>;

export const Preview: StoryObj<typeof TerminalView> = { name: '交互预览', render: Interactive };
