import { useState, useRef, useEffect, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faRotateLeft,
  faTerminal,
  faDesktop,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";

const DEFAULT_CODE = `<div style="font-family: system-ui, sans-serif; padding: 0.5rem;">
  <h2>✨ Hello, HTML Explorer!</h2>
  <p>This is a <strong>live preview</strong>. Edit the code on the left and click <em>Run</em>!</p>
  <ul>
    <li>📘 Change text or add new elements</li>
    <li>🎨 Try an &lt;img&gt; or a &lt;button&gt;</li>
    <li>🔍 See HTML fundamentals in action</li>
  </ul>
  <hr/>
  <p>
    <input type="text" placeholder="Type something here..." style="padding:6px 10px;border-radius:6px;border:1px solid #ccc;"/>
    <button style="margin-left:8px;padding:6px 14px;background:#2c7da0;color:white;border:none;border-radius:6px;cursor:pointer;">Click me!</button>
  </p>
  <footer style="margin-top:1rem;font-size:0.8rem;color:#888;">⚡ Every website starts with HTML</footer>
</div>`;

// Build a full HTML document string for the iframe — browser default styles apply naturally
function buildIframeDoc(code) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <style>
    body {
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
      font-size: 15px;
      line-height: 1.6;
      color: #1a2c3e;
      padding: 14px 16px;
      margin: 0;
    }
    h1 { font-size: 2em;   margin: 0.67em 0; font-weight: bold; }
    h2 { font-size: 1.5em; margin: 0.75em 0; font-weight: bold; }
    h3 { font-size: 1.17em;margin: 0.83em 0; font-weight: bold; }
    h4 { font-size: 1em;   margin: 1.12em 0; font-weight: bold; }
    h5 { font-size: 0.83em;margin: 1.5em  0; font-weight: bold; }
    h6 { font-size: 0.75em;margin: 1.67em 0; font-weight: bold; }
    p  { margin: 0.8em 0; }
    ul, ol { padding-left: 2em; margin: 0.8em 0; }
    li { margin: 0.25em 0; }
    a  { color: #2c7da0; }
    hr { border: none; border-top: 1px solid #ccc; margin: 1em 0; }
    blockquote { border-left: 4px solid #2c7da0; margin: 0.8em 0; padding-left: 1em; color: #555; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ccc; padding: 6px 10px; text-align: left; }
    th { background: #f0f4f8; font-weight: bold; }
    code, kbd, samp, pre { font-family: 'JetBrains Mono', 'Fira Code', monospace; }
    code { background: #eef2f8; padding: 2px 5px; border-radius: 4px; font-size: 0.88em; color: #c44536; }
    pre  { background: #f4f6f9; padding: 12px; border-radius: 8px; overflow-x: auto; }
    img  { max-width: 100%; }
    mark { background: #fff176; }
    del  { color: #999; }
    ins  { text-decoration: underline; color: green; }
  </style>
</head>
<body>${code}</body>
</html>`;
}

const SNIPPETS = [
  { label: "Headings", code: `<h1>Heading 1 — Biggest</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6 — Smallest</h6>` },
  { label: "Lists", code: `<ul>\n  <li>Unordered item 1</li>\n  <li>Unordered item 2</li>\n</ul>\n<ol>\n  <li>Ordered item 1</li>\n  <li>Ordered item 2</li>\n</ol>` },
  { label: "Table", code: `<table>\n  <tr><th>Name</th><th>Age</th></tr>\n  <tr><td>Ali</td><td>20</td></tr>\n  <tr><td>Sara</td><td>22</td></tr>\n</table>` },
  { label: "Form", code: `<form>\n  <label>Name: <input type="text" placeholder="Your name"/></label><br/><br/>\n  <label>Email: <input type="email" placeholder="you@example.com"/></label><br/><br/>\n  <button type="submit">Submit</button>\n</form>` },
  { label: "Image", code: `<figure>\n  <img src="https://picsum.photos/300/180" alt="A sample photo"/>\n  <figcaption>A beautiful placeholder image</figcaption>\n</figure>` },
  { label: "Semantic", code: `<header style="background:#e3f2fd;padding:10px;border-radius:8px;">\n  <h2>Site Header</h2>\n  <nav><a href="#">Home</a> | <a href="#">About</a></nav>\n</header>\n<main style="margin-top:10px;">\n  <article>\n    <h3>Article Title</h3>\n    <p>This is article content inside a semantic tag.</p>\n  </article>\n</main>\n<footer style="background:#f0f0f0;padding:8px;margin-top:10px;border-radius:8px;">\n  <small>© 2025 My Website</small>\n</footer>` },
];

export default function LiveEditor() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [iframeDoc, setIframeDoc] = useState(() => buildIframeDoc(DEFAULT_CODE));
  const [updated, setUpdated] = useState(false);
  const iframeRef = useRef(null);
  const textareaRef = useRef(null);

  const runPreview = useCallback(() => {
    setIframeDoc(buildIframeDoc(code));
    setUpdated(true);
    setTimeout(() => setUpdated(false), 1400);
  }, [code]);

  const resetCode = () => {
    setCode(DEFAULT_CODE);
    setIframeDoc(buildIframeDoc(DEFAULT_CODE));
  };

  const loadSnippet = (snippetCode) => {
    setCode(snippetCode);
    setIframeDoc(buildIframeDoc(snippetCode));
  };

  // Ctrl+Enter shortcut
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runPreview();
      }
    };
    el.addEventListener("keydown", handler);
    return () => el.removeEventListener("keydown", handler);
  }, [runPreview]);

  return (
    <div
      style={{
        borderRadius: "1.75rem",
        overflow: "hidden",
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        border: "1px solid rgba(44,125,160,0.25)",
        background: "#1a2c3e",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#0f212f",
          borderBottom: "1px solid #2d556d",
          padding: "0.8rem 1.4rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.6rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <FontAwesomeIcon icon={faTerminal} style={{ color: "#aad4f0", fontSize: "0.85rem" }} />
          <span style={{ color: "#aad4f0", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.5px" }}>
            ✏️ INTERACTIVE PLAYGROUND
          </span>
        </div>
        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
          <button
            onClick={resetCode}
            style={{
              background: "#4a6272",
              border: "none",
              color: "white",
              fontWeight: 600,
              padding: "0.4rem 1rem",
              borderRadius: "2rem",
              cursor: "pointer",
              fontSize: "0.78rem",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            <FontAwesomeIcon icon={faRotateLeft} />
            Reset
          </button>
          <button
            onClick={runPreview}
            style={{
              background: updated ? "#1e6f5c" : "#2c7da0",
              border: "none",
              color: "white",
              fontWeight: 700,
              padding: "0.4rem 1.1rem",
              borderRadius: "2rem",
              cursor: "pointer",
              fontSize: "0.78rem",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              transition: "background 0.2s",
            }}
          >
            <FontAwesomeIcon icon={faPlay} />
            {updated ? "✓ Updated!" : "▶ Run / Ctrl+↵"}
          </button>
        </div>
      </div>

      {/* Quick snippet buttons */}
      <div
        style={{
          background: "#142232",
          borderBottom: "1px solid #1e3a5f",
          padding: "0.5rem 1.4rem",
          display: "flex",
          gap: "0.4rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <span style={{ color: "#5fa3c2", fontSize: "0.72rem", fontWeight: 600, marginRight: "0.3rem" }}>
          <FontAwesomeIcon icon={faLightbulb} style={{ marginRight: 4 }} />
          Try:
        </span>
        {SNIPPETS.map((s) => (
          <button
            key={s.label}
            onClick={() => loadSnippet(s.code)}
            style={{
              background: "#1e3a5f",
              border: "1px solid #2a5f7a",
              color: "#aad4f0",
              fontSize: "0.72rem",
              padding: "0.25rem 0.75rem",
              borderRadius: "2rem",
              cursor: "pointer",
              fontWeight: 500,
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { e.target.style.background = "#2c7da0"; e.target.style.color = "white"; }}
            onMouseLeave={e => { e.target.style.background = "#1e3a5f"; e.target.style.color = "#aad4f0"; }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Editor + Preview side by side */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        {/* Left: textarea */}
        <div style={{ background: "#0a1a24", padding: "1rem" }}>
          <div style={{ color: "#5fa3c2", fontSize: "0.7rem", fontWeight: 600, marginBottom: "0.5rem", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            📝 HTML Code
          </div>
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            rows={16}
            style={{
              width: "100%",
              background: "#0e1e2a",
              color: "#eef4fc",
              border: "1px solid #2c627e",
              borderRadius: "1rem",
              padding: "1rem",
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              fontSize: "0.78rem",
              lineHeight: 1.6,
              resize: "vertical",
              outline: "none",
              boxSizing: "border-box",
            }}
            onFocus={e => { e.target.style.borderColor = "#5fa3c2"; }}
            onBlur={e => { e.target.style.borderColor = "#2c627e"; }}
          />
        </div>

        {/* Right: iframe preview */}
        <div style={{ background: "#fefefe", padding: "1rem", borderLeft: "1px solid #2f5d74" }}>
          <div style={{ color: "#4a6272", fontSize: "0.7rem", fontWeight: 600, marginBottom: "0.5rem", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            🖥️ Live Output
          </div>
          <iframe
            ref={iframeRef}
            srcDoc={iframeDoc}
            title="HTML Preview"
            sandbox="allow-same-origin"
            style={{
              width: "100%",
              height: "340px",
              border: "none",
              borderRadius: "1rem",
              background: "white",
              boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
            }}
          />
          <p style={{ fontSize: "0.7rem", color: "#7a9aaa", marginTop: "0.6rem" }}>
            ✔️ Any valid HTML works. Try{" "}
            <code style={{ background: "#e8f4fa", color: "#c44536", padding: "1px 5px", borderRadius: 4 }}>&lt;h1&gt;</code>,{" "}
            <code style={{ background: "#e8f4fa", color: "#c44536", padding: "1px 5px", borderRadius: 4 }}>&lt;mark&gt;</code>, or{" "}
            <code style={{ background: "#e8f4fa", color: "#c44536", padding: "1px 5px", borderRadius: 4 }}>&lt;input type="color"&gt;</code>
          </p>
        </div>
      </div>

      {/* Responsive override */}
      <style>{`
        @media (max-width: 700px) {
          .playground-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
