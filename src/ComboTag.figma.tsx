import figma from "@figma/code-connect";
import ComboTag from "./ComboTag";

/**
 * ComboTag 的 Code Connect 映射
 * 随心团 = MemberTagxs (1554:9790) 主组件 → 橙色组合标签
 *
 * 注：抖音神店、券信息 在 Figma 里是「实例(instance)」而非主组件，
 * 暂时连不了；要连请发我它们的主组件链接。
 */
figma.connect(
  ComboTag,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1554-9790",
  { example: () => <ComboTag badge="随心团" desc="可到店·可配送" theme="orange" /> }
);
