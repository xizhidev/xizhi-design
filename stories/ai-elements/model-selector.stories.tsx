import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ModelSelector, type ModelOption, type ModelSelectorProps } from "../../src/ai-elements/index.js";

// Brand assets are sourced from the providers’ official sites.
const logos = {
  deepseek: new URL("./assets/deepseek.ico", import.meta.url).href,
  qwen: new URL("./assets/qwen.svg", import.meta.url).href,
  kimi: new URL("./assets/kimi.ico", import.meta.url).href,
  glm: new URL("./assets/glm.png", import.meta.url).href,
  doubao: new URL("./assets/doubao.png", import.meta.url).href,
  minimax: new URL("./assets/minimax.ico", import.meta.url).href,
  hunyuan: new URL("./assets/hunyuan.svg", import.meta.url).href,
  // Claude app icon published by Anthropic PBC on the App Store (6473753684).
  claude: new URL("./assets/claude.jpg", import.meta.url).href,
  openai: new URL("./assets/openai.svg", import.meta.url).href,
  gemini: new URL("./assets/gemini.png", import.meta.url).href,
  grok: new URL("./assets/grok.svg", import.meta.url).href,
  meta: new URL("./assets/meta.ico", import.meta.url).href,
  mistral: new URL("./assets/mistral.ico", import.meta.url).href,
};

function modelLogo(src: string) {
  return <img src={src} alt="" className="size-3.5 object-contain" />;
}

const models: ModelOption[] = [
  { id: "nova-flash", name: "示例快速模型", provider: "本地示例", description: "适用于日常问答" },
  { id: "nova-pro", name: "示例推理模型", provider: "本地示例", description: "适用于复杂任务", efforts: [
    { id: "low", name: "低" }, { id: "medium", name: "中" }, { id: "high", name: "高" },
  ] },
  { id: "deepseek", name: "DeepSeek", provider: "深度求索", icon: modelLogo(logos.deepseek) },
  { id: "qwen", name: "Qwen · 通义千问", provider: "阿里巴巴", icon: modelLogo(logos.qwen) },
  { id: "kimi", name: "Kimi", provider: "月之暗面", icon: modelLogo(logos.kimi) },
  { id: "glm", name: "GLM", provider: "智谱", icon: modelLogo(logos.glm) },
  { id: "doubao", name: "豆包", provider: "字节跳动", icon: modelLogo(logos.doubao) },
  { id: "minimax", name: "MiniMax", provider: "稀宇科技", icon: modelLogo(logos.minimax) },
  { id: "hunyuan", name: "混元", provider: "腾讯", icon: modelLogo(logos.hunyuan) },
  { id: "gpt", name: "GPT", provider: "OpenAI", icon: modelLogo(logos.openai) },
  { id: "claude", name: "Claude", provider: "Anthropic", icon: modelLogo(logos.claude) },
  { id: "gemini", name: "Gemini", provider: "Google", icon: modelLogo(logos.gemini) },
  { id: "grok", name: "Grok", provider: "xAI", icon: modelLogo(logos.grok) },
  { id: "llama", name: "Llama", provider: "Meta", icon: modelLogo(logos.meta) },
  { id: "mistral", name: "Mistral", provider: "Mistral AI", icon: modelLogo(logos.mistral) },
];

function Example({ variant, size, align, defaultValue = models[0].id }: Pick<ModelSelectorProps,
  "variant" | "size" | "align" | "defaultValue"
>) {
  const [model, setModel] = useState(defaultValue);
  return (
    <ModelSelector models={models} value={model} onValueChange={setModel}
      defaultEffort="medium" variant={variant} size={size} align={align} />
  );
}
export default {
  id: "ai-model-selector",
  title: "AI Element/ModelSelector",
  component: ModelSelector,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "描边与模型图标", render: () => <Example /> };

export const Ghost: StoryObj = {
  name: "无边框",
  render: () => <Example variant="ghost" size="sm" />,
};

export const Muted: StoryObj = {
  name: "浅底和推理强度",
  render: () => <Example variant="muted" defaultValue="nova-pro" />,
};

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="model-selector">
      <Example variant="ghost" size="sm" align="end" />
    </WorkConversationExample>
  ),
};
