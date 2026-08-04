import { color, text } from "../tokens";
import DuxImage from "../DuxImage";
import Price from "../Price";
import Button from "./Button";

/**
 * OrderCard — 订单卡片
 * 精确还原 Figma「订单列表组件 / 状态=待使用」(node 937:24318)。
 * 关键规格：卡 padding12 / 块间距12 / 店名14Medium / 状态14 / 图88 / 价格 L4
 *          共1件·有效期·标签 11px / 标签白底+0.5px描边 / 按钮 h32·w80·胶囊
 *
 * 槽位化结构（对应 Figma 图层分组，可单独使用或自由拼装）：
 *   OrderCardShell（白底圆角容器）
 *   ├─ OrderStoreRow   店头行：店名+箭头+状态 / 距离
 *   ├─ OrderGoodsRow   商品行：图+标题+价格 / 有效期+标签
 *   └─ OrderActionsRow 按钮行：右对齐操作按钮
 */

export type OrderAction = { label: string; variant: "primary" | "outline" | "neutral" };

export type OrderData = {
  store: string;
  distance?: string;
  status: string;
  image?: string;
  title: string;
  validity?: string;
  expireSoon?: string;
  tags?: string[];
  price: string;
  count?: string;
  actions?: OrderAction[];
  footer?: string;
  statusTone?: "brand" | "muted";
};

/** 订单标签：白底 + 0.5px 描边 + 11px 60%（对应 Figma tag 935:24299） */
export function OrderTag({ label }: { label: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: 16,
        padding: "0 3px",
        background: color.bgPrimary,
        border: `0.5px solid ${color.lineReverse}`,
        borderRadius: 4,
        fontFamily: text.family,
        fontSize: text.size.subsidy, // 11
        color: color.textTertiary,   // 60%
        lineHeight: "16px",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

/** 店头行：店名+箭头 ↔ 状态，下方可选距离（gap 4） */
export function OrderStoreRow({ store, status, distance, statusTone }: {
  store: string;
  status: string;
  distance?: string;
  statusTone?: "brand" | "muted";
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, fontFamily: text.family }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
          <span style={{ fontSize: text.size.body, fontWeight: text.weight.medium, color: color.textPrimary, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{store}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginLeft: -4 }} aria-hidden><path d="M6.5 4 L10.5 8 L6.5 12" fill="none" stroke={color.textPrimary} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <span style={{ fontSize: text.size.body, lineHeight: "20px", color: statusTone === "muted" ? color.textTertiary75 : color.primary, flexShrink: 0, marginLeft: 8 }}>{status}</span>
      </div>
      {distance && <span style={{ fontSize: text.size.aux, lineHeight: "14px", color: color.textTertiary }}>{distance}</span>}
    </div>
  );
}

/** 商品行：88 图 + 标题/价格/件数 + 有效期/标签 */
export function OrderGoodsRow({ image, title, price, count, validity, expireSoon, tags }: {
  image?: string;
  title: string;
  price: string;
  count?: string;
  validity?: string;
  expireSoon?: string;
  tags?: string[];
}) {
  return (
    <div style={{ display: "flex", gap: 8, fontFamily: text.family }}>
      <DuxImage size={88} src={image} />
      <div style={{ flex: 1, minWidth: 0, minHeight: 88, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {/* 上：标题 + 价格/件数 */}
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontSize: text.size.body, fontWeight: text.weight.medium, color: color.textPrimary, lineHeight: 1.35, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{title}</span>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", flexShrink: 0 }}>
            <Price value={price} level={4} camel colorValue={color.textPrimary} />
            {count && <span style={{ fontSize: text.size.subsidy, color: color.textTertiary, marginTop: 2 }}>{count}</span>}
          </div>
        </div>
        {/* 下：有效期 + 标签（gap 6） */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {validity && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, fontSize: text.size.subsidy }}>
              <span style={{ color: color.textTertiary }}>{validity}</span>
              {expireSoon && <span style={{ color: color.orange, fontWeight: text.weight.medium }}>{expireSoon}</span>}
            </div>
          )}
          {tags && tags.length > 0 && (
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {tags.map((t) => <OrderTag key={t} label={t} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** 按钮行：右对齐，gap 6 */
export function OrderActionsRow({ actions }: { actions: OrderAction[] }) {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 6 }}>
      {actions.map((a) => <Button key={a.label} label={a.label} variant={a.variant} size="md" />)}
    </div>
  );
}

/** 卡片容器：白底 / 圆角 12 / padding 12 / 块间距 12 */
export function OrderCardShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, background: color.bgPrimary, borderRadius: 12, padding: 12, fontFamily: text.family, width: "100%", boxSizing: "border-box" }}>
      {children}
    </div>
  );
}

export default function OrderCard({ data }: { data: OrderData }) {
  return (
    <OrderCardShell>
      <OrderStoreRow store={data.store} status={data.status} distance={data.distance} statusTone={data.statusTone} />

      {/* 商品 + 操作（gap 12） */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <OrderGoodsRow image={data.image} title={data.title} price={data.price} count={data.count} validity={data.validity} expireSoon={data.expireSoon} tags={data.tags} />
        {data.actions && data.actions.length > 0 && <OrderActionsRow actions={data.actions} />}
      </div>

      {/* 底部 */}
      {data.footer && (
        <div style={{ paddingTop: 10, borderTop: `0.5px solid ${color.lineLight}`, fontSize: text.size.subsidy, color: color.textTertiary }}>{data.footer}</div>
      )}
    </OrderCardShell>
  );
}
