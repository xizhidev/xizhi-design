import { aiElementDocs } from "./ai-elements.js";
import { shadcnComponents } from './shadcn-components.js';

export interface ComponentDoc {
  id: string;
  title: string;
  description: string;
  api: string;
  code: string;
  composition?: string;
}

interface Example {
  imports: string[];
  jsx: string;
  setup?: string;
  packageName?: string;
}

function component(
  id: string,
  title: string,
  description: string,
  api: string,
  { imports, jsx, setup, packageName = '@xizhi/design' }: Example,
  composition?: string,
): ComponentDoc {
  const react = setup ? "import { useState } from 'react';\n" : '';
  const importLine = `import { ${imports.join(', ')} } from '${packageName}';`;
  const body = jsx.includes('\n')
    ? `  return (\n${jsx.split('\n').map((line) => '    ' + line).join('\n')}\n  );`
    : `  return ${jsx};`;
  return {
    id,
    title,
    description,
    api,
    composition,
    code: `${react}${importLine}\n\nexport function Example() {\n${setup ? '  ' + setup + '\n' : ''}${body}\n}`,
  };
}

export const components = {
  TerminalView: (() => {
    const doc = component(
      'ui-terminal-view',
      '终端视图',
      '显示 ANSI 终端输出，将键盘输入和终端尺寸传给宿主。交互预览支持 help 和 clear，拖动右下角可试用尺寸更新。',
      'initialOutput 在挂载时回放，切换会话时使用新的 React key。subscribeOutput 注册输出监听并返回清理函数，建议保持回调引用稳定。onData 接收原始输入，onResize 接收 cols 和 rows。容器需要明确高度，active 为 false 时暂停交互和尺寸同步。可传 theme 覆盖终端主题令牌。',
      {
        imports: ['TerminalView'],
        packageName: '@xizhi/design/terminal',
        jsx: '<div style={{ height: 240 }}><TerminalView aria-label="终端" initialOutput="Ready" /></div>',
      },
    );
    return { ...doc, code: "import '@xizhi/design/terminal.css';\n" + doc.code };
  })(),

  BlockNote: (() => {
    const doc = component('ui-blocknote', '块编辑器', '以块结构编辑和预览文档，提供分组编辑工具栏、文档查找、大纲、缩放与全屏。入口加载组件库样式和 @xizhi/design/blocknote.css。',
      '在客户端渲染。initialContent 用于初始化，切换文档时用不同的 React key。onChange 返回完整的 BlockNote 文档块；存储与权限由应用处理。readOnly 默认关闭；theme 可选 light 或 dark，省略时跟随根元素深色模式。通过 uploadFile 接收本地图片、视频、音频和文件，并返回可访问的地址。交互预览使用临时本地地址，刷新后不会保留文件。窄容器里的工具栏操作会收进「菜单」。查找逐处高亮命中文字，并区分当前匹配。全屏时正文和大纲可独立滚动。通过 menuItems 添加菜单操作，onSelect 接收当前文档块和编辑器实例，宽屏、窄屏和只读模式均可使用。交互预览的「导出 Markdown」演示了调用 editor.blocksToMarkdownLossy 后下载文件。拖动块左侧的手柄可调整顺序，块操作按钮可打开删除和颜色等选项。',
      { imports: ['BlockNote'], packageName: '@xizhi/design/blocknote', jsx: '<BlockNote initialContent={[{ type: "paragraph", content: "开始编辑" }]} onChange={(blocks) => console.log(blocks)} />' })
    return { ...doc, code: "import '@xizhi/design/blocknote.css';\n" + doc.code };
  })(),

  AiEmbeddedAppCard: {
    id: "ai-embedded-app-card",
    title: "MCP App 对话卡片",
    description: "在助手回复里承载 MCP 工具返回的交互界面，例如披萨选择器、预约表单或配置面板。用户可以直接操作应用，再把选择带回会话。卡片也可承载宿主已经渲染的 React 面板。",
    api: "children 接收宿主渲染的应用内容。loading 显示加载指示，error 显示失败原因，fallback 提供原始工具结果。fullscreen 默认开启。下方示例使用 Work monorepo 内部的 McpAppFrame 处理资源加载、沙箱和 ui/message；独立项目可用自己的 MCP Apps 宿主接入相同的卡片和草稿流程。",
    code: `import { useAui } from "@assistant-ui/react";
import { McpAppFrame, type McpAppFrameProps } from "@xizhi/agent-react";
import { EmbeddedAppCard } from "@xizhi/design/ai-elements";

// 放在对话的工具结果区域，与 Composer 共用 AssistantRuntimeProvider。
// presentation 来自宿主解析后的 MCP 工具结果。
// sandboxUrl 由宿主提供，指向已部署的 MCP App 沙箱入口。
type Props = Pick<McpAppFrameProps, "presentation" | "output" | "sandboxUrl">;

export function PizzaToolResult({ presentation, output, sandboxUrl }: Props) {
  const aui = useAui();

  return (
    <McpAppFrame
      presentation={presentation}
      output={output}
      sandboxUrl={sandboxUrl}
      onMessage={(text) => {
        // 披萨应用通过 ui/message 回传选择。追加到已有草稿，交给用户确认。
        const composer = aui.thread.composer();
        const draft = composer.getState().text;
        composer.setText(draft.trim() ? draft + "\\n" + text : text);
      }}
    >
      {({ status, loadingDelayed, error }, frame) => (
        <EmbeddedAppCard
          heading="披萨选择器"
          loading={status === "loading" && loadingDelayed}
          statusText={status === "received" ? "已填入输入框" : undefined}
          error={error}
          fallback={error ? output : undefined}
        >
          {frame}
        </EmbeddedAppCard>
      )}
    </McpAppFrame>
  );
}`,
    composition: [
      "MCP 服务器注册 show_pizza_picker，并把工具关联到 ui://xizhi/pizza-picker.html。",
      "宿主解析工具及其 UI 资源，交给 McpAppFrame 加载 HTML 和处理 ui/message。",
      "EmbeddedAppCard 负责卡片、加载、失败回退和全屏。",
      "onMessage 将选择写入同一会话的 Composer 草稿，用户可编辑并确认发送。",
      "可运行的服务端示例位于 Work 仓库的 examples/mcp-app-pizza-picker。",
    ].join("\n"),
  },
  ...shadcnComponents,
  ...aiElementDocs,
  LineChart: component('ui-chart-line', '折线图', '可直接在业务页面中使用的折线图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['LineChart'], jsx: '<LineChart title="折线图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  AreaChart: component('ui-chart-area', '面积图', '可直接在业务页面中使用的面积图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['AreaChart'], jsx: '<AreaChart title="面积图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  BarChart: component('ui-chart-bar', '柱状图', '可直接在业务页面中使用的柱状图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['BarChart'], jsx: '<BarChart title="柱状图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  StackedBarChart: component('ui-chart-stacked', '堆叠柱状图', '可直接在业务页面中使用的堆叠柱状图。', 'data 接收 label 和 value；组合图或堆叠柱状图通过 secondary 提供第二组值。height 设置绘图区高度。',
    { imports: ['StackedBarChart'], jsx: '<StackedBarChart title="堆叠柱状图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  ComboChart: component('ui-chart-combo', '组合图', '可直接在业务页面中使用的组合图。', 'data 接收 label 和 value；组合图或堆叠柱状图通过 secondary 提供第二组值。height 设置绘图区高度。',
    { imports: ['ComboChart'], jsx: '<ComboChart title="组合图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  ScatterChart: component('ui-chart-scatter', '散点图', '可直接在业务页面中使用的散点图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['ScatterChart'], jsx: '<ScatterChart title="散点图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  PieChart: component('ui-chart-pie', '饼图', '可直接在业务页面中使用的饼图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['PieChart'], jsx: '<PieChart title="饼图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  DonutChart: component('ui-chart-donut', '环图', '可直接在业务页面中使用的环图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['DonutChart'], jsx: '<DonutChart title="环图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  RadarChart: component('ui-chart-radar', '雷达图', '可直接在业务页面中使用的雷达图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['RadarChart'], jsx: '<RadarChart title="雷达图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  RadialChart: component('ui-chart-radial', '径向条形图', '可直接在业务页面中使用的径向条形图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['RadialChart'], jsx: '<RadialChart title="径向条形图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  FunnelChart: component('ui-chart-funnel', '漏斗图', '可直接在业务页面中使用的漏斗图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['FunnelChart'], jsx: '<FunnelChart title="漏斗图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  TreemapChart: component('ui-chart-treemap', '矩形树图', '可直接在业务页面中使用的矩形树图。', 'data 接收 label 和 value，height 设置绘图区高度，title 提供图表标题。',
    { imports: ['TreemapChart'], jsx: '<TreemapChart title="矩形树图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />' }),
  CandlestickChart: component('ui-chart-candlestick', 'K 线图', '可直接在业务页面中使用的K 线图。', 'data 接收 label、open、high、low、close；height 设置绘图区高度。',
    { imports: ['CandlestickChart'], jsx: '<CandlestickChart title="K 线图" data={[{ label: "周一", open: 18, high: 23, low: 16, close: 21 }, { label: "周二", open: 21, high: 24, low: 18, close: 19 }, { label: "周三", open: 19, high: 26, low: 18, close: 24 }]} />' }),
  KnowledgeGraph: component(
    'knowledge-graph', '知识图谱', '用节点和有向边查看实体之间的关系。',
    '通过 nodes 和 edges 提供数据，layout 支持 burst、ring、skeleton。可通过 selectedId、selectedEdgeId 和对应回调控制选中项。父容器需要指定高度。',
    {
      imports: ['KnowledgeGraph'],
      jsx: `    <div style={{ height: 360 }}>
      <KnowledgeGraph
        nodes={[{ id: 'station', label: '滨江站', core: true }, { id: 'line', label: '地铁 8 号线' }]}
        edges={[{ id: 'route', source: 'station', target: 'line', label: '属于线路' }]}
        layout="ring"
      />
    </div>`,
    },
  ),
  WorkflowGraph: component(
    'workflow-graph', '流程图', '展示任务的执行顺序、分支和节点状态。',
    '通过 nodes 和 edges 描述流程。marker 标记起止节点，status 提供执行状态。通过 selectedId 和 onSelect 在宿主管理选中项。父容器需要指定高度。',
    {
      imports: ['WorkflowGraph'],
      jsx: `    <div style={{ height: 360 }}>
      <WorkflowGraph
        nodes={[{ id: 'start', title: '开始', marker: true }, { id: 'review', title: '审核' }]}
        edges={[{ id: 'next', source: 'start', target: 'review' }]}
      />
    </div>`,
    },
  ),
  Alert: component('ui-alert', '提示', '在内容区域显示状态或错误信息。',
    'variant 可选 default（普通提示）、success（成功）、warning（警告）、info（信息）和 destructive（错误）。AlertTitle 和 AlertDescription 提供标题和正文。',
    { imports: ['Alert', 'AlertTitle', 'AlertDescription'], jsx: '<Alert>\n  <AlertTitle>设置已保存</AlertTitle>\n  <AlertDescription>更改将在下次运行时生效。</AlertDescription>\n</Alert>' }),
  Avatar: component('ui-avatar', '头像', '展示用户图片和备用标识。',
    'AvatarImage 接受 src 和 alt。AvatarFallback 在图片不可用时展示，AvatarGroup 可组合多个头像。',
    { imports: ['Avatar', 'AvatarFallback'], jsx: '<Avatar><AvatarFallback>李</AvatarFallback></Avatar>' }),
  Badge: component('ui-badge', '徽标', '在标题、列表或正文旁显示简短标签。',
    '用 variant 选择纯文字、浅底或描边样式，分别对应 plain、subtle 和 outline。',
    { imports: ['Badge'], jsx: '<Badge variant="subtle">空间分析</Badge>' }),
  Button: component('ui-button', '按钮', '触发提交、取消或删除等操作。',
    'variant 默认 default，也可选 neutral、gradient、outline、secondary、ghost、destructive、destructiveSolid、link、cream 或 pill。size 默认 default，可选 xs、sm、lg、icon、icon-xs、icon-sm、icon-lg 或 pill。所有可用变体都有悬停反馈。可传入原生按钮的 disabled 和事件。neutral 是灰蓝实底。提交中可组合 Spinner、aria-busy 和 disabled。',
    { imports: ['Button'], jsx: '<Button type="button">继续</Button>' }),
  Calendar: component('ui-calendar', '日历', '展示日期网格，支持选中日期。',
    'mode="single" 用于单日期，selected 和 onSelect 用于受控选择。',
    { imports: ['Calendar'], setup: 'const [date, setDate] = useState<Date | undefined>(undefined);', jsx: '<Calendar mode="single" selected={date} onSelect={setDate} />' }),
  Card: component('ui-card', '卡片', '展示技能、资料入口或其他成组的内容。',
    'variant 可选 outline、surface 和 highlight。保留简写标题，也可以用卡片头部、正文、底部插槽组合。各插槽可接受原生属性。',
    { imports: ['Card', 'CardHeader', 'CardTitle', 'CardContent', 'CardDescription', 'CardFooter', 'Badge'], jsx: '<Card variant="highlight">\n  <CardHeader><CardTitle>地理分析技能</CardTitle></CardHeader>\n  <CardContent><CardDescription>用自然语言完成图层编辑和空间运算。</CardDescription></CardContent>\n  <CardFooter><Badge variant="subtle">空间分析</Badge></CardFooter>\n</Card>' }),
  CodeEditor: component('ui-code-editor', '语法高亮编辑器', '输入或粘贴代码与配置，并按语言显示语法高亮。',
    '通过 value 和 onValueChange 管理内容。language 支持 json、yaml、javascript、typescript、python、bash 和 text，默认 text。使用 label 或 aria-label 命名编辑区。rows 控制初始高度，支持 readOnly、disabled 和 aria-invalid。语法检查可由表单在提交时处理。',
    { imports: ['CodeEditor'], setup: 'const [value, setValue] = useState(\'{ "enabled": true }\');', jsx: '<CodeEditor\n  aria-label="JSON 配置"\n  language="json"\n  value={value}\n  onValueChange={setValue}\n/>' }),
  DatePicker: component('ui-datepicker', '日期选择器', '通过日历输入一个日期。',
    'value 使用 YYYY-MM-DD 格式，onValueChange 接收新值。可设置 placeholder、ariaLabel 和 disabled。',
    { imports: ['DatePicker'], setup: "const [value, setValue] = useState('');", jsx: '<DatePicker value={value} onValueChange={setValue} ariaLabel="开始日期" />' }),
  Dialog: component('ui-dialog', '对话框', '在浮层中展示表单、详情或需要明确确认的危险操作。',
    'DialogTitle 和 DialogContent 的 children 支持 React 节点，标题保留可访问名称。DialogContent 的 size 可选 default、wide，wide 限制高度并默认让整个弹窗滚动。固定头尾时，将 DialogContent 和表单设为纵向 flex，只在正文设置 min-h-0 和 overflow-y-auto。overlayClassName 可覆盖遮罩样式。DialogFooter 和 Dialog.ConfirmFooter 的 align 可选 end（默认，宽屏右对齐）和 center（宽屏居中）；窄屏动作纵向排列。页脚可用 className 设置间距和背景，按钮可独立设置 size、variant 和 className。可撤销操作使用普通 Dialog。清空回收站等不可逆操作使用 Dialog.Confirm，示例使用小尺寸按钮及 destructiveSolid 强调确认动作。技能详情可在正文展示富文本，MCP 工具详情可组合 CodeBlock 与工具列表，手动配置可组合表单与 Upload，JSON 导入可组合 CodeEditor。',
    { imports: ['Button', 'Dialog', 'DialogTrigger', 'DialogContent', 'DialogTitle', 'DialogDescription', 'DialogFooter', 'DialogClose'], jsx: '<Dialog>\n  <DialogTrigger render={<Button />}>打开对话框</DialogTrigger>\n  <DialogContent>\n    <DialogTitle>确认操作</DialogTitle>\n    <DialogDescription>请核对本次更改。</DialogDescription>\n    <DialogFooter align="center" className="bg-background">\n      <DialogClose render={<Button size="sm" variant="outline" className="min-w-24" />}>完成</DialogClose>\n    </DialogFooter>\n  </DialogContent>\n</Dialog>' },
    'Dialog\n├─ DialogTrigger\n└─ DialogContent\n   ├─ DialogTitle / DialogDescription\n   └─ DialogFooter / DialogClose'),
  Upload: component('ui-upload', '文件上传', '通过点击或拖拽选择文件，展示当前选中的文件。',
    'accept 接受逗号分隔的扩展名或 MIME 类型，multiple 开启多选，disabled 禁用。files 由调用方管理，onFilesChange 在选择或移除时返回新的文件列表。组件会在选入时检查文件类型，服务端上传与内容校验由应用处理。',
    { imports: ['Upload'], setup: 'const [files, setFiles] = useState<File[]>([]);', jsx: '<Upload\n  accept=".zip,.agent,.md"\n  files={files}\n  onFilesChange={setFiles}\n  description="拖入安装包或 Markdown 文件，或点击选择"\n/>' }),
  DropdownMenu: component('ui-dropdownmenu', '下拉菜单', '用下拉菜单归拢相关操作，也可将多个菜单排成菜单栏。',
    '用 DropdownMenuTrigger 的 render 参数提供自定义触发元素。通过 DropdownMenuItem 的 onClick 处理操作。 通过 DropdownMenu.Bar 组合多个下拉菜单。多选查询模式用 DropdownMenuCheckboxItem；单值文件类型或排序也可以用 Select，放在命令菜单里时使用 DropdownMenuRadioGroup 和 DropdownMenuRadioItem。DropdownMenuContent 的 appearance="filled" 使用实底表示单选项的选中状态，颜色随主题变化。',
    { imports: ['Button', 'DropdownMenu', 'DropdownMenuTrigger', 'DropdownMenuContent', 'DropdownMenuItem'], jsx: '<DropdownMenu>\n  <DropdownMenuTrigger render={<Button />}>更多操作</DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuItem>归档</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>' }),
  Input: component('ui-input', '输入框', '输入单行文本。',
    '接受原生 input 属性。悬停、按下、聚焦和错误状态只通过边框反馈。搜索用 type="search"，带图标时组合 InputGroup、InputGroupAddon 和 InputGroupInput，渐变描边设在 InputGroup 的 variant 上。用标签或 aria-label 提供可访问名称。',
    { imports: ['Input'], jsx: '<Input aria-label="名称" placeholder="请输入名称" />' }),
  Textarea: component('ui-textarea', '多行文本框', '编辑可换行的文本。',
    '接受原生 textarea 属性，例如 rows、value、onChange。',
    { imports: ['Textarea'], jsx: '<Textarea aria-label="描述" rows={4} />' }),
  Slider: component('ui-slider', '滑块', '在连续数值范围内选择一个值。',
    'ariaLabel 必填。min、max 和 step 控制选择范围及步长。',
    { imports: ['Slider'], jsx: '<Slider ariaLabel="粗细" min={1} max={5} defaultValue={3} />' }),
  KeyboardShortcut: component('ui-keyboardshortcut', '快捷键', '展示当前平台对应的快捷键。',
    'keys 接受键名数组。mod 根据平台显示 ⌘ 或 Ctrl。',
    { imports: ['KeyboardShortcut'], jsx: '<KeyboardShortcut keys={["mod", "N"]} />' }),
  Pagination: component('ui-pagination', '分页', '为多页列表提供页码导航。',
    '将总条数除以每页条数并向上取整得到总页数。使用 PaginationLink 的 isActive 标记当前页，在首页和末页分别禁用上一页和下一页。切换每页条数时将页码重置为 1，由应用根据页码和每页条数加载数据。',
    {
      imports: ['Pagination', 'PaginationContent', 'PaginationItem', 'PaginationLink', 'PaginationNext', 'PaginationPrevious', 'Select', 'SelectContent', 'SelectItem', 'SelectTrigger', 'SelectValue'],
      setup: "const total = 15;\n  const [page, setPage] = useState(1);\n  const [pageSize, setPageSize] = useState('10');\n  const pageCount = Math.ceil(total / Number(pageSize));\n  const pageSizeOptions = ['10', '20', '50'].map((value) => ({ value, label: `${value} / 页` }));",
      jsx: "<Pagination>\n  <PaginationContent>\n    <PaginationItem className=\"mr-1 whitespace-nowrap text-sm\">共 {total} 条</PaginationItem>\n    <PaginationItem>\n      <PaginationPrevious aria-label=\"上一页\" label=\"\" className=\"size-9 gap-0 p-0\" disabled={page === 1} onClick={() => setPage(page - 1)} />\n    </PaginationItem>\n    {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (\n      <PaginationItem key={number}>\n        <PaginationLink isActive={number === page} onClick={() => setPage(number)}>\n          {number}\n        </PaginationLink>\n      </PaginationItem>\n    ))}\n    <PaginationItem>\n      <PaginationNext aria-label=\"下一页\" label=\"\" className=\"size-9 gap-0 p-0\" disabled={page === pageCount} onClick={() => setPage(page + 1)} />\n    </PaginationItem>\n    <PaginationItem className=\"ml-1\">\n      <Select value={pageSize} items={pageSizeOptions} onValueChange={(value) => {\n        if (value === null) return;\n        setPageSize(value);\n        setPage(1);\n      }}>\n        <SelectTrigger aria-label=\"每页条数\"><SelectValue /></SelectTrigger>\n        <SelectContent>\n          {pageSizeOptions.map(({ value, label }) => (\n            <SelectItem key={value} value={value}>{label}</SelectItem>\n          ))}\n        </SelectContent>\n      </Select>\n    </PaginationItem>\n  </PaginationContent>\n</Pagination>",
    }),
  Popover: component('ui-popover', '气泡面板', '在触发元素附近显示补充内容，可用于点击操作或悬停预览。',
    '通过 PopoverTrigger 关联触发器，在 PopoverContent 中放置内容。 悬停预览使用 Popover.Hover、Popover.HoverTrigger 和 Popover.HoverContent。',
    { imports: ['Button', 'Popover', 'PopoverTrigger', 'PopoverContent'], jsx: '<Popover>\n  <PopoverTrigger render={<Button />}>查看详情</PopoverTrigger>\n  <PopoverContent>补充说明</PopoverContent>\n</Popover>' }),
  Progress: component('ui-progress', '进度条', '展示可量化的任务进度。',
    'value 默认 0，max 默认 100。通过 aria-label 为进度条命名。',
    { imports: ['Progress'], jsx: '<Progress value={60} max={100} aria-label="上传进度" />' }),
  ScrollArea: component('ui-scrollarea', '滚动区域', '为超出边界的内容提供滚动。',
    '用 className 设置容器高度或宽度。需要横向滚动条时可使用 ScrollBar。',
    { imports: ['ScrollArea'], jsx: '<ScrollArea className="h-32">\n  {Array.from({ length: 20 }, (_, index) => <p key={index}>记录 {index + 1}</p>)}\n</ScrollArea>' }),
  SettingsSelect: component('ui-settingsselect', '下拉选择', '从固定选项中选择一项。',
    'options 传入值与标签列表，value 和 onValueChange 控制选中项。多选使用 SettingsMultiSelect。',
    { imports: ['SettingsSelect'], setup: "const [value, setValue] = useState('zh');", jsx: '<SettingsSelect ariaLabel="语言" value={value} onValueChange={setValue} options={[{ value: "zh", label: "中文" }, { value: "en", label: "英语" }]} />' }),
  SettingsMultiSelect: component('ui-settingsselect', '下拉多选', '从固定选项中选择多项。',
    '通过 values 和 onValuesChange 管理选中项。options 提供值和标签，placeholder 用于空选状态。',
    { imports: ['SettingsMultiSelect'], setup: 'const [values, setValues] = useState<string[]>([]);', jsx: '<SettingsMultiSelect values={values} onValuesChange={setValues} options={[{ value: "desktop", label: "桌面" }, { value: "web", label: "网页" }]} />' }),
  Separator: component('ui-separator', '分隔线', '在相关内容组之间建立视觉边界。',
    'orientation 默认 horizontal，也可设为 vertical。',
    { imports: ['Separator'], jsx: '<>\n  <p>上方内容</p>\n  <Separator />\n  <p>下方内容</p>\n</>' }),
  Skeleton: component('ui-skeleton', '骨架屏', '在加载期间预留内容空间。',
    '通过 className 指定尺寸。使用与最终内容相近的宽度和高度。',
    { imports: ['Skeleton'], jsx: '<Skeleton className="h-8 w-40" />' }),
  Toaster: component('ui-sonner', '轻提示', '反馈短暂的操作结果。',
    '在应用根部挂载一次 Toaster，使用 toast.success、toast.error 等发送消息。richColors 启用状态色。加载提示可通过 cancel 传入带 data-close-button 的按钮，点击时用 toast.dismiss(id) 关闭指定提示。',
    { imports: ['Button', 'Toaster', 'toast'], jsx: '<>\n  <Toaster />\n  <Button onClick={() => toast.success("设置已保存")}>保存</Button>\n</>' }),
  Switch: component('ui-switch', '开关', '切换一个即时生效的布尔设置。',
    '支持 checked、onCheckedChange 和 disabled。variant="gradient" 仅在开启时使用渐变轨道。请通过标签或 aria-label 命名。',
    { imports: ['Switch'], jsx: '<Switch defaultChecked aria-label="启用通知" />' }),
  Tabs: component('ui-tabs', '标签页', '在同一位置切换相关内容。',
    '由父组件管理当前项，为 TabsTrigger 传入 active 和 onClick。',
    { imports: ['Tabs', 'TabsTrigger'], setup: "const [tab, setTab] = useState('general');", jsx: '<div className="space-y-3">\n  <Tabs>\n    <TabsTrigger active={tab === "general"} onClick={() => setTab("general")}>通用</TabsTrigger>\n    <TabsTrigger active={tab === "advanced"} onClick={() => setTab("advanced")}>高级</TabsTrigger>\n  </Tabs>\n  <p>{tab === "general" ? "管理基本设置。" : "管理高级选项。"}</p>\n</div>' }),
  TimePicker: component('ui-timepicker', '时间选择器', '通过小时和分钟选择时间。',
    '使用 HH:mm 格式的 value，并通过 onValueChange 接收新值。',
    { imports: ['TimePicker'], setup: "const [value, setValue] = useState('09:30');", jsx: '<TimePicker value={value} onValueChange={setValue} ariaLabel="开始时间" />' }),
  Tooltip: component('ui-tooltip', '工具提示', '在悬停或聚焦时提供简短说明。',
    '应用需要 TooltipProvider。TooltipTrigger 通过 render 指定触发元素，TooltipContent 可设置 side。',
    { imports: ['Button', 'TooltipProvider', 'Tooltip', 'TooltipTrigger', 'TooltipContent'], jsx: '<TooltipProvider>\n  <Tooltip>\n    <TooltipTrigger render={<Button />}>悬停或聚焦</TooltipTrigger>\n    <TooltipContent>快捷键 ⌘N</TooltipContent>\n  </Tooltip>\n</TooltipProvider>' },
    'TooltipProvider\n└─ Tooltip\n   ├─ TooltipTrigger\n   └─ TooltipContent'),
  MapToolbar: component('maps-map-toolbar', '地图工具栏',
    '提供按钮布局和交互状态。使用 actions 传入实际支持的操作，传入空数组时没有默认按钮。',
    'id、label、onClick 是每个操作的必填参数。iconOnly 用于图标按钮，pressed 表示选中，expanded 和 controls 关联业务面板，showChevron 控制展开箭头。点线面绘制、量测和坐标拾取应由业务接入地图引擎后按需提供。卡片、模型编辑、天气面板、路径漫游、查询、导入导出和发布也由业务实现。城市地图 示例演示这些入口的组合与状态，需使用 Tailwind CSS 和 lucide-react。',
    {
      imports: ['MapToolbar'],
      setup: 'const [visible, setVisible] = useState(true);',
      jsx: '<div>\n  <MapToolbar actions={[{\n    id: "legend",\n    label: "图例",\n    pressed: visible,\n    onClick: () => setVisible(value => !value),\n  }]} />\n  {visible && <aside aria-label="图例">蓝色圆点表示地标</aside>}\n</div>',
    }),
  MapNavigationControls: component('maps-map-navigation-controls', '地图导航控件', '提供地图缩放、旋转和二维／三维切换。',
    '缩放回调由地图页面提供。传入 onRotate 显示旋转按钮，传入 viewMode 和 onViewModeChange 显示视图切换按钮。',
    { imports: ['MapNavigationControls'], setup: 'const [zoom, setZoom] = useState(14);', jsx: '<MapNavigationControls label={`当前缩放级别 ${zoom}`} onZoomIn={() => setZoom(zoom + 1)} onZoomOut={() => setZoom(zoom - 1)} />' }),
  GeoSceneMap: component('maps-geoscene-map', 'GeoScene 地图', '渲染调用方提供的地图数据。工具栏可以和地图一起放在同一个定位容器中。',
    'config 需要 center 和 zoom，可传入 tileLayerUrl、sceneLayers、points、camera 和 environment。mode 选择二维或三维，onReadyChange 可联动控件禁用状态。ref 提供 zoomBy 和 rotateBy。地图容器需要有高度。基础用法展示卫星底图。每张预览的 Show code 都提供对应的完整 App.tsx。示例需要 Tailwind CSS、lucide-react、WebGL 和可访问的场景服务。若应用自行加载 Tailwind 基础样式，请在入口先加载应用样式，再导入 App，让组件库的基础样式随后加载。',
    {
      imports: ['GeoSceneMap', 'MapToolbar'],
      setup: 'const [ready, setReady] = useState(false);\n  const [mode, setMode] = useState<"2d" | "3d">("3d");\n  const [config] = useState(() => ({\n    center: { longitude: 121.4998, latitude: 31.235 },\n    zoom: 14,\n    tileLayerUrl: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer",\n    points: [{ longitude: 121.4998, latitude: 31.2397 }],\n  }));',
      jsx: '<div className="relative h-96">\n  <GeoSceneMap config={config} mode={mode} onReadyChange={setReady} />\n  <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">\n    <MapToolbar disabled={!ready} actions={[{\n      id: "view", label: mode === "3d" ? "切换到 2D" : "切换到 3D",\n      onClick: () => setMode(mode === "3d" ? "2d" : "3d"),\n    }]} />\n  </div>\n</div>',
    }),
} satisfies Record<string, ComponentDoc>;
