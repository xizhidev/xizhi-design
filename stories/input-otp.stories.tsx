import type { Meta, StoryObj } from '@storybook/react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../src/index.js";

function Example() {
  return (
    <InputOTP maxLength={4} aria-label="验证码"><InputOTPGroup>{[0, 1, 2, 3].map((index) => <InputOTPSlot key={index} index={index} />)}</InputOTPGroup></InputOTP>
  );
}

export default {
  id: 'ui-input-otp',
  title: '基础组件/InputOTP',
  component: InputOTP,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
