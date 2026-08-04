/**
 * DLD 设计系统 — Design Tokens
 * 命名采用「英文语义名」，与组件在 Figma 中真正绑定的 Variables 对齐
 * （这样将来建 Code Connect 时零返工）。
 *
 * 每条都标注了来源：
 *   [var]  = 直接来自 Figma 绑定变量（get_variable_defs，最可信）
 *   [spec] = 来自规范页文字标注（颜色页 257:4119 / 字号页 315:2789）
 * 注释里的「中文名」是规范页给人看的别名，方便你对照。
 */

export const color = {
  // ---------- Brand 品牌 ----------
  /** [var] System/Primary · 中文:brand1 — 品牌色、主按钮、补贴价 */
  primary: "#FE2C55",
  /** [spec] brand1-bg — 优惠券底色、品牌标签底色 (primary 6%) */
  primaryBg: "rgba(254, 44, 85, 0.06)",
  /** [spec] 渐变色 — 主按钮（起止点请按 Figma 实际微调） */
  primaryGradient: "linear-gradient(90deg, #FF5C8A 0%, #FE2C55 100%)",

  // ---------- Text 文字（浅色背景）----------
  /** [var] Text/TextPrimary · text0 — 标题、强调文字 */
  textPrimary: "#161823",
  /** [spec] text1 — 次要信息、未选中文案 (90%) */
  textSecondary: "rgba(22, 24, 35, 0.9)",
  /** [spec] text2 — 次要信息2、筛选未选中 (75%) */
  textTertiary75: "rgba(22, 24, 35, 0.75)",
  /** [var] Text/TextTertiary · text3 — 辅助信息、划线价、分隔符 (60%) */
  textTertiary: "rgba(22, 24, 35, 0.6)",
  /** [spec] text4 — 压图标签、图片选择器底色 (50%) */
  textQuaternary50: "rgba(22, 24, 35, 0.5)",
  /** [spec] text5 — 辅助信息2、页面脚注 (40%) */
  textQuaternary: "rgba(22, 24, 35, 0.4)",
  /** [spec] blue — 链接色 */
  textLink: "#04498D",
  /** [var] Text/ConstTextInverse — 反色文字（深底/品牌底上的白字） */
  textInverse: "#FFFFFF",
  /** [var] Text/ConstTextInverse2 — 反色文字次级（白 90%，如 Toast 加载文案） */
  textInverse90: "rgba(255, 255, 255, 0.9)",
  /** 反色文字弱级（白 60%，如 Toast 关闭图标） */
  textInverse60: "rgba(255, 255, 255, 0.6)",

  // ---------- Background 背景 ----------
  /** [var] BG/BGPrimary — 卡片、主体背景 */
  bgPrimary: "#FFFFFF",
  /** [spec] bg1 — 页面级背景 */
  bgPage: "#F3F3F4",
  /** [spec] bg0 — 标签、筛选器、按钮底色 (text 4%) */
  bgFill: "rgba(22, 24, 35, 0.04)",
  /** [spec] mengceng1 — 蒙层、压图标签底色 (黑 50%) */
  mask: "rgba(0, 0, 0, 0.5)",
  /** Toast 深色底 — text0 (#161823) 90%（与设计规范对齐；记得 Figma 的 BG/ToastDefault 同步） */
  toastBg: "rgba(22, 24, 35, 0.9)",

  // ---------- Line 描边/分割线 ----------
  /** [var] Line/LineReverse2 — 描边 (text 12%) */
  lineReverse: "rgba(22, 24, 35, 0.12)",
  /** [spec] line — 文字间分割线 (20%) */
  line: "rgba(22, 24, 35, 0.2)",
  /** [spec] line1 — 模块/标签边线 (8%) */
  lineLight: "rgba(22, 24, 35, 0.08)",

  // ---------- Functional 功能/品质 ----------
  /** [var] 功能色/品质尊贵/#04-GOLDEN — 会员、品质、保障 文字 */
  goldenText: "#B26800",
  /** [var] 功能色/品质尊贵/#01-GOLDEN — 会员、品质 背景 */
  goldenBg: "#FFF4E5",
  /** [spec] gold — 品牌名称、商品卖点 */
  gold: "#9C614A",
  /** [spec] orange — 提醒、交易流程标签 */
  orange: "#FF720D",
  /** [spec] orange-bg (8%) */
  orangeBg: "rgba(255, 114, 13, 0.08)",
  /** [spec] green — 功能、支付成功 */
  green: "#15CE7E",

  // ---------- Dark 深色背景 ----------
  /** [spec] dark-text0 — 深底:标题、强调 */
  darkTextPrimary: "#FFFFFF",
  /** [spec] dark-text1 — 深底:次要信息 (70%) */
  darkTextSecondary: "rgba(255, 255, 255, 0.7)",
  /** [spec] dark-text2 — 深底:辅助信息 (40%) */
  darkTextTertiary: "rgba(255, 255, 255, 0.4)",
  /** [spec] dark-bg/text — 深底:背景色 (20%) */
  darkBgText: "rgba(255, 255, 255, 0.2)",
  /** [spec] dark-bg — 深底:背景色 (8%) */
  darkBg: "rgba(255, 255, 255, 0.08)",
} as const;

export type ColorToken = keyof typeof color;

/**
 * 文字 Token — 字体:苹方-简 (PingFang SC)
 * [var] Font/CN = PingFang SC；规则:正常文字不加粗，10pt 为最小字号。
 */
export const text = {
  family: '"PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif',

  /** 品牌字体：抖音美好体 Bold（抖音神店、心动榜 等品牌文字用）
   *  需把 DouyinSansBold.ttf 放到 public/fonts/，并已在 index.css 注册 */
  brandFamily: '"Douyin Sans", "PingFang SC", sans-serif',

  /** 特殊字体：MF YuanHei 造字工房元黑体（新功能 / 筛选器强调用） */
  featureFamily: '"MF YuanHei", "PingFang SC", sans-serif',

  weight: {
    regular: 400, // [var] CN/Regular
    medium: 500,  // [var] CN/Medium（强调时用）
  },

  /** 字号（px，与 Figma 的 dp 一一对应） */
  size: {
    price: 30,        // 数字价格(大)
    price2: 26,       // 数字价格
    titleXL: 24,      // 大标题
    shelfNum: 22,     // 货架数字
    title: 18,        // 商详标题、内流商品标题、poi标题
    titleHalf: 17,    // 半屏标题、顶部标题
    sectionTitle: 16, // 商详模块标题、街区顶部 tab
    btn: 15,          // btn 文案、内容正文、内容标题
    body: 14,         // [var] P1_14 货架商品标题、tab切换、搜索框暗文
    filter: 13,       // 筛选文字、展开更多按钮
    aux: 12,          // [var] P3_12 商品辅助信息、搜索标题、价格 ¥
    subsidy: 11,      // 补贴信息、划线价、标签文字
    tag: 10,          // 锚点、推荐标签、优惠券角标（最小字号）
  },

  /** 预设文字样式（对应 Figma 的 CN/* 文字变量） */
  style: {
    /** [var] CN/Regular/P1_14 */
    p1Regular: { fontSize: 14, fontWeight: 400, lineHeight: "20px" },
    /** [var] CN/Medium/P1_14 */
    p1Medium: { fontSize: 14, fontWeight: 500, lineHeight: "20px" },
    /** [var] CN/P3-Regular 12pt */
    p3Regular: { fontSize: 12, fontWeight: 400, lineHeight: "16px" },
  },
} as const;

export type FontSizeToken = keyof typeof text.size;

/**
 * 间距 Token
 * 来源：Figma《DLD设计规范》边距页 (node 9:3882)
 */
export const space = {
  /** 页面左右边距 —— 按页面类型选用 */
  page: {
    /** 8px：以图片展示的双 feed 形式（瀑布流） */
    feed: 8,
    /** 12px：无卡片的页面（首页、搜索、poi 等） */
    plain: 12,
    /** 20px：内容、专区、运营活动等强视觉表现页面 */
    rich: 20,
  },
} as const;

/**
 * 圆角 Token
 * 来源：Figma《DLD设计规范》图片页 (node 788:16194)
 */
export const radius = {
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
} as const;

/**
 * 图片 Token（1:1 正方形）
 * 规则：最大 110、最小 36，尽量 4 的倍数；圆角按尺寸选；统一加 0.5px 内描边。
 */
export const image = {
  /** 常用 1:1 尺寸（px） */
  sizes: [110, 100, 92, 88, 80, 72, 48, 36] as const,
  /** 统一内描边：#161823 4% / 0.5px */
  border: "0.5px solid rgba(22, 24, 35, 0.04)",
  /** 按尺寸取圆角：≥80 用 12；80 以下用 8；36–48 可用 6（这里默认 8） */
  radiusFor(size: number): number {
    if (size >= 80) return radius.xl; // 12
    return radius.lg; // 8
  },
} as const;

