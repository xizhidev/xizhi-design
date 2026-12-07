import type { ComponentDoc } from "./components.js";

export const aiElementDocs = {
  AiOverflowTitle: {
    id: "ai-overflow-title",
    title: "溢出标题",
    description: "用于空间有限的会话标题。默认单行截断，只有溢出时才在悬停后滚动，移开后恢复起点。",
    api: "传入标题字符串，并由外层限定宽度。overflowStyle 可设为 fade，让超出的文字在边缘渐隐。在 SidebarMenuButton 内，悬停整行或键盘聚焦也会触发。开启减少动态效果时始终保持静止。",
    code: `import { OverflowTitle } from "@xizhi/design/ai-elements";

export function Example() {
  return <div style={{ width: 180 }}><OverflowTitle>整理项目更新与后续工作安排</OverflowTitle></div>;
}`,
  },
  AiArtifactPreview: {
    id: "ai-artifact-preview",
    title: "会话产物预览",
    description: "在助手的回复中跟进文件生成，查看页面、工作表、交互地图或 HTML 源码，并下载原文件。",
    api: "status 支持 generating、preparing、ready 和 error。Word、PPT、PDF 可传入宿主生成的分页图片；只有 PDF 地址时提供打开入口。Excel 接收受限行列与格式化后的值，以只读工作表网格展示。支持拖选、Shift 加方向键扩展选区和 TSV 复制。HTML 可增量更新 source，并通过 previewHtml 提交完整的沙箱预览快照。地图接收同一平面坐标系的区域、路线和标记，支持拖动、缩放和全屏。revision 变化时重置当前页和视图。",
    code: `import { ArtifactPreview } from "@xizhi/design/ai-elements";

export function Example() {
  return (
    <ArtifactPreview
      status="ready"
      artifact={{
        id: "report",
        revision: 1,
        name: "交付看板.html",
        kind: "html",
        source: "<h1>项目交付看板</h1>",
        downloadUrl: "/artifacts/report.html",
      }}
    />
  );
}`,
  },
  "AiThinkingIndicator": {
    "id": "ai-thinking-indicator",
    "title": "思考指示",
    "description": "显示等待生成时的提示和耗时。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { ThinkingIndicator } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ThinkingIndicator label=\"正在整理资料\" elapsed=\"2 秒\" />\n  );\n}"
  },
  "AiMessagePair": {
    "id": "ai-message-pair",
    "title": "消息对",
    "description": "并排呈现提问与逐步出现的回复。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { MessagePair } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <MessagePair userMessage=\"请总结会议。\" words={[\"已\", \"整理\", \"会议纪要。\"]} visibleWords={3} streaming={false} />\n  );\n}"
  },
  "AiMessageQueue": {
    "id": "ai-message-queue",
    "title": "消息队列",
    "description": "展示运行中和排队的消息。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { MessageQueue } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <MessageQueue running=\"总结会议\" queued={[{ id: \"1\", text: \"整理后续计划\" }]} runningLabel=\"处理中\" queuedLabel=\"待发送\" sendsLabel=\"当前任务结束后发送\" />\n  );\n}"
  },
  "AiErrorState": {
    "id": "ai-error-state",
    "title": "错误状态",
    "description": "展示会话错误和重试入口。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { ErrorState } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ErrorState title=\"消息未发送\" detail=\"连接已断开，请重试。\" retrying={false} onRetry={() => window.alert(\"重试请求已发出\")} retryLabel=\"重试\" />\n  );\n}"
  },
  "AiConnectionState": {
    "id": "ai-connection-state",
    "title": "连接状态",
    "description": "显示会话断开、重连与恢复。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { ConnectionState } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ConnectionState phase=\"reconnecting\" attempt={2} reconnectingLabel=\"正在重新连接\" />\n  );\n}"
  },
  "AiDaySeparator": {
    "id": "ai-day-separator",
    "title": "日期分隔",
    "description": "在消息列表中标注日期边界。",
    "api": "day 设置日期标签，messages 可按日期分组展示消息。align 支持 left、center、right，默认 center。showLine 控制分割线，默认 true。两种渲染方式均支持这些布局参数。",
    "code": "import { DaySeparator } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <DaySeparator day=\"今天\" align=\"left\" showLine={false} />\n  );\n}"
  },
  "AiToolError": {
    "id": "ai-tool-error",
    "title": "工具错误",
    "description": "显示工具执行错误和尝试次数。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { ToolError } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ToolError name=\"读取资料\" target=\"会议纪要\" message=\"未找到该文件。\" attempt={1} maxAttempts={3} retrying={false} />\n  );\n}"
  },
  "AiWebSearch": {
    "id": "ai-web-search",
    "title": "网页搜索",
    "description": "显示搜索词、来源与摘要。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { WebSearch } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <WebSearch query=\"组件设计规范\" results={[{ title: \"设计资源\", url: \"https://example.com\", snippet: \"查看公共设计资源。\" }]} />\n  );\n}"
  },
  "AiInlineCitation": {
    "id": "ai-inline-citation",
    "title": "行内引用",
    "description": "在回复里标注来源。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { InlineCitation } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <p>详细数据见来源 <InlineCitation index={1} href=\"https://example.com\" title=\"参考资料\" /></p>\n  );\n}"
  },
  "AiLinkPreview": {
    "id": "ai-link-preview",
    "title": "链接预览",
    "description": "呈现链接标题及内容摘要。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { LinkPreview } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <LinkPreview url=\"https://example.com\" title=\"团队知识库\" description=\"项目规范与资源索引\" />\n  );\n}"
  },
  "AiImageGeneration": {
    "id": "ai-image-generation",
    "title": "图片生成",
    "description": "展示图像生成中的状态。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { ImageGeneration } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ImageGeneration prompt=\"蓝色的抽象几何图形\" status=\"running\" />\n  );\n}"
  },
  "AiRetrievalChunks": {
    "id": "ai-retrieval-chunks",
    "title": "检索片段",
    "description": "展示检索到的文档片段与相关度。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { RetrievalChunks } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <RetrievalChunks chunks={[{ title: \"项目记录\", text: \"本周先完成界面审查。\", score: 0.91 }]} />\n  );\n}"
  },
  "AiChart": {
    "id": "ai-chart",
    "title": "图表",
    "description": "用趋势图呈现指标变化。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { Chart } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <Chart label=\"资料浏览\" value=\"120\" visibleCount={6} points={[32, 56, 50, 72, 91, 120]} />\n  );\n}"
  },
  "AiDataTable": {
    "id": "ai-data-table",
    "title": "数据表格",
    "description": "呈现回复中的列和数据。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { DataTable } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <DataTable title=\"周报汇总\" columns={[\"项目\", \"状态\"]} rows={[[\"设计规范\", \"已完成\"], [\"交互验收\", \"进行中\"]]} />\n  );\n}"
  },
  "AiNumberTicker": {
    "id": "ai-number-ticker",
    "title": "数字指标",
    "description": "展示数字、单位和小数精度。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { NumberTicker } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <NumberTicker label=\"完成率\" value={92.5} suffix=\"%\" decimals={1} />\n  );\n}"
  },
  "AiWebPreview": {
    "id": "ai-web-preview",
    "title": "网页预览",
    "description": "在沙箱中预览网页。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { WebPreview } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <WebPreview url=\"https://example.com\" title=\"示例网页\" />\n  );\n}"
  },
  "AiDiagram": {
    "id": "ai-diagram",
    "title": "文本图示",
    "description": "展示文本描述的图示。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { Diagram } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <Diagram title=\"处理流程\" source=\"收集资料 → 整理结论 → 发出报告\" />\n  );\n}"
  },
  "AiFlowGraph": {
    "id": "ai-flow-graph",
    "title": "流程关系",
    "description": "展示流程节点和节点间的关系。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { FlowGraph } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <FlowGraph title=\"执行顺序\" nodes={[{ id: \"a\", label: \"收集资料\" }, { id: \"b\", label: \"整理结论\" }]} edges={[{ from: \"a\", to: \"b\" }]} />\n  );\n}"
  },
  "AiMath": {
    "id": "ai-math",
    "title": "数学公式",
    "description": "在回复中展示数学表达式。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { Math } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <Math formula=\"a² + b² = c²\" />\n  );\n}"
  },
  "AiSpecSheet": {
    "id": "ai-spec-sheet",
    "title": "规格表",
    "description": "展示一组名称与对应值。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { SpecSheet } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <SpecSheet title=\"导出设置\" rows={[{ label: \"格式\", value: \"文档\" }, { label: \"纸张\", value: \"标准\" }]} />\n  );\n}"
  },
  "AiComparison": {
    "id": "ai-comparison",
    "title": "对比",
    "description": "并行显示两个方案的差异。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { Comparison } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <Comparison title=\"方案对比\" columns={[\"方案甲\", \"方案乙\"]} rows={[{ label: \"耗时\", values: [\"两天\", \"三天\"] }]} />\n  );\n}"
  },
  "AiTimeline": {
    "id": "ai-timeline",
    "title": "时间线",
    "description": "按顺序展示事件与详情。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { Timeline } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <Timeline title=\"项目记录\" events={[{ title: \"立项\", time: \"周一\" }, { title: \"完成设计\", time: \"周三\" }]} />\n  );\n}"
  },
  "AiJobProgress": {
    "id": "ai-job-progress",
    "title": "任务进度",
    "description": "显示任务当前完成量。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { JobProgress } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <JobProgress label=\"正在整理资料\" value={64} />\n  );\n}"
  },
  "AiScoreBreakdown": {
    "id": "ai-score-breakdown",
    "title": "评分明细",
    "description": "按维度展示评分和总分。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { ScoreBreakdown } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ScoreBreakdown title=\"质量评估\" total={86} items={[{ label: \"清晰度\", score: 42 }, { label: \"完整度\", score: 44 }]} />\n  );\n}"
  },
  "AiAgentPlan": {
    "id": "ai-agent-plan",
    "title": "智能体计划",
    "description": "列出计划步骤并标记当前进度。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { AgentPlan } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <AgentPlan title=\"整理项目资料\" steps={[\"查找文档\", \"提取要点\", \"生成摘要\"]} activeIndex={1} />\n  );\n}"
  },
  "AiSubagentList": {
    "id": "ai-subagent-list",
    "title": "子智能体列表",
    "description": "显示各子任务的执行状态。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { SubagentList } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <SubagentList title=\"协作成员\" agents={[{ name: \"检索助手\", status: \"done\" }, { name: \"摘要助手\", status: \"running\" }]} />\n  );\n}"
  },
  "AiTaskCard": {
    "id": "ai-task-card",
    "title": "任务卡片",
    "description": "展示单个任务的状态和说明。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { TaskCard } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <TaskCard title=\"生成报告\" status=\"running\" description=\"正在汇总各组结果。\" />\n  );\n}"
  },
  "AiAgentStatus": {
    "id": "ai-agent-status",
    "title": "智能体状态",
    "description": "显示智能体当前的工作状态。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { AgentStatus } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <AgentStatus name=\"资料助手\" status=\"running\" detail=\"正在查找文档\" />\n  );\n}"
  },
  "AiAgentCard": {
    "id": "ai-agent-card",
    "title": "智能体卡片",
    "description": "展示智能体名称、职责和状态。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { AgentCard } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <AgentCard name=\"资料助手\" description=\"检索项目资料并整理摘要。\" status=\"done\" />\n  );\n}"
  },
  "AiArtifactCard": {
    "id": "ai-artifact-card",
    "title": "产物卡片",
    "description": "呈现生成的文档或其他结果。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { ArtifactCard } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ArtifactCard title=\"项目周报\" kind=\"文档\" description=\"包含本周进度和风险。\" />\n  );\n}"
  },
  "AiOptionList": {
    "id": "ai-option-list",
    "title": "选项列表",
    "description": "在对话中展示可选操作。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { OptionList } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <OptionList title=\"输出格式\" options={[{ id: \"summary\", label: \"摘要\" }, { id: \"report\", label: \"完整报告\" }]} />\n  );\n}"
  },
  "AiQuestionFlow": {
    "id": "ai-question-flow",
    "title": "问答流程",
    "description": "分步收集用户的选项。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { QuestionFlow } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <QuestionFlow questions={[{ id: \"format\", prompt: \"你希望如何查看结果？\", options: [{ id: \"short\", label: \"摘要\" }, { id: \"full\", label: \"完整报告\" }] }]} />\n  );\n}"
  },
  "AiRecommendationCard": {
    "id": "ai-recommendation-card",
    "title": "推荐卡片",
    "description": "展示推荐结果及原因。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { RecommendationCard } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <RecommendationCard title=\"优先查看项目周报\" reason=\"周报包含最新阶段的反馈。\" />\n  );\n}"
  },
  "AiTodoList": {
    "id": "ai-todo-list",
    "title": "待办清单",
    "description": "展示任务待办及完成情况。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { TodoList } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <TodoList title=\"交付清单\" items={[{ id: \"1\", text: \"整理资料\", status: \"done\" }, { id: \"2\", text: \"生成报告\", status: \"active\" }]} />\n  );\n}"
  },
  "AiApprovalCard": {
    "id": "ai-approval-card",
    "title": "审批卡片",
    "description": "展示工具操作的授权请求。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { ApprovalCard } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ApprovalCard state=\"request\" title=\"允许读取资料？\" subtitle=\"资料助手请求访问项目文档\" allowOnceLabel=\"仅允许一次\" alwaysAllowLabel=\"始终允许\" denyLabel=\"拒绝\" />\n  );\n}"
  },
  "AiEmptyState": {
    "id": "ai-empty-state",
    "title": "空会话",
    "description": "展示新会话的问候和开始提示。",
    "api": "预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。",
    "code": "import { EmptyState, EmptyStateGreeting } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <EmptyState><EmptyStateGreeting>今天想做什么？</EmptyStateGreeting></EmptyState>\n  );\n}"
  },
  "AiReasoning": {
    "id": "ai-reasoning",
    "title": "推理过程",
    "description": "将推理文本放入可展开区域。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { Reasoning, ReasoningTrigger, ReasoningContent, ReasoningText } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <Reasoning defaultOpen><ReasoningTrigger label=\"查看推理\" /><ReasoningContent><ReasoningText>先检查输入，再比较可用方案。</ReasoningText></ReasoningContent></Reasoning>\n  );\n}"
  },
  "AiMermaidDiagram": {
    "id": "ai-mermaid-diagram",
    "title": "流程图渲染",
    "description": "将流程图语法渲染为可缩放图形。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { MermaidDiagram } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <MermaidDiagram code={\"graph LR\\n A[收集资料] --> B[生成报告]\"} />\n  );\n}"
  },
  "AiShikiHighlighter": {
    "id": "ai-shiki-highlighter",
    "title": "代码高亮",
    "description": "使用主题为代码着色。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { ShikiHighlighter } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <ShikiHighlighter code={\"const title = '会议记录';\"} language=\"typescript\" />\n  );\n}"
  },
  "AiSyntaxHighlighter": {
    "id": "ai-syntax-highlighter",
    "title": "语法高亮",
    "description": "为回复中的代码块提供语法格式。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { SyntaxHighlighter } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <SyntaxHighlighter code={\"const title = '会议记录';\"} language=\"tsx\" components={{ Pre: ({ children }) => <pre>{children}</pre>, Code: ({ children }) => <code>{children}</code> }} />\n  );\n}"
  },
  "AiDirectiveText": {
    "id": "ai-directive-text",
    "title": "指令文本",
    "description": "把消息中的提及与斜杠命令呈现为标签。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { DirectiveText } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  return (\n    <DirectiveText text=\"请 @agent /summary 整理本次会议。\" />\n  );\n}"
  },
  "AiGenerativeUI": {
    "id": "ai-generative-ui",
    "title": "生成式界面",
    "description": "把结构化消息逐步渲染为卡片。在案例收藏中可以打开餐厅订位、订单跟踪等独立示例，查看逐步生成的卡片及其 JSON。",
    "api": "node 接收 Assistant UI 的组件树。Storybook 示例使用本地适配器，将 A2UI v0.9.1 的 createSurface 和 updateComponents 转成组件树，支持示例中的卡片、行、列和静态文本。卡片、下拉框、输入框和按钮使用当前主题的组件库样式。多行输入继续使用 Input 节点并设置 multiline。onAction 可处理卡片按钮和表单动作，提交值仍通过 $input 返回。DataVisualization 接收 variant 与 data，K 线使用 candles，字段为 label、open、high、low、close。",
    "code": "import { GenerativeUI } from \"@xizhi/design/ai-elements\";\n\nconst node = {\n  _type: \"Card\",\n  children: {\n    _type: \"Col\",\n    children: [\n      { _type: \"Header\", text: \"版本发布检查\" },\n      { _type: \"Caption\", value: \"前端与接口回归通过。\" },\n    ],\n  },\n};\n\nexport function Example() {\n  return <GenerativeUI node={node} />;\n}"
  },
  "AiStreamingText": {
    "id": "ai-streaming-text",
    "title": "流式文本",
    "description": "逐段显示正在生成的内容，支持高亮最新内容和标记代码片段。",
    "api": "segments 提供片段，count 控制已显示的词数，streaming 控制光标与高亮。",
    "code": "import { useEffect, useState } from \"react\";\nimport { StreamingText, countStreamingTokens } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const segments = [{ text: \"正在汇总项目更新，\" }, { text: \"本周设计已完成，\" }, { text: \"下一步是联调与验收。\" }];\n  const total = countStreamingTokens(segments);\n  const [count, setCount] = useState(0);\n  const playing = count < total;\n\n  useEffect(() => {\n    if (!playing) return;\n    const timer = window.setTimeout(() => setCount(count + 1), 120);\n    return () => window.clearTimeout(timer);\n  }, [count, playing]);\n\n  return (\n    <div className=\"grid w-full max-w-md gap-3\">\n      <StreamingText segments={segments} count={count} streaming={playing} />\n      <button type=\"button\" className=\"w-fit rounded-md border border-border px-3 py-1\" onClick={() => setCount(0)}>重新播放</button>\n    </div>\n  );\n}"
  },
  "AiMessageBranches": {
    "id": "ai-message-branches",
    "title": "消息分支",
    "description": "在同一条回复的不同版本之间切换。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { useState } from \"react\";\nimport { MessageBranches } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const [index, setIndex] = useState(0);\n  return (\n    <MessageBranches variants={[\"第一版回复。\", \"第二版回复。\"]} index={index} onIndexChange={setIndex} previousLabel=\"上一版\" nextLabel=\"下一版\" />\n  );\n}"
  },
  "AiMessageActions": {
    "id": "ai-message-actions",
    "title": "消息操作",
    "description": "提供点赞、复制及重新生成等操作入口。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { useState } from \"react\";\nimport { MessageActions } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const [copied, setCopied] = useState(false);\n  const [reaction, setReaction] = useState<\"up\" | \"down\" | null>(null);\n  return (\n    <MessageActions copied={copied} onCopy={() => setCopied(true)} onReactionChange={setReaction} reaction={reaction} copyLabel=\"复制回复\" copiedLabel=\"已复制\" helpfulLabel=\"有帮助\" unhelpfulLabel=\"没有帮助\" />\n  );\n}"
  },
  "AiToolCall": {
    "id": "ai-tool-call",
    "title": "工具调用",
    "description": "展开查看工具的请求与结果。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { useState } from \"react\";\nimport { ToolCall } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const [open, setOpen] = useState(true);\n  return (\n    <ToolCall label=\"读取资料\" activeLabel=\"正在读取\" query=\"会议纪要\" request=\"查找项目会议记录\" result=\"找到一份会议纪要。\" running={false} open={open} onOpenChange={setOpen} />\n  );\n}"
  },
  "AiToolGroup": {
    "id": "ai-tool-group",
    "title": "工具组",
    "description": "汇总同组工具及其执行状态。",
    "api": "组件可单独折叠，默认收起。defaultOpen 指定初始状态，open 和 onOpenChange 用于外部控制。presentation 默认 card，也可用 inline 将工具组嵌入运行记录。",
    "code": "import { useState } from \"react\";\nimport { ToolGroup } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const [open, setOpen] = useState(true);\n  return (\n    <ToolGroup label=\"资料检索\" tools={[{ id: \"1\", name: \"搜索\", target: \"项目资料\", state: \"done\" }]} open={open} onOpenChange={setOpen} />\n  );\n}"
  },
  "AiRunActivity": {
    "id": "ai-run-activity",
    "title": "运行活动",
    "description": "汇总回复生成时的说明和工具活动。",
    "api": "组件可单独折叠，默认收起。defaultOpen 指定初始状态，open 和 onOpenChange 用于外部控制。durationLabel 可显示耗时。entries 的 content 可以嵌入独立折叠的 ToolGroup，收起外层后保留内层状态。",
    "code": "import { useState } from \"react\";\nimport { RunActivity } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const [open, setOpen] = useState(true);\n  return (\n    <RunActivity status=\"complete\" statusLabel=\"已完成\" entries={[{ id: \"1\", kind: \"commentary\", label: \"查找资料\", content: \"已读取会议记录。\" }]} open={open} onOpenChange={setOpen} />\n  );\n}"
  },
  "AiToolTimeline": {
    "id": "ai-tool-timeline",
    "title": "工具时间线",
    "description": "按顺序展示工具执行步骤。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { useState } from \"react\";\nimport { FileText } from \"lucide-react\";\nimport { ToolTimeline } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const [open, setOpen] = useState(true);\n  return (\n    <ToolTimeline steps={[{ verb: \"读取\", chip: \"会议纪要\", icon: FileText }]} visibleSteps={1} streaming={false} open={open} onOpenChange={setOpen} restingLabel=\"查看步骤\" activeLabel=\"正在处理\" stats={[]} />\n  );\n}"
  },
  "AiConversationMap": {
    "id": "ai-conversation-map",
    "title": "会话地图",
    "description": "在长会话的侧边按轮次定位消息。每个标记对应一条用户消息及其回复，可以先预览摘要，再跳到消息所在位置。",
    "api": "entries 使用消息 ID 关联锚点，activeId 和 visibleIds 由消息区的滚动状态提供，onSelect 负责滚动到对应消息。单轮回复里的工具步骤可用 ToolTimeline 展示。",
    "code": "import { useRef, useState } from \"react\";\nimport { ConversationMap } from \"@xizhi/design/ai-elements\";\n\nconst turns = [\n  { id: \"agenda\", title: \"帮我列一份项目启动会议程。\", preview: \"确认目标、分工和里程碑。\" },\n  { id: \"risks\", title: \"这次上线有哪些风险？\", preview: \"关注联调、迁移和回滚。\" },\n];\n\nexport function Example() {\n  const anchors = useRef(new Map<string, HTMLElement>());\n  const [activeId, setActiveId] = useState(turns[0].id);\n\n  return (\n    <div style={{ display: \"flex\", gap: 12 }}>\n      <ConversationMap entries={turns} activeId={activeId} side=\"right\" onSelect={(id) => {\n        anchors.current.get(id)?.scrollIntoView({ block: \"nearest\" });\n        setActiveId(id);\n      }} />\n      <div style={{ flex: 1, maxHeight: 160, overflowY: \"auto\" }}>\n        {turns.map(({ id, title, preview }) => (\n          <section key={id} ref={(node) => {\n            if (node) anchors.current.set(id, node);\n            else anchors.current.delete(id);\n          }} style={{ minHeight: 160 }}>\n            <strong>{title}</strong>\n            <p>{preview}</p>\n          </section>\n        ))}\n      </div>\n    </div>\n  );\n}"
  },
  "AiModelSelector": {
    "id": "ai-model-selector",
    "title": "模型选择",
    "description": "在输入框中搜索并切换模型，支持按提供方分组和调整可用的推理强度。",
    "api": "value 和 onValueChange 用于受控选择，也可通过 defaultValue 设置初始模型。模型可通过 provider 分组，通过 efforts 提供推理强度。icon 可传入图标组件或品牌标识。variant 支持 outline、ghost、muted，输入栏示例使用 ghost。",
    "code": "import { useState } from \"react\";\nimport { ModelSelector } from \"@xizhi/design/ai-elements\";\n\nconst models = [\n  { id: \"quick\", name: \"快速模式\", icon: <img src=\"https://www.local-model.cn/images/ririxinlogo.png\" alt=\"\" /> },\n  { id: \"deep\", name: \"推理模式\", icon: <img src=\"https://www.deepseek.com/favicon.ico\" alt=\"\" /> },\n];\n\nexport function Example() {\n  const [model, setModel] = useState(\"quick\");\n  return (\n    <ModelSelector\n      models={models}\n      value={model}\n      onValueChange={setModel}\n      variant=\"ghost\"\n      size=\"sm\"\n      align=\"end\"\n    />\n  );\n}"
  },
  "AiSlashCommands": {
    "id": "ai-slash-commands",
    "title": "斜杠命令",
    "description": "展示可从输入栏调用的命令。",
    "api": "通过示例中的属性传入展示数据。",
    "code": "import { useState } from \"react\";\nimport { FileText } from \"lucide-react\";\nimport { SlashCommands } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const [active, setActive] = useState(\"\");\n  return (\n    <SlashCommands commands={[{ name: \"summary\", description: \"整理当前会话\", icon: FileText }]} activeName={active} onSelect={setActive} />\n  );\n}"
  },
  "AiImage": {
    "id": "ai-image",
    "title": "消息图片",
    "description": "展示消息图片并提供放大浏览。",
    "api": "把 image 设为应用可访问的图片地址。",
    "code": "import { Image } from \"@xizhi/design/ai-elements\";\n\nexport function Example() {\n  const image = new URL(\"https://example.com/image.png\");\n  return (\n    <Image image={image.href} filename=\"上传入口插图.png\" />\n  );\n}"
  },
  "AiComposer": {
    "id": "ai-composer",
    "title": "对话输入框",
    "description": "输入并发送消息，宿主提供会话运行时。",
    "api": "先用 AssistantRuntimeProvider 提供会话运行时。宿主应用接入自己的服务。",
    "code": "import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from \"@assistant-ui/react\";\nimport { Composer, MarkdownText } from \"@xizhi/design/ai-elements\";\n\nconst adapter = {\n  async run() {\n    return { content: [{ type: \"text\" as const, text: \"已收到消息。\\n\\n- 可以继续补充信息。\" }] };\n  },\n};\n\nfunction Response() {\n  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;\n}\n\nexport function Example() {\n  const runtime = useLocalRuntime(adapter, {});\n  return (\n    <AssistantRuntimeProvider runtime={runtime}>\n      <div className=\"grid w-full max-w-md gap-3\">\n        <Composer placeholder=\"想问点什么？\" />\n      <ThreadPrimitive.Messages components={{ Message: Response }} />\n      </div>\n    </AssistantRuntimeProvider>\n  );\n}"
  },
  "AiMarkdownText": {
    "id": "ai-markdown-text",
    "title": "富文本渲染",
    "description": "在消息文本插槽中渲染列表、链接和代码。",
    "api": "先用 AssistantRuntimeProvider 提供会话运行时。宿主应用接入自己的服务。",
    "code": "import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from \"@assistant-ui/react\";\nimport { MarkdownText } from \"@xizhi/design/ai-elements\";\n\nconst adapter = {\n  async run() {\n    return { content: [{ type: \"text\" as const, text: \"已收到消息。\\n\\n- 可以继续补充信息。\" }] };\n  },\n};\n\nfunction Response() {\n  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;\n}\n\nexport function Example() {\n  const runtime = useLocalRuntime(adapter, {\n    initialMessages: [{ role: \"assistant\", content: \"**已完成**\\n\\n- 整理会议纪要\\n- 提取待办事项\" }],\n  });\n  return (\n    <AssistantRuntimeProvider runtime={runtime}>\n      <div className=\"grid w-full max-w-md gap-3\">\n        <ThreadPrimitive.Messages components={{ Message: Response }} />\n      </div>\n    </AssistantRuntimeProvider>\n  );\n}"
  },
  "AiThread": {
    "id": "ai-thread",
    "title": "对话线程",
    "description": "组合用户消息、助手回复、滚动区域和输入框。",
    "api": "由宿主运行时管理会话内容。可通过 userMessage、assistantMessage、empty 和 composer 自定义各区域。",
    "code": "import { AssistantRuntimeProvider, useLocalRuntime } from '@assistant-ui/react';\nimport { Thread } from '@xizhi/design/ai-elements';\n\nconst adapter = {\n  async run() {\n    return { content: [{ type: 'text' as const, text: '我会继续整理待办事项。' }] };\n  },\n};\n\nexport function Example() {\n  const runtime = useLocalRuntime(adapter, {\n    initialMessages: [\n      { role: 'user', content: '请总结会议。' },\n      { role: 'assistant', content: '**会议结论**\\n\\n- 下周进行联调。\\n- 会前整理待办事项。' },\n    ],\n  });\n  return (\n    <AssistantRuntimeProvider runtime={runtime}>\n      <Thread className=\"h-96 w-full max-w-lg\" />\n    </AssistantRuntimeProvider>\n  );\n}"
}
} satisfies Record<string, ComponentDoc>;
