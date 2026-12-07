import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { CodeEditor, type CodeEditorLanguage } from '../src/index.js';

const samples = {
  json: '{\n  "name": "city-guide",\n  "enabled": true,\n  "limit": 3\n}',
  yaml: 'name: city-guide\nenabled: true\nlimit: 3',
  javascript: 'const cities = ["上海", "北京"];\ncities.map((city) => city.length);',
  typescript: 'type City = { name: string };\nconst city: City = { name: "上海" };',
  python: 'def greet(name: str):\n    return f"你好，{name}"',
  bash: '#!/usr/bin/env bash\nprintf "你好，%s\\n" "上海"',
  text: '普通文本',
} satisfies Record<CodeEditorLanguage, string>;

const meta = {
  id: 'ui-code-editor',
  title: '基础组件/CodeEditor',
  component: CodeEditor,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof CodeEditor>;

export default meta;

function EditorPreview() {
  const [language, setLanguage] = useState<CodeEditorLanguage>('json');
  const [drafts, setDrafts] = useState(samples);

  return (
    <div className="grid gap-2">
      <label className="flex items-center gap-2 text-sm">
        语言
        <select
          className="rounded-md border border-input bg-background px-2 py-1 text-foreground"
          value={language}
          onChange={(event) => setLanguage(event.currentTarget.value as CodeEditorLanguage)}
        >
          {Object.keys(samples).map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <CodeEditor
        aria-label="代码"
        language={language}
        rows={6}
        value={drafts[language]}
        onValueChange={(value) => setDrafts((current) => ({ ...current, [language]: value }))}
      />
    </div>
  );
}

export const Preview: StoryObj = {
  name: '语法高亮与语言切换',
  render: () => <EditorPreview />,
};
