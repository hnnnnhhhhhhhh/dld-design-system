import { color, text } from "./tokens";

/**
 * Price — 价格数字
 * 来源：Figma《DLD设计规范》价格组件 (1869:705 等)，按 get_design_context 真实结构还原。
 *
 * 结构（各部分独立、底部对齐）：
 *   ¥符号 + 整数 + 小数(.88) + 单位(起 / /次)
 *   - 数字（¥/整数/小数）：抖音美好体 Bold，色 #161823
 *   - 单位：苹方 Medium，色 #161823，小字号
 * 风格：camel=true 有驼峰（整数最大）；false 无驼峰（同字号）。7 档尺寸。
 */

export type PriceLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const SIZES: Record<PriceLevel, { yen: number; int: number; dec: number }> = {
  1: { yen: 8, int: 12, dec: 9 },
  2: { yen: 9, int: 14, dec: 10 },
  3: { yen: 10, int: 16, dec: 11 },
  4: { yen: 11, int: 18, dec: 13 },
  5: { yen: 12, int: 22, dec: 14 },
  6: { yen: 14, int: 26, dec: 16 },
  7: { yen: 16, int: 32, dec: 20 },
};

type PriceProps = {
  /** 价格值，如 430.88 或 "430.88"。整数款传整数即可 */
  value: number | string;
  /** 尺寸档位 1–7（默认 5 = 12/22/14） */
  level?: PriceLevel;
  /** 有驼峰（默认 true）。false = 三部分同字号 */
  camel?: boolean;
  /** 货币符号，默认 ¥ */
  symbol?: string;
  /** 单位后缀，如 "起" 或 "/次"（苹方 Medium，小字号） */
  unit?: string;
  /** 数字颜色，默认 #161823；商详红价可传 color.primary */
  colorValue?: string;
};

export default function Price({
  value,
  level = 5,
  camel = true,
  symbol = "¥",
  unit,
  colorValue = color.textPrimary,
}: PriceProps) {
  const s = SIZES[level];
  const intSize = s.int;
  const yenSize = camel ? s.yen : s.int;
  const decSize = camel ? s.dec : s.int;

  const str = String(value);
  const dotIdx = str.indexOf(".");
  const intPart = dotIdx >= 0 ? str.slice(0, dotIdx) : str;
  const decPart = dotIdx >= 0 ? str.slice(dotIdx + 1) : undefined;

  // 数字部分：抖音美好体 Bold
  const num: React.CSSProperties = {
    fontFamily: text.brandFamily,
    fontWeight: 700,
    color: colorValue,
    lineHeight: 1,
  };

  return (
    // 按基线对齐：¥ / 整数 / 小数 / 单位 的文字基线对齐，是价格的标准对齐方式
    <span style={{ display: "inline-flex", alignItems: "baseline", color: colorValue }}>
      <span style={{ ...num, fontSize: yenSize }}>{symbol}</span>
      <span style={{ ...num, fontSize: intSize }}>{intPart}</span>
      {decPart !== undefined && (
        <span style={{ ...num, fontSize: decSize }}>{"." + decPart}</span>
      )}
      {unit && (
        // 单位：苹方 Medium，小字号（≈ ¥ 大小）
        <span
          style={{
            fontFamily: text.family,
            fontWeight: text.weight.medium,
            color: colorValue,
            fontSize: s.yen,
            lineHeight: 1,
            marginLeft: 2,
          }}
        >
          {unit}
        </span>
      )}
    </span>
  );
}
