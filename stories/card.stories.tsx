import type { Meta, StoryObj } from '@storybook/react';
import { ChevronRight, Eye, Heart, Notebook, Trash2 } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Switch } from '../src/index.js';
import { FileBox } from 'lucide-react';

export default {
  id: 'ui-card',
  title: '基础组件/Card',
  component: Card,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof Card>;

type Story = StoryObj<typeof Card>;

export const Skill: Story = {
  name: '技能卡片',
  render: () => (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-3">
      {(['highlight', 'surface'] as const).map((variant, index) => (
        <Card key={variant} variant={variant}>
          <CardHeader>
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-md bg-secondary font-semibold text-primary">Q</span>
            <CardTitle>地理分析技能</CardTitle>
            <Switch
              className="ml-auto"
              variant="gradient"
              defaultChecked={index === 0}
              aria-label={index === 0 ? '启用推荐技能' : '启用其他技能'}
            />
          </CardHeader>
          <CardContent className="space-y-2">
            <CardDescription>用自然语言完成图层编辑和空间运算。</CardDescription>
            <Badge variant="subtle">空间分析</Badge>
          </CardContent>
          <CardFooter className="text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Eye size={14} aria-hidden="true" /> 浏览 1 千次</span>
            <span className="inline-flex items-center gap-1"><Heart size={14} aria-hidden="true" /> 收藏 3 次</span>
            <Button className="ml-auto" variant="destructive" size="icon-xs" aria-label="移除技能"><Trash2 /></Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
};

export const Resources: Story = {
  name: '资料库入口',
  render: () => (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-3 bg-secondary p-3 rounded-lg">
      <Card variant="surface">
        <CardHeader>
          <FileBox aria-hidden="true" size={36} />
          <div><CardTitle>上传资料</CardTitle><CardDescription>管理文件资源</CardDescription></div>
          <ChevronRight className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
        </CardHeader>
      </Card>
      <Card variant="surface">
        <CardHeader>
          <FileBox aria-hidden="true" size={36} />
          <div><CardTitle>工作产物</CardTitle><CardDescription>查看任务成果</CardDescription></div>
          <ChevronRight className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
        </CardHeader>
      </Card>
      <Card variant="surface">
        <CardHeader>
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><Notebook size={24} aria-hidden="true" /></span>
          <div><CardTitle>我的笔记</CardTitle><CardDescription>记录灵感与思考</CardDescription></div>
          <ChevronRight className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
        </CardHeader>
      </Card>
    </div>
  ),
};

export const WithTitle: Story = {
  name: '基础卡片',
  args: { title: '工作区', children: <CardDescription>查看工作区中的项目与资料。</CardDescription> },
};
