import figma from "@figma/code-connect";
import OrderCard from "./OrderCard";

/**
 * OrderCard 的 Code Connect 映射
 * 文件：我的·订单列表 (ZXUwOSG9NBBrIE7o5HRnuJ)
 * 组件集「订单列表组件」937:24319，变体属性「状态」→ 代码 status
 */
figma.connect(
  OrderCard,
  "https://www.figma.com/design/ZXUwOSG9NBBrIE7o5HRnuJ/order?node-id=937-24319",
  {
    props: {
      status: figma.enum("状态", {
        待使用: "待使用",
        待支付: "待支付",
        已取消: "已取消",
        交易完成: "交易完成",
        退款成功: "退款成功",
      }),
    },
    example: ({ status }) => (
      <OrderCard
        data={{
          store: "瑞幸咖啡（知春路盈都大厦南门店）",
          status,
          statusTone: status === "待使用" ? "brand" : "muted",
          distance: status === "待使用" || status === "待支付" ? "距你1.2km" : undefined,
          image: "/products/p1.jpg",
          title: "【泼天美式】招牌美式全明显 12选1",
          validity: "有效期：2026-02-20",
          expireSoon: "明天过期",
          tags: ["免预约", "周末节假日通用"],
          price: "8.00",
          count: "共1件",
          actions: [
            { label: "再来一单", variant: "neutral" },
            { label: "去使用", variant: "outline" },
          ],
        }}
      />
    ),
  }
);
