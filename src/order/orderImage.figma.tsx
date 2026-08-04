import figma from "@figma/code-connect";
import DuxImage from "../DuxImage";

/**
 * DuxImage 在「订单列表」文件里的映射
 * 组件集「商品图」937:24313，变体属性「店图」→ 代码 size
 * （DuxImage 在 DLD 文件里已另有映射，Code Connect 允许同一代码组件连多个 Figma 节点）
 */
figma.connect(
  DuxImage,
  "https://www.figma.com/design/ZXUwOSG9NBBrIE7o5HRnuJ/order?node-id=937-24313",
  {
    props: {
      size: figma.enum("店图", {
        "88px": 88,
        "80px": 80,
        "56px": 56,
      }),
    },
    example: ({ size }) => <DuxImage size={size} />,
  }
);
