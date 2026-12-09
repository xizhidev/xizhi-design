# Xizhi Design

面向 React 应用的组件库，提供基础 UI、Agent 会话组件和动效。

[Storybook 组件文档](https://design.xizhi.dev) · [npm 包](https://www.npmjs.com/package/@xizhidev/design) · [更新日志](CHANGELOG.md)

## 快速上手

在 React 18 或 19 项目的根目录安装组件库。项目需要已安装匹配版本的 `react` 和 `react-dom`。

```sh
npm install @xizhidev/design
```

使用 Bun 或 pnpm 时也可以运行 `bun add @xizhidev/design` 或 `pnpm add @xizhidev/design`。如果默认 registry 是镜像且暂时查不到包，可以在项目的 `.npmrc` 加上 `@xizhidev:registry=https://registry.npmjs.org/`，再重新安装。

在应用入口导入一次全局样式，例如 Vite 项目的 `src/main.tsx`：

```tsx
import '@xizhidev/design/styles.css';
```

组件使用公开入口导入：

```tsx
import { Button } from '@xizhidev/design';
import { StreamingText, countStreamingTokens } from '@xizhidev/design/ai-elements';

const segments = [{ text: "正在处理请求…" }];

export function Example() {
  return (
    <section>
      <Button>开始</Button>
      <StreamingText segments={segments} count={countStreamingTokens(segments)} streaming={false} />
    </section>
  );
}
```

基础组件通过包根导入，Agent 会话组件通过 `@xizhidev/design/ai-elements` 导入。使用 Terminal 或 BlockNote 时，再分别导入 `@xizhidev/design/terminal.css` 或 `@xizhidev/design/blocknote.css`。要定制主题，可以在自己的样式表中覆盖 `--background`、`--foreground`、`--primary` 等语义变量。

## 本地开发

克隆仓库后，用 Bun 1.3.14 安装锁定的依赖并启动 Storybook：

```sh
bun install --frozen-lockfile
bun run storybook
```

在浏览器打开 `http://localhost:6007`。运行 `bun run build-storybook` 可生成部署用的 `storybook-static/`。

## 贡献与发版

组件或公开接口有变化时，同步更新对应的 Storybook 示例，在 [CHANGELOG](CHANGELOG.md) 的「未发布」下说明使用者能看到的变化。含「未发布」条目的改动进入 `main` 后，GitHub Actions 自动升一个 patch、归档变更日志并通过 npm Trusted Publishing 发布，成功后创建对应的 `v*` tag。「未发布」为空时跳过自动发包。Storybook 继续由 Vercel 部署。

指定版本时，先让 `main` 上的 `package.json` 和 changelog 包含该版本，再推送指向该提交的匹配 tag，例如 `v0.2.0`。如果自动发布中断，可以在 GitHub Actions 重新运行发布 workflow，或在 `main` 手动运行 **Publish npm package**，继续处理未完成的版本。回滚默认安装版本时，由 npm 管理员把 `latest` 指向上一个已发布版本。

发布前运行：

```sh
bun run typecheck
bun test
bun run check:skills
bun run build
npm pack --dry-run --ignore-scripts
```

## 许可证

[MIT](LICENSE)。第三方许可随包保留。
