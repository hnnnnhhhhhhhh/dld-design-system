import figma from "@figma/code-connect";
import DuxImage from "./DuxImage";

/**
 * DuxImage 的 Code Connect 映射
 * 这 8 个是按「场景 + 尺寸」命名的独立主组件，各自映射到固定 size。
 * 圆角/描边由 DuxImage 内部按 size 自动套用。
 */

// 首页list 110
figma.connect(
  DuxImage,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1581-16388",
  { example: () => <DuxImage size={110} /> }
);

// 轻餐list 100
figma.connect(
  DuxImage,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1581-16389",
  { example: () => <DuxImage size={100} /> }
);

// 精搜 92
figma.connect(
  DuxImage,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1581-16390",
  { example: () => <DuxImage size={92} /> }
);

// 店挂图 88
figma.connect(
  DuxImage,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1581-16391",
  { example: () => <DuxImage size={88} /> }
);

// 提单页商详卡 80
figma.connect(
  DuxImage,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1581-16392",
  { example: () => <DuxImage size={80} /> }
);

// 付款页 72
figma.connect(
  DuxImage,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1581-16393",
  { example: () => <DuxImage size={72} /> }
);

// 店图 48
figma.connect(
  DuxImage,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1581-16394",
  { example: () => <DuxImage size={48} /> }
);

// 门店卡店图 36
figma.connect(
  DuxImage,
  "https://www.figma.com/design/MbOmPGq28oyZFrChqgBUVp/DLD设计规范?node-id=1581-16395",
  { example: () => <DuxImage size={36} /> }
);
