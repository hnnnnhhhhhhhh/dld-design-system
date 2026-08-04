import figma from "@figma/code-connect";
import Price from "./Price";

/**
 * Price 的 Code Connect 映射
 * 对应「For AI测试」区块里你建的价格组件。
 */

// 有驼峰 + 小数点
figma.connect(
  Price,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1869-705",
  { example: () => <Price value="430.88" level={5} camel /> }
);

// 无驼峰 + 小数点
figma.connect(
  Price,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1869-704",
  { example: () => <Price value="430.88" level={5} camel={false} /> }
);

// 有驼峰 + 无小数点
figma.connect(
  Price,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1869-807",
  { example: () => <Price value="430" level={5} camel /> }
);

// 无驼峰 + 无小数点
figma.connect(
  Price,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1869-808",
  { example: () => <Price value="430" level={5} camel={false} /> }
);

// 带单位（组件集）—— 用 variant「类型」切换不同配置
figma.connect(
  Price,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1869-874",
  {
    props: {
      cfg: figma.enum("类型", {
        "有小数点+单位": { value: "430.88", camel: true, unit: "起" },
        "有驼峰+次": { value: "430", camel: true, unit: "/次" },
        "无驼峰无小数点+起": { value: "430", camel: false, unit: "起" },
        "无驼峰无小数点+次": { value: "430", camel: false, unit: "/次" },
      }),
    },
    example: ({ cfg }) => <Price value={cfg.value} camel={cfg.camel} unit={cfg.unit} level={5} />,
  }
);
