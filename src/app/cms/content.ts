import type { PortableTextBlock } from "@portabletext/react";
import { CMS } from "./config";
import { groq } from "./client";
import { imageUrl, type SanityImage } from "./image";
import articles from "./articles.json";

// ═══════════════════════════════════════════════════════════════════════════════
// CONTENT LOADER
// One request fetches every published Program, Retreat, Teacher and Blog post.
// Each list is normalised into the exact shape the pages already use, so page
// JSX barely changes. If a list is EMPTY in Sanity, or Sanity is unreachable,
// that list is `null` and the page falls back to its built-in content.
// ═══════════════════════════════════════════════════════════════════════════════

export interface Seo { metaTitle?: string; metaDescription?: string }
type PT = PortableTextBlock[];

export interface CmsTeacherRef { name: string; title: string; slug: string; photo?: string }

export interface CmsProgram {
  slug: string; title: string; badge: string; tagline: string;
  heroImg?: string; heroAlt?: string;
  cardSummary: string; duration?: string; accreditation?: string; featured: boolean;
  introTitle: string; introParas: string[];
  goodFor?: string[]; otherIf?: string[]; certificate?: string; faqs?: { title: string; body: string }[];
  learnTitle?: string; learnPoints?: string[];
  ethicsTitle?: string; ethicsPoints?: string[];
  topicsHeading?: string; topics?: { title: string; body: string }[];
  scheduleTitle?: string; scheduleNote?: string; schedule?: { time: string; activity: string }[];
  feesTitle?: string; registrationFee?: string; fees?: { label: string; price: string }[]; feesNotes?: string[];
  datesTitle?: string; dates?: { period: string; price: string }[];
  includesTitle?: string; includes?: string[];
  accommodationTitle?: string; accommodation?: string;
  assistanceTitle?: string; assistanceNote?: string; assistanceEmail?: string; assistanceWhatsapp?: string;
  showCallbackForm?: boolean;
  teachers: CmsTeacherRef[];
  seo?: Seo;
}

export interface CmsRetreat {
  slug: string; name: string; badge: string; tagline: string;
  date: string; startDate?: string; endDate?: string; time: string; location: string; price?: string;
  heroImg?: string; heroAlt?: string; featured: boolean;
  description?: PT; organizer?: string; venueName?: string; venueAddress?: string;
  seo?: Seo;
  /** Optional price list (single room, shared room …). Used instead of `price` when filled in. */
  prices?: { label: string; price: string }[];
}

export interface CmsTeacher {
  slug: string; name: string; firstName: string; title: string;
  photo?: string; photoAlt?: string; listed: boolean;
  expertise: string; experience: string; bio: string[]; education: string; cert: string;
  phone?: string; email?: string; shifts: { day: string; time: string }[];
  seo?: Seo;
}

export interface CmsPost {
  slug: string; title: string; category: string; author: string; authorBio?: string;
  publishedAt: string; date: string; readTime: string;
  img?: string; imgAlt?: string; excerpt?: string; body?: PT;
  seo?: Seo;
}

export interface CmsData {
  programs: CmsProgram[] | null;
  retreats: CmsRetreat[] | null;
  teachers: CmsTeacher[] | null;
  posts: CmsPost[] | null;
  /** true when at least one list came from Sanity. */
  live: boolean;
}

export const EMPTY_CMS: CmsData = { programs: null, retreats: null, teachers: null, posts: null, live: false };

// ── GROQ ──────────────────────────────────────────────────────────────────────
const ORDER = "order(coalesce(order, 100) asc, _createdAt asc)";
const IMG = "{ alt, hotspot, asset }";
const QUERY = /* groq */ `{
  "programs": *[_type == "program" && defined(slug.current)] | ${ORDER} {
    ..., "slug": slug.current, heroImage ${IMG},
    "teachers": teachers[]->{ name, role, "slug": slug.current, photo ${IMG} }
  },
  "retreats": *[_type == "retreat" && defined(slug.current)] | ${ORDER} {
    ..., "slug": slug.current, heroImage ${IMG}
  },
  "teachers": *[_type == "teacher" && defined(slug.current)] | ${ORDER} {
    ..., "slug": slug.current, photo ${IMG}
  },
  "posts": *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    ..., "slug": slug.current, coverImage ${IMG}, "plain": pt::text(body)
  }
}`;

// ── Raw → site shapes ─────────────────────────────────────────────────────────
/* eslint-disable @typescript-eslint/no-explicit-any */
const str = (v: unknown, d = "") => (typeof v === "string" ? v : d);
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
/** Optional text: anything that isn't real text becomes "not set", so it can never crash a page. */
const txt = (v: unknown) => (typeof v === "string" && v.trim() ? v : undefined);
/** List of text lines, with empty or broken lines dropped. */
const lines = (v: unknown) => arr<unknown>(v).filter((x): x is string => typeof x === "string" && !!x.trim());
/** List of objects, with empty or broken entries dropped. */
const objs = (v: unknown) => arr<any>(v).filter((x) => x && typeof x === "object");
const seoOf = (v: any): Seo | undefined => (v && typeof v === "object" ? { metaTitle: txt(v.metaTitle), metaDescription: txt(v.metaDescription) } : undefined);
const opt = <T,>(v: T[] | undefined | null) => (v && v.length ? v : undefined);

function fmtDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

// Sample teachers that came with the template and do not exist. They are never shown, even
// while they are still in Sanity (`studio/seed/update-content.mjs` deletes them there).
const SAMPLE_TEACHERS = ["angela-carbone", "meghan-conner", "sofia-renner", "lena-hart", "maya-tran", "priya-sharma"];
const isReal = (t: any) => !SAMPLE_TEACHERS.includes(str(t?.slug));

const toProgram = (p: any): CmsProgram => ({
  slug: p.slug, title: str(p.title), badge: str(p.badge), tagline: str(p.tagline),
  heroImg: imageUrl(p.heroImage as SanityImage, { w: 1800 }), heroAlt: txt(p.heroImage?.alt),
  cardSummary: str(p.cardSummary, str(p.tagline)), duration: txt(p.duration), accreditation: txt(p.accreditation), featured: p.featured !== false,
  introTitle: str(p.introTitle, p.title), introParas: lines(p.introParas),
  goodFor: opt(lines(p.goodFor)), otherIf: opt(lines(p.otherIf)), certificate: txt(p.certificate),
  faqs: opt(objs(p.faqs).map((t) => ({ title: str(t.title), body: str(t.body) })).filter((t) => t.title && t.body)),
  learnTitle: txt(p.learnTitle), learnPoints: opt(lines(p.learnPoints)),
  ethicsTitle: txt(p.ethicsTitle), ethicsPoints: opt(lines(p.ethicsPoints)),
  topicsHeading: txt(p.topicsHeading), topics: opt(objs(p.topics).map((t) => ({ title: str(t.title), body: str(t.body) }))),
  scheduleTitle: txt(p.scheduleTitle), scheduleNote: txt(p.scheduleNote), schedule: opt(objs(p.schedule).map((r) => ({ time: str(r.time), activity: str(r.activity) }))),
  feesTitle: txt(p.feesTitle), registrationFee: txt(p.registrationFee), fees: opt(objs(p.fees).map((r) => ({ label: str(r.label), price: str(r.price) }))),
  feesNotes: opt(lines(p.feesNotes)),
  datesTitle: txt(p.datesTitle), dates: opt(objs(p.dates).map((r) => ({ period: str(r.period), price: str(r.price) }))),
  includesTitle: txt(p.includesTitle), includes: opt(lines(p.includes)),
  accommodationTitle: txt(p.accommodationTitle), accommodation: txt(p.accommodation),
  assistanceTitle: txt(p.assistanceTitle), assistanceNote: txt(p.assistanceNote), assistanceEmail: txt(p.assistanceEmail), assistanceWhatsapp: txt(p.assistanceWhatsapp),
  showCallbackForm: p.showCallbackForm !== false,
  teachers: objs(p.teachers).filter(isReal).map((t) => ({ name: str(t.name), title: str(t.role), slug: str(t.slug), photo: imageUrl(t.photo, { w: 600 }) })),
  seo: seoOf(p.seo),
});

const toRetreat = (r: any): CmsRetreat => ({
  slug: r.slug, name: str(r.name), badge: str(r.category), tagline: str(r.tagline),
  date: str(r.dateLabel), startDate: txt(r.startDate), endDate: txt(r.endDate), time: str(r.time), location: str(r.location), price: txt(r.price), prices: opt(objs(r.prices).map((p) => ({ label: str(p.label), price: str(p.price) })).filter((p) => p.label && p.price)),
  heroImg: imageUrl(r.heroImage, { w: 1400 }), heroAlt: txt(r.heroImage?.alt), featured: r.featured !== false,
  description: opt(objs(r.description)) as PT | undefined, organizer: txt(r.organizer), venueName: txt(r.venueName), venueAddress: txt(r.venueAddress),
  seo: seoOf(r.seo),
});

const toTeacher = (t: any): CmsTeacher => ({
  slug: t.slug, name: str(t.name), firstName: str(t.name).split(" ")[0], title: str(t.role),
  photo: imageUrl(t.photo, { w: 900 }), photoAlt: txt(t.photo?.alt), listed: t.listed !== false,
  expertise: str(t.expertise), experience: str(t.experience), bio: lines(t.bio),
  education: str(t.education), cert: str(t.certification), phone: txt(t.phone), email: txt(t.email),
  shifts: objs(t.shifts).map((s) => ({ day: str(s.day), time: str(s.time) })),
  seo: seoOf(t.seo),
});

// The nine sample posts came with text copied from other websites. If Sanity still holds
// one of them, the original article written for this site is shown in its place.
// Once `studio/seed/update-content.mjs` has been run, this has nothing left to do.
const SAMPLE_POSTS = ["wound-care-rehab-recovery-1", "three-years-post-injury-1", "life-devoted-helping-others-1", "wound-care-rehab-recovery-2", "three-years-post-injury-2", "life-devoted-helping-others-2", "wound-care-rehab-recovery-3", "three-years-post-injury-3", "life-devoted-helping-others-3"];
const isCopiedSample = (p: any) => SAMPLE_POSTS.includes(p.slug) && str(p.plain).includes("SARS-CoV-2 was declared a pandemic");
const original = (p: any) => {
  const a = articles[SAMPLE_POSTS.indexOf(p.slug)];
  return { ...p, ...a, author: "Yogi Bhupesh", publishedAt: "2026-12-22", seo: undefined, plain: a.body.map((b: any) => (b.children ?? []).map((s: any) => s.text).join("")).join("\n") };
};

const toPost = (raw: any): CmsPost => {
  const p = isCopiedSample(raw) ? original(raw) : raw;
  const words = str(p.plain).split(/\s+/).filter(Boolean).length;
  return {
    slug: p.slug, title: str(p.title), category: str(p.category, "Journal"), author: str(p.author, "Yogi Bhupesh"), authorBio: txt(p.authorBio),
    publishedAt: str(p.publishedAt), date: fmtDate(str(p.publishedAt)), readTime: `${Math.max(1, Math.round(words / 200))} min read`,
    img: imageUrl(p.coverImage, { w: 1800 }), imgAlt: txt(p.coverImage?.alt), excerpt: txt(p.excerpt),
    body: opt(objs(p.body)) as PT | undefined, seo: seoOf(p.seo),
  };
};
/* eslint-enable @typescript-eslint/no-explicit-any */

// ── Loader (cached for the whole visit) ───────────────────────────────────────
// What a visitor sees, in order of preference:
//   1. the last good copy saved in their browser (instantly), then
//   2. the newest Sanity content, swapped in by itself about a second later;
//   3. the built-in content, only if Sanity is slow or down AND nothing is saved.
// Content that arrives late still replaces the built-in copy without a refresh.
let cache: Promise<CmsData> | null = null;

const STORE_KEY = "syn-cms-v5"; // raise the number if the data shapes above change
const FRESH_MS = 24 * 60 * 60 * 1000;

function readStored(maxAge: number): CmsData | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? "null") as { at: number; data: CmsData } | null;
    return saved?.data?.live && Date.now() - saved.at < maxAge ? saved.data : null;
  } catch {
    return null; // storage blocked or damaged — just load normally
  }
}

function writeStored(data: CmsData) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage full or blocked — not a problem */
  }
}

// App.tsx registers a listener that re-reads this loader when newer content is in.
let onNewer: (() => void) | null = null;
let newerWaiting = false;
export function onNewerContent(listener: () => void) { onNewer = listener; }
/** True once after newer content has arrived (used by the route's shouldRevalidate). */
export function takeNewerContent() { const v = newerWaiting; newerWaiting = false; return v; }
function publish(data: CmsData) {
  cache = Promise.resolve(data);
  newerWaiting = true;
  onNewer?.();
}

/** Turns raw documents into page data. One broken document is skipped, never the whole list. */
function list<T>(v: unknown, fn: (x: any) => T): T[] | null { // eslint-disable-line @typescript-eslint/no-explicit-any
  const out: T[] = [];
  for (const doc of Array.isArray(v) ? v : []) {
    try { out.push(fn(doc)); } catch (err) { console.warn("[cms] Skipped a damaged item.", doc?._id, err); }
  }
  return out.length ? out : null;
}

async function fetchCms(): Promise<CmsData> {
  const raw = (await groq<Record<string, unknown> | null>(QUERY)) ?? {};
  const data: CmsData = {
    programs: list(raw.programs, toProgram), retreats: list(raw.retreats, toRetreat),
    teachers: list(arr<any>(raw.teachers).filter(isReal), toTeacher), posts: list(raw.posts, toPost),
    live: false,
  };
  data.live = !!(data.programs || data.retreats || data.teachers || data.posts);
  if (data.live) writeStored(data);
  return data;
}

export function loadCms(): Promise<CmsData> {
  if (!CMS.enabled) return Promise.resolve(EMPTY_CMS);
  if (cache) return cache;

  const newest = fetchCms();
  const stored = readStored(FRESH_MS);
  if (stored) {
    newest.then((data) => {
      if (data.live && JSON.stringify(data) !== JSON.stringify(stored)) publish(data);
    }).catch(() => { /* offline — the saved copy is fine */ });
    return (cache = Promise.resolve(stored));
  }

  let shown = false; // true once we stopped waiting and showed a fallback
  const fallback = () => { shown = true; return readStored(Infinity) ?? EMPTY_CMS; };
  newest.then((data) => { if (shown && data.live) publish(data); }).catch(() => {});
  return (cache = Promise.race([
    newest.catch((err) => {
      console.warn("[cms] Sanity unavailable — using the saved or built-in content.", err);
      return fallback();
    }),
    new Promise<CmsData>((resolve) => setTimeout(() => resolve(fallback()), import.meta.env.SSR ? 30_000 : CMS.timeoutMs)),
  ]));
}
