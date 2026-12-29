import type { CmsProgram, CmsRetreat } from "./cms/content";
import { SITE } from "./components/SiteExtras";

// ═══════════════════════════════════════════════════════════════════════════════
// SEARCH TEXTS — questions and answers built from the live Sanity content, so a
// price or date changed in Sanity also changes here. Nothing is stated that is not
// in Sanity or in SITE. Every answer is also visible on the page.
// ═══════════════════════════════════════════════════════════════════════════════
export interface Faq { q: string; a: string }
type ProgramFacts = Pick<CmsProgram, "title" | "dates" | "fees" | "registrationFee" | "includes" | "duration" | "faqs">;

/** "200 Hrs Hatha Yoga…" → "200 Hour Hatha Yoga…", the way people type it in a search box. */
export const searchName = (title: string) => title.replace(/\bHrs?\b/i, "Hour").replace(/ For /g, " for ").trim();

/** First day of a period such as "7th January 2027 – 3rd February 2027". */
export function startOf(period: string): Date | null {
  const m = period.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)(?:\s+(\d{4}))?/);
  const year = m?.[3] ?? period.match(/\d{4}/)?.[0];
  const d = m && year ? new Date(`${m[2]} ${m[1]}, ${year} 00:00:00`) : null;
  return d && !isNaN(d.getTime()) ? d : null;
}
const lastDay = (period: string) => startOf(period.split(/\s+[–-]\s+/)[1] ?? "");
/** yyyy-mm-dd without shifting the day to another time zone. */
export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const upcoming = (dates?: { period: string; price: string }[]) =>
  (dates ?? []).map((d) => ({ ...d, start: startOf(d.period), end: lastDay(d.period) }))
    .filter((d): d is typeof d & { start: Date } => !!d.start && d.start.getTime() > Date.now());

/** Dates still to come, for the list on a course page. A date that cannot be read is kept as it is written. */
export function openDates<T extends { period: string }>(dates?: T[]) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return (dates ?? []).map((d) => {
    const start = startOf(d.period);
    return { ...d, start, label: start ? d.period.replace(/(\d)(?:st|nd|rd|th)\b/g, "$1").replace(/\s+\d{4}/g, "") : d.period };
  }).filter((d) => !d.start || d.start >= today);
}

const priceList = (p: ProgramFacts) => (p.fees ?? []).map((f) => `${f.label}: ${f.price}`).join(". ");
const address = `${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}, India`;
const contact = `Call or WhatsApp ${SITE.phoneDisplay}, or write to ${SITE.email}.`;

export function programFaqs(p: ProgramFacts): Faq[] {
  const name = searchName(p.title), next = upcoming(p.dates).slice(0, 3);
  return [
    ...(p.faqs ?? []).map((f) => ({ q: f.title, a: f.body })),
    p.fees?.length ? { q: `How much does the ${name} cost?`, a: `${priceList(p)}.${p.registrationFee ? ` Registration fee: ${p.registrationFee}.` : ""}` } : null,
    next.length ? { q: `When does the next ${name} start?`, a: `The next dates are ${next.map((d) => d.period).join("; ")}. All dates are listed on this page.` } : null,
    p.includes?.length ? { q: "What is included in the course fee?", a: `${p.includes.join(". ")}.` } : null,
    { q: "Where does the course take place?", a: `At ${SITE.name}, ${address}.` },
    { q: "How do I register?", a: `Fill in the application form on this website and choose your dates. ${contact}` },
  ].filter((x): x is Faq => !!x);
}

export function schoolFaqs(programs: ProgramFacts[] | null, retreats: Pick<CmsRetreat, "name" | "location" | "price">[] | null): Faq[] {
  const training = programs?.find((p) => /^200/.test(p.title)), next = upcoming(training?.dates)[0];
  const local = (retreats ?? []).filter((r) => r.location.startsWith("Rishikesh") && r.price);
  return [
    { q: "What is Shiva Yoga Niketan?", a: "Shiva Yoga Niketan is a yoga school in Muni Ki Reti, Rishikesh, India, founded by Yogi Bhupesh. It teaches 200-hour yoga teacher training courses in Hatha, Vinyasa and Kundalini yoga, a four-week yoga course for beginners, and 7-day and 15-day meditation and yoga retreats." },
    training?.fees?.length ? { q: "How much does 200 hour yoga teacher training in Rishikesh cost?", a: `At Shiva Yoga Niketan: ${priceList(training)}. ${training.includes?.length ? `The fee includes: ${training.includes.slice(0, 3).join("; ")}.` : ""}` } : null,
    next ? { q: "When does the next yoga teacher training start?", a: `The next 200-hour course runs ${next.period}. Later dates are on each course page.` } : null,
    local.length ? { q: "How much does a yoga retreat in Rishikesh cost?", a: `${local.map((r) => `${r.name}: ${r.price!.replace(/^From/, "from")}`).join(". ")}.` } : null,
    { q: "Where is Shiva Yoga Niketan?", a: `${address}. ${contact}` },
  ].filter((x): x is Faq => !!x);
}
