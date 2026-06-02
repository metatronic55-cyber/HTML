import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faCheck, faPlay } from "@fortawesome/free-solid-svg-icons";

export default function TagCard({ tag, desc, onOpenPlayground }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(tag).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  };

  const handlePlayground = (e) => {
    e.stopPropagation();
    if (onOpenPlayground) onOpenPlayground(tag);
  };

  return (
    <div
      style={{
        background: "white",
        border: "1px solid #dce5ec",
        borderRadius: "1rem",
        padding: "0.75rem 0.9rem",
        cursor: "pointer",
        transition: "all 0.15s",
        position: "relative",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#2c7da0"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(44,125,160,0.12)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#dce5ec"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <code style={{ fontFamily: "monospace", fontSize: "0.8rem", color: "#2c7da0", background: "#eaf3fa", padding: "2px 8px", borderRadius: 6, fontWeight: 600 }}>
          {tag}
        </code>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <button
            onClick={handlePlayground}
            title="Open in Playground"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "2px 5px",
              borderRadius: 4,
              color: "#2c7da0",
              fontSize: "0.7rem",
              display: "flex",
              alignItems: "center",
              gap: 3,
              fontWeight: 600,
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#eaf3fa"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
          >
            <FontAwesomeIcon icon={faPlay} style={{ fontSize: "0.62rem" }} />
            Try
          </button>
          <button
            onClick={handleCopy}
            title="Copy tag"
            style={{ background: "none", border: "none", cursor: "pointer", padding: "2px 4px", color: copied ? "#1e6f5c" : "#aab8c2" }}
          >
            <FontAwesomeIcon icon={copied ? faCheck : faCopy} style={{ fontSize: "0.72rem" }} />
          </button>
        </div>
      </div>
      <p style={{ fontSize: "0.78rem", color: "#4a6272", lineHeight: 1.5, margin: 0 }}>{desc}</p>
    </div>
  );
}
