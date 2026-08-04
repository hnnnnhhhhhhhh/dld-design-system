import { color, text, radius } from "./tokens";

/**
 * FilterChip — 筛选器胶囊
 * 来源：Figma《DLD设计规范》筛选器页 (node 818:34507)
 *
 * 规则：最高 28px、内部 icon 12px、圆角统一 8、最长 5 字（超出横划）。
 * 状态：默认 / hover / 按下 / 选中(selected) / 禁用(disabled)。可选下拉箭头。
 */

type FilterChipProps = {
  label: string;
  /** 选中态：品牌色文字 + 浅品牌底 */
  selected?: boolean;
  /** 是否显示下拉箭头（▾），选中时箭头翻转 */
  dropdown?: boolean;
  /** 禁用态 */
  disabled?: boolean;
  onClick?: () => void;
};

export default function FilterChip({ label, selected = false, dropdown = false, disabled = false, onClick }: FilterChipProps) {
  const fg = selected ? color.primary : color.textSecondary;
  const bg = selected ? color.primaryBg : color.bgFill;
  return (
    <button
      className="dld-interactive"
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        height: 28,
        padding: "0 12px",
        border: "none",
        borderRadius: radius.lg, // 8
        background: bg,
        color: fg,
        fontFamily: text.family,
        fontSize: text.size.filter, // 13dp
        cursor: "pointer",
        whiteSpace: "nowrap",
      }}
    >
      <span>{label}</span>
      {dropdown && (
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          aria-hidden
          style={{ display: "block", transition: "transform 0.15s ease", transform: selected ? "rotate(180deg)" : "none" }}
        >
          <path d="M3 4.5 L6 7.5 L9 4.5" fill="none" stroke={fg} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
