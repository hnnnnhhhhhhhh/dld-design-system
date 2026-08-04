import { color, text } from "./tokens";

/**
 * ComboTag — 组合标签：前置徽标 + 后置说明文字
 * 来源：Figma《DLD设计规范》标签页（随心团 / 抖音神店 这类）。
 * 都是「文字 + 背景」，无需图标素材。
 *
 *   theme=orange  橙色徽标（随心团·可到店·可配送）
 *   theme=brand   品牌渐变徽标（抖音神店·18位达人探过）
 */

export type ComboTagTheme = "orange" | "brand";

type ComboTagProps = {
  /** 前置徽标文字 */
  badge: string;
  /** 后置说明文字 */
  desc: string;
  theme?: ComboTagTheme;
};

const themeStyle: Record<ComboTagTheme, { badgeBg: string; tint: string; descColor: string }> = {
  orange: { badgeBg: color.orange, tint: color.orangeBg, descColor: color.orange },
  brand: { badgeBg: color.primaryGradient, tint: color.primaryBg, descColor: color.primary },
};

export default function ComboTag({ badge, desc, theme = "orange" }: ComboTagProps) {
  const t = themeStyle[theme];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "stretch",
        height: 20,
        borderRadius: 4,
        overflow: "hidden",
        background: t.tint,
        fontFamily: text.family,
        fontSize: text.size.aux, // 12dp
        lineHeight: 1,
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          padding: "0 6px",
          background: t.badgeBg,
          color: color.textInverse,
          fontFamily: text.brandFamily, // 抖音美好体
          fontWeight: 700,
          borderRadius: 4,
        }}
      >
        {badge}
      </span>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          padding: "0 6px",
          color: t.descColor,
        }}
      >
        {desc}
      </span>
    </span>
  );
}
