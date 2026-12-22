// Small helpers for pictures.

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// ─────────────────────────────────────────────────────────────────────────────
// LCP hint — spread onto the ONE most important above-the-fold image per page:
//     <img {...LCP} loading="eager" src={imgHero} … />
// Tells the browser to download it before everything else (faster Largest
// Contentful Paint). Uses the lowercase DOM attribute because React 18 doesn't
// recognise the camelCase `fetchPriority` prop. Never put it on more than 1–2 images.
// ─────────────────────────────────────────────────────────────────────────────
export const LCP = { fetchpriority: "high" } as unknown as Record<string, string>;

// ─────────────────────────────────────────────────────────────────────────────
// Initials picture — shown for a person who has no real photo yet.
// Never use a stock photo for a named person; add their real photo in Sanity.
// ─────────────────────────────────────────────────────────────────────────────
export function initialsAvatar(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const initials = ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  // The outer box has no fixed shape, so the letters stay centred in any frame.
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'>` +
    `<rect width='100%' height='100%' fill='#dfeadf'/>` +
    `<svg width='100%' height='100%' viewBox='0 0 100 100' preserveAspectRatio='xMidYMid meet'>` +
    `<text x='50' y='50' dy='.35em' text-anchor='middle' fill='#074240' font-family='Marcellus, Georgia, serif' font-size='32'>${escapeXml(initials)}</text>` +
    `</svg></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
