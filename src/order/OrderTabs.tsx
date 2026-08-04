import { useState } from "react";
import { color, text } from "../tokens";

/**
 * OrderTabs — 订单筛选 tab
 * 全部 / 待支付 / 待使用 / 待收货 / 退款 + 搜索
 * 选中态：品牌色文字 + 下方品牌色下划线。
 */

const TABS = ["全部", "待支付", "待使用", "待收货", "退款"];

export default function OrderTabs({ onChange, onSearchClick }: { onChange?: (tab: string) => void; onSearchClick?: () => void }) {
  const [active, setActive] = useState(TABS[0]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "8px 16px",
        background: color.bgPrimary,
        fontFamily: text.family,
      }}
    >
      <div style={{ display: "flex", gap: 20, flex: 1 }}>
        {TABS.map((t) => {
          const on = t === active;
          return (
            <button
              key={t}
              onClick={() => { setActive(t); onChange?.(t); }}
              style={{
                position: "relative",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                padding: "6px 0",
                fontSize: on ? text.size.sectionTitle : text.size.body, // 选中略大
                fontWeight: on ? text.weight.medium : text.weight.regular,
                color: on ? color.textPrimary : color.textTertiary,
              }}
            >
              {t}
              {on && (
                <span style={{ position: "absolute", left: "50%", bottom: 0, transform: "translateX(-50%)", width: 16, height: 3, borderRadius: 2, background: color.primary }} />
              )}
            </button>
          );
        })}
      </div>
      {/* 搜索 */}
      <button aria-label="搜索" onClick={onSearchClick} style={{ border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", paddingLeft: 12, borderLeft: `1px solid ${color.lineLight}` }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="9" cy="9" r="6" stroke={color.textPrimary} strokeWidth="1.6" />
          <path d="M13.5 13.5 L17 17" stroke={color.textPrimary} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
