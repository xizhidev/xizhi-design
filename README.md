# Xizhi Design

个人项目使用的 React 组件库。目前提供按钮和带标签的输入框。

## 本地预览

```sh
bun install
bun run storybook
```

访问 http://localhost:6007，打开「开始使用 / 组件预览」。静态构建使用 `bun run build-storybook`。

## 使用

```tsx
import { Button, Input } from '@xizhi/design';
import '@xizhi/design/styles.css';
```

组件通过 `--xd-action`、`--xd-surface` 等 CSS 变量提供样式覆盖入口。
