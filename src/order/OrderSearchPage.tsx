import { color, text, radius } from "../tokens";
import SearchChip from "../SearchChip";

/**
 * OrderSearchPage — 订单搜索二级页
 * 结构：返回 + 搜索框 + 取消 → 历史记录（SearchChip）→ 搜索标签（快捷筛选）
 * 点击快捷标签会回到订单列表，并按该标签重新排布。
 */

/** 快捷筛选标签：点击后列表重排 */
export const QUICK_TAGS = ["即将到期", "离我最近", "在商场里"] as const;
export type QuickTag = (typeof QUICK_TAGS)[number];

const HISTORY = ["瑞幸·超值星期五", "厚奶皮子酸奶", "茉酸奶", "奈雪的茶"];

type Props = {
  onBack: () => void;
  /** 点击快捷标签 → 回列表并重排 */
  onPickQuickTag: (tag: QuickTag) => void;
};

export default function OrderSearchPage({ onBack, onPickQuickTag }: Props) {
  return (
    <div style={{ background: color.bgPrimary, minHeight: 520, fontFamily: text.family }}>
      {/* 搜索栏 */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 16px" }}>
        <button onClick={onBack} aria-label="返回" style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0, display: "flex" }}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M12.5 4 L6.5 10 L12.5 16" fill="none" stroke={color.textPrimary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 6, height: 32, padding: "0 12px", background: color.bgFill, borderRadius: radius.lg }}>
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden><circle cx="7" cy="7" r="4.6" fill="none" stroke={color.textTertiary} strokeWidth="1.4" /><path d="M10.6 10.6 L14 14" stroke={color.textTertiary} strokeWidth="1.4" strokeLinecap="round" /></svg>
          <input
            placeholder="搜索我的订单"
            style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: text.family, fontSize: text.size.body, color: color.textPrimary }}
          />
        </div>
        <button onClick={onBack} style={{ border: "none", background: "transparent", cursor: "pointer", fontFamily: text.family, fontSize: text.size.body, color: color.textSecondary }}>取消</button>
      </div>

      {/* 历史记录 */}
      <div style={{ padding: "8px 16px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: text.size.btn, fontWeight: text.weight.medium, color: color.textPrimary }}>历史记录</span>
          <button aria-label="清除历史" style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0, display: "flex" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 8h5.6l.7-8" fill="none" stroke={color.textTertiary} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {HISTORY.map((h) => <SearchChip key={h} label={h} />)}
        </div>
      </div>

      {/* 搜索标签（快捷筛选，点击后列表重排） */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ fontSize: text.size.btn, fontWeight: text.weight.medium, color: color.textPrimary, marginBottom: 10 }}>搜索标签</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {QUICK_TAGS.map((t) => (
            <SearchChip key={t} label={t} icon onClick={() => onPickQuickTag(t)} />
          ))}
        </div>
      </div>
    </div>
  );
}
