# Captcha · 图形验证码

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

支持图形字符、短信验证码和拼图滑块。短信登录可在服务端要求额外验证时打开滑块。

**关键 API**　challenge 传入服务端提供的图像或其他挑战内容。通过 onRefresh 请求新挑战，用 loading 和 error 显示请求状态。CaptchaSms 通过 onRequest 获取短信码，retryIn 显示重发等待。CaptchaSlider 接收原图尺寸和拼图片段，拖动后松手即触发 onConfirm，键盘调整后可按回车确认，回传原图坐标系的横向偏移。提交、过期和校验由宿主服务端负责。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Captcha } from "@xizhidev/design";

export function Example({ imageUrl, refresh }: { imageUrl: string; refresh: () => void }) {
  return <Captcha name="captcha" required
    challenge={<img src={imageUrl} alt="图形验证码" />}
    onRefresh={refresh}
  />;
}
```

[Storybook · ui-captcha](http://localhost:6007/?path=/docs/ui-captcha--docs)
