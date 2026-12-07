import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button, Captcha, CaptchaSlider, CaptchaSms, Dialog, DialogContent, DialogDescription, DialogTitle } from '../src/index.js';

const demoChallenges = ['K7M2', 'N4Q8', 'R6T3'];

function Example() {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const code = demoChallenges[index];

  return (
    <Captcha
      className="max-w-sm"
      name="captcha"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      placeholder="输入图中字符"
      challenge={<span className="font-mono text-lg tracking-[0.2em]">{code}</span>}
      onRefresh={() => {
        setIndex((current) => (current + 1) % demoChallenges.length);
        setValue('');
      }}
    />
  );
}

export default {
  id: 'ui-captcha',
  title: '基础组件/Captcha',
  component: Captcha,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof Captcha>;

export const Default: StoryObj = { name: '输入和刷新', render: Example };

export const States: StoryObj = {
  name: '加载与校验失败',
  render: () => (
    <div className="grid w-full max-w-sm gap-4">
      <Captcha loading challenge={null} onRefresh={() => {}} />
      <Captcha defaultValue="K7M3" challenge={<span className="font-mono">K7M2</span>}
        error="验证码不正确，请重新输入。" />
    </div>
  ),
};

function PuzzlePiece({ target = false }: { target?: boolean }) {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="block w-full">
      <path d="M2 12h13V8a7 7 0 0 1 14 0v4h13v12h-4a6 6 0 0 0 0 12h4v6H2z"
        fill={target ? 'rgb(0 0 0 / 28%)' : '#a7f3d0'}
        stroke={target ? 'rgb(255 255 255 / 55%)' : '#fff'} strokeWidth="2" />
    </svg>
  );
}

function LoginVerification() {
  const [open, setOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function requestCode() {
    setOffset(0);
    setError('');
    setOpen(true);
  }

  return (
    <div className="grid w-full max-w-sm gap-2">
      <CaptchaSms name="smsCode" maxLength={6} onRequest={requestCode} />
      {sent && <p role="status" className="text-sm text-muted-foreground">演示短信已发送。</p>}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>滑块验证</DialogTitle>
          <DialogDescription>完成拼图后获取短信验证码。</DialogDescription>
          <CaptchaSlider
            width={320} height={140} pieceWidth={44} pieceY={48}
            background={
              <div className="size-full bg-gradient-to-br from-sky-300 via-emerald-200 to-indigo-300">
                <div className="absolute w-[13.75%]" style={{ left: '62.5%', top: '34.3%' }}>
                  <PuzzlePiece target />
                </div>
              </div>
            }
            piece={<PuzzlePiece />}
            offset={offset}
            onOffsetChange={(value) => { setOffset(value); setError(''); }}
            onConfirm={(value) => {
              if (Math.abs(value - 200) > 8) {
                setError('拼图没有对齐，请重试。');
                return;
              }
              setSent(true);
              setOpen(false);
            }}
            error={error}
          />
          <Button type="button" variant="ghost" onClick={() => setOpen(false)}>取消</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export const SmsWithSlider: StoryObj = {
  name: '登录示例 · 短信验证码与拼图滑块',
  render: LoginVerification,
};

export const SmsCooldown: StoryObj = {
  name: '短信重发等待',
  render: () => <CaptchaSms className="max-w-sm" retryIn={30} onRequest={() => {}} />,
};
