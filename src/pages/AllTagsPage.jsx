import { useState, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass, faFileCode, faHeading, faBold,
  faListUl, faLink, faLayerGroup, faTable, faClipboardList,
  faHashtag, faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { html5TagCategories } from "../data/html5Tags";
import TagCard from "../components/TagCard";

const iconMap = { faFileCode, faHeading, faBold, faListUl, faLink, faLayerGroup, faTable, faClipboardList };

const colorMap = {
  ocean: { accent: "#2c7da0", bg: "#eaf3fa", border: "#b8d8eb", text: "#1e4b6e" },
  mint:  { accent: "#1e6f5c", bg: "#eaf4ee", border: "#b2d8c8", text: "#155a47" },
  amber: { accent: "#b45309", bg: "#fef9ec", border: "#f0d27e", text: "#92400e" },
  coral: { accent: "#c44536", bg: "#fdf0ee", border: "#f0b8b2", text: "#9b1c1c" },
};

export default function AllTagsPage({ onOpenPlayground }) {
  const [search, setSearch]         = useState("");
  const [activeCategory, setActive] = useState("all");

  const totalTags = html5TagCategories.reduce((s, c) => s + c.tags.length, 0);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return html5TagCategories
      .filter(cat => activeCategory === "all" || cat.id === activeCategory)
      .map(cat => ({ ...cat, tags: cat.tags.filter(t => !q || t.tag.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)) }))
      .filter(cat => cat.tags.length > 0);
  }, [search, activeCategory]);

  const resultCount = filtered.reduce((s, c) => s + c.tags.length, 0);

  return (
    <div style={{ background: "linear-gradient(145deg,#f6f9fc,#eef2f5)", minHeight: "100vh" }}>
      {/* Hero */}
      <div style={{ textAlign: "center", padding: "2.5rem 1.5rem 1.5rem", borderBottom: "2px solid rgba(44,123,160,0.15)", background: "rgba(255,255,255,0.55)", backdropFilter: "blur(6px)" }}>
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,4vw,2.8rem)", background: "linear-gradient(135deg,#1e4b6e,#2c7da0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>
          🏷️ All HTML5 Tags
        </h1>
        <p style={{ color: "#2c5a74", fontSize: "1rem", marginBottom: "0.4rem" }}>
          Every tag you need — with beginner-friendly explanations. Click <strong style={{ color: "#2c7da0" }}>Try ▶</strong> to open in Playground!
        </p>
        <p style={{ color: "#4a6272", fontSize: "0.85rem" }}>
          <strong style={{ color: "#2c7da0" }}>{totalTags}</strong> tags across{" "}
          <strong style={{ color: "#1e6f5c" }}>{html5TagCategories.length}</strong> categories
        </p>
      </div>

      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Search */}
        <div style={{ position: "relative", maxWidth: 540, margin: "0 auto 1.5rem" }}>
          <FontAwesomeIcon icon={faMagnifyingGlass} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#aab8c2", fontSize: "0.9rem" }} />
          <input
            type="text"
            placeholder="Search tags or descriptions…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", padding: "0.65rem 2.5rem 0.65rem 2.5rem", border: "2px solid #dce5ec", borderRadius: "2rem", fontSize: "0.9rem", color: "#1a2c3e", background: "white", outline: "none", boxSizing: "border-box", transition: "border-color 0.15s" }}
            onFocus={e => { e.target.style.borderColor = "#2c7da0"; }}
            onBlur={e => { e.target.style.borderColor = "#dce5ec"; }}
          />
          {search && (
            <button onClick={() => setSearch("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#aab8c2", cursor: "pointer", fontSize: "0.9rem" }}>
              <FontAwesomeIcon icon={faXmark} />
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center", marginBottom: "1.8rem" }}>
          {[{ id: "all", label: "All Tags", count: totalTags }, ...html5TagCategories.map(c => ({ id: c.id, label: c.label, count: c.tags.length, color: c.color, icon: c.icon }))].map(tab => {
            const isAll = tab.id === "all";
            const c = !isAll && colorMap[tab.color] ? colorMap[tab.color] : { accent: "#2c7da0", bg: "#eaf3fa", border: "#b8d8eb", text: "#1e4b6e" };
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                style={{ display: "flex", alignItems: "center", gap: 5, padding: "0.32rem 0.9rem", borderRadius: "2rem", cursor: "pointer", fontWeight: 600, fontSize: "0.8rem", transition: "all 0.15s", border: active ? `2px solid ${c.accent}` : "2px solid #dce5ec", background: active ? c.bg : "white", color: active ? c.text : "#4a6272", boxShadow: active ? `0 2px 8px ${c.accent}22` : "none" }}
              >
                {!isAll && <FontAwesomeIcon icon={iconMap[tab.icon] || faHashtag} style={{ fontSize: "0.72rem" }} />}
                {tab.label}
                <span style={{ background: active ? c.accent : "#e9ecef", color: active ? "white" : "#4a6272", borderRadius: "1rem", padding: "0 6px", fontSize: "0.7rem", lineHeight: "1.5" }}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {search && (
          <p style={{ textAlign: "center", color: "#4a6272", fontSize: "0.88rem", marginBottom: "1.2rem" }}>
            Showing <strong style={{ color: "#2c7da0" }}>{resultCount}</strong> result{resultCount !== 1 ? "s" : ""} for "<strong>{search}</strong>"
          </p>
        )}

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", color: "#4a6272", padding: "5rem 0" }}>
            <p style={{ fontSize: "3rem", marginBottom: "0.8rem" }}>🔍</p>
            <p>No tags found for "<strong>{search}</strong>"</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {filtered.map(cat => {
              const c = colorMap[cat.color] || colorMap.ocean;
              return (
                <div key={cat.id}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem", paddingBottom: "0.7rem", borderBottom: `3px solid ${c.accent}` }}>
                    <div style={{ width: 32, height: 32, borderRadius: "0.6rem", background: c.bg, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <FontAwesomeIcon icon={iconMap[cat.icon] || faHashtag} style={{ color: c.accent, fontSize: "0.85rem" }} />
                    </div>
                    <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.1rem", color: "#0f3b4f" }}>{cat.label}</h2>
                    <span style={{ marginLeft: "auto", background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: "1rem", padding: "2px 10px", fontSize: "0.75rem", fontWeight: 700, fontFamily: "monospace" }}>
                      {cat.tags.length} tags
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: "0.75rem" }}>
                    {cat.tags.map(t => (
                      <TagCard key={t.tag} tag={t.tag} desc={t.desc} onOpenPlayground={onOpenPlayground} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", borderTop: "1px solid #cbdde6", padding: "1.5rem", color: "#4f6f85", fontSize: "0.82rem", marginTop: "2rem" }}>
        📚 All HTML5 Tags Reference · Click <strong>Try ▶</strong> to open any tag in the Playground!
      </div>
    </div>
  );
}
