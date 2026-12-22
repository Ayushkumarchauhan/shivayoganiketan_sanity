// Runs at the end of "npm run build". Writes every page of the website to its own HTML file, with
// the real text, title and facts inside, so Google and AI assistants can read it without running
// JavaScript. Visitors get the same page. Also writes sitemap.xml and llms.txt from the live content.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";
const DIST = "dist", SSR = "dist-ssr", SITE = "https://www.shivayoganiketan.com";
if (process.env.PRERENDER_CONTENT) { // only for tests without internet: read the content from a file
  const body = readFileSync(process.env.PRERENDER_CONTENT, "utf8");
  globalThis.fetch = async () => new Response(body, { headers: { "content-type": "application/json" } });
}

const { page, paths, llms } = await import(pathToFileURL(join(process.cwd(), SSR, "entry-server.js")).href);
const shell = readFileSync(join(DIST, "index.html"), "utf8");

// Home page only (measured: faster there because of its large photo, slower on the lighter pages):
// the styles go into the page itself, and the photo loads before the scripts.
const homeShell = shell
  .replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (_, css) =>
    `<style>${readFileSync(join(DIST, css), "utf8").replace(/<\/style/gi, "<\\/style")}</style>`)
  .replace(/<script type="module"/g, '$& fetchpriority="low"')
  .replace(/<link rel="modulepreload"/g, '$& fetchpriority="low"');

const fill = ({ head, html }, base = shell) => base
  .replace(/<title>[\s\S]*?<\/title>/, "")
  .replace(/[ \t]*<meta (?:name|property)="(?:description|robots|og:[^"]*|twitter:[^"]*)"[^>]*>\n?/g, "")
  .replace("</head>", () => `  ${head}\n  </head>`)
  .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);

const { list, live, changed } = await paths();
if (!live) {
  // Never publish old prices: stop, so the version that is online stays online.
  console.error("\nSanity did not answer, so the pages could not be written. Nothing was published. Run the build again.\n");
  process.exit(1);
}

const indexed = [];
for (const path of list) {
  const result = await page(path);
  const file = join(DIST, path === "/" ? "index.html" : `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, fill(result, path === "/" ? homeShell : shell));
  if (!result.noindex) indexed.push(path);
}

// Unknown addresses: a real "404", so search engines drop them. The website still starts, so an item
// added in Sanity a minute ago already opens.
writeFileSync(join(DIST, "404.html"), fill({ html: "", head: '<title>Shiva Yoga Niketan</title>\n    <meta name="robots" content="noindex, follow" />' })
  .replace("</body>", '  <noscript><h1>Page not found</h1><p><a href="/">Back to Shiva Yoga Niketan</a></p></noscript>\n  </body>'));

writeFileSync(join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexed.map((p) => `  <url><loc>${SITE}${p === "/" ? "/" : p}</loc>${changed[p] ? `<lastmod>${changed[p]}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`);
writeFileSync(join(DIST, "llms.txt"), await llms());
rmSync(SSR, { recursive: true, force: true });
console.log(`✓ ${list.length} pages written as HTML, ${indexed.length} in the sitemap`);
process.exit(0);
