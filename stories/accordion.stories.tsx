import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent, Button } from "../src/index.js";

function Example() {
  return (
    <Accordion className="w-full max-w-sm">
      <AccordionItem value="details">
        <AccordionTrigger>项目详情</AccordionTrigger>
        <AccordionContent>这里是项目说明。</AccordionContent>
      </AccordionItem>
      <AccordionItem value="permissions">
        <AccordionTrigger>项目权限</AccordionTrigger>
        <AccordionContent>工作区成员可以查看项目。</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export default {
  id: 'ui-accordion',
  title: '基础组件/Accordion',
  component: Accordion,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };

export const Single: StoryObj = {
  name: '单块内容展开',
  render: () => (
    <Accordion.Single>
      <Accordion.SingleTrigger render={<Button variant="outline" />}>查看详情</Accordion.SingleTrigger>
      <Accordion.SingleContent>这里是详细内容。</Accordion.SingleContent>
    </Accordion.Single>
  ),
};
