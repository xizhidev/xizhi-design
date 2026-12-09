# InputOTP · 验证码输入

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

按字符位置展示验证码输入。

**关键 API**　maxLength 指定长度，InputOTPSlot 的 index 从 0 开始。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@xizhidev/design";

export function Example() {
  return (
    <InputOTP maxLength={4} aria-label="验证码"><InputOTPGroup>{[0, 1, 2, 3].map((index) => <InputOTPSlot key={index} index={index} />)}</InputOTPGroup></InputOTP>
  );
}
```

[Storybook · ui-input-otp](http://localhost:6007/?path=/docs/ui-input-otp--docs)
