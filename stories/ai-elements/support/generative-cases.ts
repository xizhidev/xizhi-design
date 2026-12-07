type Node = { _type: string; [property: string]: unknown };

const title = (text: string): Node => ({ _type: "Header", text });
const text = (value: string): Node => ({ _type: "Caption", value });
const fact = (label: string, value: string): Node => ({ _type: "Fact", label, value });
const row = (...children: Node[]): Node => ({ _type: "Row", children });
const badge = (value: string): Node => ({ _type: "Badge", value });
const action = (label: string): Node => ({ _type: "Button", label, _action: { type: label } });
const input = (name: string, label: string, placeholder: string): Node => ({ _type: "Input", name, label, placeholder, required: true });
const options = (labels: string[]) => labels.map((label) => ({ label, value: label }));
const select = (name: string, label: string, labels: string[]): Node => ({ _type: "Select", name, label, options: options(labels) });
const timeline = (...items: [time: string, title: string][]): Node => ({
  _type: "Timeline", items: items.map(([time, title]) => ({ time, title })),
});
const table = (headers: string[], rows: string[][]): Node => ({ _type: "Table", columns: headers.map((label) => ({ label })), rows });

const chart = (variant: "bar" | "line" | "area", points: [string, number][]): Node => ({
  _type: "Chart", variant, showAxis: true, data: points.map(([label, value]) => ({ label, value })),
});

function card(heading: string, ...children: Node[]) {
  return { children: [title(heading), ...children] };
}

function form(heading: string, submit: string, ...children: Node[]) {
  return {
    ...card(heading, ...children), asForm: true,
    confirm: { label: submit, _action: { type: submit } },
    cancel: { label: "清空表单", _action: { type: "清空表单" } },
  };
}

const visualization = (title: string, variant: string, values: [string, number, number?][]): Node => ({
  _type: "DataVisualization", title, variant,
  data: values.map(([label, value, secondary]) => ({ label, value, secondary })),
});
const weekly: [string, number, number][] = [["周一", 37, 18], ["周二", 51, 25], ["周三", 46, 42], ["周四", 63, 33], ["周五", 74, 48]];
const channels: [string, number][] = [["站内", 48], ["搜索", 32], ["活动", 19], ["推荐", 13], ["直达", 7]];
const candleValues = [
  [102, 109, 99, 106], [106, 109, 101, 103], [103, 111, 102, 110],
  [110, 114, 106, 108], [108, 117, 107, 115], [115, 117, 109, 112],
];

export const generativeCases = {
  chartTrends: card("本周产品指标",
    visualization("每日活跃用户（千人）", "line", weekly),
    visualization("每日使用时长（小时）", "area", weekly),
    visualization("新增账号与付费账号", "combo", weekly)),
  chartBreakdown: card("渠道分布与转化",
    visualization("各渠道访问量（千次）", "bar", channels),
    visualization("各渠道占比", "pie", channels),
    visualization("渠道贡献", "donut", channels),
    visualization("客户来源构成", "treemap", channels),
    visualization("从曝光到下单", "funnel", [["曝光", 850], ["点击", 480], ["加购", 260], ["支付", 140]])),
  chartCompare: card("团队能力与运营对比",
    visualization("各组已完成与待完成", "stacked", weekly),
    visualization("服务评分", "radar", [["稳定性", 85], ["速度", 78], ["质量", 93], ["体验", 92], ["支持", 88]]),
    visualization("各项目完成率", "radial", channels),
    visualization("不同批次耗时（毫秒）", "scatter", weekly)),
  chartMarket: card("模拟行情 · 日线",
    text("开盘、最高、最低和收盘价均为示例数据。"),
    { _type: "DataVisualization", title: "日 K 线（合成数据）", variant: "candlestick", candles: candleValues.map(([open, high, low, close], index) => ({ label: `11/${index + 20}`, open, high, low, close })) },
    visualization("成交量（千手）", "bar", [["20 日", 37], ["21 日", 28], ["22 日", 67], ["23 日", 47], ["24 日", 72], ["25 日", 33]])),
  expense: form("差旅报销申请", "提交报销",
    row(input("reason", "报销事由", "客户现场联调"), { _type: "Input", name: "amount", label: "金额（元）", inputType: "number", min: 1, required: true }),
    row(select("category", "费用类别", ["交通", "住宿", "餐饮"]), { _type: "DatePicker", name: "date", label: "费用日期" }),
    { _type: "Input", name: "note", label: "备注", multiline: true, placeholder: "填写项目编号或补充说明" },
    { _type: "Checkbox", name: "confirmed", label: "我已核对金额和凭证" }),
  projectIntake: form("发布评审申请", "提交评审",
    row(input("project", "项目名称", "多品牌主题发布"), select("environment", "目标环境", ["测试环境", "灰度环境", "正式环境"])),
    { _type: "RadioGroup", name: "risk", label: "影响范围", options: options(["仅内部", "部分用户", "所有用户"]) },
    { _type: "CheckboxGroup", name: "checks", label: "已完成检查", options: options(["自动化测试", "迁移验证", "回滚演练"]) },
    { _type: "Input", name: "rollback", label: "回滚计划", multiline: true, required: true }),

  listing: card("河畔阅读公寓", badge("周末可入住"), text("南向窗边阅读区，步行 6 分钟到地铁。"), row(fact("每晚", "¥480"), fact("入住人数", "2 人")), action("收藏房源")),
  booking: form("预订梧桐小馆", "确认订位", text("可选择靠窗或露台，餐厅将保留座位 15 分钟。"), input("guest", "联系人", "怎么称呼你？"), select("party", "就餐人数", ["2 人", "4 人", "6 人"]), { _type: "DatePicker", name: "date", label: "到店日期" }, { _type: "RadioGroup", name: "seat", label: "座位偏好", options: options(["靠窗", "露台"]) }, { _type: "Checkbox", name: "reminder", label: "提前一小时提醒" }),
  order: card("手冲咖啡套装已发货", badge("运输中"), timeline(["周一 09:20", "卖家已打包"], ["周二 14:35", "抵达上海分拨中心"], ["预计周三", "送达自提柜"])),
  flight: card("航班动态 · 模拟航班 YW327", badge("登机口已更新"), row(fact("出发", "虹桥 14:40"), fact("到达", "成都 17:35"), fact("登机口", "22B")), text("建议在 14:10 前抵达登机口。")),
  portfolio: card("模拟投资组合", row(fact("总市值", "¥81,620"), fact("今日变化", "+¥320")), chart("bar", [["基金", 48972], ["债券", 24486], ["现金", 8162]]), table(["类别", "占比", "市值"], [["指数基金", "60%", "¥48,972"], ["债券基金", "30%", "¥24,486"], ["现金", "10%", "¥8,162"]])),
  createEvent: form("安排周五设计评审", "创建日程", input("title", "会议主题", "组件库设计评审"), { _type: "DatePicker", name: "date", label: "日期" }, select("slot", "时段", ["10:00–10:45", "14:00–14:45"])),
  viewEvent: card("设计系统双周评审", row(fact("时间", "周五 14:00–14:45"), fact("地点", "线上会议")), text("议程：主题对比、卡片排版与可访问性检查。"), action("加入日程")),
  weather: card("杭州 · 当前天气", row(fact("气温", "23 °C"), fact("体感", "24 °C"), fact("降雨概率", "30%")), text("多云，午后可能有阵雨。")),
  ride: card("接驾进度", badge("司机距你约 4 分钟"), row(fact("车辆", "银色电动车"), fact("上车点", "园区东门")), action("确认上车点")),
  email: form("给项目组的邮件草稿", "保存草稿", input("to", "收件人", "项目组"), input("subject", "主题", "周五联调安排"), { _type: "Input", name: "body", label: "正文", multiline: true, defaultValue: "大家好，请在周四下班前更新联调清单。" }),
  cart: card("露营用品购物车", table(["商品", "数量", "小计"], [["折叠坐垫", "2", "¥78"], ["便携营灯", "1", "¥89"]]), fact("合计", "¥167"), action("确认清单")),
  playlist: card("适合专注的播放列表", timeline(["03:42", "清晨的站台"], ["05:15", "窗边的雨"], ["04:08", "绕湖一圈"]), action("收藏歌单")),
  channel: form("发送项目进展", "保存频道草稿", select("channel", "频道", ["设计周会", "上线协作"]), { _type: "Input", name: "message", label: "消息内容", multiline: true, defaultValue: "验收环境已就绪，请更新测试结果。" }),
  receipt: card("采购收据 · YW-042", badge("已支付"), table(["项目", "金额"], [["设计素材包", "¥199"], ["税费", "¥12"]]), fact("实付", "¥211")),
  users: card("近三周活跃用户", row(fact("本周", "4,860"), fact("环比", "+12%")), chart("area", [["20 周", 4010], ["21 周", 4340], ["22 周", 4860]]), table(["周次", "活跃人数"], [["第 20 周", "4,010"], ["第 21 周", "4,340"], ["第 22 周", "4,860"]])),
  player: card("林夏 · 球员档案", badge("中场"), row(fact("出场", "18"), fact("进球", "6"), fact("助攻", "9")), text("擅长从右路推进并创造传球空间。")),
  conference: card("从设计令牌到多品牌主题", row(fact("时间", "15:00–15:40"), fact("场地", "二楼 · 工作坊区")), text("现场演示如何验证多套主题的对比度。"), action("收藏议程")),
  confirm: card("归档已完成的项目？", { _type: "Alert", title: "归档后仍可搜索", description: "这次会话将从活跃列表移到归档列表。", tone: "info" }, row(action("确认归档"), action("继续保留"))),
  response: card("接口响应时间", row(fact("中位数", "125 ms"), fact("P95", "380 ms"), fact("目标", "500 ms 以内")), chart("line", [["09:00", 291], ["10:00", 310], ["11:00", 380], ["12:00", 340]]), table(["时段", "P95"], [["09:00", "291 ms"], ["10:00", "310 ms"], ["11:00", "380 ms"], ["12:00", "340 ms"]])),
  task: form("新建回归测试任务", "保存任务", input("title", "任务标题", "检查深色主题对比度"), select("priority", "优先级", ["普通", "较高", "紧急"]), { _type: "DatePicker", name: "due", label: "截止日期" }),
  purchase: card("软件采购审批", text("设计协作服务 · 5 个席位，按年订阅。"), row(fact("年度预算", "¥3,600"), fact("申请部门", "产品设计")), row(action("同意申请"), action("退回补充"))),
  tickets: card("技术支持工单", badge("3 条待跟进"), table(["编号", "问题", "状态"], [["YW-102", "单点登录跳转", "处理中"], ["YW-107", "附件预览失败", "待复现"], ["YW-109", "导出字段缺失", "待确认"]])),
};


export const casePrompts: Record<keyof typeof generativeCases, string> = {
  chartTrends: "用折线、面积和组合图整理一下本周的产品指标。",
  chartBreakdown: "看看流量从哪儿来，再画一张转化漏斗。",
  chartCompare: "把各组完成率和服务能力放在一起比较。",
  chartMarket: "画一个日 K 线图，下面配成交量。",
  expense: "帮我生成一张差旅报销表。",
  projectIntake: "准备发布评审表，把风险和回滚计划也加上。",
  listing: "找一间周末可住的河边公寓，两个人。",
  booking: "帮我在梧桐小馆订个周末的位置。",
  order: "我的手冲咖啡套装到哪儿了？",
  flight: "帮我看下去成都的航班和登机口。",
  portfolio: "看一下模拟投资组合里各类资产占多少。",
  createEvent: "帮我安排一场周五的设计评审。",
  viewEvent: "这周的设计系统评审几点开始？",
  weather: "杭州现在天气怎么样，出门要带伞吗？",
  ride: "司机什么时候到？在哪儿上车？",
  email: "帮我写封邮件，请项目组更新联调清单。",
  cart: "把这几件露营用品加到清单，算一下总价。",
  playlist: "给我整理一份适合专注时听的歌单。",
  channel: "帮我写一条频道消息，通知大家验收环境已就绪。",
  receipt: "打开上次购买设计素材的收据。",
  users: "画个图看看最近三周的活跃用户趋势。",
  player: "介绍一下球队的中场球员林夏。",
  conference: "今天有什么和多品牌主题相关的会议？",
  confirm: "帮我归档已经完成的项目，先让我确认。",
  response: "检查今天接口的 P95 响应时间，看看峰值是多少。",
  task: "帮我新建一条回归测试任务。",
  purchase: "整理一下设计协作服务的采购申请，给我审批。",
  tickets: "哪些技术支持工单还需要跟进？",
};
