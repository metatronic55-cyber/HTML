import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faCheck } from "@fortawesome/free-solid-svg-icons";

export default function CodeBlock({ code, label }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <div className="code-block" style={{ margin: "0.8rem 0", position: "relative" }}>
      {label && (
        <div style={{ padding: "0.4rem 1.2rem 0", fontSize: "0.7rem", color: "#5fa3c2", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {label}
        </div>
      )}
      <button
        onClick={handleCopy}
        style={{
          position: "absolute", top: 10, right: 10,
          background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 8, color: "#aad4f0", fontSize: "0.7rem",
          padding: "3px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
          opacity: 0, transition: "opacity 0.15s",
        }}
        className="copy-btn"
      >
        <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
        {copied ? "Copied!" : "Copy"}
      </button>
      <pre style={{ padding: "1rem 1.2rem", margin: 0, color: "#e3f0f5", overflow: "auto" }}>
        <code>{code}</code>
      </pre>
      <style>{`.code-block:hover .copy-btn { opacity: 1 !important; }`}</style>
    </div>
  );
}
