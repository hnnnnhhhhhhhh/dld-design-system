# DLD 设计系统 · 组件库

抖省省（DLD）设计规范的代码实现：把设计规范沉淀为 design tokens 和 React 组件，并通过 Figma Code Connect 建立「设计组件 ↔ 代码组件」的映射。

## 快速开始

```bash
npm install
npm run dev        # 打开 http://localhost:5173
```

## 目录结构

```
src/
  tokens.ts          # 设计 token：颜色 / 字体 / 字号 / 间距 / 圆角 / 图片规则
  Gallery.tsx        # 组件库文档站（左侧目录 + 右侧展示）
  *.tsx              # 基础组件
  *.figma.tsx        # Code Connect 映射
  order/             # 订单业务组件 + 订单列表页
docs/                # 交付文档
public/fonts/        # 品牌字体（抖音美好体 / 造字工房元黑）
tokens.json          # W3C DTCG 格式，供 Tokens Studio 导入 Figma
scripts/             # Figma 变量 Code Syntax 脚本
```

## 组件清单

**基础**：SearchChip（搜索标签）· DuxTag（标签）· ComboTag（组合标签）· DuxImage（图片）· FilterChip（筛选器）· Price（价格）· DuxToast（吐司提示）

**订单业务**：Button · OrderTabs · OrderCard · OrderSearchPage · OrderFinderCard · OrderListPage

## 设计 token

所有组件只引用 `src/tokens.ts`，不写死色值和字号。

- 颜色命名采用英文语义名（`primary`、`textPrimary`、`bgFill`），与 Figma 变量对齐
- 字体：苹方 `text.family` / 抖音美好体 `text.brandFamily` / 造字工房元黑 `text.featureFamily`
- 字号 13 档（10–30px），间距 3 档（8 / 12 / 20），圆角 4 档

## Figma Code Connect

已映射并发布的组件，在 Figma Dev Mode 中点击组件即可看到对应的代码调用方式。

```bash
npx figma connect publish --token <FIGMA_TOKEN>   # token 需 file_code_connect:write 权限
```

详见 `docs/order-list-handoff.md`。

## 开发约定

1. 组件只引用 token，禁止硬编码颜色 / 字号
2. 组件名、prop 名、variant 名与 Figma 保持一致
3. 提交前跑 `npx tsc --noEmit` 确保类型检查通过
4. 密钥类文件（`.mobbin-key`、`.figma-key`）已在 `.gitignore`，切勿提交
