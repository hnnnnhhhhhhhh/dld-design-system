import figma from "@figma/code-connect";
import DuxTag from "./DuxTag";

/**
 * DuxTag 的 Code Connect 映射
 * ────────────────────────────
 * 这套标签在 Figma 里是「多个独立组件」，所以一个组件配一条 figma.connect，
 * 各自指向真实主组件、用对应的 variant。
 * 注意：figma.connect 第二个参数必须是「字符串字面量」，不能用变量拼接。
 *
 * 发布： npx figma connect publish --token <你的Figma Token>
 */

// 着色标签（ColoredTag）→ 营销变体
figma.connect(
  DuxTag,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1554-9792",
  { example: () => <DuxTag label="着色标签" variant="marketing" size="sm" /> }
);

// 图片叠加（OverlayTag）→ 叠加变体（白字+半透明深色底）
figma.connect(
  DuxTag,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1554-9791",
  { example: () => <DuxTag label="图片叠加" variant="overlay" size="sm" /> }
);

// 热（HotTagxs）→ 品牌实底
figma.connect(
  DuxTag,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1554-9788",
  { example: () => <DuxTag label="热" variant="solid" size="sm" /> }
);

// 折扣（discountTagxs）→ 品牌实底
figma.connect(
  DuxTag,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1554-9789",
  { example: () => <DuxTag label="折扣" variant="solid" size="sm" /> }
);

// 说明标签（instructionTag）→ 营销（品牌色文字）
figma.connect(
  DuxTag,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1554-9793",
  { example: () => <DuxTag label="这是说明标签" variant="marketing" size="sm" /> }
);

// 文字标签（Frame 2036083324）→ 常规
figma.connect(
  DuxTag,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1554-9794",
  { example: () => <DuxTag label="不超过6个字" variant="neutral" size="sm" /> }
);
