import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquare, faMinus, faTableCellsLarge } from "@fortawesome/free-solid-svg-icons";

const groups = [
  {
    icon: faSquare, color: "#1e6f5c", bg: "#eaf4ee",
    title: "🧱 Block Elements",
    desc: "Take full width. Start on a new line.",
    tags: ["<div>", "<p>", "<h1>–<h6>", "<section>", "<article>", "<footer>"],
  },
  {
    icon: faMinus, color: "#c44536", bg: "#fdf0ee",
    title: "📝 Inline Elements",
    desc: "Only take needed width. Sit side-by-side.",
    tags: ["<span>", "<a>", "<strong>", "<em>", "<img>", "<code>"],
  },
  {
    icon: faTableCellsLarge, color: "#2c7da0", bg: "#eaf3fa",
    title: "🧩 Inline-Block",
    desc: "Inline but accepts width & height.",
    tags: ["display: inline-block", "<button>", "<input>"],
  },
];

export default function BlockInlineComparison() {
  return (
    <div>
      <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", marginBottom: "1.2rem" }}>
        {groups.map(g => (
          <div key={g.title} style={{ flex: 1, minWidth: 180, background: g.bg, borderRadius: "1rem", padding: "1rem", border: `1px solid ${g.color}22` }}>
            <div style={{ color: g.color, fontWeight: 700, marginBottom: 6, fontSize: "0.92rem" }}>
              {g.title}
            </div>
            <p style={{ fontSize: "0.82rem", color: "#4a6272", marginBottom: 8 }}>{g.desc}</p>
            <div>
              {g.tags.map(t => <span key={t} className="tag-chip">{t}</span>)}
            </div>
          </div>
        ))}
      </div>

      {/* Visual demo */}
      <div className="example-block">
        <p style={{ fontWeight: 600, marginBottom: 8 }}>📌 Visual example:</p>
        <div style={{ background: "#eceff5", padding: "0.7rem", borderRadius: 12 }}>
          <div style={{ background: "#fff3e0", padding: "0.4rem 0.7rem", marginBottom: 6, borderRadius: 6, fontSize: "0.85rem" }}>
            ⬅️ Block &lt;div&gt; — spans the full width
          </div>
          <div>
            <span style={{ background: "#d9e6f5", padding: "3px 8px", borderRadius: 6, fontSize: "0.85rem", marginRight: 4 }}>inline &lt;span&gt;</span>
            <span style={{ background: "#d9e6f5", padding: "3px 8px", borderRadius: 6, fontSize: "0.85rem", marginRight: 4 }}>another inline</span>
            <span style={{ background: "#d9e6f5", padding: "3px 8px", borderRadius: 6, fontSize: "0.85rem" }}>they sit together →</span>
          </div>
        </div>
      </div>
    </div>
  );
}
