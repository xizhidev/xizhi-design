# Xizhi Design

个人项目使用的 React 组件库，提供基础组件、AI Element 和动效。

## 本地预览

```sh
bun install
bun run storybook
```

访问 http://localhost:6007，从「开始使用 / 快速上手」进入。侧栏提供独立的组件示例与文档。运行 `bun run build-storybook` 生成静态站点。

## 使用

```tsx
import { Button } from '@xizhidev/design';
import { StreamingText } from '@xizhidev/design/ai-elements';
import '@xizhidev/design/styles.css';
```

可在应用根节点覆盖 `--background`、`--foreground`、`--primary` 等语义变量。

## 构建

```sh
bun run typecheck
bun run build
npm pack --dry-run --ignore-scripts
```
