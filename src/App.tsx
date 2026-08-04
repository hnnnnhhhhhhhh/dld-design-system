import Gallery from "./Gallery";
import CodeCanvas from "./canvas/CodeCanvas";
import { color, text } from "./tokens";

// ?embed=canvas 时只渲染画布本体（给 Figma 插件面板内嵌用）
export default function App() {
  const embed = new URLSearchParams(window.location.search).get("embed");
  if (embed === "canvas") {
    return (
      <div style={{ fontFamily: text.family, background: color.bgPage, minHeight: "100vh", padding: 16, boxSizing: "border-box" }}>
        <CodeCanvas />
      </div>
    );
  }
  return <Gallery />;
}
