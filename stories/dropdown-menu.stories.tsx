import { Clock, ListOrdered, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src/components/button.js';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../src/components/dropdown-menu.js';

const meta = {
  id: 'ui-dropdownmenu', title: '基础组件/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '集中展示操作。可通过 `DropdownMenuTrigger` 的 `render` 参数指定触发元素。',
      },
    },
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  name: '基础用法',
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>打开菜单</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>编辑</DropdownMenuItem>
        <DropdownMenuItem>复制</DropdownMenuItem>
        <DropdownMenuItem>归档</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const MenuBar: Story = {
  name: '菜单栏',
  render: () => (
    <DropdownMenu.Bar aria-label="项目菜单">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>文件</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>新建项目</DropdownMenuItem>
          <DropdownMenuItem>打开项目</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>编辑</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>复制</DropdownMenuItem>
          <DropdownMenuItem>粘贴</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </DropdownMenu.Bar>
  ),
};

const queryModes = ['地名地址查询', '道路实体查询', '历史地名搜索'];
const fileTypes = ['全部', '文档', '表格', '图片', '视频'];
const sortOrders = ['按时间排序', '按大小排序'];
const sortIcons = { '按时间排序': Clock, '按大小排序': ListOrdered };

function SingleChoiceMenu({ label, options, appearance, icons }: {
  label: string;
  options: string[];
  appearance?: React.ComponentProps<typeof DropdownMenuContent>['appearance'];
  icons?: Record<string, LucideIcon>;
}) {
  const [value, setValue] = useState(options[0]);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />} aria-label={label}>
        {value}
      </DropdownMenuTrigger>
      <DropdownMenuContent appearance={appearance}>
        <DropdownMenuRadioGroup value={value} onValueChange={setValue}>
          {options.map((option) => {
            const Icon = icons?.[option];
            return (
              <DropdownMenuRadioItem key={option} value={option}>
                {Icon && <Icon aria-hidden="true" />}
                {option}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SearchFiltersExample() {
  const [checked, setChecked] = useState<string[]>([queryModes[0]]);
  return (
    <div className="flex flex-wrap gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>查询范围（{checked.length}）</DropdownMenuTrigger>
        <DropdownMenuContent>
          {queryModes.map((mode) => (
            <DropdownMenuCheckboxItem key={mode} checked={checked.includes(mode)} onCheckedChange={(enabled) =>
              setChecked((current) => enabled ? [...current, mode] : current.filter((item) => item !== mode))
            }>
              {mode}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <SingleChoiceMenu label="文件类型" options={fileTypes} />
      <SingleChoiceMenu label="排序方式" options={sortOrders} />
    </div>
  );
}

export const SearchFilters: Story = {
  name: '检索筛选与排序',
  render: () => <SearchFiltersExample />,
};

export const Filled: Story = {
  name: '实底选中菜单',
  render: () => <SingleChoiceMenu label="排序方式" options={sortOrders} appearance="filled" icons={sortIcons} />,
  parameters: {
    docs: {
      source: {
        code: `import { Clock, ListOrdered } from 'lucide-react';

<DropdownMenuContent appearance="filled">
  <DropdownMenuRadioGroup value={value} onValueChange={setValue}>
    <DropdownMenuRadioItem value="recent">
      <Clock aria-hidden="true" /> 按时间排序
    </DropdownMenuRadioItem>
    <DropdownMenuRadioItem value="size">
      <ListOrdered aria-hidden="true" /> 按大小排序
    </DropdownMenuRadioItem>
  </DropdownMenuRadioGroup>
</DropdownMenuContent>`,
      },
    },
  },
};
