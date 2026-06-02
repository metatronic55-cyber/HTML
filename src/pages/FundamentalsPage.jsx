import HeroBanner from "../components/HeroBanner";
import InfoCard from "../components/InfoCard";
import CodeBlock from "../components/CodeBlock";
import LiveEditor from "../components/LiveEditor";
import BlockInlineComparison from "../components/BlockInlineComparison";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";

const basicStructure = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>Welcome to my website.</p>
  </body>
</html>`;

const attributeExample = `<!-- href = where the link goes -->
<!-- target="_blank" = open in new tab -->
<a href="https://google.com" target="_blank">Visit Google</a>

<!-- src = image path,  alt = text for screen readers -->
<img src="photo.jpg" alt="A smiling student" width="200" />

<!-- id = unique name,  class = reusable group name -->
<p id="intro" class="highlight">Welcome!</p>`;

const commonTags = `<!-- Headings: h1 is biggest, h6 is smallest -->
<h1>Main Title</h1>
<h2>Section Title</h2>
<h3>Sub-section</h3>

<!-- Paragraph -->
<p>This is a paragraph of text.</p>

<!-- Bold and italic -->
<p>This is <strong>important</strong> and <em>emphasized</em>.</p>

<!-- Unordered list -->
<ul>
  <li>HTML — structure</li>
  <li>CSS  — style</li>
  <li>JS   — behaviour</li>
</ul>

<!-- Link and image -->
<a href="#">Click here</a>
<img src="https://picsum.photos/120/80" alt="placeholder" />`;

const cheatsheet = [
  { category: "🏷️ Document",  items: ["<!DOCTYPE html>", "<html>", "<head>", "<body>", "<title>", "<meta>"] },
  { category: "📝 Text",       items: ["<h1>–<h6>", "<p>", "<strong>", "<em>", "<mark>", "<small>"] },
  { category: "🔗 Links & Media", items: ["<a href=''>", "<img src=''>", "<video>", "<audio>", "<iframe>"] },
  { category: "📋 Lists",      items: ["<ul> + <li>", "<ol> + <li>", "<dl> <dt> <dd>"] },
  { category: "🧭 Semantic",   items: ["<header>", "<nav>", "<main>", "<section>", "<article>", "<footer>"] },
  { category: "📊 Forms",      items: ["<form>", "<input>", "<label>", "<button>", "<select>", "<textarea>"] },
];

const semanticTags = [
  { tag: "<header>",  desc: "Top of page / section" },
  { tag: "<nav>",     desc: "Navigation links"       },
  { tag: "<main>",    desc: "Main unique content"    },
  { tag: "<article>", desc: "Self-contained post"    },
  { tag: "<section>", desc: "Thematic group"         },
  { tag: "<aside>",   desc: "Sidebar content"        },
  { tag: "<footer>",  desc: "Bottom of page"         },
  { tag: "<figure>",  desc: "Image with caption"     },
];

export default function FundamentalsPage() {
  return (
    <div style={{ background: "linear-gradient(145deg,#f6f9fc,#eef2f5)", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "2rem 1.5rem" }}>

        <HeroBanner />

        {/* Row 1 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: "1.8rem", marginBottom: "1.8rem" }}>
          <InfoCard title="Core Concepts" icon="📖">
            <p style={{ color: "#2c5a74", fontSize: "0.92rem", marginBottom: "0.7rem" }}>
              <strong>HTML</strong> (HyperText Markup Language) defines the <em>structure</em> of web pages.
              Every page is built from <strong>elements</strong> wrapped in angle-bracket tags.
            </p>
            <CodeBlock code="<tagname> content here </tagname>" />
            <p style={{ fontWeight: 600, color: "#0f3b4f", margin: "0.8rem 0 0.4rem" }}> Basic page structure:</p>
            <CodeBlock code={basicStructure} label="index.html" />
            <div className="example-block" style={{ marginTop: "0.8rem" }}>
              <FontAwesomeIcon icon={faCircleInfo} style={{ color: "#2c7da0", marginRight: 6 }} />
              HTML is <strong>not</strong> a programming language — it's a <em>markup</em> language. It describes content, not logic.
            </div>
          </InfoCard>

          <InfoCard title="Common Tags + Live Snippets" icon="🧪">
            <p style={{ color: "#2c5a74", fontSize: "0.92rem", marginBottom: "0.8rem" }}>
              These are the tags you'll use on almost every page. Try them in the playground below!
            </p>
            <CodeBlock code={commonTags} />
            <div className="example-block" style={{ background: "#eaf4e8", borderColor: "#1e6f5c" }}>
              💡 <strong>Tip:</strong> Always close your tags, use lowercase, and add <code style={{ background: "#d4ece8", color: "#1e6f5c", padding: "1px 5px", borderRadius: 4 }}>alt</code> on every image.
            </div>
          </InfoCard>
        </div>

        {/* Row 2 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: "1.8rem", marginBottom: "1.8rem" }}>
          <InfoCard title="Attributes" icon="🔧">
            <p style={{ color: "#2c5a74", fontSize: "0.92rem", marginBottom: "0.7rem" }}>
              <strong>Attributes</strong> go inside the opening tag and give extra information — like where a link goes, or what image to show.
            </p>
            <div style={{ background: "#f0f4f8", borderRadius: "0.75rem", padding: "0.6rem 1rem", fontFamily: "monospace", fontSize: "0.85rem", color: "#1a2c3e", marginBottom: "0.7rem" }}>
              <span style={{ color: "#888" }}>&lt;</span>
              <span style={{ color: "#2c7da0" }}>tagname</span>{" "}
              <span style={{ color: "#c44536" }}>attribute</span>
              <span style={{ color: "#888" }}>="value"&gt;</span>
            </div>
            <CodeBlock code={attributeExample} />
          </InfoCard>

          <InfoCard title="Semantic HTML" icon="🧠">
            <p style={{ color: "#2c5a74", fontSize: "0.92rem", marginBottom: "0.8rem" }}>
              Semantic tags tell the browser <em>what the content is</em>, not just how it looks.
              They help search engines and screen readers understand your page.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "0.6rem" }}>
              {semanticTags.map(s => (
                <div key={s.tag} style={{ background: "#eaf3fa", border: "1px solid #c0daea", borderRadius: "0.75rem", padding: "0.6rem 0.8rem", textAlign: "center" }}>
                  <code style={{ color: "#1e6f5c", fontFamily: "monospace", fontSize: "0.8rem", display: "block", marginBottom: 3 }}>{s.tag}</code>
                  <span style={{ color: "#4a6272", fontSize: "0.74rem" }}>{s.desc}</span>
                </div>
              ))}
            </div>
          </InfoCard>
        </div>

        {/* Block vs Inline */}
        <div style={{ marginBottom: "1.8rem" }}>
          <InfoCard title="Block vs Inline — At a Glance" icon="⚡">
            <BlockInlineComparison />
          </InfoCard>
        </div>

        {/* Cheatsheet */}
        <div style={{ marginBottom: "1.8rem" }}>
          <InfoCard title="Quick Reference — Essential HTML" icon="📚">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "1rem" }}>
              {cheatsheet.map(g => (
                <div key={g.category} style={{ background: "#f8fafd", borderRadius: "1rem", padding: "0.9rem 1rem", border: "1px solid #dce5ec" }}>
                  <p style={{ fontWeight: 700, color: "#0f3b4f", fontSize: "0.85rem", marginBottom: 6 }}>{g.category}</p>
                  <div>
                    {g.items.map(item => <span key={item} className="tag-chip">{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
            <p style={{ marginTop: "1rem", color: "#2c5a74", fontSize: "0.88rem" }}>
              ⭐ <strong>Semantic highlights:</strong>{" "}
              <code style={{ color: "#c44536", background: "#f0f0f0", padding: "1px 5px", borderRadius: 4 }}>&lt;header&gt;</code>{" "}
              <code style={{ color: "#c44536", background: "#f0f0f0", padding: "1px 5px", borderRadius: 4 }}>&lt;nav&gt;</code>{" "}
              <code style={{ color: "#c44536", background: "#f0f0f0", padding: "1px 5px", borderRadius: 4 }}>&lt;main&gt;</code>{" "}
              <code style={{ color: "#c44536", background: "#f0f0f0", padding: "1px 5px", borderRadius: 4 }}>&lt;article&gt;</code>{" "}
              <code style={{ color: "#c44536", background: "#f0f0f0", padding: "1px 5px", borderRadius: 4 }}>&lt;footer&gt;</code>{" "}
              — improve readability &amp; accessibility.
            </p>
          </InfoCard>
        </div>

        {/* Live Playground */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "1.2rem" }}>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#0f3b4f" }}>
              ✏️ Interactive Playground
            </h2>
            <p style={{ color: "#4a6272", fontSize: "0.9rem", marginTop: 4 }}>
              Write HTML on the left — see it rendered instantly on the right. Use the snippet buttons to explore!
            </p>
          </div>
          <LiveEditor />
        </div>

      </div>

      <div style={{ textAlign: "center", borderTop: "1px solid #cbdde6", padding: "1.5rem", color: "#4f6f85", fontSize: "0.82rem" }}>
        🌟 HTML Fundamentals — Lesson 1 · Edit the playground and experiment freely! Every modern web page begins with clean, semantic HTML.
      </div>
    </div>
  );
}
