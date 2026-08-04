/**
 * 给 Figma「global」变量集合批量设置 Web Code Syntax，
 * 让 Dev Mode 里显示和代码一致的名字（color.primary、radius.lg 等）。
 *
 * 运行（token 用环境变量传，不写进代码）：
 *   FIGMA_TOKEN=你的写权限token node scripts/set-code-syntax.mjs
 */

const TOKEN = process.env.FIGMA_TOKEN;
const FILE_KEY = "MbOmPGq28oyZFrChqgBUVp";
const COLLECTION_NAME = "global";

if (!TOKEN) {
  console.error("缺少 FIGMA_TOKEN 环境变量。用法：FIGMA_TOKEN=xxx node scripts/set-code-syntax.mjs");
  process.exit(1);
}

const headers = { "X-Figma-Token": TOKEN, "Content-Type": "application/json" };

// 变量名 -> Web 代码名（和 tokens.ts 对齐）
function codeName(name) {
  const [group, key = ""] = name.split("/");
  if (group === "color") return `color.${key}`;
  if (group === "radius") return `radius.${key}`;
  if (group === "space") return `space.${key.replace(/-/g, ".")}`; // page-feed -> space.page.feed
  if (group === "fontSize") return `text.size.${key}`;
  if (group === "fontWeight") return `text.weight.${key}`;
  if (group === "fontFamily") return `text.${key === "cn" ? "family" : "brandFamily"}`;
  return name.replace(/\//g, ".");
}

async function main() {
  // 1. 读取本地变量
  const res = await fetch(`https://api.figma.com/v1/files/${FILE_KEY}/variables/local`, { headers });
  const data = await res.json();
  if (data.error || data.status >= 400) {
    console.error("读取变量失败：", data);
    process.exit(1);
  }
  const { variableCollections, variables } = data.meta;

  // 2. 找到 global 集合
  const col = Object.values(variableCollections).find((c) => c.name === COLLECTION_NAME);
  if (!col) {
    console.error(`没找到集合「${COLLECTION_NAME}」`);
    process.exit(1);
  }

  // 3. 组装更新（每个变量加 codeSyntax.WEB）
  const updates = Object.values(variables)
    .filter((v) => v.variableCollectionId === col.id)
    .map((v) => ({
      action: "UPDATE",
      id: v.id,
      codeSyntax: { WEB: codeName(v.name) },
    }));

  console.log(`准备给 ${updates.length} 个变量设置 Code Syntax...`);

  // 4. 提交
  const post = await fetch(`https://api.figma.com/v1/files/${FILE_KEY}/variables`, {
    method: "POST",
    headers,
    body: JSON.stringify({ variables: updates }),
  });
  const result = await post.json();
  if (result.error || result.status >= 400) {
    console.error("写入失败：", result);
    process.exit(1);
  }
  console.log("✅ 完成！示例：");
  updates.slice(0, 8).forEach((u) => console.log("  ", u.codeSyntax.WEB));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
