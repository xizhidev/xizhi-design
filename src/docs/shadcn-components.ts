// 用法示例使用 @xizhi/design 的公开导出。
export const shadcnComponents = {
  AnimeApi: {
    id: 'motion-anime-api',
    title: '动画接口案例',
    description: '通过可播放的示例了解时间轴、计时器、拖拽、交错、文字拆分和原生动画。',
    api: '每个案例使用对应的官方接口。重复播放时会清理之前的动画实例。',
    code: 'import { animate } from "animejs";\n\nanimate(".box", { x: 120, duration: 800 });',
  },
  GsapApi: {
    id: 'motion-gsap-api',
    title: '动画接口案例',
    description: '通过可播放的示例了解补间动画、时间轴、关键帧、循环及缓动。',
    api: '时长单位是秒。React 组件卸载时可用 context.revert() 清理。',
    code: 'import { gsap } from "gsap";\n\ngsap.to(".box", { x: 120, duration: 0.8 });',
  },
  MotionReactApi: {
    id: 'motion-react-api',
    title: '动画接口案例',
    description: '通过交互示例了解布局动画、手势、拖拽排序、滚动联动、状态切换和 SVG 描边。',
    api: '组件和 Hook 从 motion/react 导入。常用场景中的每个预览都可展开源码。',
    code: 'import { motion } from "motion/react";\n\nexport const Example = () => <motion.div animate={{ x: 100 }} />;',
  },
  AnimeSvgDraw: {
    id: 'motion-anime-svg-draw',
    title: 'SVG 描边动效',
    description: '使用 Anime.js 的 createDrawable 绘制或擦除 SVG 描边，可同时操作多条路径。',
    api: 'svg 可直接传入已有的内联 SVG 元素。frames 中每项用空格分隔归一化起点和终点，duration 和 staggerMs 以毫秒为单位，loop 控制循环。target 仅在当前画布内查找图形。',
    code: `import { AnimeSvgDraw } from "@xizhi/design";

export function Example() {
  return (
    <AnimeSvgDraw viewBox="0 0 100 60" frames={["0 0", "0 1", "1 1"]} staggerMs={100} loop>
      <path d="M10 40 L30 20 L50 40" fill="none" stroke="currentColor" />
      <line x1="60" y1="30" x2="90" y2="30" stroke="currentColor" />
    </AnimeSvgDraw>
  );
}`,
  },
  GsapEaseMotion: {
    id: 'motion-gsap-ease-motion',
    title: '自定义缓动',
    description: '使用 GSAP 的命名缓动控制位移节奏，可比较线性曲线和越界回弹。',
    api: 'ease 接受已注册的名称或缓动函数。注册名称是全局的，建议使用应用专属前缀。distance 以像素为单位，duration 以秒为单位。',
    code: `import { gsap } from "gsap";
import { GsapEaseMotion } from "@xizhi/design";

gsap.registerEase("my-app.linear", (progress) => progress);

export function Example() {
  return <GsapEaseMotion ease="my-app.linear" distance={100}>向右移动</GsapEaseMotion>;
}`,
  },
  AnimeCounter: {
    "id": "motion-anime-counter",
    "title": "数字动效",
    "description": "使用 Anime.js 在两个数值之间平滑过渡。",
    "api": "value 是目标值，from 是首帧值，duration 以毫秒为单位，format 可用于千分位、百分比、货币和小数。目标变化时从当前显示值继续。",
    "code": "import { AnimeCounter } from \"@xizhi/design\";\n\nexport function Example() {\n  return <AnimeCounter value={1280} duration={800} />;\n}"
  },
  GsapStagger: {
    "id": "motion-gsap-stagger",
    "title": "交错入场",
    "description": "使用 GSAP 让一组直接子元素依次入场。",
    "api": "duration 和 stagger 以秒为单位，distance 设置位移像素，axis 选择横向或纵向，from 可从首项、居中项或末项开始。重新挂载可重播。",
    "code": "import { GsapStagger } from \"@xizhi/design\";\n\nexport function Example() {\n  return <GsapStagger stagger={0.12}><div>第一项</div><div>第二项</div></GsapStagger>;\n}"
  },
  MotionReveal: {
    "id": "motion-reveal",
    "title": "内容入场",
    "description": "让通知、面板和卡片在挂载时淡入或滑入。",
    "api": "direction 选择上移、下移、左移、右移或纯淡入，distance 设置入场位移像素，transition 可覆盖默认弹簧配置。",
    "code": "import { MotionReveal } from \"@xizhi/design\";\n\nexport function Example() {\n  return <MotionReveal distance={12}>项目摘要</MotionReveal>;\n}"
  },
  WebGLCanvas: {
    "id": "ui-webgl-canvas",
    "title": "WebGL 画布",
    "description": "管理 WebGL 上下文、画布尺寸与渲染循环。",
    "api": "version 可选 1 或 2。createRenderer 返回 render 和可选的 dispose。animated 启用连续渲染。建议将 createRenderer 定义在组件外或保持引用稳定。",
    "code": "import { WebGLCanvas, type WebGLCanvasProps } from \"@xizhi/design\";\n\nconst createRenderer: WebGLCanvasProps[\"createRenderer\"] = (gl) => ({\n  render({ width, height }) {\n    gl.viewport(0, 0, width, height);\n    gl.clearColor(0.1, 0.15, 0.3, 1);\n    gl.clear(gl.COLOR_BUFFER_BIT);\n  },\n});\n\nexport function Example() {\n  return <WebGLCanvas createRenderer={createRenderer} aria-label=\"场景预览\" />;\n}"
  },
  DrawingCanvas: {
    "id": "ui-drawing-canvas",
    "title": "画图",
    "description": "提供画笔、橡皮、图形和文字工具。",
    "api": "画笔与橡皮各自记忆大小。onExport 接收 PNG Blob，可由宿主下载、上传或添加为附件。",
    "code": "import { DrawingCanvas } from \"@xizhi/design\";\n\nexport function Example({ handleExport }: { handleExport: (image: Blob) => void }) {\n  return <DrawingCanvas onExport={handleExport} />;\n}"
  },
  VideoPlayer: {
    "id": "ui-video-player",
    "title": "视频播放器",
    "description": "通过浏览器原生控件播放视频，支持进度、音量和全屏。",
    "api": "可传入 src、poster 或通过 source 提供多格式资源。可使用 track 提供字幕。",
    "code": "import { VideoPlayer } from \"@xizhi/design\";\n\nexport function Example() {\n  return <VideoPlayer src=\"/demo.mp4\" aria-label=\"产品演示\" />;\n}"
  },
  ColorPicker: {
    "id": "ui-color-picker",
    "title": "颜色选择器",
    "description": "从色板、十六进制输入或屏幕取色选择颜色。",
    "api": "value 和 onValueChange 用于受控模式，defaultValue 设置初始颜色。屏幕取色需要浏览器支持，色板和输入仍可使用。可用 showEyeDropper={false} 隐藏独立的屏幕取色按钮。",
    "code": "import { ColorPicker } from \"@xizhi/design\";\n\nexport function Example() {\n  return <ColorPicker label=\"品牌色\" defaultValue=\"#2563eb\" />;\n}"
  },
  FloatButton: {
    "id": "ui-float-button",
    "title": "悬浮按钮",
    "description": "在页面或指定容器上方提供常用操作入口。",
    "api": "默认固定在视口右下方。设置 draggable 可用鼠标或触摸拖动，拖动结束不会触发点击。position 设为 absolute 时，按钮定位在最近的定位容器内。只有图标时请传入 aria-label。",
    "code": "import { MessageCircle } from \"lucide-react\";\nimport { FloatButton } from \"@xizhi/design\";\n\nexport function Example({ openHelp }: { openHelp: () => void }) {\n  return (\n    <FloatButton draggable aria-label=\"打开帮助\" onClick={openHelp}>\n      <MessageCircle aria-hidden=\"true\" />\n    </FloatButton>\n  );\n}"
  },
  BorderBeam: {
    "id": "ui-border-beam",
    "title": "流光边框",
    "description": "为卡片或重点操作添加沿边框循环移动的装饰高亮。",
    "api": "通过 color、duration、size 和 borderWidth 调整颜色、周期、流光长度百分比和线宽。trigger 可选 always 或 hover，悬停模式也支持键盘焦点。",
    "code": "import { BorderBeam } from \"@xizhi/design\";\n\nexport function Example() {\n  return <BorderBeam trigger=\"hover\" className=\"rounded-xl border p-4\">项目摘要</BorderBeam>;\n}"
  },
  Tag: {
    "id": "ui-tag",
    "title": "标签",
    "description": "展示分类、筛选条件和状态。",
    "api": "支持 info、success、warning 和 error 状态变体。variant 还支持 subtle、outline、solid。提供 onRemove 可移除标签，removeLabel 用来标明具体移除哪一项。",
    "code": "import { Tag } from \"@xizhi/design\";\n\nexport function Example() {\n  return <Tag variant=\"outline\">组件文档</Tag>;\n}"
  },
  Captcha: {
    "id": "ui-captcha",
    "title": "图形验证码",
    "description": "支持图形字符、短信验证码和拼图滑块。短信登录可在服务端要求额外验证时打开滑块。",
    "api": "challenge 传入服务端提供的图像或其他挑战内容。通过 onRefresh 请求新挑战，用 loading 和 error 显示请求状态。CaptchaSms 通过 onRequest 获取短信码，retryIn 显示重发等待。CaptchaSlider 接收原图尺寸和拼图片段，拖动后松手即触发 onConfirm，键盘调整后可按回车确认，回传原图坐标系的横向偏移。提交、过期和校验由宿主服务端负责。",
    "code": "import { Captcha } from \"@xizhi/design\";\n\nexport function Example({ imageUrl, refresh }: { imageUrl: string; refresh: () => void }) {\n  return <Captcha name=\"captcha\" required\n    challenge={<img src={imageUrl} alt=\"图形验证码\" />}\n    onRefresh={refresh}\n  />;\n}"
  },
  Accordion: {
    id: "ui-accordion",
    title: "折叠面板",
    description: "分组展示可展开内容，也支持单独展开一块内容。",
    api: "多块内容使用 AccordionItem。单块内容使用 Accordion.Single、Accordion.SingleTrigger 和 Accordion.SingleContent。",
    code: "import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Accordion className=\"w-64\"><AccordionItem value=\"details\"><AccordionTrigger>项目详情</AccordionTrigger><AccordionContent>这里是项目说明。</AccordionContent></AccordionItem></Accordion>\n  );\n}",
  },
  AspectRatio: {
    id: "ui-aspect-ratio",
    title: "固定宽高比",
    description: "保持媒体或占位区域的宽高比。",
    api: "使用 ratio 指定宽度与高度的比值。",
    code: "import { AspectRatio } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <div className=\"w-64\"><AspectRatio ratio={16 / 9}><div className=\"grid h-full place-items-center rounded-md bg-muted\">16:9</div></AspectRatio></div>\n  );\n}",
  },
  Attachment: {
    id: "ui-attachment",
    title: "附件",
    description: "展示附件的名称、缩略图、预览入口和上传状态。",
    api: "由应用设置 state 和上传百分比。用 AttachmentMedia 显示文件图标或缩略图，用 AttachmentProgress 显示进度。可预览的附件用 AttachmentTrigger 和 DialogTrigger 组合，点击卡片任意位置即可打开预览。已有会话代码可通过 MessageAttachments 将已发送文件映射为同一套附件组件。",
    code: "import {\n  Attachment, AttachmentContent, AttachmentDescription, AttachmentTitle,\n  AttachmentTrigger, Dialog, DialogContent, DialogTitle, DialogTrigger,\n} from \"@xizhi/design\";\n\nexport function Example({ imageUrl }: { imageUrl: string }) {\n  return (\n    <Dialog>\n      <Attachment>\n        <AttachmentContent>\n          <AttachmentTitle>封面.png</AttachmentTitle>\n          <AttachmentDescription>图片 · 已上传</AttachmentDescription>\n        </AttachmentContent>\n        <DialogTrigger render={<AttachmentTrigger />} aria-label=\"预览封面.png\" />\n      </Attachment>\n      <DialogContent>\n        <DialogTitle>封面.png</DialogTitle>\n        <img src={imageUrl} alt=\"附件封面\" />\n      </DialogContent>\n    </Dialog>\n  );\n}",
  },
  Breadcrumb: {
    id: "ui-breadcrumb",
    title: "面包屑",
    description: "展示当前位置和上级路径。",
    api: "通过 BreadcrumbLink 提供链接，并用 BreadcrumbPage 标识当前页。",
    code: "import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href=\"/\">首页</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>项目</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>\n  );\n}",
  },
  Bubble: {
    id: "ui-bubble",
    title: "消息气泡",
    description: "在会话中呈现一段文本。",
    api: "使用 align 指定起始或结束侧，BubbleContent 承载内容。",
    code: "import { Bubble, BubbleContent } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Bubble align=\"end\"><BubbleContent>请整理这份会议纪要。</BubbleContent></Bubble>\n  );\n}",
  },
  ButtonGroup: {
    id: "ui-button-group",
    title: "按钮组",
    description: "将相邻的相关操作组合在一起。",
    api: "通过 orientation 选择横向或纵向排列。",
    code: "import { ButtonGroup, Button } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <ButtonGroup><Button variant=\"outline\">复制</Button><Button variant=\"outline\">粘贴</Button></ButtonGroup>\n  );\n}",
  },
  Carousel: {
    id: "ui-carousel",
    title: "轮播",
    description: "浏览一组同类内容。",
    api: "CarouselContent 管理滑动区域。CarouselPrevious 和 CarouselNext 提供导航。",
    code: "import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Carousel className=\"w-52\"><CarouselContent>{[1, 2, 3].map((number) => <CarouselItem key={number}><div className=\"rounded-md bg-muted p-8 text-center\">示例 {number}</div></CarouselItem>)}</CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>\n  );\n}",
  },
  ChartContainer: {
    id: "ui-chart",
    title: "图表容器",
    description: "为图表提供语义色和响应式容器。",
    api: "config 定义系列标签和颜色，图表元素从 recharts 导入。",
    code: "import { ChartContainer } from \"@xizhi/design\";\nimport { Bar, BarChart } from \"recharts\";\n\nexport function Example() {\n  return (\n    <ChartContainer config={{ visits: { label: \"访问量\", color: \"var(--chart-1)\" } }} className=\"h-40 w-64\"><BarChart data={[{ visits: 4 }, { visits: 7 }, { visits: 5 }]}><Bar dataKey=\"visits\" fill=\"var(--color-visits)\" radius={4} /></BarChart></ChartContainer>\n  );\n}",
  },
  Checkbox: {
    id: "ui-checkbox",
    title: "复选框",
    description: "选择一个或多个互不冲突的选项。",
    api: "支持 checked、defaultChecked 和 onCheckedChange。请提供标签。",
    code: "import { Checkbox } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <label className=\"flex items-center gap-2\"><Checkbox defaultChecked /> 启用通知</label>\n  );\n}",
  },
  CodeBlock: {
    id: "ui-code-block",
    title: "代码块",
    description: "显示代码片段、语言高亮和复制操作。",
    api: "通过 useHighlightedCode 选择语言和生成高亮内容，CodeBlockCopyButton 可复制原始文本。",
    code: "import { CodeBlock, CodeBlockContent, CodeBlockLine, useHighlightedCode } from \"@xizhi/design\";\n\nexport function Example() {\n  const lines = useHighlightedCode(\"const status = 'ready';\", 'typescript');\n  return (\n    <CodeBlock className=\"w-64\">\n      <CodeBlockContent lineNumbers>\n        {lines.map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)}\n      </CodeBlockContent>\n    </CodeBlock>\n  );\n}",
  },
  Command: {
    id: "ui-command",
    title: "命令列表",
    description: "搜索并执行可用操作。",
    api: "CommandInput 用于筛选，通过 CommandItem 的 onSelect 执行操作。",
    code: "import { useState } from 'react';\nimport { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@xizhi/design';\n\nexport function Example() {\n  const [action, setAction] = useState('');\n\n  return (\n    <div className=\"grid w-full max-w-sm gap-3\">\n      <Command label=\"项目操作\" className=\"border shadow-sm\">\n        <CommandInput placeholder=\"搜索操作\" />\n        <CommandList>\n          <CommandEmpty>没有匹配的操作</CommandEmpty>\n          <CommandGroup heading=\"项目\">\n            <CommandItem onSelect={() => setAction('打开项目')}>打开项目</CommandItem>\n            <CommandItem onSelect={() => setAction('新建文档')}>新建文档</CommandItem>\n            <CommandItem onSelect={() => setAction('归档项目')}>归档项目</CommandItem>\n          </CommandGroup>\n        </CommandList>\n      </Command>\n      <p role=\"status\" className=\"text-sm text-muted-foreground\">{action && `已选择「${action}」`}</p>\n    </div>\n  );\n}",
  },
  ContextMenu: {
    id: "ui-context-menu",
    title: "上下文菜单",
    description: "在目标区域提供右键菜单。",
    api: "通过 ContextMenuTrigger 标记目标区域，ContextMenuItem 定义操作。",
    code: "import { useState } from 'react';\nimport {\n  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem,\n  ContextMenuCheckboxItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuGroup,\n  ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubContent, ContextMenuShortcut,\n} from '@xizhi/design';\n\nexport function Example() {\n  const [action, setAction] = useState('尚未选择操作');\n\n  return (\n    <div className=\"grid w-full max-w-sm gap-3\">\n      <ContextMenu>\n        <ContextMenuTrigger className=\"rounded-lg border border-dashed bg-muted px-4 py-8 text-center\">\n          右键点击「设计规范.pdf」\n        </ContextMenuTrigger>\n        <ContextMenuContent className=\"min-w-44\">\n          <ContextMenuGroup>\n            <ContextMenuLabel>文件操作</ContextMenuLabel>\n            <ContextMenuItem onClick={() => setAction('打开文件')}>打开</ContextMenuItem>\n            <ContextMenuItem onClick={() => setAction('复制文件')}>复制<ContextMenuShortcut>⌘C</ContextMenuShortcut></ContextMenuItem>\n            <ContextMenuItem onClick={() => setAction('重命名文件')}>重命名</ContextMenuItem>\n          </ContextMenuGroup>\n          <ContextMenuSeparator />\n          <ContextMenuSub>\n            <ContextMenuSubTrigger>移动到</ContextMenuSubTrigger>\n            <ContextMenuSubContent>\n              <ContextMenuItem onClick={() => setAction('移到项目资料')}>项目资料</ContextMenuItem>\n              <ContextMenuItem onClick={() => setAction('移到归档')}>归档</ContextMenuItem>\n            </ContextMenuSubContent>\n          </ContextMenuSub>\n          <ContextMenuItem variant=\"destructive\" onClick={() => setAction('移到废纸篓')}>移到废纸篓</ContextMenuItem>\n        </ContextMenuContent>\n      </ContextMenu>\n      <p role=\"status\" className=\"text-sm text-muted-foreground\">{action}</p>\n    </div>\n  );\n}",
  },
  DirectionProvider: {
    id: "ui-direction",
    title: "文本方向",
    description: "为组件树提供从左到右或从右到左的方向。",
    api: "为 DirectionProvider 和页面容器设置相同的 direction / dir。",
    code: "import { DirectionProvider, ButtonGroup, Button } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <DirectionProvider direction=\"rtl\"><div dir=\"rtl\"><ButtonGroup><Button>第一个</Button><Button>第二个</Button></ButtonGroup></div></DirectionProvider>\n  );\n}",
  },
  Drawer: {
    id: "ui-drawer",
    title: "抽屉",
    description: "从页面边缘滑入补充内容。",
    api: "组合 DrawerTrigger、DrawerContent、DrawerTitle 和 DrawerClose。",
    code: "import { Drawer, DrawerTrigger, Button, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Drawer><DrawerTrigger render={<Button />}>打开抽屉</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>项目详情</DrawerTitle><DrawerDescription>在这里查看补充信息。</DrawerDescription></DrawerHeader><DrawerFooter><DrawerClose render={<Button variant=\"outline\" />}>关闭</DrawerClose></DrawerFooter></DrawerContent></Drawer>\n  );\n}",
  },
  Empty: {
    id: "ui-empty",
    title: "空状态",
    description: "说明列表为空时如何开始。",
    api: "通过 EmptyTitle 和 EmptyDescription 提示下一步。",
    code: "import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, Button } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Empty><EmptyHeader><EmptyTitle>暂无项目</EmptyTitle><EmptyDescription>新建项目后即可开始协作。</EmptyDescription></EmptyHeader><EmptyContent><Button>新建项目</Button></EmptyContent></Empty>\n  );\n}",
  },
  Field: {
    id: "ui-field",
    title: "表单字段",
    description: "将标签、输入控件、说明和错误组合在一起。",
    api: "用 FieldLabel 的 htmlFor 关联输入控件。",
    code: "import { Field, FieldLabel, Input, FieldDescription } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Field className=\"w-64\"><FieldLabel htmlFor=\"project-name\">项目名称</FieldLabel><Input id=\"project-name\" /><FieldDescription>用于团队内识别此项目。</FieldDescription></Field>\n  );\n}",
  },
  Form: {
    id: "ui-form",
    title: "表单",
    description: "提供表单提交和验证的基础容器。",
    api: "使用原生表单事件或 onFormSubmit 处理提交，带 name 的输入可被收集。",
    code: "import { useId, useState } from 'react';\nimport { Form, Field, FieldLabel, FieldDescription, Input, Textarea, Button } from '@xizhi/design';\n\nexport function Example() {\n  const nameId = useId();\n  const descriptionId = useId();\n  const [saved, setSaved] = useState('');\n\n  return (\n    <Form\n      className=\"grid w-full max-w-sm gap-5\"\n      onSubmit={(event) => {\n        event.preventDefault();\n        setSaved(String(new FormData(event.currentTarget).get('name') ?? ''));\n      }}\n    >\n      <Field className=\"gap-2\">\n        <FieldLabel htmlFor={nameId}>名称</FieldLabel>\n        <Input id={nameId} name=\"name\" placeholder=\"输入项目名称\" required />\n        <FieldDescription>此名称将显示在项目列表中。</FieldDescription>\n      </Field>\n      <Field className=\"gap-2\">\n        <FieldLabel htmlFor={descriptionId}>说明</FieldLabel>\n        <Textarea id={descriptionId} name=\"description\" placeholder=\"填写项目简介（可选）\" rows={3} />\n      </Field>\n      <div className=\"flex items-center gap-3 border-t border-border pt-4\">\n        <Button type=\"submit\">保存</Button>\n        <p role=\"status\" className=\"text-sm text-muted-foreground\">{saved && `已保存「${saved}」`}</p>\n      </div>\n    </Form>\n  );\n}",
  },
  InputGroup: {
    id: "ui-input-group",
    title: "输入控件组",
    description: "在输入框旁展示前缀、后缀或相关操作。",
    api: "使用 InputGroupInput 或 InputGroupTextarea 作为主控件。variant 可选 default 或 gradient，渐变适用于带图标的搜索框；悬停、按下、聚焦和错误状态通过外层边框反馈。",
    code: "import { InputGroup, InputGroupInput, InputGroupAddon } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <InputGroup className=\"w-64\"><InputGroupInput aria-label=\"域名\" placeholder=\"工作区\" /><InputGroupAddon align=\"inline-end\">.example.com</InputGroupAddon></InputGroup>\n  );\n}",
  },
  InputOTP: {
    id: "ui-input-otp",
    title: "验证码输入",
    description: "按字符位置展示验证码输入。",
    api: "maxLength 指定长度，InputOTPSlot 的 index 从 0 开始。",
    code: "import { InputOTP, InputOTPGroup, InputOTPSlot } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <InputOTP maxLength={4} aria-label=\"验证码\"><InputOTPGroup>{[0, 1, 2, 3].map((index) => <InputOTPSlot key={index} index={index} />)}</InputOTPGroup></InputOTP>\n  );\n}",
  },
  Item: {
    id: "ui-item",
    title: "列表项",
    description: "组合列表项的标题、描述、媒体和操作。",
    api: "使用 ItemContent 包含标题和描述。可将操作放入 ItemActions。",
    code: "import { Item, ItemContent, ItemTitle, ItemDescription } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Item variant=\"outline\"><ItemContent><ItemTitle>设计规范</ItemTitle><ItemDescription>查看项目的视觉规范。</ItemDescription></ItemContent></Item>\n  );\n}",
  },
  Kbd: {
    id: "ui-kbd",
    title: "键盘按键",
    description: "按键提示使用统一的视觉表达。",
    api: "通过 KbdGroup 组合多个 Kbd。",
    code: "import { KbdGroup, Kbd } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>\n  );\n}",
  },
  Label: {
    id: "ui-label",
    title: "字段标签",
    description: "为输入控件提供可见名称。",
    api: "用 htmlFor 关联控件的 id。",
    code: "import { Label, Input } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <div className=\"grid gap-2\"><Label htmlFor=\"label-example\">邮箱</Label><Input id=\"label-example\" type=\"email\" /></div>\n  );\n}",
  },
  Marker: {
    id: "ui-marker",
    title: "消息标记",
    description: "在消息流里插入状态或分隔提示。",
    api: "MarkerContent 承载文字，MarkerIcon 可提供辅助视觉提示。",
    code: "import { Marker, MarkerContent } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Marker><MarkerContent>已连接工作区</MarkerContent></Marker>\n  );\n}",
  },
  MessageScroller: {
    id: "ui-message-scroller",
    title: "消息滚动区",
    description: "在会话中维护消息位置和滚动。",
    api: "在 MessageScrollerProvider 内组合 Viewport、Content 和 Item。",
    code: "import {\n  MessageScroller, MessageScrollerButton, MessageScrollerContent,\n  MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport,\n} from \"@xizhi/design/message-scroller\";\n\nexport function Example() {\n  return (\n    <MessageScrollerProvider defaultScrollPosition=\"start\">\n      <MessageScroller className=\"h-56 w-full max-w-lg rounded-lg border bg-card\">\n        <MessageScrollerViewport aria-label=\"示例会话\">\n          <MessageScrollerContent className=\"gap-3 px-4 py-3\">\n            {Array.from({ length: 16 }, (_, index) => (\n              <MessageScrollerItem key={index} messageId={String(index)}>\n                <div className=\"w-fit rounded-md bg-muted px-3 py-2 text-sm\">项目更新 · 第 {index + 1} 条</div>\n              </MessageScrollerItem>\n            ))}\n          </MessageScrollerContent>\n        </MessageScrollerViewport>\n        <MessageScrollerButton aria-label=\"滚动到最新消息\" />\n      </MessageScroller>\n    </MessageScrollerProvider>\n  );\n}",
  },
  NavigationMenu: {
    id: "ui-navigation-menu",
    title: "导航菜单",
    description: "为站点提供导航链接和分组。",
    api: "组合 NavigationMenuList、NavigationMenuItem 和 NavigationMenuLink。",
    code: "import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href=\"/\">首页</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>\n  );\n}",
  },
  Questionnaire: {
    id: "ui-questionnaire",
    title: "问卷",
    description: "收集结构化的用户反馈。",
    api: "在 QuestionnaireItem 中放入问题标题、说明和对应控件。",
    code: "import { Questionnaire, QuestionnaireItem, QuestionnaireTitle, QuestionnaireInput } from \"@xizhi/design/questionnaire\";\n\nexport function Example() {\n  return (\n    <Questionnaire><QuestionnaireItem name=\"feedback\"><QuestionnaireTitle>你希望改进什么？</QuestionnaireTitle><QuestionnaireInput placeholder=\"填写建议\" /></QuestionnaireItem></Questionnaire>\n  );\n}",
  },
  RadioGroup: {
    id: "ui-radio-group",
    title: "单选组",
    description: "从互斥选项中选择一项。",
    api: "由 RadioGroup 管理 value，RadioGroupItem 各自提供 value 和标签。",
    code: "import { RadioGroup, RadioGroupItem } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <RadioGroup defaultValue=\"weekly\" aria-label=\"通知频率\"><label className=\"flex items-center gap-2\"><RadioGroupItem value=\"weekly\" />每周</label><label className=\"flex items-center gap-2\"><RadioGroupItem value=\"monthly\" />每月</label></RadioGroup>\n  );\n}",
  },
  ResizablePanelGroup: {
    id: "ui-resizable",
    title: "可调整面板",
    description: "通过拖动或键盘调整相邻区域比例。",
    api: "使用 ResizablePanel 包装内容，在相邻区域之间内置 ResizableHandle。",
    code: "import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <ResizablePanelGroup className=\"h-44 w-full max-w-xl overflow-hidden rounded-lg border bg-card\"><ResizablePanel><div className=\"h-full bg-muted p-5\"><strong>项目列表</strong><p className=\"mt-2 text-sm text-muted-foreground\">拖动中间分隔线调整宽度。</p></div></ResizablePanel><ResizableHandle withHandle /><ResizablePanel><div className=\"p-5\"><strong>项目详情</strong><p className=\"mt-2 text-sm text-muted-foreground\">也可以聚焦分隔线并使用方向键。</p></div></ResizablePanel></ResizablePanelGroup>\n  );\n}",
  },
  Sheet: {
    id: "ui-sheet",
    title: "侧边浮层",
    description: "从侧边展开任务或设置详情。",
    api: "通过 SheetContent 的 side 设置出现方向，使用 SheetTitle 命名。",
    code: "import { Sheet, SheetTrigger, Button, SheetContent, SheetHeader, SheetTitle, SheetDescription } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Sheet><SheetTrigger render={<Button />}>打开面板</SheetTrigger><SheetContent><SheetHeader><SheetTitle>项目设置</SheetTitle><SheetDescription>在这里管理项目选项。</SheetDescription></SheetHeader></SheetContent></Sheet>\n  );\n}",
  },
  Sidebar: {
    id: "ui-sidebar",
    title: "侧栏",
    description: "为应用提供可折叠的导航区。",
    api: "将 Sidebar 放在 SidebarProvider 内，SidebarTrigger 用于切换。在 SidebarMenuItem 内把 SidebarMenuBadge 放在按钮旁，variant 可设为 dot、count 或 loading，图标折叠态也会显示。loading 可用于标记正在生成的会话。通过按钮的 aria-label 提供新动态或未读数量。",
    code: "import { Folder, LayoutDashboard, Settings } from 'lucide-react';\nimport {\n  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,\n  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton,\n  SidebarMenuItem, SidebarProvider,\n} from \"@xizhi/design\";\n\nconst sections = [\n  { label: '工作台', Icon: LayoutDashboard, active: true },\n  { label: '项目', Icon: Folder, active: false },\n];\n\nexport function Example() {\n  return (\n    <SidebarProvider className=\"h-64 !min-h-0 w-full max-w-xl overflow-hidden rounded-xl border bg-card\">\n      <Sidebar collapsible=\"none\" className=\"!w-40 shrink-0 border-r sm:!w-48\">\n        <SidebarHeader className=\"border-b px-3 py-4\">\n          <span className=\"text-sm font-semibold\">Xizhi 工作区</span>\n        </SidebarHeader>\n        <SidebarContent>\n          <SidebarGroup>\n            <SidebarGroupLabel>工作区导航</SidebarGroupLabel>\n            <SidebarGroupContent>\n              <SidebarMenu>\n                {sections.map(({ label, Icon, active }) => (\n                  <SidebarMenuItem key={label}>\n                    <SidebarMenuButton isActive={active}><Icon aria-hidden=\"true\" />{label}</SidebarMenuButton>\n                  </SidebarMenuItem>\n                ))}\n              </SidebarMenu>\n            </SidebarGroupContent>\n          </SidebarGroup>\n        </SidebarContent>\n        <SidebarFooter>\n          <SidebarMenu>\n            <SidebarMenuItem><SidebarMenuButton><Settings aria-hidden=\"true\" />设置</SidebarMenuButton></SidebarMenuItem>\n          </SidebarMenu>\n        </SidebarFooter>\n      </Sidebar>\n      <section className=\"min-w-0 grow p-5\">\n        <h3 className=\"text-base font-semibold\">工作台</h3>\n        <p className=\"mt-2 text-sm text-muted-foreground\">这里展示当前项目和最近活动。</p>\n      </section>\n    </SidebarProvider>\n  );\n}",
  },
  Spinner: {
    id: "ui-spinner",
    title: "加载指示",
    description: "展示尚未结束的等待状态。",
    api: "可通过 aria-label 为加载状态提供具体说明。",
    code: "import { Spinner } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Spinner aria-label=\"正在加载项目\" />\n  );\n}",
  },
  Table: {
    id: "ui-table",
    title: "表格",
    description: "按行和列组织结构化数据。",
    api: "variant 可选 bordered 或 borderless，默认无外边框，两种样式均保留行分隔线。用 TableHead 声明列标题。",
    code: "import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Table variant=\"bordered\"><TableHeader><TableRow><TableHead>项目</TableHead><TableHead>状态</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>设计规范</TableCell><TableCell>已完成</TableCell></TableRow></TableBody></Table>\n  );\n}",
  },
  Toast: {
    id: "ui-toast",
    title: "通知浮层",
    description: "以浮层显示短暂的操作反馈。",
    api: "挂载 BaseToaster，调用 baseToast.add 创建通知。",
    code: "import { BaseToaster, Button, baseToast } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <><BaseToaster /><Button onClick={() => baseToast.add({ title: \"已保存\", description: \"项目设置已更新。\" })}>显示通知</Button></>\n  );\n}",
  },
  Toggle: {
    id: "ui-toggle",
    title: "切换按钮",
    description: "切换一个独立的按下状态，例如文字加粗。",
    api: "使用 pressed 和 onPressedChange 管理状态，或用 defaultPressed 设置初始值。",
    code: "import { useState } from 'react';\nimport { Toggle } from \"@xizhi/design\";\n\nexport function Example() {\n  const [bold, setBold] = useState(false);\n\n  return (\n    <div className=\"grid w-full max-w-sm gap-3\">\n      <Toggle variant=\"outline\" className=\"justify-self-start\" pressed={bold} onPressedChange={setBold}>\n        粗体\n      </Toggle>\n      <p className={bold ? \"font-bold\" : \"font-normal\"}>点击「粗体」切换这段文字的字重。</p>\n    </div>\n  );\n}",
  },
  ToggleGroup: {
    id: "ui-toggle-group",
    title: "切换按钮组",
    description: "将相互关联的切换按钮组成工具栏，例如选择文字对齐方式。",
    api: "使用 value 和 onValueChange 管理按下项。默认单选；开启 multiple 后可同时选择多项。方向键用于在按钮间移动焦点。",
    code: "import { useState } from 'react';\nimport { ToggleGroup, ToggleGroupItem } from \"@xizhi/design\";\n\nconst alignments = [\n  { value: 'left', label: '左对齐', className: 'text-left' },\n  { value: 'center', label: '居中', className: 'text-center' },\n  { value: 'right', label: '右对齐', className: 'text-right' },\n];\n\nexport function Example() {\n  const [value, setValue] = useState<string[]>(['left']);\n  const alignment = alignments.find((option) => option.value === value[0]) ?? alignments[0];\n\n  return (\n    <div className=\"grid w-full max-w-sm gap-3\">\n      <ToggleGroup\n        variant=\"outline\"\n        aria-label=\"文字对齐\"\n        value={value}\n        onValueChange={(next) => { if (next.length > 0) setValue(next); }}\n      >\n        {alignments.map(({ value, label }) => (\n          <ToggleGroupItem key={value} value={value}>{label}</ToggleGroupItem>\n        ))}\n      </ToggleGroup>\n      <p className={`rounded-md border border-border p-3 ${alignment.className}`}>\n        这段文字会跟随工具栏切换对齐方式。\n      </p>\n    </div>\n  );\n}",
  },
  Trace: {
    id: "ui-trace",
    title: "执行轨迹",
    description: "展示任务的步骤和运行状态。",
    api: "TraceLine 支持 running、error、pending 状态，TraceTitle 描述步骤。",
    code: "import { Trace, TraceLine, TraceTitle } from \"@xizhi/design\";\n\nexport function Example() {\n  return (\n    <Trace className=\"w-64\"><TraceLine><TraceTitle>已读取项目文档</TraceTitle></TraceLine><TraceLine status=\"running\"><TraceTitle>正在生成摘要</TraceTitle></TraceLine></Trace>\n  );\n}",
  },
  Select: {
    id: 'ui-select',
    title: '组合下拉选择',
    description: "提供下拉选择、原生选择和可输入搜索的选项。",
    api: "默认入口用于普通下拉选择。使用 Select.Native 和 Select.Option 保留系统原生交互；使用 Select.Search 和搜索子组件筛选选项。选择框可通过 SelectTrigger 的 variant 选择有边框或无边框。",
    code: "import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@xizhi/design';\n\nexport function Example() {\n  return (\n    <Select defaultValue=\"zh\" items={[{ value: 'zh', label: '中文' }, { value: 'en', label: '英语' }]}>\n      <SelectTrigger aria-label=\"语言\"><SelectValue /></SelectTrigger>\n      <SelectContent>\n        <SelectItem value=\"zh\">中文</SelectItem>\n        <SelectItem value=\"en\">英语</SelectItem>\n      </SelectContent>\n    </Select>\n  );\n}",
  },
};
