import { color, text, radius } from "../tokens";

/**
 * OrderFinderCard — 找单助手卡
 * 触发：全部 tab 下、订单数 > 12，滑到第 10 个位置插入。
 * 结构：标题 + 说明 + 4 个快捷跳转 chip（券 / 时间 / 门店 / 搜索）+ 关闭。
 */

type Chip = { icon: React.ReactNode; label: string; onClick?: () => void };

function QuickChip({ icon, label, onClick }: Chip) {
  return (
    <button
      onClick={onClick}
      className="dld-interactive"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 34,
        padding: "0 14px",
        background: color.bgPrimary,
        border: `0.5px solid ${color.line}`,
        borderRadius: radius.lg,
        fontFamily: text.family,
        fontSize: text.size.body,
        color: color.textPrimary,
        cursor: "pointer",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ display: "flex", color: color.textTertiary }}>{icon}</span>
      {label}
    </button>
  );
}

const iTicket = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M2 5.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1V7a1 1 0 0 0 0 2v1.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V9a1 1 0 0 0 0-2V5.5Z" stroke="currentColor" strokeWidth="1.1" /><path d="M8 5v6" stroke="currentColor" strokeWidth="1.1" strokeDasharray="1.5 1.5" /></svg>
);
const iClock = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.1" /><path d="M8 4.8V8l2.2 1.4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
);
const iStore = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M3 6.5V13h10V6.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /><path d="M2.5 3.5h11l.7 3H1.8l.7-3Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" /></svg>
);
const iSearch = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><circle cx="7" cy="7" r="4.4" stroke="currentColor" strokeWidth="1.1" /><path d="M10.4 10.4 14 14" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
);

export default function OrderFinderCard({ onClose, onSearch }: { onClose?: () => void; onSearch?: () => void }) {
  return (
    <div style={{ position: "relative", background: color.bgPrimary, borderRadius: 12, padding: 16, fontFamily: text.family }}>
      <button onClick={onClose} aria-label="关闭" style={{ position: "absolute", top: 12, right: 12, border: "none", background: "transparent", cursor: "pointer", padding: 0, display: "flex" }}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M4 4 L12 12 M12 4 L4 12" stroke={color.textTertiary} strokeWidth="1.3" strokeLinecap="round" /></svg>
      </button>

      <div style={{ fontSize: text.size.title, fontWeight: text.weight.medium, color: color.textPrimary }}>翻了挺久，在找哪一单？</div>
      <div style={{ fontSize: text.size.body, color: color.textTertiary, marginTop: 4, marginBottom: 14 }}>帮你按下面几类直接跳过去</div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <QuickChip icon={iTicket} label="还没用的券 · 2" />
        <QuickChip icon={iClock} label="5 月的订单" />
        <QuickChip icon={iStore} label="瑞幸的单" />
        <QuickChip icon={iSearch} label="搜一下" onClick={onSearch} />
      </div>
    </div>
  );
}
