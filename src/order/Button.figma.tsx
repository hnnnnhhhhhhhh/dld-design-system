import figma from "@figma/code-connect";
import Button from "./Button";

/**
 * Button 的 Code Connect 映射
 * 文件：我的·订单列表 (ZXUwOSG9NBBrIE7o5HRnuJ)
 * 组件集「按钮」935:24306，变体属性「形式」→ 代码 variant
 */
figma.connect(
  Button,
  "https://www.figma.com/design/ZXUwOSG9NBBrIE7o5HRnuJ/order?node-id=935-24306",
  {
    props: {
      variant: figma.enum("形式", {
        次级按钮: "neutral",
        "主按钮-line": "outline",
        "主按钮-实色": "primary",
      }),
    },
    example: ({ variant }) => <Button label="去使用" variant={variant} />,
  }
);
