/**
 * Figma 节点注册表 —— 订单列表（我的·订单列表）
 * 文件：https://www.figma.com/design/ZXUwOSG9NBBrIE7o5HRnuJ
 *
 * 为什么要有这张表：
 *  - Code Connect / 设计交付都是靠「node-id」把 Figma 组件和代码组件绑在一起的。
 *  - node-id 是稳定的（组件改名、移动位置都不变），比按"名字"匹配可靠得多。
 *  - 把它集中锁在一处，生成/更新页面、发布 Code Connect、排查对不上时都引用这里，
 *    避免散落在各文件里、改一次到处找。
 *
 * 命名对应关系见 docs/order-list-handoff.md。
 * 注：组件集(set)的 node-id 建议在 Figma 里「右键组件集 → Copy link」再核对一次；
 *    变体子组件(variant)的 id 来自 get_metadata，可直接用。
 */

export const ORDER_FILE_KEY = "ZXUwOSG9NBBrIE7o5HRnuJ";

export const ORDER_NODES = {
  /** 订单卡片：组件集，变体属性「状态」→ 代码 OrderCard 的 status */
  orderCard: {
    set: "937:24319", // 订单列表组件（组件集，待核对）
    variants: {
      待使用: "937:24318",
      待支付: "937:24320",
      已取消: "938:24371",
      交易完成: "938:24525",
      退款成功: "938:32329",
    },
  },

  /** 按钮：组件集，变体属性「形式」→ 代码 Button 的 variant */
  button: {
    set: "935:24306", // 按钮（组件集，待核对）
    variants: {
      次级按钮: "935:24305",   // → variant="neutral"
      "主按钮-line": "935:24307", // → variant="outline"
      "主按钮-实色": "938:32385", // → variant="primary"
    },
  },

  /** 商品图：组件集，变体属性「店图」→ 代码 DuxImage 的 size */
  productImage: {
    set: "937:24313", // 商品图（组件集，待核对）
    variants: {
      "88px": "936:24310",
      "80px": "937:24314",
      "56px": "937:24316",
    },
  },

  /** 标签：单组件 → 代码 DuxTag */
  tag: "935:24299",

  /** 到店卡头部：组件集，变体属性 Property 1 */
  storeHeader: {
    set: "920:24021",
    variants: {
      Default: "920:23696",
      Variant2: "920:24022",
    },
  },

  /** 订单-门店卡：单组件 */
  storeCard: "938:31126",
} as const;

/** 拼一个可点开的 Figma 链接（交付/排查用） */
export function figmaUrl(nodeId: string): string {
  return `https://www.figma.com/design/${ORDER_FILE_KEY}/?node-id=${nodeId.replace(":", "-")}`;
}
