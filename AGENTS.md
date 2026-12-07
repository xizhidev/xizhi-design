# Xizhi Design 维护说明

- 基础组件位于 `src/components/`，会话组件位于 `src/ai-elements/`。公共入口分别为 `src/index.ts`、`src/ai-elements/index.ts`，子路径以 `package.json` 的 `exports` 为准。
- 修改公共组件时同步更新中文 Storybook 用法、交互示例和 `src/docs/components.ts` 或它引用的文档。文档 ID 与 Storybook 页面保持一致。
- 修改文档注册表后运行 `bun run generate:skills`，再运行 `bun run check:skills`。生成的组件索引和单页随源码一同提交。
- 组件和主题继续使用 `src/tokens.css` 中的语义令牌。预览要覆盖适用的浅色、深色、键盘和交互状态。
- 在 `CHANGELOG.md` 的「本次变更」记录用户可见变化。提交前运行 `bun run typecheck` 和相关测试，文档或预览变更运行 `bun run build-storybook`。
