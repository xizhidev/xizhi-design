import type { Meta, StoryObj } from '@storybook/react';
import { Questionnaire, QuestionnaireItem, QuestionnaireTitle, QuestionnaireInput } from "../src/components/questionnaire.js";

function Example() {
  return (
    <Questionnaire><QuestionnaireItem name="feedback"><QuestionnaireTitle>你希望改进什么？</QuestionnaireTitle><QuestionnaireInput placeholder="填写建议" /></QuestionnaireItem></Questionnaire>
  );
}

export default {
  id: 'ui-questionnaire',
  title: '基础组件/Questionnaire',
  component: Questionnaire,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
