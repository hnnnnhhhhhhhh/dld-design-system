import figma from "@figma/code-connect";
import DuxToast from "./DuxToast";

/**
 * DuxToast 的 Code Connect 映射
 * 组件集 DuxToast (317:9224)，变体属性「样式」：纯文本 / 加载中
 */
figma.connect(
  DuxToast,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=317-9224",
  {
    props: {
      variant: figma.enum("样式", {
        "纯文本": "text",
        "加载中": "loading",
      }),
    },
    example: ({ variant }) => <DuxToast variant={variant} />,
  }
);
