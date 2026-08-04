import { color, text } from "./tokens";

/**
 * DuxTag — 标签组件
 * 来源：Figma《DLD设计规范》标签页 (node 862:28924)；sm 尺寸用单个组件 862:28241 校准。
 *
 * 两个维度对应两个 prop：
 *   variant 类型：常规 / 营销 / 品质 / 图片叠加
 *   size 尺寸：sm(圆角4) / md(圆角6) / lg(圆角6)
 * 命名与 Figma variant 对齐，方便将来建 Code Connect。
 */

export type DuxTagVariant = "neutral" | "marketing" | "quality" | "overlay" | "solid";
export type DuxTagSize = "sm" | "md" | "lg";

type DuxTagProps = {
  label: string;
  /** 常规=neutral 营销=marketing 品质=quality 图片叠加=overlay 品牌实底=solid */
  variant?: DuxTagVariant;
  /** 小=sm 中=md 大=lg */
  size?: DuxTagSize;
};

// 类型 → 配色（全部引用 token，不写死色值）
const variantStyle: Record<DuxTagVariant, { bg: string; fg: string }> = {
  neutral:   { bg: color.bgFill,            fg: color.textTertiary }, // 常规
  marketing: { bg: color.primaryBg,         fg: color.primary },      // 营销
  quality:   { bg: color.goldenBg,          fg: color.goldenText },   // 品质/会员
  overlay:   { bg: color.textQuaternary50,  fg: color.textInverse },  // 图片叠加：白字+半透明深色底(text4)
  solid:     { bg: color.primary,           fg: color.textInverse },  // 品牌实底：热/折扣（白字+品牌红底）
};

// 尺寸 → 圆角 / 高度 / 字号 / 内边距（sm 已用单个组件 862:28241 校准）
const sizeStyle: Record<DuxTagSize, { radius: number; height: number; fontSize: number; padX: number }> = {
  sm: { radius: 4, height: 16, fontSize: text.size.subsidy, padX: 4 }, // 11dp · 实测 h16/pad4/r4
  md: { radius: 6, height: 20, fontSize: text.size.aux,     padX: 6 }, // 12dp
  lg: { radius: 6, height: 25, fontSize: text.size.filter,  padX: 8 }, // 13dp
};

export default function DuxTag({ label, variant = "neutral", size = "md" }: DuxTagProps) {
  const v = variantStyle[variant];
  const s = sizeStyle[size];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: s.height,
        padding: `0 ${s.padX}px`,
        borderRadius: s.radius,
        background: v.bg,
        color: v.fg,
        fontFamily: text.family,
        fontSize: s.fontSize,
        fontWeight: text.weight.medium,
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}
