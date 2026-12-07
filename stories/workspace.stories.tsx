import { useState, type FormEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Input } from '../src/index.js';
import './workspace.css';

function ProjectForm() {
  const [saved, setSaved] = useState('');
  const [invalid, setInvalid] = useState(false);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get('project') ?? '').trim();
    setInvalid(!name);
    setSaved(name);
  }

  return (
    <main className="demo">
      <header>
        <h1>Xizhi Design</h1>
        <p>用于个人项目的 React 组件。</p>
      </header>
      <form className="demo-form" onSubmit={save} onReset={() => { setSaved(''); setInvalid(false); }}>
        <h2>新建项目</h2>
        <label htmlFor="project-name">项目名称</label>
        <Input
          id="project-name"
          aria-describedby="project-hint"
          name="project"
          placeholder="例如：读书清单"
          aria-invalid={invalid || undefined}
          onChange={() => { setInvalid(false); setSaved(''); }}
        />
        <p id="project-hint">{invalid ? '请输入项目名称。' : '名称会显示在项目列表中。'}</p>
        <div className="demo-actions">
          <Button type="submit">创建项目</Button>
          <Button type="reset" variant="outline">重置</Button>
        </div>
        <div role="status">{saved && `已创建「${saved}」。`}</div>
      </form>
    </main>
  );
}

const meta = { title: '开始使用/组件预览', component: ProjectForm } satisfies Meta<typeof ProjectForm>;
export default meta;
export const Preview: StoryObj<typeof meta> = { name: '新建项目' };
