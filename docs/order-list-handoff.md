# 订单列表 — 设计到代码交付说明

面向"我的·订单列表"页的设计↔代码对接。记录**关键组件怎么打的、为什么这么打、以及每个组件的稳定 node-id**。

Figma 文件：`ZXUwOSG9NBBrIE7o5HRnuJ`（我的·订单列表）
节点表代码：`src/order/figmaNodes.ts`（唯一事实来源，别在别处硬写 node-id）

---

## 一、为什么把关键元素打成"组件集 + 变体"

页面有很多状态、很多重复模块。如果每个状态各画一版，AI 只能"看图猜"，生成的代码零散、改一处要改十处。正确做法是把**同一个东西的不同形态**收进一个**组件集(Component Set)**，用**变体属性(variant)**区分：

| Figma 组件集 | 变体属性 | 变体值 | 对应代码 |
|---|---|---|---|
| 订单列表组件 | `状态` | 待使用 / 待支付 / 已取消 / 交易完成 / 退款成功 | `OrderCard` 的 `status` |
| 按钮 | `形式` | 次级按钮 / 主按钮-line / 主按钮-实色 | `Button` 的 `variant`（neutral / outline / primary） |
| 商品图 | `店图` | 88px / 80px / 56px | `DuxImage` 的 `size` |

这样做的好处：

1. **一个组件、多态**：设计师在 Figma 切"状态=待支付"，AI 生成的就是 `<OrderCard status="待支付" />`，而不是另写一个页面。
2. **变体 = prop**：变体属性天然映射成代码 prop，Code Connect 用 `figma.enum("状态", {...})` 一一对上。
3. **改一处、全同步**：底色/圆角/间距在组件里改一次，所有引用它的地方同步。

---

## 二、为什么要"稳定地用 node-id"

Code Connect、设计交付、AI 读设计，都是靠 **node-id** 把 Figma 节点和代码组件绑定的。

- **node-id 稳定**：组件改名、挪位置、换页面，id 都不变；按"名字"匹配则一改就断。
- **集中管理**：全部锁在 `src/order/figmaNodes.ts` 一处。生成页面、发布 Code Connect、排查"代码和设计对不上"时都引用它，不散落、不手抄。
- **可追溯**：`figmaUrl(nodeId)` 能直接拼出可点开的 Figma 链接，交付/评审时秒定位到那个组件。

> 注意：变体子组件的 id（如 `状态=待支付` = `937:24320`）来自 `get_metadata`，可直接用；
> **组件集本身的 id**（如"订单列表组件" `937:24319`）建议在 Figma 里右键组件集 → Copy link 再核对一次，Code Connect 是连"组件集"的。

---

## 三、节点清单（详见 figmaNodes.ts）

- **OrderCard（订单卡片）** 组件集 `937:24319`
  - 待使用 `937:24318` · 待支付 `937:24320` · 已取消 `938:24371` · 交易完成 `938:24525` · 退款成功 `938:32329`
- **Button（按钮）** 组件集 `935:24306`
  - 次级按钮 `935:24305`→neutral · 主按钮-line `935:24307`→outline · 主按钮-实色 `938:32385`→primary
- **DuxImage（商品图）** 组件集 `937:24313`
  - 88px `936:24310` · 80px `937:24314` · 56px `937:24316`
- **DuxTag（标签）** `935:24299`
- **到店卡头部** 组件集 `920:24021`（Default `920:23696` / Variant2 `920:24022`）
- **订单-门店卡** `938:31126`

---

## 四、复用关系（代码侧已有的直接接）

| Figma 组件 | 代码组件 | 是否已存在 |
|---|---|---|
| 订单列表组件 | `src/order/OrderCard.tsx` | ✅（需补齐 5 状态） |
| 按钮 | `src/order/Button.tsx` | ✅（三变体已对齐） |
| 商品图 | `src/DuxImage.tsx` | ✅（size 88/80/56） |
| tag | `src/DuxTag.tsx` | ✅ |
| 到店卡头部 / 门店卡 | 待建 | ⬜ |

---

## 五、下一步（发布 Code Connect）

1. 换一个带 `file_code_connect:write` 权限的新 token（旧的已过期）。
2. 按 `figmaNodes.ts` 的 id，给 OrderCard / Button / DuxImage 各写 `.figma.tsx`，用 `figma.enum` 把变体映射到 prop。
3. `npx figma connect publish`，之后 Figma Dev Mode 点这些组件就出对应代码。
