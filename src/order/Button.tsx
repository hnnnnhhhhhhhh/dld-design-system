import { color, text } from "../tokens";

/**
 * Button — 订单页操作按钮（去使用 / 再来一单 等）
 *   variant=primary  品牌实底白字
 *   variant=outline  品牌描边品牌字（如「去使用」轻量态）
 *   variant=neutral  中性描边深字（如「再来一单」）
 * 胶囊圆角，全部引用 token。
 */

export type ButtonVariant = "primary" | "outline" | "neutral";
export type ButtonSize = "sm" | "md";

type ButtonProps = {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  onClick?: () => void;
};

const variantStyle: Record<ButtonVariant, React.CSSProperties> = {
  primary: { background: color.primary, color: color.textInverse, border: "none" },
  outline: { background: "transparent", color: color.primary, border: `0.5px solid ${color.primary}` },
  neutral: { background: "transparent", color: color.textPrimary, border: `0.5px solid ${color.line}` },
};

const sizeStyle: Record<ButtonSize, React.CSSProperties> = {
  sm: { height: 28, padding: "0 12px", fontSize: text.size.filter, minWidth: 64 }, // 13
  md: { height: 32, padding: "0 12px", fontSize: text.size.btn, minWidth: 80 },     // 15 · 设计稿 h32/w80
};

export default function Button({ label, variant = "primary", size = "md", disabled, onClick }: ButtonProps) {
  return (
    <button
      className="dld-interactive"
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 999, // 胶囊
        fontFamily: text.family,
        fontWeight: text.weight.regular, // 设计稿：PingFang Regular，不加粗
        cursor: "pointer",
        whiteSpace: "nowrap",
        ...variantStyle[variant],
        ...sizeStyle[size],
      }}
    >
      {label}
    </button>
  );
}
