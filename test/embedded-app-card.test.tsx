import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { cleanup, fireEvent, render, waitFor, within } from "@testing-library/react";
import { afterEach, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { EmbeddedAppCard, EmbeddedCard } from "../src/ai-elements/embedded-app-card.js";
import { McpAppFrame } from "../src/ai-elements/mcp-app-frame.js";


import { PizzaPickerExample } from "../stories/ai-elements/embedded-app-card.stories.js";

GlobalRegistrator.register();
afterEach(cleanup);

test("keeps the previous component name as a compatibility alias", () => {
  expect(EmbeddedAppCard).toBe(EmbeddedCard);
});

test("renders supplied content without an empty header", () => {
  const html = renderToStaticMarkup(<EmbeddedCard><button>Pepperoni</button></EmbeddedCard>);
  expect(html).toContain("<button>Pepperoni</button>");
  expect(html).not.toContain("<header");
});

test("announces status and error and opens the tool result fallback", () => {
  const html = renderToStaticMarkup(
    <EmbeddedCard heading="Pizza Picker" statusText="加载失败" error="连接超时" fallback="请选择一款披萨。" />,
  );
  expect(html).toContain("Pizza Picker");
  expect(html).toContain('加载失败');
  expect(html).toContain('role="alert"');
  expect(html).toMatch(/<details[^>]*\bopen=""/);
  expect(html).toContain("请选择一款披萨。");
});

test("puts the selected pizza in the composer until the user sends it", async () => {
  const view = render(<PizzaPickerExample />);
  const ui = within(view.container);
  expect(ui.getByText("正在加载…")).toBeTruthy();
  expect(ui.queryByTitle("披萨选择器沙箱")).toBeNull();
  const frame = await ui.findByTitle<HTMLIFrameElement>("披萨选择器沙箱", {}, { timeout: 3000 });
  expect(frame.srcdoc).toContain('title="披萨选择应用"');
  expect(ui.queryByText("正在加载…")).toBeNull();
  const draft = "我在 MCP App 中选择了 Pepperoni（¥78），请根据这个选择继续。";
  const input = ui.getByRole<HTMLTextAreaElement>("textbox");
  const data = {
    jsonrpc: "2.0", id: 1, method: "ui/message",
    params: { role: "user", content: [{ type: "text", text: draft }] },
  };
  fireEvent(window, new MessageEvent("message", { data, origin: "null", source: window }));
  expect(input.value).toBe("");
  fireEvent(window, new MessageEvent("message", { data, origin: "null", source: frame.contentWindow }));
  expect(input.value).toBe(draft);
  const bubbleTexts = () => Array.from(view.container.querySelectorAll(".work-example-bubble"), (bubble) => bubble.textContent);
  expect(bubbleTexts()).not.toContain(draft);
  fireEvent.click(ui.getByRole("button", { name: "发送" }));
  await waitFor(() => expect(bubbleTexts()).toContain(draft));
  const reply = await ui.findByRole("status");
  await waitFor(() => expect(reply.textContent).toBe("收到，我已记下你确认的披萨选择。如果还有口味要求，可以继续告诉我。"), { timeout: 2500 });
});

test("provides the sandbox frame independently of the card", () => {
  const html = renderToStaticMarkup(<McpAppFrame title="MCP App" sandboxDocument="<iframe title='Application'></iframe>" />);
  expect(html).toContain('sandbox="allow-scripts allow-forms"');
  expect(html).toContain('srcDoc="&lt;iframe');
  expect(html).not.toContain('<section');
});

test("optionally creates the nested frame from an HTTPS app URL", () => {
  const html = renderToStaticMarkup(<McpAppFrame title="Example app" appUrl="https://example.com/embedded-app" />);
  expect(html).toContain('&lt;iframe title=&quot;Embedded application&quot; sandbox=&quot;allow-scripts allow-forms&quot;');
  expect(html).toContain('src=&quot;https://example.com/embedded-app&quot;');
  expect(() => renderToStaticMarkup(<McpAppFrame title="Invalid" appUrl="javascript:invalid" />)).toThrow();
});
