import type { Meta, StoryObj } from "@storybook/react";
import { useEffect, useRef, useState } from "react";
import { McpAppFrame } from "../../src/ai-elements/index.js";
import { Button } from "../../src/components/button.js";
import { StandaloneExample } from "./embedded-app-card.stories.js";

const meta = {
  id: "ai-mcp-app-frame",
  title: "AI Element/McpAppFrame",
  component: McpAppFrame,
  parameters: { layout: "padded" },

  args: { title: "MCP App", sandboxDocument: "<!doctype html>" },
  tags: ["autodocs"],
} satisfies Meta<typeof McpAppFrame>;
export default meta;
type Story = StoryObj<typeof meta>;

type Demo = {
  html: string;
  args: Record<string, unknown>;
  result: unknown;
  csp?: { resourceDomains?: string[]; connectDomains?: string[]; frameDomains?: string[] };
};

function origins(domains: string[] = []) {
  return domains.flatMap(value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password ? [url.origin] : [];
    } catch {
      return [];
    }
  }).join(" ");
}

function createSandbox({ html, csp }: Demo) {
  const resources = origins(csp?.resourceDomains);
  const connect = origins(csp?.connectDomains);
  const frames = origins(csp?.frameDomains);
  const policy = [
    "default-src 'none'",
    `script-src 'unsafe-inline' ${resources}`,
    `style-src 'unsafe-inline' ${resources}`,
    `img-src data: blob: ${resources}`,
    `font-src data: ${resources}`,
    `connect-src ${connect || "'none'"}`,
    `frame-src ${frames || "'none'"}`,
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
  const app = html.replace(/^\s*<!doctype html>/i, "");
  const inner = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${policy}">${app}`;
  const srcdoc = inner.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  return `<!doctype html><meta charset="utf-8">
<style>html,body,iframe{margin:0;width:100%;height:100%;border:0;display:block}</style>
<iframe title="MCP App" sandbox="allow-scripts allow-forms" srcdoc="${srcdoc}"></iframe>
<script>
  const inner = document.querySelector("iframe");
  window.addEventListener("message", event => {
    if (event.source === parent) inner.contentWindow.postMessage(event.data, "*");
    else if (event.source === inner.contentWindow && event.origin === "null") parent.postMessage(event.data, "*");
  });
</script>`;
}

function AppView({ title, demo }: { title: string; demo: Demo }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "timeout">("loading");
  const [sandbox] = useState(() => createSandbox(demo));

  useEffect(() => {
    const timer = window.setTimeout(() => setStatus("timeout"), 12000);
    function receive(event: MessageEvent) {
      const target = frame.current?.contentWindow;
      const message = event.data;
      if (!target || event.source !== target || event.origin !== "null" || message?.jsonrpc !== "2.0") return;

      const send = (payload: Record<string, unknown>) => target.postMessage({ jsonrpc: "2.0", ...payload }, "*");
      if (message.method === "ui/initialize" && message.id != null) {
        send({ id: message.id, result: {
          protocolVersion: "2026-01-26",
          hostInfo: { name: "Yuniverse Design Storybook", version: "1.0.0" },
          hostCapabilities: {},
          hostContext: { theme: "light", displayMode: "inline", availableDisplayModes: ["inline"] },
        } });
      } else if (message.method === "ui/notifications/initialized") {
        send({ method: "ui/notifications/tool-input", params: { arguments: demo.args } });
        send({ method: "ui/notifications/tool-result", params: demo.result });
        window.clearTimeout(timer);
        setStatus("ready");
      } else if (message.id != null && typeof message.method === "string") {
        send({ id: message.id, error: { code: -32601, message: "This preview only displays the sample tool result." } });
      }
    }

    window.addEventListener("message", receive);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("message", receive);
    };
  }, [demo]);

  return (
    <>
      <p role="status" className="text-sm text-muted-foreground">
        {status === "ready" ? "已收到示例工具结果" : status === "timeout" ? "MCP App 初始化超时。" : "等待 MCP App 初始化…"}
      </p>
      <McpAppFrame ref={frame} title={title} sandboxDocument={sandbox} height={460} />
    </>
  );
}

type Provider = "drawio" | "excalidraw";

function LiveExample({ provider, title }: { provider: Provider; title: string }) {
  const [demo, setDemo] = useState<Demo>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/__storybook_mcp_apps/${provider}`, { method: "POST" });
      if (!response.ok) throw new Error("无法读取远程 MCP App。请在本地开发 Storybook 中重试。");
      setDemo(await response.json() as Demo);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "无法读取远程 MCP App。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid w-full gap-3">
      {demo ? <AppView title={title} demo={demo} /> : import.meta.env.DEV ? (
        <Button type="button" className="justify-self-start" disabled={loading} onClick={() => void load()}>
          {loading ? "正在加载…" : `加载 ${title}`}
        </Button>
      ) : <p className="text-sm">在本地开发 Storybook 中打开此示例以加载远程应用。</p>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export const Preview: Story = { name: "独立容器 · 披萨选择器", render: StandaloneExample };
export const Drawio: Story = { name: "远程 MCP App · draw.io", render: () => <LiveExample provider="drawio" title="draw.io" /> };
export const Excalidraw: Story = { name: "远程 MCP App · Excalidraw", render: () => <LiveExample provider="excalidraw" title="Excalidraw" /> };
