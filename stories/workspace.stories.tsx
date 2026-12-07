import { useState, type FormEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Input } from '../src';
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
        <Input
          label="项目名称"
          name="project"
          placeholder="例如：读书清单"
          aria-invalid={invalid || undefined}
          hint={invalid ? '请输入项目名称。' : '名称会显示在项目列表中。'}
          onChange={() => { setInvalid(false); setSaved(''); }}
        />
        <div className="demo-actions">
          <Button type="submit">创建项目</Button>
          <Button type="reset" variant="secondary">重置</Button>
        </div>
        <div role="status">{saved && `已创建「${saved}」。`}</div>
      </form>
    </main>
  );
}

const meta = { title: '开始使用/组件预览', component: ProjectForm } satisfies Meta<typeof ProjectForm>;
export default meta;
export const Preview: StoryObj<typeof meta> = { name: '新建项目' };
