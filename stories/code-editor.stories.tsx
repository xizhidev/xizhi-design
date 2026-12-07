import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { CodeEditor, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, type CodeEditorLanguage } from '../src/index.js';

const samples = {
  json: '{\n  "name": "city-guide",\n  "enabled": true,\n  "limit": 3\n}',
  yaml: 'name: city-guide\nenabled: true\nlimit: 3',
  javascript: 'const cities = ["上海", "北京"];\ncities.map((city) => city.length);',
  typescript: 'type City = { name: string };\nconst city: City = { name: "上海" };',
  python: 'def greet(name: str):\n    return f"你好，{name}"',
  bash: '#!/usr/bin/env bash\nprintf "你好，%s\\n" "上海"',
  text: '普通文本',
} satisfies Record<CodeEditorLanguage, string>;

const languages = Object.keys(samples) as CodeEditorLanguage[];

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
    <div className="grid w-[min(42rem,calc(100vw-5rem))] min-w-0 gap-2">
      <div className="flex items-center gap-2 text-sm">
        <span>语言</span>
        <Select<CodeEditorLanguage> value={language} onValueChange={(next) => { if (next) setLanguage(next); }}>
          <SelectTrigger aria-label="语言" className="min-w-28"><SelectValue /></SelectTrigger>
          <SelectContent>
            {languages.map((name) => <SelectItem key={name} value={name}>{name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <CodeEditor
        aria-label="代码"
        language={language}
        rows={12}
        value={drafts[language]}
        onValueChange={(value) => setDrafts((current) => ({ ...current, [language]: value }))}
      />
    </div>
  );
}

export const Preview: StoryObj = {
  name: '代码编辑与语言切换',
  render: () => <EditorPreview />,
};
