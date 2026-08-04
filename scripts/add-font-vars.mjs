/**
 * 补建 fontFamily 字符串变量到「global」集合，并设置 Code Syntax。
 *   fontFamily/cn    = "PingFang SC"  -> text.family
 *   fontFamily/brand = "Douyin Sans"  -> text.brandFamily
 *
 * 运行：
 *   FIGMA_TOKEN=你的写权限token node scripts/add-font-vars.mjs
 */

const TOKEN = process.env.FIGMA_TOKEN;
const FILE_KEY = "MbOmPGq28oyZFrChqgBUVp";
const COLLECTION_NAME = "global";

if (!TOKEN) {
  console.error("缺少 FIGMA_TOKEN。用法：FIGMA_TOKEN=xxx node scripts/add-font-vars.mjs");
  process.exit(1);
}
const headers = { "X-Figma-Token": TOKEN, "Content-Type": "application/json" };

async function main() {
  const res = await fetch(`https://api.figma.com/v1/files/${FILE_KEY}/variables/local`, { headers });
  const data = await res.json();
  if (data.error || data.status >= 400) { console.error("读取失败：", data); process.exit(1); }

  const { variableCollections, variables } = data.meta;
  const col = Object.values(variableCollections).find((c) => c.name === COLLECTION_NAME);
  if (!col) { console.error("没找到 global 集合"); process.exit(1); }
  const modeId = col.defaultModeId;

  // 已存在就跳过，避免重复
  const existing = new Set(
    Object.values(variables).filter((v) => v.variableCollectionId === col.id).map((v) => v.name)
  );
  const wanted = [
    { name: "fontFamily/cn", value: "PingFang SC", code: "text.family" },
    { name: "fontFamily/brand", value: "Douyin Sans", code: "text.brandFamily" },
  ].filter((w) => !existing.has(w.name));

  if (wanted.length === 0) { console.log("两个 fontFamily 变量已存在，无需补建。"); return; }

  const newVars = wanted.map((w, i) => ({
    action: "CREATE",
    id: `tmp_${i}`,
    name: w.name,
    variableCollectionId: col.id,
    resolvedType: "STRING",
    codeSyntax: { WEB: w.code },
  }));
  const modeValues = wanted.map((w, i) => ({
    variableId: `tmp_${i}`,
    modeId,
    value: w.value,
  }));

  const post = await fetch(`https://api.figma.com/v1/files/${FILE_KEY}/variables`, {
    method: "POST",
    headers,
    body: JSON.stringify({ variables: newVars, variableModeValues: modeValues }),
  });
  const result = await post.json();
  if (result.error || result.status >= 400) { console.error("写入失败：", result); process.exit(1); }
  console.log("✅ 已补建：", wanted.map((w) => w.name).join(", "));
}

main().catch((e) => { console.error(e); process.exit(1); });
