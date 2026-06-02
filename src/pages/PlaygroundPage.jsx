import { useState, useRef, useEffect, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay, faRotateLeft, faTerminal, faLightbulb, faCode, faExpand, faCompress,
} from "@fortawesome/free-solid-svg-icons";

// ─── Tag → starter code map ──────────────────────────────────────────────────
const TAG_CODE_MAP = {
  // Document
  "<!DOCTYPE html>": `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n  <p>This is a proper HTML5 document.</p>\n</body>\n</html>`,
  "<html>": `<html lang="en">\n  <head><title>Root Element Demo</title></head>\n  <body>\n    <h2>The &lt;html&gt; element wraps everything</h2>\n    <p>lang="en" helps search engines and screen readers.</p>\n  </body>\n</html>`,
  "<head>": `<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>Head Demo</title>\n  <style>body { font-family: sans-serif; color: #1e4b6e; }</style>\n</head>\n<body>\n  <p>The &lt;head&gt; contains metadata — check the tab title above!</p>\n</body>`,
  "<body>": `<body style="font-family:sans-serif;padding:1rem;background:#f6f9fc;">\n  <h1>Everything visible goes in &lt;body&gt;</h1>\n  <p>Text, images, buttons, links — all here.</p>\n  <button style="background:#2c7da0;color:white;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;">A Button</button>\n</body>`,
  "<title>": `<title>This appears in the browser tab!</title>\n<!-- Check the tab title above -->\n<h2>The &lt;title&gt; tag sets the browser tab title</h2>\n<p>It also shows up in search engine results.</p>`,
  "<meta>": `<!-- Meta tags go in <head>, but let's demo the concept -->\n<h2>Meta Tags (in &lt;head&gt;)</h2>\n<pre style="background:#f0f4f8;padding:12px;border-radius:8px;font-size:0.85rem;">\n&lt;meta charset="UTF-8" /&gt;\n&lt;meta name="viewport" content="width=device-width" /&gt;\n&lt;meta name="description" content="My page description" /&gt;\n</pre>\n<p>Meta tags are invisible but crucial for SEO and accessibility.</p>`,
  "<link>": `<!-- <link> is used in <head> to attach stylesheets -->\n<h2>&lt;link&gt; — Attach External Resources</h2>\n<pre style="background:#f0f4f8;padding:12px;border-radius:8px;font-size:0.85rem;">\n&lt;link rel="stylesheet" href="styles.css" /&gt;\n&lt;link rel="icon" href="favicon.ico" /&gt;\n</pre>\n<p>The most common use is connecting a CSS file to your HTML.</p>`,
  "<style>": `<style>\n  .demo-box {\n    background: linear-gradient(135deg, #2c7da0, #1e6f5c);\n    color: white;\n    padding: 1.5rem;\n    border-radius: 12px;\n    font-family: sans-serif;\n    text-align: center;\n  }\n  .demo-box h2 { margin: 0 0 0.5rem; font-size: 1.5rem; }\n</style>\n\n<div class="demo-box">\n  <h2>Styled with &lt;style&gt; tag!</h2>\n  <p>CSS written directly inside the HTML file.</p>\n</div>`,
  "<script>": `<h2 id="count-display" style="font-family:sans-serif;color:#2c7da0;">Count: 0</h2>\n<button onclick="increment()" style="padding:8px 20px;background:#2c7da0;color:white;border:none;border-radius:6px;cursor:pointer;font-size:1rem;">Click me!</button>\n\n<script>\n  let count = 0;\n  function increment() {\n    count++;\n    document.getElementById('count-display').textContent = 'Count: ' + count;\n  }\n</script>`,
  // Headings
  "<h1>": `<h1>Heading 1 — Main Title</h1>\n<h2>Heading 2 — Section</h2>\n<h3>Heading 3 — Sub-section</h3>\n<h4>Heading 4 — Smaller</h4>\n<h5>Heading 5 — Smaller still</h5>\n<h6>Heading 6 — Smallest</h6>`,
  "<h2>": `<h1>Page Title (h1)</h1>\n<h2>Section One (h2)</h2>\n<p>Content for section one.</p>\n<h2>Section Two (h2)</h2>\n<p>Content for section two.</p>`,
  "<p>": `<p>This is a paragraph of text. Paragraphs are the most common text containers on the web.</p>\n<p>Each <code>&lt;p&gt;</code> tag creates a new paragraph with spacing above and below it.</p>\n<p>Never use empty paragraphs for spacing — use CSS margin/padding instead!</p>`,
  "<br>": `<p>Line one<br>Line two (after a &lt;br&gt;)<br>Line three</p>\n<p>Note: &lt;br&gt; is for genuine line breaks (like poetry or addresses),<br>not for adding spacing between paragraphs.</p>`,
  "<hr>": `<h2>Section One</h2>\n<p>Some content here.</p>\n<hr>\n<h2>Section Two</h2>\n<p>A different topic starts after the horizontal rule.</p>`,
  "<pre>": `<pre>function hello() {\n  const name = "World";\n  console.log("Hello, " + name);\n  return name;\n}</pre>\n<p>The &lt;pre&gt; tag preserves spaces and line breaks — perfect for code!</p>`,
  "<blockquote>": `<blockquote cite="https://example.com">\n  "The best way to predict the future is to invent it."\n</blockquote>\n<p>— Alan Kay</p>`,
  // Formatting
  "<strong>": `<p>This is <strong>very important information</strong> you should not miss.</p>\n<p>Use <strong>&lt;strong&gt;</strong> for semantic importance — screen readers emphasize it.</p>`,
  "<em>": `<p>She said she <em>really</em> meant it this time.</p>\n<p>Use <em>&lt;em&gt;</em> for stress emphasis, not just visual italics.</p>`,
  "<mark>": `<p>The search results highlighted the word <mark>HTML</mark> in every paragraph.</p>\n<p>The <mark>mark</mark> tag is like a yellow highlighter for text.</p>`,
  "<code>": `<p>Use <code>console.log()</code> to print to the browser console.</p>\n<p>The shortcut <code>Ctrl+Shift+I</code> opens DevTools.</p>`,
  "<small>": `<p>Price: $99.99 <small>(excluding taxes)</small></p>\n<p><small>© 2025 WebDev Basics. All rights reserved.</small></p>`,
  "<del>": `<p>Was: <del>$49.99</del> Now: <strong>$29.99</strong></p>\n<p>The <del>deleted text</del> gets a strikethrough by default.</p>`,
  "<ins>": `<p>Original: The cat sat on the mat.</p>\n<p>Edited: The <del>cat</del><ins>dog</ins> sat on the mat.</p>`,
  "<sub>": `<p>Water: H<sub>2</sub>O</p>\n<p>Carbon dioxide: CO<sub>2</sub></p>`,
  "<sup>": `<p>Einstein's famous equation: E = mc<sup>2</sup></p>\n<p>2<sup>10</sup> = 1024</p>`,
  "<span>": `<p>Use <span style="color:#2c7da0;font-weight:bold;">span</span> to style <span style="background:#fff176;padding:0 4px;">parts of text</span> inline.</p>`,
  "<b>": `<p>This is <b>bold</b> text (visual only).</p>\n<p>Prefer <strong> for meaningful emphasis, use <b> for stylistic bold.</p>`,
  "<i>": `<p>She whispered <i>bellissimo</i> when she saw the painting.</p>\n<p>Also used for icons: <i class="fa fa-star"></i></p>`,
  "<u>": `<p>This is <u>underlined</u> text.</p>\n<p>⚠️ Avoid using &lt;u&gt; for regular text — it looks like a hyperlink!</p>`,
  "<s>": `<p>The meeting is <s>scheduled for Monday</s> now on Tuesday.</p>`,
  "<kbd>": `<p>Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy.</p>\n<p>Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>I</kbd> to open DevTools.</p>`,
  "<abbr>": `<p>The <abbr title="World Wide Web Consortium">W3C</abbr> sets web standards.</p>\n<p>Hover over the abbreviation to see the full text!</p>`,
  "<time>": `<p>The event is on <time datetime="2025-07-15">July 15, 2025</time>.</p>\n<p>Published <time datetime="2025-01-01T09:00">9 AM on New Year's Day</time>.</p>`,
  // Lists
  "<ul>": `<ul>\n  <li>HTML — structure</li>\n  <li>CSS — style</li>\n  <li>JavaScript — behaviour</li>\n</ul>`,
  "<ol>": `<ol>\n  <li>Open your code editor</li>\n  <li>Create a new file called index.html</li>\n  <li>Write your HTML</li>\n  <li>Open in a browser</li>\n</ol>`,
  "<li>": `<ul>\n  <li>First item</li>\n  <li>Second item\n    <ul>\n      <li>Nested item A</li>\n      <li>Nested item B</li>\n    </ul>\n  </li>\n  <li>Third item</li>\n</ul>`,
  "<dl>": `<dl>\n  <dt>HTML</dt>\n  <dd>HyperText Markup Language — defines web page structure</dd>\n  <dt>CSS</dt>\n  <dd>Cascading Style Sheets — controls visual presentation</dd>\n  <dt>JS</dt>\n  <dd>JavaScript — adds behaviour and interactivity</dd>\n</dl>`,
  // Links & Media
  "<a>": `<a href="https://developer.mozilla.org" target="_blank">MDN Web Docs</a>\n<br/><br/>\n<a href="mailto:hello@example.com">Email us</a>\n<br/><br/>\n<a href="#section2">Jump to Section 2 (anchor link)</a>`,
  "<img>": `<figure>\n  <img src="https://picsum.photos/300/180" alt="A beautiful random photo" style="border-radius:8px;" />\n  <figcaption>A placeholder image from picsum.photos</figcaption>\n</figure>`,
  "<figure>": `<figure style="display:inline-block;text-align:center;">\n  <img src="https://picsum.photos/250/150" alt="Sample image" style="border-radius:8px;display:block;" />\n  <figcaption style="color:#555;font-size:0.85rem;margin-top:6px;">Fig 1: A sample image with caption</figcaption>\n</figure>`,
  "<video>": `<video controls width="300" style="border-radius:8px;">\n  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">\n  Your browser does not support the video tag.\n</video>`,
  "<audio>": `<audio controls>\n  <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg">\n  Your browser does not support the audio element.\n</audio>\n<p>The controls attribute adds play/pause/volume buttons.</p>`,
  "<iframe>": `<iframe\n  src="https://www.openstreetmap.org/export/embed.html?bbox=-0.09,51.50,-0.07,51.51"\n  width="100%"\n  height="200"\n  style="border:none;border-radius:8px;"\n  title="Map embed"\n></iframe>`,
  // Semantic
  "<header>": `<header style="background:#e3f2fd;padding:16px 20px;border-radius:8px;margin-bottom:12px;">\n  <h1 style="margin:0 0 6px;">🌐 My Website</h1>\n  <nav>\n    <a href="#" style="margin-right:12px;">Home</a>\n    <a href="#" style="margin-right:12px;">About</a>\n    <a href="#">Contact</a>\n  </nav>\n</header>\n<main>\n  <p>The header sits above the main content.</p>\n</main>`,
  "<nav>": `<nav style="background:#f0f4f8;padding:10px 16px;border-radius:8px;">\n  <a href="#" style="margin-right:16px;color:#2c7da0;text-decoration:none;font-weight:600;">Home</a>\n  <a href="#" style="margin-right:16px;color:#2c7da0;text-decoration:none;font-weight:600;">Blog</a>\n  <a href="#" style="color:#2c7da0;text-decoration:none;font-weight:600;">Contact</a>\n</nav>`,
  "<main>": `<main style="max-width:600px;margin:0 auto;font-family:sans-serif;">\n  <h1>Main Content Area</h1>\n  <p>The &lt;main&gt; element holds the primary content of the page.</p>\n  <p>Use it only <strong>once</strong> per page for best accessibility.</p>\n</main>`,
  "<article>": `<article style="border:1px solid #dce5ec;border-radius:12px;padding:1.2rem;max-width:480px;">\n  <h2>How to Learn HTML</h2>\n  <p>Published: <time datetime="2025-06-01">June 1, 2025</time></p>\n  <p>Start with the basic structure, then learn tags, attributes, and semantic HTML. Practice daily!</p>\n  <a href="#">Read more →</a>\n</article>`,
  "<section>": `<section>\n  <h2>🎨 Design</h2>\n  <p>Good design communicates ideas clearly and beautifully.</p>\n</section>\n<section>\n  <h2>💻 Development</h2>\n  <p>Writing clean, accessible code is a craft worth mastering.</p>\n</section>`,
  "<aside>": `<div style="display:flex;gap:16px;">\n  <main style="flex:1;background:#f0f8ff;padding:12px;border-radius:8px;">\n    <h2>Main Article</h2>\n    <p>This is the main content of the page.</p>\n  </main>\n  <aside style="width:180px;background:#fff9e6;padding:12px;border-radius:8px;font-size:0.85rem;">\n    <h3>💡 Did You Know?</h3>\n    <p>Sidebar facts go in &lt;aside&gt;.</p>\n  </aside>\n</div>`,
  "<footer>": `<footer style="background:#0f3b4f;color:#aad4f0;padding:16px 20px;border-radius:8px;font-size:0.85rem;margin-top:12px;">\n  <p style="margin:0 0 6px;">© 2025 WebDev Basics. All rights reserved.</p>\n  <nav>\n    <a href="#" style="color:#5fa3c2;margin-right:12px;">Privacy</a>\n    <a href="#" style="color:#5fa3c2;">Terms</a>\n  </nav>\n</footer>`,
  "<div>": `<div style="background:#eaf3fa;border:2px dashed #2c7da0;padding:16px;border-radius:8px;margin-bottom:10px;">\n  <p>This is a &lt;div&gt; — a generic block container.</p>\n</div>\n<div style="background:#eaf4ee;border:2px dashed #1e6f5c;padding:16px;border-radius:8px;">\n  <p>Another &lt;div&gt; below. Useful for grouping and layout.</p>\n</div>`,
  "<details>": `<details>\n  <summary>Click to reveal more info ▶</summary>\n  <p>Hidden content revealed! Great for FAQs, accordions, and optional information.</p>\n  <ul>\n    <li>No JavaScript needed</li>\n    <li>Works in all modern browsers</li>\n    <li>Fully accessible</li>\n  </ul>\n</details>`,
  "<summary>": `<details>\n  <summary>📖 What is semantic HTML?</summary>\n  <p>Semantic HTML uses tags that describe the <em>meaning</em> of content — like &lt;article&gt;, &lt;nav&gt;, &lt;header&gt; — rather than just its appearance.</p>\n</details>`,
  "<dialog>": `<dialog id="myDialog" style="border-radius:12px;border:none;padding:24px;box-shadow:0 8px 32px rgba(0,0,0,0.2);" open>\n  <h3 style="margin-top:0;">📬 Modal Dialog</h3>\n  <p>This is a native HTML &lt;dialog&gt; element — no JavaScript framework needed for the modal itself!</p>\n  <button onclick="document.getElementById('myDialog').close()" style="background:#c44536;color:white;border:none;padding:6px 16px;border-radius:6px;cursor:pointer;">Close</button>\n</dialog>`,
  // Tables
  "<table>": `<table>\n  <thead>\n    <tr><th>Name</th><th>Role</th><th>Language</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Ali</td><td>Frontend Dev</td><td>JavaScript</td></tr>\n    <tr><td>Sara</td><td>Backend Dev</td><td>Python</td></tr>\n    <tr><td>Usman</td><td>Full Stack</td><td>TypeScript</td></tr>\n  </tbody>\n</table>`,
  "<tr>": `<table>\n  <tr style="background:#e3f2fd;"><th>Header 1</th><th>Header 2</th></tr>\n  <tr><td>Row 1, Cell 1</td><td>Row 1, Cell 2</td></tr>\n  <tr style="background:#f5f5f5;"><td>Row 2, Cell 1</td><td>Row 2, Cell 2</td></tr>\n</table>`,
  "<th>": `<table>\n  <tr>\n    <th scope="col">Product</th>\n    <th scope="col">Price</th>\n    <th scope="col">Stock</th>\n  </tr>\n  <tr><td>Laptop</td><td>$999</td><td>✅</td></tr>\n  <tr><td>Phone</td><td>$599</td><td>✅</td></tr>\n</table>`,
  "<td>": `<table>\n  <tr><th>City</th><th>Country</th><th>Pop (M)</th></tr>\n  <tr><td>Karachi</td><td>Pakistan</td><td>14.9</td></tr>\n  <tr><td colspan="2">World Average</td><td>—</td></tr>\n</table>`,
  // Forms
  "<form>": `<form style="font-family:sans-serif;max-width:360px;">\n  <label style="display:block;margin-bottom:4px;font-weight:600;">Name</label>\n  <input type="text" placeholder="Your name" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;margin-bottom:12px;box-sizing:border-box;" />\n  <label style="display:block;margin-bottom:4px;font-weight:600;">Email</label>\n  <input type="email" placeholder="you@example.com" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;margin-bottom:12px;box-sizing:border-box;" />\n  <button type="submit" style="background:#2c7da0;color:white;border:none;padding:10px 20px;border-radius:6px;cursor:pointer;width:100%;">Submit</button>\n</form>`,
  "<input>": `<h3>All Input Types</h3>\n<form style="font-family:sans-serif;display:flex;flex-direction:column;gap:10px;max-width:380px;">\n  <input type="text" placeholder="text" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="email" placeholder="email" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="password" placeholder="password" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="number" placeholder="number" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="date" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="color" value="#2c7da0" />\n  <input type="range" min="0" max="100" value="50" />\n  <input type="checkbox" /> Check me\n  <input type="radio" name="r" /> Option A &nbsp;<input type="radio" name="r" /> Option B\n  <input type="file" />\n  <input type="search" placeholder="search..." style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="url" placeholder="https://example.com" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="tel" placeholder="+92 300 0000000" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="submit" value="Submit" style="padding:8px;background:#2c7da0;color:white;border:none;border-radius:6px;cursor:pointer;" />\n</form>`,
  "<label>": `<form style="font-family:sans-serif;max-width:300px;display:flex;flex-direction:column;gap:10px;">\n  <label for="username">👤 Username</label>\n  <input id="username" type="text" placeholder="Enter username" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <label for="pw">🔒 Password</label>\n  <input id="pw" type="password" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <label><input type="checkbox" /> Remember me</label>\n</form>`,
  "<button>": `<div style="display:flex;gap:10px;flex-wrap:wrap;font-family:sans-serif;">\n  <button type="submit" style="padding:9px 18px;background:#2c7da0;color:white;border:none;border-radius:8px;cursor:pointer;">Submit</button>\n  <button type="button" onclick="alert('Clicked!')" style="padding:9px 18px;background:#1e6f5c;color:white;border:none;border-radius:8px;cursor:pointer;">Alert</button>\n  <button type="reset" style="padding:9px 18px;background:#b45309;color:white;border:none;border-radius:8px;cursor:pointer;">Reset</button>\n  <button disabled style="padding:9px 18px;background:#ccc;color:#888;border:none;border-radius:8px;cursor:not-allowed;">Disabled</button>\n</div>`,
  "<select>": `<label for="lang" style="font-family:sans-serif;display:block;margin-bottom:6px;font-weight:600;">Pick a language:</label>\n<select id="lang" style="padding:8px;border:1px solid #ccc;border-radius:6px;font-size:1rem;">\n  <optgroup label="Frontend">\n    <option>HTML</option>\n    <option>CSS</option>\n    <option>JavaScript</option>\n  </optgroup>\n  <optgroup label="Backend">\n    <option>Python</option>\n    <option>Node.js</option>\n  </optgroup>\n</select>`,
  "<textarea>": `<label for="msg" style="font-family:sans-serif;display:block;margin-bottom:6px;font-weight:600;">Your message:</label>\n<textarea id="msg" rows="5" cols="40" placeholder="Type your message here..." style="padding:10px;border:1px solid #ccc;border-radius:8px;font-family:sans-serif;resize:vertical;"></textarea>`,
  "<fieldset>": `<fieldset style="border:2px solid #2c7da0;border-radius:10px;padding:14px 18px;max-width:320px;font-family:sans-serif;">\n  <legend style="color:#2c7da0;font-weight:700;padding:0 6px;">Contact Info</legend>\n  <label style="display:block;margin-bottom:8px;">Name: <input type="text" placeholder="Ali" style="margin-left:6px;padding:5px;border:1px solid #ccc;border-radius:5px;" /></label>\n  <label style="display:block;">Email: <input type="email" placeholder="ali@example.com" style="margin-left:5px;padding:5px;border:1px solid #ccc;border-radius:5px;" /></label>\n</fieldset>`,
  "<progress>": `<label style="font-family:sans-serif;display:block;margin-bottom:8px;font-weight:600;">Course Progress:</label>\n<progress value="65" max="100" style="width:100%;height:20px;"></progress>\n<p style="font-family:sans-serif;color:#2c7da0;margin-top:6px;"><strong>65%</strong> complete</p>`,
  "<meter>": `<label style="font-family:sans-serif;display:block;margin-bottom:6px;font-weight:600;">Disk Usage:</label>\n<meter value="7" min="0" max="10" low="3" high="8" optimum="2" style="width:200px;height:18px;"></meter>\n<p style="font-family:sans-serif;font-size:0.9rem;color:#666;">7 GB of 10 GB used</p>`,
  "<datalist>": `<label for="browser" style="font-family:sans-serif;display:block;margin-bottom:6px;">Favourite browser:</label>\n<input list="browsers" id="browser" placeholder="Start typing..." style="padding:8px;border:1px solid #ccc;border-radius:6px;width:220px;" />\n<datalist id="browsers">\n  <option value="Chrome" />\n  <option value="Firefox" />\n  <option value="Safari" />\n  <option value="Edge" />\n  <option value="Brave" />\n</datalist>`,
  "<output>": `<form oninput="result.value=parseInt(a.value)+parseInt(b.value)" style="font-family:sans-serif;">\n  <label>A: <input type="number" id="a" value="10" style="width:60px;padding:5px;" /></label>\n  &nbsp;+&nbsp;\n  <label>B: <input type="number" id="b" value="5" style="width:60px;padding:5px;" /></label>\n  &nbsp;=&nbsp;\n  <output name="result" for="a b" style="font-weight:bold;color:#2c7da0;font-size:1.1rem;">15</output>\n</form>`,
};

const DEFAULT_CODE = `<div style="font-family: system-ui, sans-serif; padding: 0.5rem;">
  <h2>✨ HTML Playground</h2>
  <p>This is a <strong>live preview</strong>. Edit the code on the left and click <em>Run</em>!</p>
  <ul>
    <li>📘 Change text or add new elements</li>
    <li>🎨 Try an &lt;img&gt; or a &lt;button&gt;</li>
    <li>🔍 See HTML in action</li>
  </ul>
  <hr/>
  <p>
    <input type="text" placeholder="Type something here..." style="padding:6px 10px;border-radius:6px;border:1px solid #ccc;"/>
    <button style="margin-left:8px;padding:6px 14px;background:#2c7da0;color:white;border:none;border-radius:6px;cursor:pointer;">Click me!</button>
  </p>
</div>`;

const INPUT_SNIPPETS = [
  { label: "text", code: `<label>Text:<br/><input type="text" placeholder="Enter text..." style="padding:7px;border:1px solid #ccc;border-radius:6px;width:220px;" /></label>` },
  { label: "email", code: `<label>Email:<br/><input type="email" placeholder="you@example.com" style="padding:7px;border:1px solid #ccc;border-radius:6px;width:220px;" /></label>` },
  { label: "password", code: `<label>Password:<br/><input type="password" placeholder="••••••••" style="padding:7px;border:1px solid #ccc;border-radius:6px;width:220px;" /></label>` },
  { label: "number", code: `<label>Number:<br/><input type="number" min="0" max="100" value="42" style="padding:7px;border:1px solid #ccc;border-radius:6px;width:140px;" /></label>` },
  { label: "date", code: `<label>Date:<br/><input type="date" style="padding:7px;border:1px solid #ccc;border-radius:6px;" /></label>` },
  { label: "time", code: `<label>Time:<br/><input type="time" style="padding:7px;border:1px solid #ccc;border-radius:6px;" /></label>` },
  { label: "color", code: `<label>Pick a color:<br/><input type="color" value="#2c7da0" style="width:60px;height:36px;border:none;cursor:pointer;" /></label>` },
  { label: "range", code: `<label>Range (0–100):<br/><input type="range" min="0" max="100" value="50" oninput="this.nextElementSibling.textContent=this.value" style="width:200px;" /><span style="margin-left:8px;font-weight:bold;color:#2c7da0;">50</span></label>` },
  { label: "checkbox", code: `<label><input type="checkbox" checked /> I agree to the terms</label><br/>\n<label><input type="checkbox" /> Subscribe to newsletter</label>` },
  { label: "radio", code: `<p style="margin:0 0 6px;font-weight:600;">Select size:</p>\n<label><input type="radio" name="sz" value="s" /> Small</label><br/>\n<label><input type="radio" name="sz" value="m" checked /> Medium</label><br/>\n<label><input type="radio" name="sz" value="l" /> Large</label>` },
  { label: "file", code: `<label>Upload a file:<br/><input type="file" accept="image/*" style="margin-top:4px;" /></label>` },
  { label: "search", code: `<label>Search:<br/><input type="search" placeholder="🔍 Search..." style="padding:7px;border:1px solid #ccc;border-radius:20px;width:200px;padding-left:12px;" /></label>` },
  { label: "url", code: `<label>Website URL:<br/><input type="url" placeholder="https://example.com" style="padding:7px;border:1px solid #ccc;border-radius:6px;width:240px;" /></label>` },
  { label: "tel", code: `<label>Phone:<br/><input type="tel" placeholder="+92 300 0000000" pattern="[+][0-9]{2} [0-9]{3} [0-9]{7}" style="padding:7px;border:1px solid #ccc;border-radius:6px;width:200px;" /></label>` },
  { label: "textarea", code: `<label>Message:<br/><textarea rows="4" cols="30" placeholder="Type your message..." style="padding:8px;border:1px solid #ccc;border-radius:8px;font-family:sans-serif;resize:vertical;"></textarea></label>` },
  { label: "select", code: `<label>Choose one:<br/>\n<select style="padding:7px;border:1px solid #ccc;border-radius:6px;font-size:0.95rem;">\n  <option value="">-- Pick --</option>\n  <option>HTML</option>\n  <option>CSS</option>\n  <option>JavaScript</option>\n</select></label>` },
  { label: "All Inputs", code: `<form style="font-family:sans-serif;display:flex;flex-direction:column;gap:10px;max-width:340px;">\n  <input type="text" placeholder="text" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="email" placeholder="email" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="password" placeholder="password" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="number" placeholder="number" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="date" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="time" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="color" value="#2c7da0" />\n  <input type="range" min="0" max="100" value="50" />\n  <label><input type="checkbox" /> Check me</label>\n  <label><input type="radio" name="r" /> A &nbsp;<input type="radio" name="r" /> B</label>\n  <input type="file" />\n  <input type="search" placeholder="search..." style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="url" placeholder="https://..." style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <input type="tel" placeholder="+1 234 567890" style="padding:7px;border:1px solid #ccc;border-radius:6px;" />\n  <textarea rows="3" placeholder="textarea..." style="padding:7px;border:1px solid #ccc;border-radius:6px;font-family:inherit;"></textarea>\n  <select style="padding:7px;border:1px solid #ccc;border-radius:6px;"><option>Option A</option><option>Option B</option></select>\n  <input type="submit" value="Submit" style="padding:9px;background:#2c7da0;color:white;border:none;border-radius:6px;cursor:pointer;" />\n</form>` },
];

const HTML_SNIPPETS = [
  { label: "Headings", code: `<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>` },
  { label: "Lists", code: `<ul>\n  <li>Unordered 1</li>\n  <li>Unordered 2</li>\n</ul>\n<ol>\n  <li>Ordered 1</li>\n  <li>Ordered 2</li>\n</ol>` },
  { label: "Table", code: `<table>\n  <tr><th>Name</th><th>Age</th></tr>\n  <tr><td>Ali</td><td>20</td></tr>\n  <tr><td>Sara</td><td>22</td></tr>\n</table>` },
  { label: "Image", code: `<figure>\n  <img src="https://picsum.photos/300/180" alt="Sample photo" style="border-radius:8px;" />\n  <figcaption>A placeholder image</figcaption>\n</figure>` },
  { label: "Semantic", code: `<header style="background:#e3f2fd;padding:10px;border-radius:8px;">\n  <h2>Header</h2>\n</header>\n<main style="margin-top:10px;">\n  <article>\n    <h3>Article</h3>\n    <p>Main page content here.</p>\n  </article>\n</main>\n<footer style="background:#f0f0f0;padding:8px;margin-top:10px;border-radius:8px;">\n  <small>© 2025</small>\n</footer>` },
  { label: "Video", code: `<video controls width="100%" style="border-radius:8px;">\n  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">\n  Your browser does not support video.\n</video>` },
];

function buildIframeDoc(code) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><style>body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:15px;line-height:1.6;color:#1a2c3e;padding:14px 16px;margin:0;}h1{font-size:2em;margin:.67em 0;font-weight:bold;}h2{font-size:1.5em;margin:.75em 0;font-weight:bold;}h3{font-size:1.17em;margin:.83em 0;font-weight:bold;}h4{font-size:1em;margin:1.12em 0;font-weight:bold;}p{margin:.8em 0;}ul,ol{padding-left:2em;margin:.8em 0;}li{margin:.25em 0;}a{color:#2c7da0;}hr{border:none;border-top:1px solid #ccc;margin:1em 0;}blockquote{border-left:4px solid #2c7da0;margin:.8em 0;padding-left:1em;color:#555;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid #ccc;padding:6px 10px;text-align:left;}th{background:#f0f4f8;font-weight:bold;}code,kbd,samp,pre{font-family:'JetBrains Mono','Fira Code',monospace;}code{background:#eef2f8;padding:2px 5px;border-radius:4px;font-size:.88em;color:#c44536;}pre{background:#f4f6f9;padding:12px;border-radius:8px;overflow-x:auto;}img{max-width:100%;}mark{background:#fff176;}del{color:#999;}ins{text-decoration:underline;color:green;}fieldset{border:2px solid #2c7da0;border-radius:8px;}legend{color:#2c7da0;font-weight:700;}</style></head><body>${code}</body></html>`;
}

export default function PlaygroundPage({ initialCode, initialTag }) {
  const [code, setCode] = useState(initialCode || DEFAULT_CODE);
  const [iframeDoc, setIframeDoc] = useState(() => buildIframeDoc(initialCode || DEFAULT_CODE));
  const [updated, setUpdated] = useState(false);
  const [activeSnippetTab, setActiveSnippetTab] = useState("html");
  const [expanded, setExpanded] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
      setIframeDoc(buildIframeDoc(initialCode));
    }
  }, [initialCode]);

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

  const snippets = activeSnippetTab === "inputs" ? INPUT_SNIPPETS : HTML_SNIPPETS;

  return (
    <div style={{ background: "linear-gradient(145deg,#f6f9fc,#eef2f5)", minHeight: "100vh" }}>
      {/* Hero */}
      <div style={{ textAlign: "center", padding: "2rem 1.5rem 1.2rem", borderBottom: "2px solid rgba(44,123,160,0.15)", background: "rgba(255,255,255,0.55)", backdropFilter: "blur(6px)" }}>
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,4vw,2.6rem)", background: "linear-gradient(135deg,#1e4b6e,#2c7da0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-0.02em", marginBottom: "0.4rem" }}>
          ✏️ Interactive Playground
        </h1>
        <p style={{ color: "#2c5a74", fontSize: "0.95rem" }}>
          Write HTML on the left — see it rendered live on the right. {initialTag && <><strong style={{ color: "#2c7da0" }}>Loaded: {initialTag}</strong></>}
        </p>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "1.5rem 1.5rem 2rem" }}>
        <div
          style={{
            borderRadius: "1.75rem",
            overflow: "hidden",
            boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
            border: "1px solid rgba(44,125,160,0.25)",
            background: "#1a2c3e",
          }}
        >
          {/* Header bar */}
          <div style={{ background: "#0f212f", borderBottom: "1px solid #2d556d", padding: "0.8rem 1.4rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.6rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <FontAwesomeIcon icon={faTerminal} style={{ color: "#aad4f0", fontSize: "0.85rem" }} />
              <span style={{ color: "#aad4f0", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.5px" }}>
                HTML LIVE EDITOR
              </span>
              {initialTag && (
                <span style={{ background: "#2c7da0", color: "white", fontSize: "0.72rem", padding: "2px 10px", borderRadius: "2rem", fontWeight: 600 }}>
                  {initialTag}
                </span>
              )}
            </div>
            <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
              <button onClick={() => setExpanded(v => !v)} style={{ background: "#2a4a60", border: "none", color: "#aad4f0", fontWeight: 600, padding: "0.4rem 1rem", borderRadius: "2rem", cursor: "pointer", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <FontAwesomeIcon icon={expanded ? faCompress : faExpand} /> {expanded ? "Compact" : "Expand"}
              </button>
              <button onClick={resetCode} style={{ background: "#4a6272", border: "none", color: "white", fontWeight: 600, padding: "0.4rem 1rem", borderRadius: "2rem", cursor: "pointer", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <FontAwesomeIcon icon={faRotateLeft} /> Reset
              </button>
              <button onClick={runPreview} style={{ background: updated ? "#1e6f5c" : "#2c7da0", border: "none", color: "white", fontWeight: 700, padding: "0.4rem 1.1rem", borderRadius: "2rem", cursor: "pointer", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: "0.4rem", transition: "background 0.2s" }}>
                <FontAwesomeIcon icon={faPlay} /> {updated ? "✓ Updated!" : "▶ Run / Ctrl+↵"}
              </button>
            </div>
          </div>

          {/* Snippet tabs */}
          <div style={{ background: "#0e1c2b", borderBottom: "1px solid #1e3a5f", padding: "0.5rem 1.4rem", display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ color: "#5fa3c2", fontSize: "0.72rem", fontWeight: 600, marginRight: "0.3rem" }}>
              <FontAwesomeIcon icon={faLightbulb} style={{ marginRight: 4 }} />Snippets:
            </span>
            <button
              onClick={() => setActiveSnippetTab("html")}
              style={{ background: activeSnippetTab === "html" ? "#2c7da0" : "#1e3a5f", border: "1px solid #2a5f7a", color: activeSnippetTab === "html" ? "white" : "#aad4f0", fontSize: "0.72rem", padding: "0.25rem 0.9rem", borderRadius: "2rem", cursor: "pointer", fontWeight: 600 }}
            >
              <FontAwesomeIcon icon={faCode} style={{ marginRight: 4 }} />HTML Tags
            </button>
            <button
              onClick={() => setActiveSnippetTab("inputs")}
              style={{ background: activeSnippetTab === "inputs" ? "#2c7da0" : "#1e3a5f", border: "1px solid #2a5f7a", color: activeSnippetTab === "inputs" ? "white" : "#aad4f0", fontSize: "0.72rem", padding: "0.25rem 0.9rem", borderRadius: "2rem", cursor: "pointer", fontWeight: 600 }}
            >
              📋 Input Types
            </button>
            <span style={{ width: "1px", height: 18, background: "#2a5f7a", margin: "0 4px" }} />
            {snippets.map((s) => (
              <button
                key={s.label}
                onClick={() => loadSnippet(s.code)}
                style={{ background: "#1e3a5f", border: "1px solid #2a5f7a", color: "#aad4f0", fontSize: "0.72rem", padding: "0.25rem 0.75rem", borderRadius: "2rem", cursor: "pointer", fontWeight: 500, transition: "all 0.15s" }}
                onMouseEnter={e => { e.target.style.background = "#2c7da0"; e.target.style.color = "white"; }}
                onMouseLeave={e => { e.target.style.background = "#1e3a5f"; e.target.style.color = "#aad4f0"; }}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Editor + Preview */}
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
                rows={expanded ? 28 : 18}
                style={{ width: "100%", background: "#0e1e2a", color: "#eef4fc", border: "1px solid #2c627e", borderRadius: "1rem", padding: "1rem", fontFamily: "'JetBrains Mono','Fira Code',monospace", fontSize: "0.78rem", lineHeight: 1.6, resize: "vertical", outline: "none", boxSizing: "border-box" }}
                onFocus={e => { e.target.style.borderColor = "#5fa3c2"; }}
                onBlur={e => { e.target.style.borderColor = "#2c627e"; }}
              />
            </div>

            {/* Right: preview */}
            <div style={{ background: "#fefefe", padding: "1rem", borderLeft: "1px solid #2f5d74" }}>
              <div style={{ color: "#4a6272", fontSize: "0.7rem", fontWeight: 600, marginBottom: "0.5rem", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                🖥️ Live Output
              </div>
              <iframe
                srcDoc={iframeDoc}
                title="HTML Preview"
                sandbox="allow-same-origin allow-scripts"
                style={{ width: "100%", height: expanded ? "500px" : "360px", border: "none", borderRadius: "1rem", background: "white", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)" }}
              />
              <p style={{ fontSize: "0.7rem", color: "#7a9aaa", marginTop: "0.6rem" }}>
                ✔️ Any valid HTML works. Press <code style={{ background: "#e8f4fa", color: "#c44536", padding: "1px 5px", borderRadius: 4 }}>Ctrl+↵</code> to run.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", borderTop: "1px solid #cbdde6", padding: "1.5rem", color: "#4f6f85", fontSize: "0.82rem" }}>
        ✏️ HTML Playground · Click any tag on the All Tags page to load its demo here!
      </div>
    </div>
  );
}

export { TAG_CODE_MAP };
