import { color, text } from "./tokens";

/**
 * DuxToast — 吐司提示
 * 来源：Figma《DLD设计规范》Toast 页 (7:979)，按 get_design_context 真实结构还原。
 *
 *   variant=text     纯文本：胶囊圆角、白字 14px、单行省略（最长 12 字）
 *   variant=loading  加载中：圆角 12、品牌双色 spinner + 文字 + 右上角关闭 ×
 * 底色 color.toastBg = #161823 @ 90%（与设计规范对齐）。
 */

type DuxToastProps = {
  variant?: "text" | "loading";
  /** 文案：text 默认占位；loading 默认「加载中」 */
  text?: string;
  /** 是否显示关闭 ×（loading 默认显示） */
  closable?: boolean;
  onClose?: () => void;
};

/** 品牌双色加载指示器：红 + 青两圆叠成韦恩图，整体绕中心旋转（orbit 动画） */
function Spinner() {
  const dot: React.CSSProperties = { position: "absolute", width: 18, height: 18, borderRadius: "50%", left: 5 };
  return (
    <div className="dld-spin" style={{ position: "relative", width: 28, height: 28 }}>
      {/* 红圆（上） */}
      <span style={{ ...dot, top: 0, background: color.primary }} />
      {/* 青圆（下），screen 混合 → 重叠处浅粉 */}
      <span style={{ ...dot, top: 10, background: "#19C3D6", mixBlendMode: "screen" }} />
    </div>
  );
}

function CloseIcon({ onClose }: { onClose?: () => void }) {
  return (
    <button
      onClick={onClose}
      aria-label="关闭"
      style={{ position: "absolute", right: 8, top: 8, width: 12, height: 12, padding: 0, border: "none", background: "transparent", cursor: "pointer" }}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
        <path d="M3 3 L9 9 M9 3 L3 9" stroke={color.textInverse60} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </button>
  );
}

export default function DuxToast({ variant = "text", text: label, closable, onClose }: DuxToastProps) {
  if (variant === "loading") {
    return (
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          background: color.toastBg,
          borderRadius: 12,
          padding: "12px 16px",
          minWidth: 92,
        }}
      >
        <Spinner />
        <span style={{ fontFamily: text.family, fontSize: text.size.body, color: color.textInverse90, textAlign: "center" }}>
          {label ?? "加载中"}
        </span>
        {(closable ?? true) && <CloseIcon onClose={onClose} />}
      </div>
    );
  }

  // 纯文本
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: color.toastBg,
        borderRadius: 56,
        padding: "10px 16px",
        maxWidth: 280,
      }}
    >
      <span
        style={{
          fontFamily: text.family,
          fontSize: text.size.body, // 14
          color: color.textInverse,
          textAlign: "center",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {label ?? "最长可放置十二个文字内容"}
      </span>
    </div>
  );
}
