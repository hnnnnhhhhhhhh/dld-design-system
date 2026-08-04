import { color, text } from "./tokens";
import flameUrl from "./assets/icons/flame.svg"; // 图标来自资产，不用 emoji

type SearchChipProps = {
  /** 标签文字 */
  label: string;
  /** 是否显示右侧火苗图标，对应 Figma 的 icon variant */
  icon?: boolean;
  /** 禁用态 */
  disabled?: boolean;
  onClick?: () => void;
};

export default function SearchChip({ label, icon = false, disabled = false, onClick }: SearchChipProps) {
  return (
    <button
      className="dld-interactive"
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        height: 32,
        padding: "0 12px",
        border: "none",                  // 设计稿里描边是隐藏的，无边框
        borderRadius: 8,                 // Figma 实测圆角 8
        background: color.bgFill,        // 编码：bg0 / BG fill (#161823 4%)
        color: color.textPrimary,        // 编码：text0 / Text/TextPrimary
        fontFamily: text.family,
        fontSize: text.size.body,        // 14dp
        cursor: "pointer",
      }}
    >
      <span>{label}</span>
      {icon && <img src={flameUrl} alt="" width={14} height={14} style={{ display: "block" }} />}
    </button>
  );
}
