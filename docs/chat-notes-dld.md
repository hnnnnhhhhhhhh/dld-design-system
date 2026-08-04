> 本文档是从另一个对话迁移过来的上下文，作为背景知识使用。新会话开工前先读完本页。

# DLD 设计系统 · 设计到代码工作流 — 上下文交接文档

## 背景

我是抖省省（DLD）业务的设计师，在做「设计 → 代码」的 AI 提效工作流试点。目标是：

1. 把 DLD 设计规范（颜色、字号、字体、间距、图片规则）沉淀成代码里的 design tokens；
2. 把 Figma 里的设计组件做成对应的 React 组件，并通过 Figma **Code Connect** 建立「Figma 组件 ↔ 代码组件」的稳定映射；
3. 有一个本地 HTML 预览页（类似 arco.design 的文档站），左侧目录、右侧展示，用来验收组件还原度；
4. 最终希望能用产品的 PRD 生成符合设计规范的设计稿/页面（输出形式已确认为 **HTML 预览稿**，不是直接生成到 Figma）。

我不是开发出身，这个项目里的 Node.js、VS Code、Vite 都是这次现装的。

## 环境与路径

- 操作系统：macOS
- 项目目录：`/Users/bytedance/UI demo/my-demo`
- 技术栈：Vite + React + TypeScript（`npm create vite@latest my-demo -- --template react-ts`）
- 启动方式：终端 `cd "/Users/bytedance/UI demo/my-demo"` → `npm run dev` → 浏览器打开 `http://localhost:5173/`
- 注意：dev server 必须保持终端窗口开着，否则浏览器报 `ERR_CONNECTION_REFUSED`（这个问题在协作中反复出现过多次，通常不是代码问题）
- 类型检查命令：`npx tsc --noEmit`（每次改完都跑，保持无错误）

## Figma 文件

| 用途 | fileKey | 说明 |
|---|---|---|
| DLD 设计规范 | `MbOmPGq28oyZFrChqgBUVp` | 颜色、字号、间距、图片、标签、Toast、筛选器等规范页 |
| 我的·订单列表 | `ZXUwOSG9NBBrIE7o5HRnuJ` | 订单列表 + 订单详情 5 状态的业务设计稿 |
| design-rules-pic | `dXcG3YpCe2XhtB6FyOCM9u` | 价格数字规范（后来价格组件在 DLD 文件里重新建了） |

Figma 账号是 **Enterprise 版**（已通过 Variables REST API 返回 200 验证），因此可以用 Variables API 和 Code Connect。

## 已定的决策

### 关于设计系统底层

- **token 命名采用英文语义名**（`primary`、`textPrimary`、`bgFill` 等），不用规范页上的中文别名（brand1、text0）。原因：组件在 Figma 里真正绑定的变量就是英文语义名（`System/Primary`、`Text/TextPrimary`），这样将来 Code Connect 零返工。
- **tokens 全部集中在 `src/tokens.ts`**，包含 `color`、`text`（字体/字号/字重）、`space`、`radius`、`image`。原因：组件只引用 token、不写死色值，改一处全局生效。
- **导出了 `tokens.json`（W3C DTCG 格式）**，通过 Tokens Studio 插件导入 Figma，生成了 51 个变量（29 色 + 22 数值）在名为 `global` 的变量集合里。原因：让 Figma 侧也有可调用的变量，和代码对齐。
- **用 Figma Variables REST API 批量给这 51 个变量设置了 Code Syntax**（脚本 `scripts/set-code-syntax.mjs`），使 Dev Mode 直接显示 `color.primary`、`radius.lg`、`space.page.feed`、`text.size.body` 这类和代码一致的名字。原因：颜色/字号/间距这类 token 走的是「变量 + Code Syntax」路线，不是 Code Connect。
- **组件走 Code Connect，token 走 Variables + Code Syntax** —— 这是两条独立的线，不要混。原因：Code Connect CLI 只处理组件，没有颜色/变量相关命令。

### 关于颜色的具体结论

- **Toast 底色定为 `#161823 @ 90%`**（`rgba(22, 24, 35, 0.9)`），而不是 Figma 变量里原本的 `#393B44`。原因：用户明确要求和设计规范对齐。**待办：Figma 里的变量 `BG/ToastDefault` 还是 #393B44，需要同步改；另外 `BG/BGPopoverDefault` 也用着 #393B44，是否一起改待确认。**
- **删除了 `primaryBorder`（品牌描边 60%）token**。原因：订单页组件改用实色品牌红做描边，这个半透明描边不再需要。已从 `tokens.ts`、`Gallery.tsx`、`tokens.json` 三处清除。
- 8 位 hex 换算对照（#161823 系列）：4%=`0a`(bgFill/bg0)、8%=`14`(lineLight/line1)、12%=`1f`(lineReverse)、20%=`33`(line)、40%=`66`(textQuaternary/text5)、50%=`80`(textQuaternary50/text4)、60%=`99`(textTertiary/text3)、75%=`bf`(textTertiary75/text2)、90%=`e6`(textSecondary/text1)。

### 关于字体

三支字体，都已接入：

- 正文：**苹方-简 PingFang SC**（系统自带，无需文件）→ `text.family`
- 品牌文字：**抖音美好体 Douyin Sans Bold**（抖音神店、价格数字等）→ `text.brandFamily`
- 特殊/新功能：**造字工房元黑 MF YuanHei**（筛选器规范里提到）→ `text.featureFamily`

字体文件放在 `public/fonts/`（`DouyinSansBold.ttf`、`yuanhei.ttf`），在 `src/index.css` 里用 `@font-face` 注册，**路径用根路径 `/fonts/xxx.ttf`**。原因：早期放在 `src/assets/fonts/` 并用相对路径引用时，在这个 Vite 版本（v8，rolldown）下 dev 模式加载不出来，改到 `public/` 用根路径后正常。

### 关于工作方法（重要，用户反复强调）

- **必须先用 `get_design_context` 读设计稿的真实结构再写代码**，不能凭截图猜。用户原话强调过："核心还是要好好读取设计稿的设计方式"。
- **要注意 Figma 里图层的隐藏状态**（眼睛图标闭着的填充/描边是不生效的），我曾把一条隐藏的红色描边误做进 SearchChip，被用户指出。
- **试点页面必须复用已经做好的组件和规范配置，不能自作主张改样式**。用户原话："试点页面的模块应该使用我们都弄好的模块，你别瞎用"——当时我把订单列表里两张卡的"去使用"错做成了实色主按钮，而规范是描边。
- Code Connect 的 `figma.connect()` **第二个参数必须是字符串字面量**，不能用变量拼接 URL，否则 CLI 报 ParserError。

## 否决的方向

- **不直接生成到 Figma**：讨论过用 Figma 能力把设计画进 Figma 文件，用户选择了 HTML 预览稿。原因：HTML 快、可控、可迭代，和现有工作流一致。
- **不把 Price 连到「母版」组件**：早期发现 Figma 里没有完整的"价格"组件，只有一个 7px 宽的字符级「母版」组件。我提出可以临时连它做演示，但明确说明那是错的映射；用户随后在 Figma 里正式建了价格组件集，走了正确路径。
- **不给研发写交付包**：我提议写一份「README-给研发.md」+ 打包组件库，用户回复"不要"，当前重心是 PRD → 设计稿生成。
- **SearchChip 不做禁用态**：我在文档里加了"禁用"状态展示，用户指出搜索标签不该有置灰态，已移除展示（组件的 `disabled` 属性保留但不展示）。
- **Mobbin 只能搜 screens**：这个 skill 明确说明 Mobbin REST API 只提供 `POST /v1/screens/search` 一个端点，没有 flows（流程）/ sections（组件区域）的 REST 接口，遇到这类需求要把描述融进 query 当界面特征搜，并如实告知是近似结果。

## 当前进展

### 已建的代码组件（都在 `src/`，全部引用 tokens）

基础组件：
- `SearchChip.tsx` — 搜索建议标签，圆角 8、底色 bgFill、可选火苗图标（用真实 SVG 素材 `src/assets/icons/flame.svg`）
- `DuxTag.tsx` — 标签，5 变体（neutral/marketing/quality/overlay/solid）× 3 尺寸
- `ComboTag.tsx` — 组合标签（徽标+说明），orange/brand 两个主题，徽标用抖音美好体
- `DuxImage.tsx` — 1:1 图片容器，按 size 自动套圆角（≥80→12，<80→8）和 0.5px 内描边
- `FilterChip.tsx` — 筛选胶囊，高 28、圆角 8、内 icon 12、最长 5 字，有默认/选中/禁用态
- `Price.tsx` — 价格数字，7 档尺寸（level 1-7），camel（驼峰）开关，支持单位（起 / /次）
- `DuxToast.tsx` — 吐司提示，text/loading 两种，loading 带品牌双色旋转 spinner

订单业务组件（`src/order/`）：
- `Button.tsx` — 三变体：primary（实色）/ outline（品牌描边）/ neutral（中性描边），h32、w80、胶囊、**文字 Regular 不加粗**
- `OrderTabs.tsx` — 全部/待支付/待使用/待收货/退款 + 搜索图标，选中态品牌色下划线
- `OrderCard.tsx` — 订单卡片，精确还原设计稿
- `OrderSearchPage.tsx` — 搜索二级页（返回+搜索框+取消、历史记录、搜索标签）
- `OrderFinderCard.tsx` — 找单助手卡
- `OrderListPage.tsx` — 订单列表页，组装以上组件

### 展示页

`src/Gallery.tsx` 是一个 arco.design 风格的组件库文档站，左侧目录分四组：

- 基础 Foundations：颜色 / 字号 / 字体 / 间距 / 图片
- 组件 Components：SearchChip / DuxTag / ComboTag / DuxImage / FilterChip / Price / DuxToast
- 订单组件 Order：Button / OrderCard
- 页面 Pages：订单列表（试点）

`src/App.tsx` 只渲染 `<Gallery />`。

### Code Connect 已发布的映射

DLD 设计规范文件（`MbOmPGq28oyZFrChqgBUVp`）：
- DuxTag × 6（着色 1554-9792 / 图片叠加 1554-9791 / 热 1554-9788 / 折扣 1554-9789 / 说明 1554-9793 / 文字 1554-9794）
- DuxImage × 8（1581-16388 至 1581-16395，对应 110/100/92/88/80/72/48/36）
- ComboTag × 1（随心团 1554-9790）
- Price × 5（有驼峰+小数 1869-705 / 无驼峰+小数 1869-704 / 有驼峰无小数 1869-807 / 无驼峰无小数 1869-808 / 带单位组件集 1869-874）
- DuxToast × 1（组件集 317-9224，变体属性「样式」：纯文本 / 加载中）

订单列表文件（`ZXUwOSG9NBBrIE7o5HRnuJ`）：
- OrderCard → 组件集「订单列表组件」`937:24319`，变体属性「状态」
- Button → 组件集「按钮」`935:24306`，变体属性「形式」
- DuxImage → 组件集「商品图」`937:24313`，变体属性「店图」

发布命令：`npx figma connect publish --token <token>`（必须在项目目录下执行；token 需要 `file_code_connect:write` 权限）。

### 订单页当前实现的交互流程

1. 订单列表（14 条 mock 数据，商品图从 `public/products/p1-p3.jpg` 随机取）
2. 点右上角搜索图标 → 进搜索二级页
3. 搜索二级页有「历史记录」和「搜索标签」（即将到期 / 离我最近 / 在商场里）
4. 点搜索标签 → 回列表并按标签重排（即将到期=过期的排前、离我最近=按距离升序、在商场里=只留商场内）
5. 列表顶部显示生效中的标签（FilterChip），点击可取消
6. **找单助手卡**：全部 tab + 无快捷排序 + 订单数 >12 + 未关闭 → 插在第 10 张卡之后

### 已安装的 skill

`mobbin-screen-search`（搜 Mobbin 的 UI 设计参考截图）。已打包成 `.skill` 并安装，API key 存在 `/Users/bytedance/UI demo/my-demo/.mobbin-key`（已加进 .gitignore），调用方式：

```bash
cd /path/to/mobbin-screen-search
MOBBIN_API_KEY="$(cat "/Users/bytedance/UI demo/my-demo/.mobbin-key")" python3 scripts/search_screens.py "<英文query>" --platform ios --mode deep --limit 8 --quality high
```

脚本输出的 Markdown 必须**原样完整**展示给用户（图片 + 链接都要保留，不能压缩成一行列表）。

## 待办（按优先级）

1. **PRD → 设计稿生成**：这是用户当前最想要的。用户会提供 PRD（文字/文档/链接），需要：读 PRD → 拆页面和模块 → 判断哪些复用现有组件、哪些新建 → 在 Gallery 预览页里拼成符合规范的页面。**必须复用已有组件，不能自己造轮子或改样式。**
2. **Figma 侧同步 Toast 底色**：把变量 `BG/ToastDefault` 从 #393B44 改成 #161823 @ 90%；`BG/BGPopoverDefault` 是否一起改待确认。
3. **补齐未映射的组件**：DLD 文件里的「抖音神店」「券信息」是实例不是主组件，需要用户提供主组件链接才能连；「心动榜套餐」用品牌字体做，还没建组件。
4. **loading spinner 精确还原**：DuxToast 的加载动画目前是我用 CSS 复刻的品牌双色 orbit（红 #FE2C55 + 青 #19C3D6，0.9s 旋转），用户说真实动画是双点横向穿插，但 GIF 文件一直没能传到我能读取的目录。要精确还原需要用户把 GIF 放进项目目录。
5. **token 补充**：`fontFamily` 的 2 个字符串变量（PingFang SC / Douyin Sans）当时 Tokens Studio 没导进去，写了脚本 `scripts/add-font-vars.mjs` 但不确定用户是否跑过。
6. **安全清理**：之前的对话中暴露过两个 Figma token 明文（本存档已打码：`figd_xWTP…（已过期）`、`figd_DJC2…（截至迁移时仍有效）`），**建议尽快在 Figma 设置里把仍有效的那个删除并重新生成**。

## 关键素材

### tokens.ts 的核心结构（原文）

```ts
export const color = {
  primary: "#FE2C55",                        // [var] System/Primary · brand1
  primaryBg: "rgba(254, 44, 85, 0.06)",      // brand1-bg
  primaryGradient: "linear-gradient(90deg, #FF5C8A 0%, #FE2C55 100%)",
  textPrimary: "#161823",                    // [var] Text/TextPrimary · text0
  textSecondary: "rgba(22, 24, 35, 0.9)",    // text1
  textTertiary75: "rgba(22, 24, 35, 0.75)",  // text2
  textTertiary: "rgba(22, 24, 35, 0.6)",     // [var] Text/TextTertiary · text3
  textQuaternary50: "rgba(22, 24, 35, 0.5)", // text4
  textQuaternary: "rgba(22, 24, 35, 0.4)",   // text5
  textLink: "#04498D",                       // blue
  textInverse: "#FFFFFF",                    // [var] Text/ConstTextInverse
  textInverse90: "rgba(255, 255, 255, 0.9)",
  textInverse60: "rgba(255, 255, 255, 0.6)",
  bgPrimary: "#FFFFFF",                      // [var] BG/BGPrimary
  bgPage: "#F3F3F4",                         // bg1
  bgFill: "rgba(22, 24, 35, 0.04)",          // bg0
  mask: "rgba(0, 0, 0, 0.5)",                // mengceng1
  toastBg: "rgba(22, 24, 35, 0.9)",          // Toast 底 = text0 90%
  lineReverse: "rgba(22, 24, 35, 0.12)",
  line: "rgba(22, 24, 35, 0.2)",
  lineLight: "rgba(22, 24, 35, 0.08)",
  goldenText: "#B26800",
  goldenBg: "#FFF4E5",
  gold: "#9C614A",
  orange: "#FF720D",
  orangeBg: "rgba(255, 114, 13, 0.08)",
  green: "#15CE7E",
  darkTextPrimary: "#FFFFFF",
  darkTextSecondary: "rgba(255, 255, 255, 0.7)",
  darkTextTertiary: "rgba(255, 255, 255, 0.4)",
  darkBgText: "rgba(255, 255, 255, 0.2)",
  darkBg: "rgba(255, 255, 255, 0.08)",
} as const;

export const text = {
  family: '"PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif',
  brandFamily: '"Douyin Sans", "PingFang SC", sans-serif',
  featureFamily: '"MF YuanHei", "PingFang SC", sans-serif',
  weight: { regular: 400, medium: 500 },
  size: {
    price: 30, price2: 26, titleXL: 24, shelfNum: 22, title: 18, titleHalf: 17,
    sectionTitle: 16, btn: 15, body: 14, filter: 13, aux: 12, subsidy: 11, tag: 10,
  },
} as const;

export const space = {
  page: { feed: 8, plain: 12, rich: 20 },
} as const;

export const radius = { sm: 4, md: 6, lg: 8, xl: 12 } as const;

export const image = {
  sizes: [110, 100, 92, 88, 80, 72, 48, 36] as const,
  border: "0.5px solid rgba(22, 24, 35, 0.04)",
  radiusFor(size: number): number {
    if (size >= 80) return radius.xl;
    return radius.lg;
  },
} as const;
```

### 设计规范原始数值（从 Figma 读出来的）

**字号规范**（苹方-简，每档有 regular / medium 两种字重）：
- 30/26dp 数字价格、24dp 大标题、22dp 货架数字、18dp 商详标题·内流商品标题·poi标题、17dp 半屏标题·顶部标题、16dp 商详模块标题·街区顶部tab、15dp btn文案·内容正文·内容标题、14dp 货架商品标题·tab切换·搜索框暗文、13dp 筛选文字·展开更多按钮、12dp 商品辅助信息·搜索标题·价格¥、11dp 补贴信息·划线价·标签文字、10dp 锚点·推荐标签·优惠券角标（最小字号）
- 规则：正常情况文字不加粗；10pt 为最小字号

**页面边距**：8px（图片双feed流）/ 12px（无卡片页面：首页、搜索、poi）/ 20px（内容、专区、运营活动等强视觉页面）

**图片规范**：1:1 最大 110px、最小 36px，尽量取 4 的倍数（避免 42/45），常用 110/100/92/88/80/72/48/36；圆角 80px 及以上用 12，80px 以下用 8，36-48px 可用 6 或 8；所有图片统一加 #161823 4% / 0.5px 内描边

**筛选器规范**：胶囊最高 28px、内部 icon 12px、圆角统一 8、最长 5 字、超出横划；新功能可用特殊字体（建议 MF YuanHei）

**价格数字规范**（7 档，[¥, 整数, 小数] px）：
```
L1: 8/12/9   L2: 9/14/10   L3: 10/16/11   L4: 11/18/13
L5: 12/22/14   L6: 14/26/16   L7: 16/32/20
```
有驼峰 = 整数最大、¥和小数更小；无驼峰 = 三部分同字号。价格数字用**抖音美好体 Bold**、颜色 **#161823**（不是红色，红色是商详里的用法）；单位（起 / /次）用**苹方 Medium**、小字号。

### 订单卡片精确规格（从 node 937:24318 读出）

- 卡片：宽 359、总高 206、padding 12、圆角 12、块间距 12
- 店名：14px PingFang Medium #161823，后跟 16×16 箭头图标（要紧贴店名）
- 状态：14px，line-height 20；待使用=品牌色 #FE2C55，待支付/交易完成/已取消/退款成功=`textTertiary75`（75% 灰）
- 距离：12px 60%，line-height 14，店名↔距离间距 4
- 商品图：88×88，圆角 12，0.5px 描边
- 标题：14px Medium
- 价格：Price level 4（¥11 / 整18 / 小13），抖音美好体，#161823
- 共1件 / 有效期 / 明天过期 / 标签：**都是 11px**
- 「明天过期」颜色 #FF720D（orange）、Medium
- 标签（tag）：**白底 + 0.5px rgba(22,24,35,0.12) 描边** + 11px 60%，圆角 4，padding 0 3px，高 16
- 有效期↔标签间距 6，标签之间间距 4
- 按钮：h32、w80、圆角 53（胶囊）、0.5px 描边、padding 0 12、**文字 Regular 不加粗**、按钮间距 6、右对齐

### 各状态的按钮配置（从设计稿逐个读出）

| 状态 | 距离 | 状态色 | 按钮（从左到右） |
|---|---|---|---|
| 待使用 | 有 | 品牌色 | 再来一单（neutral）+ 去使用（outline） |
| 待支付 | 有 | 75% 灰 | 取消订单（neutral）+ **去支付24:23**（primary 实色，带倒计时） |
| 交易完成 | 无 | 75% 灰 | 删除订单（neutral）+ 再来一单（outline） |
| 已取消 | 无 | 75% 灰 | 删除订单（neutral）+ 再来一单（outline） |
| 退款成功 | 无 | 75% 灰 | 删除订单 + **退款详情** + 再来一单（outline）—— **三个按钮** |

### 订单列表文件的 Figma 节点表（`src/order/figmaNodes.ts` 原文要点）

```ts
export const ORDER_FILE_KEY = "ZXUwOSG9NBBrIE7o5HRnuJ";

export const ORDER_NODES = {
  orderCard: {
    set: "937:24319",
    variants: {
      待使用: "937:24318", 待支付: "937:24320", 已取消: "938:24371",
      交易完成: "938:24525", 退款成功: "938:32329",
    },
  },
  button: {
    set: "935:24306",
    variants: {
      次级按钮: "935:24305",      // → neutral
      "主按钮-line": "935:24307",  // → outline
      "主按钮-实色": "938:32385",  // → primary
    },
  },
  productImage: {
    set: "937:24313",
    variants: { "88px": "936:24310", "80px": "937:24314", "56px": "937:24316" },
  },
  tag: "935:24299",
  storeHeader: { set: "920:24021", variants: { Default: "920:23696", Variant2: "920:24022" } },
  storeCard: "938:31126",
} as const;
```

### 交付文档

`docs/order-list-handoff.md` 已写好，讲清了：为什么把关键元素打成「组件集 + 变体」、为什么要稳定使用 node-id、完整节点清单、Figma 组件与代码组件的复用关系表、以及发布 Code Connect 的步骤。

### 用户写过的业务文案（可能后续还要继续优化）

用户多次让我优化 PRD/汇报类文案，涉及这些业务点：到店卡业务实验数据、搜索中间页优化要点、订单页设计优化要点、地理位置切换功能的业务背景与预期收益、商场 POI 的问题与优化方向。**待确认：这些是否还需要继续。**

## 协作风格提示

- 用户偏好**简洁直接**的回复，不要长篇解释
- 用户是设计师，对像素级细节非常敏感，发现不一致会明确指出（字号偏大、按钮位置反了、字重不对、箭头离太远、间距不对等）
- 遇到"这个对不对"类问题，**先用工具去读真实数据验证，再回答**，不要凭印象
- 我犯过的错误类型：凭截图猜而不读设计稿、把隐藏的图层样式做进代码、试点页自作主张改组件样式、误判 Vite 渲染问题为数据问题
