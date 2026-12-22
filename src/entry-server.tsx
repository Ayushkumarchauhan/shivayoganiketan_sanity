import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import { routes } from "./app/routes";
import { loadCms } from "./app/cms/content";
import { absUrl, builtHead, SITE } from "./app/components/SiteExtras";
import { schoolFaqs, searchName, upcoming } from "./app/seo";

// Used only by scripts/prerender.mjs while the website is being built. Never sent to visitors.

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function page(path: string) {
  Object.assign(builtHead, { base: null, meta: null, known: true, jsonLd: {} });
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(SITE.url + path));
  if (context instanceof Response) throw new Error(`${path} redirects`);
  const html = renderToString(<StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />);
  const meta = builtHead.meta ?? builtHead.base!;
  const noindex = !builtHead.known || !!builtHead.meta?.noindex;
  const url = absUrl(path), image = builtHead.meta?.image ?? SITE.ogImage;
  const m = (attr: string, name: string, content: string) => `<meta ${attr}="${name}" content="${esc(content)}" />`;
  const head = [
    `<title>${esc(meta.title)}</title>`,
    m("name", "description", meta.description),
    m("name", "robots", noindex ? "noindex, follow" : "index, follow, max-image-preview:large"),
    noindex ? "" : `<link rel="canonical" href="${url}" />`,
    m("property", "og:type", builtHead.meta?.type ?? "website"), m("property", "og:site_name", SITE.name), m("property", "og:locale", "en_IN"),
    m("property", "og:title", meta.title), m("property", "og:description", meta.description), m("property", "og:url", url), m("property", "og:image", image),
    m("name", "twitter:card", "summary_large_image"), m("name", "twitter:title", meta.title), m("name", "twitter:description", meta.description), m("name", "twitter:image", image),
    ...Object.entries(builtHead.jsonLd).map(([id, data]) => `<script type="application/ld+json" id="${id}">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`),
  ].filter(Boolean).join("\n    ");
  return { html, head, noindex };
}

/** Every address of the website, from the live Sanity content. */
export async function paths() {
  const { programs, retreats, teachers, posts, live } = await loadCms();
  const main = ["/", "/programs", "/retreats", "/fees-and-registration", "/teachers", "/about", "/blog", "/contact", "/application-form", "/privacy", "/terms", "/sitemap", "/thank-you"];
  return {
    live,
    list: [
      ...main,
      ...(programs ?? []).map((p) => `/programs/${p.slug}`),
      ...(retreats ?? []).map((r) => `/retreats/${r.slug}`),
      ...(teachers ?? []).filter((t) => t.listed).map((t) => `/teachers/${t.slug}`),
      ...(posts ?? []).map((p) => `/blog/${p.slug}`),
    ],
    changed: Object.fromEntries((posts ?? []).filter((p) => /^\d{4}-\d\d-\d\d/.test(p.publishedAt)).map((p) => [`/blog/${p.slug}`, p.publishedAt.slice(0, 10)])),
  };
}

/** llms.txt: a short plain-text fact sheet for AI assistants (https://llmstxt.org). */
export async function llms() {
  const { programs, retreats, posts } = await loadCms();
  const line = (name: string, path: string, note: string) => `- [${name}](${absUrl(path)}): ${note}`;
  return [
    `# ${SITE.name}`, "",
    `> ${schoolFaqs(programs, retreats)[0].a}`, "",
    `- Address: ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}, India`,
    `- Phone and WhatsApp: ${SITE.phoneDisplay}`, `- E-mail: ${SITE.email}`, `- Website: ${SITE.url}`, "",
    "## Courses", ...(programs ?? []).map((p) => line(searchName(p.title), `/programs/${p.slug}`, [
      ...(p.fees ?? []).map((f) => `${f.label} ${f.price}`), upcoming(p.dates)[0] && `next course ${upcoming(p.dates)[0].period}`].filter(Boolean).join("; "))), "",
    "## Retreats", ...(retreats ?? []).map((r) => line(r.name, `/retreats/${r.slug}`, [r.location, r.date, r.price].filter(Boolean).join("; "))), "",
    "## More", line("Fees & Registration", "/fees-and-registration", "all prices and dates"), line("Our Teachers", "/teachers", "founder Yogi Bhupesh and the teachers"),
    line("Contact Us", "/contact", "address, map, phone, questions"), "",
    "## Articles", ...(posts ?? []).map((p) => line(p.title, `/blog/${p.slug}`, p.excerpt ?? p.category)), "",
  ].join("\n");
}
