import { useState } from "react";
import { color, text } from "../tokens";
import OrderTabs from "./OrderTabs";
import OrderCard from "./OrderCard";
import OrderSearchPage from "./OrderSearchPage";
import OrderFinderCard from "./OrderFinderCard";
import type { QuickTag } from "./OrderSearchPage";
import type { OrderData, OrderAction } from "./OrderCard";
import FilterChip from "../FilterChip";

/**
 * OrderListPage — 我的·订单列表（试点）
 * 流程：列表 →（搜索）→ 二级页 →（搜索标签）→ 回列表重排
 * 找单助手卡：全部 tab 下、订单数 > 12，滑到第 10 个位置插入。
 */

const pic = () => ["/products/p1.jpg", "/products/p2.jpg", "/products/p3.jpg"][Math.floor(Math.random() * 3)];

type Order = OrderData & { mall?: boolean; km?: number };

const STORES = [
  "瑞幸咖啡（知春路盈都大厦南门店）", "喜茶（紫金数码园店）", "星巴克（中关村广场店）",
  "库迪咖啡（西二旗店）", "蜜雪冰城（五道口店）", "茶百道（望京SOHO店）",
];
const TITLES = ["【泼天美式】招牌美式全明显 12选1", "新年特惠抹茶燕麦拿铁超大杯", "超大杯生椰拿铁 2选1", "杨枝甘露双杯装"];
const PRICES = ["8.00", "4.99", "32.70", "18.80", "12.00", "25.50"];

type St = { status: string; tone: "brand" | "muted"; actions: OrderAction[]; expire?: boolean; dist?: boolean };
const STATES: St[] = [
  { status: "待使用", tone: "brand", expire: true, dist: true, actions: [{ label: "再来一单", variant: "neutral" }, { label: "去使用", variant: "outline" }] },
  { status: "待支付", tone: "muted", dist: true, actions: [{ label: "取消订单", variant: "neutral" }, { label: "去支付24:23", variant: "primary" }] },
  { status: "交易完成", tone: "muted", actions: [{ label: "删除订单", variant: "neutral" }, { label: "再来一单", variant: "outline" }] },
  { status: "已取消", tone: "muted", actions: [{ label: "删除订单", variant: "neutral" }, { label: "再来一单", variant: "outline" }] },
];

const ORDERS: Order[] = Array.from({ length: 14 }, (_, i) => {
  const s = STATES[i % STATES.length];
  const km = [0.4, 1.2, 2.6, 3.1][i % 4];
  return {
    store: STORES[i % STORES.length],
    distance: s.dist ? `距你 ${km}km` : undefined,
    km,
    mall: i % 3 !== 0, // 约 2/3 在商场里
    status: s.status,
    statusTone: s.tone,
    image: pic(),
    title: TITLES[i % TITLES.length],
    validity: "有效期：2026-02-20",
    expireSoon: s.expire ? "明天过期" : undefined,
    tags: ["免预约", "周末节假日通用"],
    price: PRICES[i % PRICES.length],
    count: "共1件",
    actions: s.actions,
  };
});

const TAB_TO_STATUS: Record<string, string | null> = {
  全部: null, 待支付: "待支付", 待使用: "待使用", 待收货: "待收货", 退款: "退款成功",
};

function arrange(list: Order[], tag: QuickTag | null): Order[] {
  if (!tag) return list;
  const arr = [...list];
  if (tag === "即将到期") return arr.sort((a, b) => (b.expireSoon ? 1 : 0) - (a.expireSoon ? 1 : 0));
  if (tag === "离我最近") return arr.sort((a, b) => (a.km ?? 99) - (b.km ?? 99));
  if (tag === "在商场里") return arr.filter((o) => o.mall);
  return arr;
}

export default function OrderListPage() {
  const [view, setView] = useState<"list" | "search">("list");
  const [tab, setTab] = useState("全部");
  const [quickTag, setQuickTag] = useState<QuickTag | null>(null);
  const [finderClosed, setFinderClosed] = useState(false);

  const byTab = TAB_TO_STATUS[tab] ? ORDERS.filter((o) => o.status === TAB_TO_STATUS[tab]) : ORDERS;
  const list = arrange(byTab, quickTag);

  // 找单卡：全部 tab、无快捷排序、订单>12、未关闭 → 第 10 个位置插入
  const showFinder = tab === "全部" && !quickTag && !finderClosed && list.length > 12;

  return (
    <div style={{ width: 375, margin: "0 auto", background: color.bgPage, fontFamily: text.family, borderRadius: 12, overflow: "hidden", border: `1px solid ${color.lineLight}`, minHeight: 560 }}>
      {view === "search" ? (
        <OrderSearchPage onBack={() => setView("list")} onPickQuickTag={(t) => { setQuickTag(t); setView("list"); }} />
      ) : (
        <>
          <OrderTabs onChange={setTab} onSearchClick={() => setView("search")} />

          {quickTag && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px 0" }}>
              <span style={{ fontSize: text.size.aux, color: color.textTertiary }}>已按</span>
              <FilterChip label={quickTag} selected onClick={() => setQuickTag(null)} />
              <span style={{ fontSize: text.size.aux, color: color.textTertiary }}>排布 · 点击取消</span>
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: 8 }}>
            {list.length === 0 && (
              <div style={{ padding: 40, textAlign: "center", fontSize: text.size.body, color: color.textTertiary }}>暂无符合条件的订单</div>
            )}
            {list.map((o, i) => (
              <div key={i} style={{ display: "contents" }}>
                {showFinder && i === 10 && (
                  <OrderFinderCard onClose={() => setFinderClosed(true)} onSearch={() => setView("search")} />
                )}
                <OrderCard data={o} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
