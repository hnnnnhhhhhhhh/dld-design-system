import { useState } from "react";
import { color, text, space, image } from "./tokens";
import SearchChip from "./SearchChip";
import DuxTag from "./DuxTag";
import ComboTag from "./ComboTag";
import DuxImage from "./DuxImage";
import FilterChip from "./FilterChip";
import Price from "./Price";
import DuxToast from "./DuxToast";
import OrderListPage from "./order/OrderListPage";
import CodeCanvas from "./canvas/CodeCanvas";
import Button from "./order/Button";
import OrderCard from "./order/OrderCard";
import type { OrderData } from "./order/OrderCard";
import type { PriceLevel } from "./Price";
import type { DuxTagVariant, DuxTagSize } from "./DuxTag";

/* ============ 通用：示例卡片 ============ */
function Demo({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ border: `1px solid ${color.lineLight}`, borderRadius: 8, padding: 24, background: color.bgPrimary, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      {children}
    </div>
  );
}
function Desc({ children }: { children: React.ReactNode }) {
  return <p style={{ margin: "0 0 16px", fontSize: 14, color: color.textTertiary }}>{children}</p>;
}
function SubTitle({ children }: { children: React.ReactNode }) {
  return <h3 style={{ margin: "28px 0 12px", fontSize: 16, fontWeight: 600, color: color.textPrimary }}>{children}</h3>;
}
function StateCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
      <div style={{ fontSize: 12, color: color.textTertiary }}>{label}</div>
      {children}
    </div>
  );
}
function InteractiveFilters() {
  const opts = ["销量优先", "距离最近", "好评优先", "人均最低"];
  const [sel, setSel] = useState<string | null>("销量优先");
  return (
    <>
      {opts.map((o) => <FilterChip key={o} label={o} selected={sel === o} dropdown={o === "销量优先"} onClick={() => setSel(sel === o ? null : o)} />)}
    </>
  );
}

/* ============ 基础：颜色 ============ */
const colorGroups: { title: string; items: [keyof typeof color, string][] }[] = [
  { title: "品牌色", items: [["primary", "brand1 品牌色"], ["primaryGradient", "渐变色 主按钮"], ["primaryBg", "brand1-bg 品牌底色"]] },
  { title: "辅助色", items: [["gold", "gold 卖点"], ["goldenText", "品质尊贵 文字"], ["goldenBg", "品质尊贵 背景"], ["orange", "orange 提醒"], ["orangeBg", "orange 背景"], ["green", "green 支付成功"]] },
  { title: "文字", items: [["textPrimary", "text0 标题"], ["textSecondary", "text1 90%"], ["textTertiary75", "text2 75%"], ["textTertiary", "text3 60%"], ["textQuaternary50", "text4 50%"], ["textQuaternary", "text5 40%"], ["textLink", "blue 链接"], ["textInverse", "反色 白"]] },
  { title: "功能 / 背景", items: [["bgPrimary", "主体背景"], ["bgPage", "bg1 页面背景"], ["bgFill", "bg0 填充"], ["mask", "蒙层"], ["toastBg", "Toast 底 90%"], ["line", "分割线 20%"], ["lineLight", "边线 8%"]] },
  { title: "深色背景", items: [["darkTextPrimary", "dark-text0"], ["darkTextSecondary", "dark-text1 70%"], ["darkTextTertiary", "dark-text2 40%"], ["darkBgText", "dark-bg/text 20%"], ["darkBg", "dark-bg 8%"]] },
];
function ColorSwatch({ name, alias, value }: { name: string; alias: string; value: string }) {
  const onDark = name.startsWith("dark");
  return (
    <div style={{ width: 150 }}>
      <div style={{ height: 60, borderRadius: 8, background: onDark ? "#3a3d46" : color.bgPrimary, border: `1px solid ${color.lineLight}`, padding: 6 }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 4, background: value, border: `1px solid ${color.lineLight}` }} />
      </div>
      <div style={{ marginTop: 6, fontSize: 12, fontWeight: 600, color: color.textPrimary }}>{name}</div>
      <div style={{ fontSize: 11, color: color.textTertiary }}>{alias}</div>
      <div style={{ fontSize: 11, color: color.textTertiary, wordBreak: "break-all" }}>{value}</div>
    </div>
  );
}
function Colors() {
  return (
    <>
      <Desc>全部色板来自设计规范，命名与 Figma 变量对齐（color.*）。</Desc>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {colorGroups.map((g) => (
          <div key={g.title}>
            <h3 style={{ margin: "0 0 12px", fontSize: 14, color: color.textSecondary }}>{g.title}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              {g.items.map(([k, alias]) => <ColorSwatch key={k} name={k} alias={alias} value={color[k]} />)}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ============ 基础：字号 ============ */
function Typography() {
  const sizes = Object.entries(text.size).sort((a, b) => b[1] - a[1]);
  return (
    <>
      <Desc>苹方-简 PingFang SC，10px 为最小字号（text.size.*）。</Desc>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {sizes.map(([name, px]) => (
          <div key={name} style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <span style={{ width: 110, fontSize: 12, color: color.textTertiary }}>{name} · {px}px</span>
            <span style={{ fontFamily: text.family, fontSize: px, color: color.textPrimary }}>瑞幸·超值星期五 Aa123</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ============ 基础：字体 ============ */
function Fonts() {
  const fonts = [
    { name: "text.family", label: "苹方-简 PingFang SC", family: text.family, note: "正文 / 系统自带" },
    { name: "text.brandFamily", label: "抖音美好体 Douyin Sans", family: text.brandFamily, note: "品牌文字（抖音神店等）" },
    { name: "text.featureFamily", label: "造字工房元黑 MF YuanHei", family: text.featureFamily, note: "新功能 / 筛选器强调" },
  ];
  return (
    <>
      <Desc>三支字体，按用途选用。</Desc>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {fonts.map((f) => (
          <div key={f.name}>
            <div style={{ fontSize: 12, color: color.textTertiary, marginBottom: 4 }}>{f.name} · {f.note}</div>
            <div style={{ fontFamily: f.family, fontSize: 28, color: color.textPrimary }}>{f.label} 抖省省 0123</div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ============ 基础：间距 ============ */
function Spacing() {
  const items = [
    { px: space.page.feed, name: "space.page.feed", desc: "图片双 feed 流（瀑布流）" },
    { px: space.page.plain, name: "space.page.plain", desc: "无卡片页面（首页 / 搜索 / poi）" },
    { px: space.page.rich, name: "space.page.rich", desc: "内容 / 专区 / 运营活动（强视觉）" },
  ];
  return (
    <>
      <Desc>页面左右边距，按页面类型选用（space.page.*）。</Desc>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {items.map((it) => (
          <div key={it.name} style={{ width: 220 }}>
            <div style={{ position: "relative", height: 120, background: color.bgFill, borderRadius: 8, overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: it.px, background: color.primaryBg, borderRight: `1px dashed ${color.primary}` }} />
              <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: it.px, background: color.primaryBg, borderLeft: `1px dashed ${color.primary}` }} />
              <div style={{ position: "absolute", left: it.px, right: it.px, top: 12, bottom: 12, background: color.bgPrimary, borderRadius: 6, border: `1px solid ${color.lineLight}` }} />
            </div>
            <div style={{ marginTop: 8, fontSize: 13, fontWeight: 600, color: color.textPrimary }}>{it.px}px · {it.name}</div>
            <div style={{ fontSize: 12, color: color.textTertiary }}>{it.desc}</div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ============ 基础：图片 ============ */
function Images() {
  return (
    <>
      <Desc>1:1 尺寸与圆角：≥80→12，&lt;80→8；统一 0.5px 内描边。</Desc>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end" }}>
        {image.sizes.map((s) => (
          <div key={s} style={{ textAlign: "center" }}>
            <DuxImage size={s} />
            <div style={{ marginTop: 6, fontSize: 12, color: color.textPrimary }}>{s}px</div>
            <div style={{ fontSize: 11, color: color.textTertiary }}>圆角 {image.radiusFor(s)}</div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ============ 组件 demo ============ */
function SearchChipDemo() {
  return (
    <>
      <Desc>搜索建议标签，可选火苗图标（品牌素材）。鼠标悬停/按下有反馈。</Desc>
      <SubTitle>基本用法</SubTitle>
      <Demo>
        <SearchChip label="瑞幸·超值星期五" icon />
        <SearchChip label="厚奶皮子酸奶" icon />
        <SearchChip label="茉酸奶" />
        <SearchChip label="奈雪的茶" />
      </Demo>
      <SubTitle>状态</SubTitle>
      <Demo>
        <StateCell label="默认"><SearchChip label="瑞幸·超值星期五" icon /></StateCell>
        <StateCell label="无图标"><SearchChip label="茉酸奶" /></StateCell>
      </Demo>
    </>
  );
}
function DuxTagDemo() {
  const variants: DuxTagVariant[] = ["neutral", "marketing", "quality", "overlay", "solid"];
  const sizes: DuxTagSize[] = ["sm", "md", "lg"];
  const vlabel: Record<DuxTagVariant, string> = { neutral: "常规", marketing: "营销", quality: "品质", overlay: "图片叠加", solid: "品牌实底" };
  return (
    <>
      <Desc>类型 × 尺寸矩阵。variant 与 Figma variant 对齐。</Desc>
      <Demo>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
          {variants.map((v) => (
            <div key={v} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 64, fontSize: 12, color: color.textTertiary }}>{vlabel[v]}</span>
              <div style={{ display: "flex", gap: 8, alignItems: "center", padding: v === "overlay" ? "8px 12px" : 0, borderRadius: 8, background: v === "overlay" ? "linear-gradient(135deg,#8a8f99,#5b6068)" : "transparent" }}>
                {sizes.map((s) => <DuxTag key={s} label={`${vlabel[v]}${s}`} variant={v} size={s} />)}
              </div>
            </div>
          ))}
        </div>
      </Demo>
    </>
  );
}
function ComboTagDemo() {
  return (
    <>
      <Desc>徽标 + 说明文字组合。徽标用品牌字体。</Desc>
      <Demo>
        <ComboTag badge="随心团" desc="可到店·可配送" theme="orange" />
        <ComboTag badge="抖音神店" desc="18位达人探过" theme="brand" />
      </Demo>
    </>
  );
}
function DuxImageDemo() {
  return (
    <>
      <Desc>标准图片容器，按 size 自动套圆角与内描边。</Desc>
      <Demo>{[110, 88, 72, 48, 36].map((s) => <DuxImage key={s} size={s} />)}</Demo>
    </>
  );
}
function FilterChipDemo() {
  return (
    <>
      <Desc>筛选胶囊：高 28 / 圆角 8 / 内 icon 12 / 最长 5 字。</Desc>
      <SubTitle>状态</SubTitle>
      <Demo>
        <StateCell label="默认"><FilterChip label="筛选" dropdown /></StateCell>
        <StateCell label="选中"><FilterChip label="筛选" selected dropdown /></StateCell>
        <StateCell label="禁用"><FilterChip label="筛选" disabled dropdown /></StateCell>
        <StateCell label="无下拉"><FilterChip label="最多五个字" /></StateCell>
      </Demo>
      <SubTitle>可交互（点击切换选中，单选）</SubTitle>
      <Demo><InteractiveFilters /></Demo>
    </>
  );
}
function PriceDemo() {
  const levels: PriceLevel[] = [1, 2, 3, 4, 5, 6, 7];
  return (
    <>
      <Desc>价格数字：¥ + 整数 + 小数 + 单位，底部对齐（抖音美好体，#161823）。level 1–7。</Desc>
      <SubTitle>有驼峰（整数最大）</SubTitle>
      <Demo>{levels.map((l) => <StateCell key={l} label={`L${l}`}><Price value="430.88" level={l} camel /></StateCell>)}</Demo>
      <SubTitle>无驼峰（同字号）</SubTitle>
      <Demo>{levels.map((l) => <StateCell key={l} label={`L${l}`}><Price value="430.88" level={l} camel={false} /></StateCell>)}</Demo>
      <SubTitle>整数 / 带单位</SubTitle>
      <Demo>
        <StateCell label="整数"><Price value="430" level={6} /></StateCell>
        <StateCell label="起"><Price value="430.88" level={6} unit="起" /></StateCell>
        <StateCell label="/次"><Price value="430.88" level={6} unit="/次" /></StateCell>
        <StateCell label="整数+起"><Price value="430" level={6} unit="起" /></StateCell>
      </Demo>
    </>
  );
}
function DuxToastDemo() {
  return (
    <>
      <Desc>吐司提示：纯文本（胶囊，最长 12 字单行省略）/ 加载中（spinner + 文字 + 关闭）。底色 #161823 @ 90%。</Desc>
      <SubTitle>纯文本</SubTitle>
      <Demo>
        <DuxToast variant="text" text="操作成功" />
        <DuxToast variant="text" text="最长可放置十二个文字内容" />
      </Demo>
      <SubTitle>加载中</SubTitle>
      <Demo>
        <DuxToast variant="loading" />
        <DuxToast variant="loading" text="上传中" />
      </Demo>
    </>
  );
}

/* ============ 订单组件（对应 Figma 打的组件） ============ */
function ButtonDemo() {
  return (
    <>
      <Desc>按钮：对应 Figma「按钮」组件集，变体属性「形式」。node: 935:24306。</Desc>
      <SubTitle>形式（variant）</SubTitle>
      <Demo>
        <StateCell label="主按钮-实色 primary"><Button label="去使用" variant="primary" /></StateCell>
        <StateCell label="主按钮-line outline"><Button label="去使用" variant="outline" /></StateCell>
        <StateCell label="次级按钮 neutral"><Button label="再来一单" variant="neutral" /></StateCell>
      </Demo>
      <SubTitle>尺寸 / 禁用</SubTitle>
      <Demo>
        <StateCell label="md"><Button label="去使用" variant="primary" size="md" /></StateCell>
        <StateCell label="sm"><Button label="去使用" variant="primary" size="sm" /></StateCell>
        <StateCell label="禁用"><Button label="去使用" variant="primary" disabled /></StateCell>
      </Demo>
    </>
  );
}

const PRODUCT_PICS = ["/products/p1.jpg", "/products/p2.jpg", "/products/p3.jpg"];
const pic = () => PRODUCT_PICS[Math.floor(Math.random() * PRODUCT_PICS.length)];
const cardBase = {
  store: "瑞幸咖啡（知春路盈都大厦南门店）",
  title: "【泼天美式】招牌美式全明显 12选1",
  validity: "有效期：2026-02-20",
  expireSoon: "明天过期",
  tags: ["免预约", "周末节假日通用"],
  price: "8.00",
  count: "共1件",
};
const ORDER_STATES: OrderData[] = [
  // 待使用/待支付有距离；完成/取消/退款无距离。商品图随机
  { ...cardBase, image: pic(), status: "待使用", statusTone: "brand", distance: "距你1.2km", actions: [{ label: "再来一单", variant: "neutral" }, { label: "去使用", variant: "outline" }] },
  { ...cardBase, image: pic(), status: "待支付", statusTone: "muted", distance: "距你1.2km", actions: [{ label: "取消订单", variant: "neutral" }, { label: "去支付24:23", variant: "primary" }] },
  { ...cardBase, image: pic(), status: "交易完成", statusTone: "muted", actions: [{ label: "删除订单", variant: "neutral" }, { label: "再来一单", variant: "outline" }] },
  { ...cardBase, image: pic(), status: "已取消", statusTone: "muted", actions: [{ label: "删除订单", variant: "neutral" }, { label: "再来一单", variant: "outline" }] },
  { ...cardBase, image: pic(), status: "退款成功", statusTone: "muted", actions: [{ label: "删除订单", variant: "neutral" }, { label: "退款详情", variant: "neutral" }, { label: "再来一单", variant: "outline" }] },
];
function OrderCardDemo() {
  return (
    <>
      <Desc>订单卡片：对应 Figma「订单列表组件」组件集，变体属性「状态」（5 态）。node: 937:24319。</Desc>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 400 }}>
        {ORDER_STATES.map((o, i) => (
          <div key={i}>
            <div style={{ fontSize: 12, color: color.textTertiary, marginBottom: 6 }}>状态 = {o.status}</div>
            <OrderCard data={o} />
          </div>
        ))}
      </div>
    </>
  );
}

/* ============ 页面：订单列表（试点） ============ */
function OrderListDemo() {
  return (
    <>
      <Desc>试点页面：读设计稿 → 复用 DuxImage / DuxTag / Price / Button 组装订单列表（mock 数据）。</Desc>
      <div style={{ background: "#e9e9ec", padding: 20, borderRadius: 8, display: "flex", justifyContent: "center" }}>
        <OrderListPage />
      </div>
    </>
  );
}

/* ============ 导航结构 ============ */
const NAV: { group: string; items: { id: string; label: string; render: () => React.ReactNode }[] }[] = [
  {
    group: "基础 Foundations",
    items: [
      { id: "colors", label: "颜色 Colors", render: Colors },
      { id: "typography", label: "字号 Typography", render: Typography },
      { id: "fonts", label: "字体 Fonts", render: Fonts },
      { id: "spacing", label: "间距 Spacing", render: Spacing },
      { id: "images", label: "图片 Images", render: Images },
    ],
  },
  {
    group: "组件 Components",
    items: [
      { id: "searchchip", label: "SearchChip 搜索标签", render: SearchChipDemo },
      { id: "duxtag", label: "DuxTag 标签", render: DuxTagDemo },
      { id: "combotag", label: "ComboTag 组合标签", render: ComboTagDemo },
      { id: "duximage", label: "DuxImage 图片", render: DuxImageDemo },
      { id: "filterchip", label: "FilterChip 筛选器", render: FilterChipDemo },
      { id: "price", label: "Price 价格", render: PriceDemo },
      { id: "duxtoast", label: "DuxToast 吐司提示", render: DuxToastDemo },
    ],
  },
  {
    group: "订单组件 Order",
    items: [
      { id: "button", label: "Button 按钮", render: ButtonDemo },
      { id: "ordercard", label: "OrderCard 订单卡片", render: OrderCardDemo },
    ],
  },
  {
    group: "页面 Pages",
    items: [
      { id: "orderlist", label: "订单列表（试点）", render: OrderListDemo },
    ],
  },
  {
    group: "画布 Canvas",
    items: [
      { id: "codecanvas", label: "设计×代码画布", render: () => <CodeCanvas /> },
    ],
  },
];

/* ============ 页面：侧边栏 + 内容 ============ */
export default function Gallery() {
  const allItems = NAV.flatMap((g) => g.items);
  const [active, setActive] = useState(allItems[0].id);
  const current = allItems.find((i) => i.id === active) ?? allItems[0];

  return (
    <div style={{ display: "flex", fontFamily: text.family, minHeight: "100vh", background: color.bgPrimary }}>
      <aside style={{ width: 248, flexShrink: 0, borderRight: `1px solid ${color.lineLight}`, padding: "20px 12px", position: "sticky", top: 0, height: "100vh", overflowY: "auto", boxSizing: "border-box" }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: color.textPrimary, padding: "0 12px 20px" }}>DLD 组件库</div>
        {NAV.map((g) => (
          <div key={g.group} style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 12, color: color.textTertiary, padding: "8px 12px" }}>{g.group}</div>
            {g.items.map((it) => {
              const on = it.id === active;
              return (
                <div key={it.id} onClick={() => setActive(it.id)} style={{ padding: "8px 12px", borderRadius: 6, cursor: "pointer", fontSize: 14, color: on ? color.primary : color.textSecondary, background: on ? color.primaryBg : "transparent", fontWeight: on ? 600 : 400 }}>
                  {it.label}
                </div>
              );
            })}
          </div>
        ))}
      </aside>

      <main style={{ flex: 1, padding: "32px 40px", background: color.bgPage, minHeight: "100vh", boxSizing: "border-box" }}>
        <h1 style={{ margin: "0 0 8px", fontSize: 26, fontWeight: 700, color: color.textPrimary }}>{current.label}</h1>
        <div style={{ height: 1, background: color.lineLight, margin: "16px 0 24px" }} />
        {current.render()}
      </main>
    </div>
  );
}
