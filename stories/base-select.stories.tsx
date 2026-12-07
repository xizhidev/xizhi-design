import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../src/index.js';

function Example() {
  return (
    <Select defaultValue="zh" items={[{ value: 'zh', label: '中文' }, { value: 'en', label: '英语' }]}>
      <SelectTrigger aria-label="语言"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="zh">中文</SelectItem>
        <SelectItem value="en">英语</SelectItem>
      </SelectContent>
    </Select>
  );
}

export default {
  id: 'ui-select',
  title: '基础组件/Select',
  component: Select,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };

export const Native: StoryObj = {
  name: '原生选择',
  render: () => (
    <Select.Native aria-label="语言" defaultValue="zh">
      <Select.Option value="zh">中文</Select.Option>
      <Select.Option value="en">英语</Select.Option>
    </Select.Native>
  ),
};

export const Search: StoryObj = {
  name: '搜索选项',
  render: () => (
    <Select.Search openOnInputClick items={["北京", "上海", "广州"]}>
      <Select.SearchInput placeholder="选择城市" aria-label="城市" />
      <Select.SearchContent>
        <Select.SearchEmpty>没有结果</Select.SearchEmpty>
        <Select.SearchList>
          {(city: string) => <Select.SearchItem key={city} value={city}>{city}
        </Select.SearchItem>}</Select.SearchList>
      </Select.SearchContent>
    </Select.Search>
  ),
};

export const Borderless: StoryObj = {
  name: '无边框',
  render: () => (
    <Select defaultValue="recent" items={[{ value: 'recent', label: '最近更新' }, { value: 'name', label: '按名称' }]}>
      <SelectTrigger variant="borderless" aria-label="排序方式"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="recent">最近更新</SelectItem>
        <SelectItem value="name">按名称</SelectItem>
      </SelectContent>
    </Select>
  ),
};

const options = [{ value: 'desktop', label: '桌面' }, { value: 'web', label: '网页' }];

function MultiSelectExample() {
  const [values, setValues] = useState<string[]>([]);
  return <Select.Multi values={values} onValuesChange={setValues} options={options} placeholder="选择平台" />;
}

export const MultiSelect: StoryObj = { name: '多选与已选数量', render: MultiSelectExample };
