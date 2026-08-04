import { useCallback, useEffect, useRef, useState } from "react";
import { toBlob } from "html-to-image";
import { color, text } from "../tokens";
import OrderCard, { OrderStoreRow, OrderGoodsRow, OrderActionsRow, OrderTag } from "../order/OrderCard";
import type { OrderData } from "../order/OrderCard";
import OrderListPage from "../order/OrderListPage";
import Button from "../order/Button";
import OrderTabs from "../order/OrderTabs";
import OrderFinderCard from "../order/OrderFinderCard";
import SearchChip from "../SearchChip";
import DuxTag from "../DuxTag";
import ComboTag from "../ComboTag";
import DuxImage from "../DuxImage";
import FilterChip from "../FilterChip";
import Price from "../Price";
import DuxToast from "../DuxToast";

/* ============ 代码块注册表：手机屏里可实例化的真实组件 ============ */

const PRODUCT_PICS = ["/products/p1.jpg", "/products/p2.jpg", "/products/p3.jpg"];
const pic = () => PRODUCT_PICS[Math.floor(Math.random() * PRODUCT_PICS.length)];
const cardBase = {
  store: "瑞幸咖啡（知春路盈都大厦南门店）",
  title: "【泼天美式】招牌美式全明显 12选1",
  validity: "有效期：2026-02-20",
  expireSoon: "明天过期",
  tags: ["免预约", "周末节假日通用"],
  price: "8.00",
  count: "共1件",
};
const CARD_STATES: Record<string, OrderData> = {
  待使用: { ...cardBase, image: pic(), status: "待使用", statusTone: "brand", distance: "距你1.2km", actions: [{ label: "再来一单", variant: "neutral" }, { label: "去使用", variant: "outline" }] },
  待支付: { ...cardBase, image: pic(), status: "待支付", statusTone: "muted", distance: "距你1.2km", actions: [{ label: "取消订单", variant: "neutral" }, { label: "去支付24:23", variant: "primary" }] },
  交易完成: { ...cardBase, image: pic(), status: "交易完成", statusTone: "muted", actions: [{ label: "删除订单", variant: "neutral" }, { label: "再来一单", variant: "outline" }] },
  已取消: { ...cardBase, image: pic(), status: "已取消", statusTone: "muted", actions: [{ label: "删除订单", variant: "neutral" }, { label: "再来一单", variant: "outline" }] },
  退款成功: { ...cardBase, image: pic(), status: "退款成功", statusTone: "muted", actions: [{ label: "删除订单", variant: "neutral" }, { label: "退款详情", variant: "neutral" }, { label: "再来一单", variant: "outline" }] },
};

/* 原子元素统一加一点内边距，避免贴边 */
function Pad({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 12px", flexWrap: "wrap" }}>{children}</div>;
}

/* 卡片行块：白底 + 卡片同款左右 padding12，上下叠放即拼成一张卡 */
function CardRow({ children }: { children: React.ReactNode }) {
  return <div style={{ background: color.bgPrimary, padding: "6px 12px" }}>{children}</div>;
}

/* —— 叶子元素注册表：可单独插入，也可放进行容器横排（对应 Figma 里最小可选中的图层） —— */
const LEAF_REGISTRY: { key: string; label: string; group: string; render: () => React.ReactNode }[] = [
  /* 组件原子 */
  { key: "a-searchchip", group: "基础元素", label: "SearchChip 搜索标签", render: () => <SearchChip label="瑞幸·超值星期五" icon /> },
  { key: "a-duxtag", group: "基础元素", label: "DuxTag 标签", render: () => <DuxTag label="免预约" variant="neutral" size="md" /> },
  { key: "a-combotag", group: "基础元素", label: "ComboTag 组合标签", render: () => <ComboTag badge="随心团" desc="可到店·可配送" theme="orange" /> },
  { key: "a-duximage", group: "基础元素", label: "DuxImage 商品图 88", render: () => <DuxImage size={88} /> },
  { key: "a-filterchip", group: "基础元素", label: "FilterChip 筛选器", render: () => <FilterChip label="销量优先" dropdown /> },
  { key: "a-price", group: "基础元素", label: "Price 价格", render: () => <Price value="8.00" level={4} camel /> },
  { key: "a-toast", group: "基础元素", label: "DuxToast 吐司", render: () => <DuxToast variant="text" text="操作成功" /> },
  { key: "a-btn-primary", group: "基础元素", label: "Button 实色主按钮", render: () => <Button label="去支付" variant="primary" /> },
  { key: "a-btn-outline", group: "基础元素", label: "Button 描边主按钮", render: () => <Button label="去使用" variant="outline" /> },
  { key: "a-btn-neutral", group: "基础元素", label: "Button 次级按钮", render: () => <Button label="再来一单" variant="neutral" /> },
  { key: "a-ordertag", group: "基础元素", label: "订单标签（白底描边）", render: () => <OrderTag label="免预约" /> },
  /* 文字元素（字号/颜色全走 token） */
  { key: "t-store", group: "文字元素", label: "店名 14 Medium", render: () => <span style={{ fontFamily: text.family, fontSize: text.size.body, fontWeight: text.weight.medium, color: color.textPrimary }}>瑞幸咖啡（知春路盈都大厦南门店）</span> },
  { key: "t-status-brand", group: "文字元素", label: "状态·品牌色 14", render: () => <span style={{ fontFamily: text.family, fontSize: text.size.body, color: color.primary }}>待使用</span> },
  { key: "t-status-muted", group: "文字元素", label: "状态·灰 14", render: () => <span style={{ fontFamily: text.family, fontSize: text.size.body, color: color.textTertiary75 }}>待支付</span> },
  { key: "t-distance", group: "文字元素", label: "距离 12·60%", render: () => <span style={{ fontFamily: text.family, fontSize: text.size.aux, color: color.textTertiary }}>距你1.2km</span> },
  { key: "t-title", group: "文字元素", label: "商品标题 14 Medium", render: () => <span style={{ fontFamily: text.family, fontSize: text.size.body, fontWeight: text.weight.medium, color: color.textPrimary }}>【泼天美式】招牌美式全明显 12选1</span> },
  { key: "t-aux", group: "文字元素", label: "辅助信息 11·60%", render: () => <span style={{ fontFamily: text.family, fontSize: text.size.subsidy, color: color.textTertiary }}>有效期：2026-02-20</span> },
  { key: "t-warn", group: "文字元素", label: "提醒 11 橙 Medium", render: () => <span style={{ fontFamily: text.family, fontSize: text.size.subsidy, fontWeight: text.weight.medium, color: color.orange }}>明天过期</span> },
];

const REGISTRY: { key: string; label: string; group: string; render: () => React.ReactNode }[] = [
  /* —— 布局 —— */
  { key: "layout-hrow", group: "布局", label: "行容器（横排拼元素）", render: () => null },
  /* —— 叶子元素单独成块时加内边距 —— */
  ...LEAF_REGISTRY.map((l) => ({ ...l, render: () => <Pad>{l.render()}</Pad> })),
  /* —— 订单元素 —— */
  { key: "o-tabs", group: "订单元素", label: "OrderTabs 顶部页签", render: () => <OrderTabs /> },
  { key: "o-finder", group: "订单元素", label: "找单助手卡", render: () => <OrderFinderCard /> },
  /* —— 卡片行：拆开的订单卡，白底行块，上下叠着拼就是一张卡 —— */
  { key: "row-store", group: "卡片行", label: "店头行（店名+状态）", render: () => <CardRow><OrderStoreRow store={cardBase.store} status="待使用" distance="距你1.2km" /></CardRow> },
  { key: "row-goods", group: "卡片行", label: "商品行（图+标题+价格）", render: () => <CardRow><OrderGoodsRow image={pic()} title={cardBase.title} price={cardBase.price} count={cardBase.count} validity={cardBase.validity} expireSoon={cardBase.expireSoon} tags={cardBase.tags} /></CardRow> },
  { key: "row-tags", group: "卡片行", label: "标签行", render: () => <CardRow><div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}><OrderTag label="免预约" /><OrderTag label="周末节假日通用" /><OrderTag label="过期自动退" /></div></CardRow> },
  { key: "row-actions", group: "卡片行", label: "按钮行（右对齐）", render: () => <CardRow><OrderActionsRow actions={[{ label: "再来一单", variant: "neutral" }, { label: "去使用", variant: "outline" }]} /></CardRow> },
  /* —— 整卡 —— */
  ...Object.keys(CARD_STATES).map((k) => ({
    key: `card-${k}`,
    group: "整卡",
    label: `订单卡片 · ${k}`,
    render: () => <OrderCard data={CARD_STATES[k]} />,
  })),
  /* —— 整页 —— */
  { key: "orderlist", group: "整页", label: "订单列表页", render: () => <OrderListPage /> },
];

const REGISTRY_GROUPS = [...new Set(REGISTRY.map((r) => r.group))];

/* ============ 数据模型 ============ */

type DesignBlock = { id: string; kind: "design"; name: string; src: string };
type CodeBlock = { id: string; kind: "code"; regKey: string; overlayId: string | null; opacity: number };
/* 行容器：横排的元素槽，items 引用叶子元素注册表 */
type RowItem = { id: string; key: string };
type HRowBlock = { id: string; kind: "hrow"; items: RowItem[]; justify: "start" | "between" | "end" };
type Block = DesignBlock | CodeBlock | HRowBlock;
type BlockPatch = Partial<DesignBlock> & Partial<CodeBlock> & Partial<HRowBlock>;

/* 时间戳+随机后缀，热更新后模块重载也不会和旧块撞 id */
const uid = () => `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

const PHONE_W = 375;
const PHONE_H = 812;

/* 拖拽进行时的快照：光标位置 + 意图（排序落点 / 叠加目标 / 放进行容器 / 出屏删除） */
type DragInfo = {
  id: string;
  x: number;
  y: number;
  label: string;
  outside: boolean;
  overlayTarget: string | null;
  rowTarget: string | null;
  insertIndex: number;
};

/* ============ Figma 链接取图 ============ */

function parseFigmaUrl(s: string): { fileKey: string; nodeId: string } | null {
  const m = s.match(/figma\.com\/(?:file|design)\/([A-Za-z0-9]+)\S*?node-id=(\d+[-:]\d+)/);
  if (!m) return null;
  return { fileKey: m[1], nodeId: m[2].replace("-", ":") };
}

async function fetchFigmaImage(fileKey: string, nodeId: string): Promise<string> {
  const r = await fetch(`/figma-api/v1/images/${fileKey}?ids=${encodeURIComponent(nodeId)}&format=png&scale=2`);
  if (!r.ok) throw new Error(`Figma 接口返回 ${r.status}（检查 .figma-key 是否有效）`);
  const j = await r.json();
  const url: string | undefined = j.images?.[nodeId];
  if (!url) throw new Error("没拿到图片，检查链接里的 node-id");
  return url;
}

/* ============ 画布 ============ */

export default function CodeCanvas() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [link, setLink] = useState("");
  const [status, setStatus] = useState("");
  const phoneRef = useRef<HTMLDivElement>(null);

  const addDesign = useCallback((name: string, src: string): string => {
    const id = uid();
    setBlocks((bs) => [...bs, { id, kind: "design", name, src }]);
    return id;
  }, []);

  const addFromLink = useCallback(
    async (raw: string): Promise<string | null> => {
      const parsed = parseFigmaUrl(raw);
      if (!parsed) {
        setStatus("不是有效的 Figma 节点链接（需要带 node-id）");
        return null;
      }
      setStatus("正在从 Figma 取图…");
      try {
        const url = await fetchFigmaImage(parsed.fileKey, parsed.nodeId);
        setStatus("");
        return addDesign(`Figma ${parsed.nodeId}`, url);
      } catch (e) {
        setStatus(e instanceof Error ? e.message : "取图失败");
        return null;
      }
    },
    [addDesign],
  );

  /* ⌘V 粘贴：图片（Figma Copy as PNG）或 Figma 链接 */
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const it of items) {
        if (it.type.startsWith("image/")) {
          const f = it.getAsFile();
          if (f) addDesign(`粘贴的设计稿 ${new Date().toLocaleTimeString("zh-CN", { hour12: false })}`, URL.createObjectURL(f));
          e.preventDefault();
          return;
        }
      }
      const txt = e.clipboardData?.getData("text");
      if (txt && txt.includes("figma.com")) {
        void addFromLink(txt);
        e.preventDefault();
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [addDesign, addFromLink]);

  /* Figma 插件面板：接收「送入画布」导出的图层 PNG */
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const d = e.data;
      if (d && d.type === "dld-design-png" && d.bytes) {
        const blob = new Blob([d.bytes], { type: "image/png" });
        addDesign(d.name || "Figma 图层", URL.createObjectURL(blob));
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [addDesign]);

  const update = (id: string, patch: BlockPatch) =>
    setBlocks((bs) => bs.map((b) => (b.id === id ? ({ ...b, ...patch } as Block) : b)));
  const remove = (id: string) =>
    setBlocks((bs) =>
      bs
        .filter((b) => b.id !== id)
        .map((b) => (b.kind === "code" && b.overlayId === id ? { ...b, overlayId: null } : b)),
    );
  const moveToIndex = (id: string, index: number) =>
    setBlocks((bs) => {
      const si = bs.findIndex((b) => b.id === id);
      if (si < 0) return bs;
      const copy = [...bs];
      const [moved] = copy.splice(si, 1);
      let di = si < index ? index - 1 : index;
      di = Math.max(0, Math.min(di, copy.length));
      copy.splice(di, 0, moved);
      return copy;
    });

  /* —— 自绘指针拖拽：跟手排序 / 拖到代码块中央叠加 / 拖出屏幕松手删除 —— */
  const [drag, setDrag] = useState<DragInfo | null>(null);
  const dragRef = useRef<DragInfo | null>(null);
  const blocksRef = useRef<Block[]>(blocks);
  blocksRef.current = blocks;
  const blockEls = useRef(new Map<string, HTMLDivElement>());

  const startPointerDrag = (e: React.PointerEvent, id: string) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("select,input,[data-nodrag]")) return;
    const startX = e.clientX;
    const startY = e.clientY;
    let started = false;
    const move = (ev: PointerEvent) => {
      if (!started) {
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 6) return; // 6px 阈值，保住普通点击
        started = true;
      }
      ev.preventDefault();
      const list = blocksRef.current;
      const cur = list.find((b) => b.id === id);
      const phone = phoneRef.current?.getBoundingClientRect();
      if (!cur || !phone) return;
      const outside = ev.clientX < phone.left || ev.clientX > phone.right || ev.clientY < phone.top || ev.clientY > phone.bottom;
      /* 插入位置：光标过了块的垂直中线就算下一位 */
      let insertIndex = list.length;
      for (let i = 0; i < list.length; i++) {
        const el = blockEls.current.get(list[i].id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (ev.clientY < r.top + r.height / 2) { insertIndex = i; break; }
        insertIndex = i + 1;
      }
      /* 设计稿悬在代码块中央 60% 区域 = 叠加意图；边缘 = 排序意图 */
      let overlayTarget: string | null = null;
      if (cur.kind === "design" && !outside) {
        for (const b of list) {
          if (b.kind !== "code") continue;
          const el = blockEls.current.get(b.id);
          if (!el) continue;
          const r = el.getBoundingClientRect();
          if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top + r.height * 0.2 && ev.clientY <= r.bottom - r.height * 0.2) {
            overlayTarget = b.id;
            break;
          }
        }
      }
      /* 叶子元素块悬在行容器上 = 收进这一行 */
      let rowTarget: string | null = null;
      if (cur.kind === "code" && !outside && LEAF_REGISTRY.some((l) => l.key === cur.regKey)) {
        for (const b of list) {
          if (b.kind !== "hrow") continue;
          const el = blockEls.current.get(b.id);
          if (!el) continue;
          const r = el.getBoundingClientRect();
          if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) {
            rowTarget = b.id;
            break;
          }
        }
      }
      const label =
        cur.kind === "design" ? cur.name
        : cur.kind === "hrow" ? "行容器"
        : REGISTRY.find((r) => r.key === cur.regKey)?.label ?? "代码块";
      const info: DragInfo = { id, x: ev.clientX, y: ev.clientY, label, outside, overlayTarget, rowTarget, insertIndex };
      dragRef.current = info;
      setDrag(info);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      const info = dragRef.current;
      dragRef.current = null;
      setDrag(null);
      if (!info) return; // 没拖起来，是普通点击
      if (info.outside) {
        remove(info.id);
      } else if (info.overlayTarget) {
        update(info.overlayTarget, { overlayId: info.id });
      } else if (info.rowTarget) {
        /* 叶子块收进行容器：行里加一项，独立块消失 */
        const cur = blocksRef.current.find((b) => b.id === info.id);
        if (cur && cur.kind === "code") {
          const row = blocksRef.current.find((b) => b.id === info.rowTarget);
          if (row && row.kind === "hrow") {
            update(row.id, { items: [...row.items, { id: uid(), key: cur.regKey }] });
            remove(cur.id);
          }
        }
      } else {
        moveToIndex(info.id, info.insertIndex);
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  /* 在指定位置插入块（块与块之间的 ＋ 插入点）；layout-hrow 建行容器，其余建代码块 */
  const insertCode = (regKey: string, index: number) =>
    setBlocks((bs) => {
      const copy = [...bs];
      const nb: Block = regKey === "layout-hrow"
        ? { id: uid(), kind: "hrow", items: [], justify: "between" }
        : { id: uid(), kind: "code", regKey, overlayId: null, opacity: 50 };
      copy.splice(index, 0, nb);
      return copy;
    });

  /* 拖到手机屏空白处：图片文件 / Figma 链接 → 追加设计稿块 */
  const onPhoneDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = Array.from(e.dataTransfer.files).find((x) => x.type.startsWith("image/"));
    if (f) {
      addDesign(f.name, URL.createObjectURL(f));
      return;
    }
    const txt = e.dataTransfer.getData("text/uri-list") || e.dataTransfer.getData("text/plain");
    if (txt && txt.includes("figma.com")) void addFromLink(txt);
  };

  const designs = blocks.filter((b): b is DesignBlock => b.kind === "design");

  const showDropLine = drag && !drag.outside && !drag.overlayTarget && !drag.rowTarget;

  return (
    <div style={{ userSelect: drag ? "none" : undefined, cursor: drag ? "grabbing" : undefined }}>
      {/* 工具栏 */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
        <select
          value=""
          onChange={(e) => {
            if (!e.target.value) return;
            const key = e.target.value;
            setBlocks((bs) => [
              ...bs,
              key === "layout-hrow"
                ? { id: uid(), kind: "hrow", items: [], justify: "between" }
                : { id: uid(), kind: "code", regKey: key, overlayId: null, opacity: 50 },
            ]);
          }}
          style={{ height: 32, borderRadius: 6, border: `1px solid ${color.line}`, padding: "0 8px", fontSize: 13 }}
        >
          <option value="">＋ 添加代码块…</option>
          {REGISTRY_GROUPS.map((g) => (
            <optgroup key={g} label={g}>
              {REGISTRY.filter((r) => r.group === g).map((r) => (
                <option key={r.key} value={r.key}>{r.label}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <input
          value={link}
          onChange={(e) => setLink(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && link.trim()) {
              void addFromLink(link.trim());
              setLink("");
            }
          }}
          placeholder="粘 Figma 节点链接后回车取图"
          style={{ height: 30, width: 260, borderRadius: 6, border: `1px solid ${color.line}`, padding: "0 8px", fontSize: 13 }}
        />
        <span style={{ fontSize: 12, color: status.includes("…") ? color.textTertiary : color.primary }}>{status}</span>
      </div>
      <p style={{ margin: "0 0 16px", fontSize: 12, color: color.textTertiary }}>
        屏幕是 375×812。加设计稿：Figma 里 Copy as PNG 后 ⌘V / 拖图片进屏幕 / 粘节点链接回车。
        <b>按住块直接拖</b>：上下移动调顺序（红线示意落点）、设计稿拖到代码块中央 = 叠加、
        <b>拖出屏幕见「松手删除」气泡后松手 = 删除</b>。
      </p>

      {/* 手机屏 */}
      <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 24px" }}>
        <div
          ref={phoneRef}
          onDragOver={(e) => e.preventDefault()}
          onDrop={onPhoneDrop}
          style={{
            width: PHONE_W,
            height: PHONE_H,
            flexShrink: 0,
            background: color.bgPage,
            borderRadius: 28,
            border: "10px solid #1a1b20",
            boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
            overflow: "hidden",
            boxSizing: "content-box",
          }}
        >
          <div style={{ height: "100%", overflowY: "auto", overflowX: "hidden" }}>
            {blocks.length === 0 && (
              <div style={{ textAlign: "center", padding: "360px 32px 0", fontSize: 13, color: color.textQuaternary, lineHeight: 1.8 }}>
                屏幕是空的——加一个代码块，或把 Figma 的图丢进来
              </div>
            )}
            {blocks.length > 0 && <InsertPoint index={0} onInsert={insertCode} />}
            {blocks.map((b, i) => (
              <div key={b.id}>
                {showDropLine && drag.insertIndex === i && <DropLine />}
                <PhoneBlock
                  block={b}
                  designs={designs}
                  dragging={drag?.id === b.id}
                  overlayHint={drag?.overlayTarget === b.id}
                  rowHint={drag?.rowTarget === b.id}
                  registerEl={(el) => {
                    if (el) blockEls.current.set(b.id, el);
                    else blockEls.current.delete(b.id);
                  }}
                  onPointerDown={(e) => startPointerDrag(e, b.id)}
                  update={update}
                  addFromLink={addFromLink}
                  addDesign={addDesign}
                />
                <InsertPoint index={i + 1} onInsert={insertCode} />
              </div>
            ))}
            {showDropLine && drag.insertIndex === blocks.length && <DropLine />}
          </div>
        </div>
      </div>

      {/* 拖拽跟随气泡：普通=块名 / 悬在代码块上=叠加提示 / 出屏=删除提示 */}
      {drag && (
        <div
          style={{
            position: "fixed", left: drag.x + 14, top: drag.y + 12, zIndex: 100, pointerEvents: "none",
            background: drag.outside ? "#e5484d" : "rgba(255,255,255,0.96)",
            color: drag.outside ? "#fff" : color.textPrimary,
            border: drag.outside ? "none" : `1px solid ${color.line}`,
            borderRadius: 8, padding: "5px 10px", fontSize: 12,
            boxShadow: "0 4px 14px rgba(0,0,0,0.18)", whiteSpace: "nowrap",
          }}
        >
          {drag.outside ? "🗑 松手删除" : drag.overlayTarget ? "松手叠加到这个代码块" : drag.rowTarget ? "松手放进这一行" : `移动：${drag.label}`}
        </div>
      )}
    </div>
  );
}

/* 排序落点红线 */
function DropLine() {
  return (
    <div style={{ position: "relative", height: 0 }}>
      <div style={{ position: "absolute", left: 6, right: 6, top: -1, height: 2, borderRadius: 1, background: color.primary, zIndex: 35 }} />
    </div>
  );
}

/* ============ 块间插入点：悬停浮出 ＋，点击选组件插到这里 ============ */

function InsertPoint({ index, onInsert }: { index: number; onInsert: (regKey: string, index: number) => void }) {
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative", height: 0 }}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => { setHover(false); setOpen(false); }}
        style={{ position: "absolute", left: 0, right: 0, top: -8, height: 16, zIndex: 30, display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        {(hover || open) && (
          <>
            <div style={{ position: "absolute", left: 8, right: 8, top: 7, height: 2, borderRadius: 1, background: color.primary, opacity: 0.6 }} />
            <div
              onClick={() => setOpen(!open)}
              style={{
                position: "relative", zIndex: 2, width: 18, height: 18, borderRadius: 9,
                background: color.primary, color: "#fff", fontSize: 13, lineHeight: "17px",
                textAlign: "center", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
              }}
            >
              ＋
            </div>
          </>
        )}
        {open && (
          <div
            style={{
              position: "absolute", top: 18, left: "50%", transform: "translateX(-50%)", zIndex: 40,
              background: "#fff", borderRadius: 8, border: `1px solid ${color.lineLight}`,
              boxShadow: "0 6px 20px rgba(0,0,0,0.14)", padding: 4, width: 200, maxHeight: 300, overflowY: "auto",
            }}
          >
            {REGISTRY_GROUPS.map((g) => (
              <div key={g}>
                <div style={{ padding: "6px 10px 2px", fontSize: 11, color: color.textQuaternary }}>{g}</div>
                {REGISTRY.filter((r) => r.group === g).map((r) => (
                  <div
                    key={r.key}
                    onClick={() => { onInsert(r.key, index); setOpen(false); setHover(false); }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = color.primaryBg; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                    style={{ padding: "7px 10px", borderRadius: 6, fontSize: 13, color: color.textPrimary, cursor: "pointer" }}
                  >
                    {r.label}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============ 手机屏里的块 ============ */

const JUSTIFY_MAP = { start: "flex-start", between: "space-between", end: "flex-end" } as const;
const LEAF_GROUPS = [...new Set(LEAF_REGISTRY.map((l) => l.group))];

/* 行容器里的单个元素：按住拖动=行内重排；拖出行外=移出 */
function RowItemEl({ item, row, update }: {
  item: RowItem;
  row: HRowBlock;
  update: (id: string, patch: BlockPatch) => void;
}) {
  const leaf = LEAF_REGISTRY.find((l) => l.key === item.key);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  const onPD = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.stopPropagation(); // 不触发整块拖拽
    const sx = e.clientX;
    const sy = e.clientY;
    let started = false;
    const move = (ev: PointerEvent) => {
      if (!started) {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        started = true;
        setDragging(true);
      }
      ev.preventDefault();
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      if (!started) return;
      setDragging(false);
      const rowEl = ref.current?.parentElement;
      const r = rowEl?.getBoundingClientRect();
      if (r && (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top - 8 || ev.clientY > r.bottom + 8)) {
        update(row.id, { items: row.items.filter((x) => x.id !== item.id) });
        return;
      }
      if (rowEl) {
        /* 行内重排：过了同伴中心点就排它前面 */
        const others = (Array.from(rowEl.querySelectorAll("[data-rowitem]")) as HTMLElement[]).filter((s) => s.dataset.rowitem !== item.id);
        let idx = others.length;
        for (let i = 0; i < others.length; i++) {
          const sr = others[i].getBoundingClientRect();
          if (ev.clientX < sr.left + sr.width / 2) { idx = i; break; }
        }
        const rest = row.items.filter((x) => x.id !== item.id);
        rest.splice(idx, 0, item);
        update(row.id, { items: rest });
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <span ref={ref} data-rowitem={item.id} onPointerDown={onPD} style={{ display: "inline-flex", cursor: "grab", opacity: dragging ? 0.35 : 1 }}>
      {leaf ? leaf.render() : null}
    </span>
  );
}

function PhoneBlock({ block, designs, dragging, overlayHint, rowHint, registerEl, onPointerDown, update, addFromLink, addDesign }: {
  block: Block;
  designs: DesignBlock[];
  dragging: boolean;
  overlayHint: boolean;
  rowHint: boolean;
  registerEl: (el: HTMLDivElement | null) => void;
  onPointerDown: (e: React.PointerEvent) => void;
  update: (id: string, patch: BlockPatch) => void;
  addFromLink: (s: string) => Promise<string | null>;
  addDesign: (name: string, src: string) => string;
}) {
  const [hover, setHover] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const isCode = block.kind === "code";
  const isRow = block.kind === "hrow";
  const reg = isCode ? REGISTRY.find((r) => r.key === block.regKey) : undefined;
  const overlay = isCode ? designs.find((d) => d.id === (block as CodeBlock).overlayId) : undefined;

  /* 快照贴回：插件面板里 → Figma 生成真实图层；独立打开 → 下载 PNG */
  const snapshot = async () => {
    if (!contentRef.current || busy) return;
    setBusy(true);
    try {
      const blob = await toBlob(contentRef.current, { pixelRatio: 2 });
      if (!blob) throw new Error("渲染失败");
      const name = isRow ? "行容器" : reg?.label ?? "代码块";
      if (window.parent !== window) {
        window.parent.postMessage({ type: "dld-code-png", name, bytes: await blob.arrayBuffer() }, "*");
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `代码快照 · ${name}.png`;
        a.click();
      }
    } finally {
      setBusy(false);
    }
  };

  /* 外部内容（图片文件 / Figma 链接）直接丢在块上：加为设计稿；若目标是代码块则顺手叠上 */
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const f = Array.from(e.dataTransfer.files).find((x) => x.type.startsWith("image/"));
    if (f) {
      const nid = addDesign(f.name, URL.createObjectURL(f));
      if (isCode) update(block.id, { overlayId: nid });
      return;
    }
    const txt = e.dataTransfer.getData("text/uri-list") || e.dataTransfer.getData("text/plain");
    if (txt && txt.includes("figma.com")) {
      void addFromLink(txt).then((nid) => {
        if (nid && isCode) update(block.id, { overlayId: nid });
      });
    }
  };

  return (
    <div
      ref={registerEl}
      onPointerDown={onPointerDown}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={onDrop}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        cursor: dragging ? "grabbing" : "grab",
        opacity: dragging ? 0.35 : 1,
        outline: dragOver || overlayHint || rowHint ? `2px dashed ${color.primary}` : "none",
        outlineOffset: -2,
        background: overlayHint || rowHint ? color.primaryBg : undefined,
        touchAction: "none",
      }}
    >
      {isRow ? (
        <div
          ref={contentRef}
          style={{
            display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
            minHeight: 34, padding: "6px 12px", background: color.bgPrimary,
            justifyContent: JUSTIFY_MAP[(block as HRowBlock).justify],
          }}
        >
          {(block as HRowBlock).items.length === 0 && (
            <span style={{ fontSize: 11, color: color.textQuaternary }}>空行容器——右上 ＋ 加元素，或把元素块拖进来</span>
          )}
          {(block as HRowBlock).items.map((it) => (
            <RowItemEl key={it.id} item={it} row={block as HRowBlock} update={update} />
          ))}
        </div>
      ) : isCode ? (
        <>
          <div ref={contentRef} style={{ width: "100%" }}>{reg?.render()}</div>
          {overlay && (
            <img
              src={overlay.src}
              alt={overlay.name}
              draggable={false}
              style={{ position: "absolute", top: 0, left: 0, width: "100%", opacity: (block as CodeBlock).opacity / 100, pointerEvents: "none", zIndex: 10 }}
            />
          )}
        </>
      ) : (
        <img src={block.src} alt={block.name} draggable={false} style={{ display: "block", width: "100%" }} />
      )}

      {/* 悬停工具条（data-nodrag：在它上面按下不触发拖块） */}
      {hover && (
        <div
          data-nodrag
          style={{
            position: "absolute", top: 6, right: 6, zIndex: 20,
            display: "flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.92)", borderRadius: 6, padding: "3px 6px",
            border: `1px solid ${color.lineLight}`, boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          {isRow ? (
            <>
              <span
                onClick={snapshot}
                title="把这一行渲染结果贴回 Figma"
                style={{ cursor: "pointer", fontSize: 11, color: busy ? color.textQuaternary : color.textTertiary, whiteSpace: "nowrap" }}
              >
                {busy ? "生成中…" : "⬆ 贴回 Figma"}
              </span>
              <select
                value=""
                onChange={(e) => {
                  if (!e.target.value) return;
                  update(block.id, { items: [...(block as HRowBlock).items, { id: uid(), key: e.target.value }] });
                }}
                style={{ fontSize: 11, height: 20, borderRadius: 4, border: `1px solid ${color.line}`, maxWidth: 96 }}
              >
                <option value="">＋ 元素</option>
                {LEAF_GROUPS.map((g) => (
                  <optgroup key={g} label={g}>
                    {LEAF_REGISTRY.filter((l) => l.group === g).map((l) => (
                      <option key={l.key} value={l.key}>{l.label}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <select
                value={(block as HRowBlock).justify}
                onChange={(e) => update(block.id, { justify: e.target.value as HRowBlock["justify"] })}
                style={{ fontSize: 11, height: 20, borderRadius: 4, border: `1px solid ${color.line}` }}
              >
                <option value="start">左对齐</option>
                <option value="between">两端对齐</option>
                <option value="end">右对齐</option>
              </select>
            </>
          ) : isCode ? (
            <>
              <span
                onClick={snapshot}
                title="把当前渲染结果作为图层放到 Figma 画布（独立打开时下载 PNG）"
                style={{ cursor: "pointer", fontSize: 11, color: busy ? color.textQuaternary : color.textTertiary, whiteSpace: "nowrap" }}
              >
                {busy ? "生成中…" : "⬆ 贴回 Figma"}
              </span>
              <select
                value={(block as CodeBlock).overlayId ?? ""}
                onChange={(e) => update(block.id, { overlayId: e.target.value || null })}
                style={{ fontSize: 11, height: 20, borderRadius: 4, border: `1px solid ${color.line}`, maxWidth: 90 }}
              >
                <option value="">无叠加</option>
                {designs.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              {overlay && (
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={(block as CodeBlock).opacity}
                  onChange={(e) => update(block.id, { opacity: Number(e.target.value) })}
                  style={{ width: 64 }}
                  title={`设计稿透明度 ${(block as CodeBlock).opacity}%`}
                />
              )}
            </>
          ) : (
            <span style={{ fontSize: 11, color: color.textTertiary, whiteSpace: "nowrap" }}>🎨 {block.name}</span>
          )}
        </div>
      )}
    </div>
  );
}
