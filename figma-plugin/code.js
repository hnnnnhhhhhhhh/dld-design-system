// DLD 设计×代码画布：插件主线程
// 职责只有一个：把画布上选中的图层导出成 PNG，发给面板里的代码画布

figma.showUI(__html__, { width: 1080, height: 760 });

figma.ui.onmessage = async (msg) => {
  // 代码快照 → 画布真实图层（放在当前视口中央，@2x 所以尺寸减半）
  if (msg.type === "dld-code-png") {
    const image = figma.createImage(new Uint8Array(msg.bytes));
    const size = await image.getSizeAsync();
    const rect = figma.createRectangle();
    rect.resize(size.width / 2, size.height / 2);
    rect.fills = [{ type: "IMAGE", scaleMode: "FILL", imageHash: image.hash }];
    rect.name = "代码快照 · " + msg.name;
    rect.x = figma.viewport.center.x - rect.width / 2;
    rect.y = figma.viewport.center.y - rect.height / 2;
    figma.currentPage.appendChild(rect);
    figma.currentPage.selection = [rect];
    figma.notify("已贴回画布：" + rect.name);
    return;
  }
  if (msg.type !== "export-selection") return;
  const sel = figma.currentPage.selection;
  if (!sel.length) {
    figma.notify("先在画布上选中一个图层，再点「送入画布」");
    return;
  }
  for (const node of sel) {
    try {
      const bytes = await node.exportAsync({ format: "PNG", constraint: { type: "SCALE", value: 2 } });
      figma.ui.postMessage({ type: "design-png", name: node.name, bytes: bytes });
    } catch (e) {
      figma.notify(`「${node.name}」导出失败：${e.message}`);
    }
  }
};
