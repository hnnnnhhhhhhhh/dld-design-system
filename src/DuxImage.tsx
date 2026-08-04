import { image, color } from "./tokens";

/**
 * DuxImage — 标准图片容器（1:1）
 * 来源：Figma《DLD设计规范》图片页 (node 788:16194)
 *
 * 给定 size，自动套用规范：
 *   圆角：≥80px → 12，80px 以下 → 8（image.radiusFor）
 *   统一 0.5px 内描边 #161823 4%
 * 常用尺寸见 image.sizes：110/100/92/88/80/72/48/36
 */

type DuxImageProps = {
  /** 边长（px），1:1。建议取 image.sizes 里的值 */
  size: number;
  /** 图片地址，不传则显示占位底色 */
  src?: string;
  alt?: string;
};

export default function DuxImage({ size, src, alt = "" }: DuxImageProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: image.radiusFor(size),
        border: image.border,            // 统一 0.5px 内描边
        background: color.bgFill,        // 无图时的占位底色
        overflow: "hidden",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      {src && (
        <img
          src={src}
          alt={alt}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      )}
    </div>
  );
}
