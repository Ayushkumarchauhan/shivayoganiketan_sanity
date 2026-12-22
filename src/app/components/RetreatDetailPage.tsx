import { fit } from "./picture";
import { useState, useMemo } from "react";
import { useCms } from "../cms/useCms";
import { RichText } from "../cms/RichText";
import type { PortableTextBlock } from "@portabletext/react";
import { useParams, Link, useNavigate } from "react-router";
import { CalendarDays, MapPin } from "lucide-react";
import { DatePicker, PageHero, PrevNext, TimePicker } from "./Kit";
import { SITE, submitForm, Honeypot, FormError, CheckedField, usePageMeta, useJsonLd, absUrl } from "./SiteExtras";
import NotFoundPage from "./NotFoundPage";
import { SelectMenu } from "./Shared";
import { RETREAT_IMAGES } from "./siteImages";

// ─── Images ──────────────────────────────────────────────────────────────────
import imgBooking from "../../assets/site/retreat-booking.webp";

// Retreat-specific hero images
const imgCard1 = RETREAT_IMAGES["roots-of-stillness"];
const imgCard2 = RETREAT_IMAGES["sacred-flow"];
const imgCard3 = RETREAT_IMAGES["awaken-in-the-wild"];
const imgCard4 = RETREAT_IMAGES["paths-of-awakening"];
const imgCard5 = RETREAT_IMAGES["winter-of-presence"];
const imgCard6 = RETREAT_IMAGES["the-inner-horizon"];

// ─── Data ─────────────────────────────────────────────────────────────────────
interface RetreatData {
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  date: string;
  time: string;
  location: string;
  heroImg: string;
  prevTitle?: string;
  prevSlug?: string;
  nextTitle?: string;
  nextSlug?: string;
  // Optional — filled from Sanity when available.
  price?: string;
  prices?: { label: string; price: string }[];
  description?: PortableTextBlock[];
  organizer?: string;
  venueName?: string;
  venueAddress?: string;
  startDate?: string;
  endDate?: string;
  seo?: { metaTitle?: string; metaDescription?: string };
}

// Built-in content — shown when Sanity has no published retreats (and used to seed Sanity).
export const ALL_RETREATS: RetreatData[] = [
  {
    slug: "roots-of-stillness",
    name: "Roots of Stillness",
    badge: "Yoga & Meditation",
    tagline: "Join volunteers to prepare and serve meals to families in need.",
    date: "September 18–24, 2027",
    time: "12:00 PM",
    location: "Tuscany, Italy",
    heroImg: imgCard1,
    nextTitle: "Sacred Flow",
    nextSlug: "sacred-flow",
  },
  {
    slug: "sacred-flow",
    name: "Sacred Flow",
    badge: "Intuitive Movement",
    tagline: "Surrender to the rhythm of intuitive movement and find freedom in your practice.",
    date: "October 10–17, 2027",
    time: "9:00 AM",
    location: "Bali, Indonesia",
    heroImg: imgCard2,
    prevTitle: "Roots of Stillness",
    prevSlug: "roots-of-stillness",
    nextTitle: "Awaken in the Wild",
    nextSlug: "awaken-in-the-wild",
  },
  {
    slug: "awaken-in-the-wild",
    name: "Awaken in the Wild",
    badge: "Meditation & Clean Eating",
    tagline: "Reconnect with nature's wisdom through immersive wilderness meditation and nourishing whole foods.",
    date: "January 5–12, 2027",
    time: "8:00 AM",
    location: "Costa Rica",
    heroImg: imgCard3,
    prevTitle: "Sacred Flow",
    prevSlug: "sacred-flow",
    nextTitle: "Paths of Awakening",
    nextSlug: "paths-of-awakening",
  },
  {
    slug: "paths-of-awakening",
    name: "Paths of Awakening",
    badge: "Mindful Movement",
    tagline: "Walk the ancient paths of mindful movement and discover your own quiet centre.",
    date: "January 5–12, 2027",
    time: "8:00 AM",
    location: "Costa Rica",
    heroImg: imgCard4,
    prevTitle: "Awaken in the Wild",
    prevSlug: "awaken-in-the-wild",
    nextTitle: "Winter of Presence",
    nextSlug: "winter-of-presence",
  },
  {
    slug: "winter-of-presence",
    name: "Winter of Presence",
    badge: "Yin Yoga & Mindfulness",
    tagline: "Let the stillness of winter guide you inward through gentle yin yoga and mindfulness practice.",
    date: "December 12–16, 2027",
    time: "10:00 AM",
    location: "Lapland, Finland",
    heroImg: imgCard5,
    prevTitle: "Paths of Awakening",
    prevSlug: "paths-of-awakening",
    nextTitle: "The Inner Horizon",
    nextSlug: "the-inner-horizon",
  },
  {
    slug: "the-inner-horizon",
    name: "The Inner Horizon",
    badge: "Spiritual Exploration",
    tagline: "Journey to the edge of the self through sacred ceremony and spirit-led exploration.",
    date: "November 2–7, 2027",
    time: "9:30 AM",
    location: "Sedona, USA",
    heroImg: imgCard6,
    prevTitle: "Winter of Presence",
    prevSlug: "winter-of-presence",
  },
];


// ─── Page ─────────────────────────────────────────────────────────────────────
// "September 18–24, 2027" / "December 12–16, 2027" → ISO start/end dates for schema.org.
const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
function parseDateRange(label: string): { startDate?: string; endDate?: string } {
  const m = label.match(/([A-Za-z]+)\s+(\d{1,2})\s*[–-]\s*(?:([A-Za-z]+)\s+)?(\d{1,2}),\s*(\d{4})/);
  if (!m) return {};
  const m1 = MONTHS.indexOf(m[1].toLowerCase());
  const m2 = m[3] ? MONTHS.indexOf(m[3].toLowerCase()) : m1;
  if (m1 < 0 || m2 < 0) return {};
  const pad = (n: number) => String(n).padStart(2, "0");
  return { startDate: `${m[5]}-${pad(m1 + 1)}-${pad(+m[2])}`, endDate: `${m[5]}-${pad(m2 + 1)}-${pad(+m[4])}` };
}

// ── Content source: Sanity when published, otherwise the built-in ALL_RETREATS ──
const HERO_FALLBACKS = [imgCard1, imgCard2, imgCard3, imgCard4, imgCard5, imgCard6];

/** Last day of a retreat ("2027-09-24"), from its end date or from the date text. Undefined = year-round. */
export function retreatEnds(r: RetreatData): string | undefined {
  return r.endDate ?? r.startDate ?? parseDateRange(r.date).endDate;
}

export function useRetreatList(): RetreatData[] {
  const { retreats } = useCms();
  return useMemo(() => {
    if (!retreats) return ALL_RETREATS;
    return retreats.map((r, i) => ({
      ...r,
      heroImg: r.heroImg ?? RETREAT_IMAGES[r.slug] ?? HERO_FALLBACKS[i % HERO_FALLBACKS.length],
      // Previous / next links follow the "Display order" set in Sanity.
      prevTitle: retreats[i - 1]?.name, prevSlug: retreats[i - 1]?.slug,
      nextTitle: retreats[i + 1]?.name, nextSlug: retreats[i + 1]?.slug,
    }));
  }, [retreats]);
}

export default function RetreatDetailPage() {
  const { slug } = useParams();
  const retreats = useRetreatList();
  // Unknown slug → real 404 (prevents "soft 404" duplicate pages in Google).
  if (!retreats.some((r) => r.slug === slug)) return <NotFoundPage />;
  return <RetreatDetail key={slug} slug={slug!} retreats={retreats} />;
}

function RetreatDetail({ slug, retreats }: { slug: string; retreats: RetreatData[] }) {
  const navigate = useNavigate();
  const idx     = retreats.findIndex((r) => r.slug === slug);
  const retreat = retreats[idx >= 0 ? idx : 0];
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  // "Meditation & Yoga Retreat" → "Meditation & Yoga", so the word retreat is never doubled.
  const style = retreat.badge.replace(/\s*retreat$/i, "");
  const fullName = /retreat$/i.test(retreat.name) ? retreat.name : `${retreat.name} Retreat`;

  usePageMeta({
    title: retreat.seo?.metaTitle || `${fullName} in ${retreat.location}`,
    description: retreat.seo?.metaDescription || `${retreat.name}: a ${style.toLowerCase()} retreat, ${retreat.date.toLowerCase() === "year-round" ? "year-round" : retreat.date}, in ${retreat.location}. See what's included, the daily rhythm and how to book your place.`,
  });
  // Event rich-result schema. startDate is parsed from the display date when possible.
  // Only retreats with fixed dates are an "Event"; a year-round retreat is not.
  const when: { startDate?: string } = retreat.startDate ? { startDate: retreat.startDate } : parseDateRange(retreat.date);
  useJsonLd("syn-retreat-schema", !when.startDate ? null : {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${fullName} — ${style}`,
    description: retreat.tagline,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    ...(retreat.startDate ? { startDate: retreat.startDate, endDate: retreat.endDate ?? retreat.startDate } : parseDateRange(retreat.date)),
    location: { "@type": "Place", name: retreat.location, address: retreat.location },
    organizer: { "@type": "Organization", name: SITE.name, url: SITE.url },
    url: absUrl(`/retreats/${retreat.slug}`),
  });

  // Retreats in Rishikesh are at the school, unless Sanity gives another address.
  const venue = retreat.venueAddress || (retreat.location.startsWith("Rishikesh") ? `${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}` : "");

  const [form, setForm] = useState({ name: "", phone: "", email: "", retreat: "", date: "", time: "" });

  const onBook = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    setSending(true); setSendError(null);
    const res = await submitForm("Retreat booking", { ...form, retreat: form.retreat || retreat.slug, botcheck: bot });
    setSending(false);
    if (res.ok) navigate("/thank-you"); else setSendError(res.error);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="w-full">

      <PageHero long title={retreat.name} image={retreat.heroImg} imageAlt={`${retreat.name}, ${retreat.location}`} above={<span className="tag">{retreat.badge}</span>}>
        <p className="t-lead text-[#434a4a] max-w-[500px]">{retreat.tagline}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 t-small text-[#151515]">
          <span className="flex items-center gap-2"><CalendarDays size={18} aria-hidden="true" className="shrink-0 text-[#074240]" />{[retreat.date, retreat.time].filter(Boolean).join(" · ")}</span>
          <span className="flex items-center gap-2"><MapPin size={18} aria-hidden="true" className="shrink-0 text-[#074240]" />{retreat.location}</span>
        </div>
      </PageHero>

      {/* ── Body text ── */}
      <section className="sec">
        <div className="wrap"><div className="flex max-w-[860px] flex-col gap-5">
          {retreat.description ? (
            <RichText value={retreat.description} className="flex flex-col gap-5" />
          ) : (
            <>
            <p className="t-body text-[#434a4a]">
              {retreat.name} is a {style.toLowerCase()} retreat created for anyone who needs to step away from the noise and return to themselves. Over the course of the retreat you will follow a gentle daily rhythm of asana, pranayama and guided meditation, led by experienced teachers from {SITE.name} who have trained in the traditional lineages of Rishikesh.
            </p>
            <p className="t-body text-[#434a4a]">
              Each day begins before sunrise with breathwork and a slow, grounding practice, followed by a nourishing sattvic breakfast. Late mornings are for workshops on yoga philosophy, alignment and mindful living; afternoons are left open for rest, journaling, nature walks or one-to-one time with your teachers. Evenings close with restorative yoga, yoga nidra or a candle-lit meditation.
            </p>
            <p className="t-body text-[#434a4a]">
              No previous experience is required — every session is offered with variations so beginners and seasoned practitioners can practise side by side. Spaces are deliberately limited to keep groups small and personal. If you have questions about the programme, accommodation or travel, call us on <a href={`tel:${SITE.phone}`} className="text-[#074240] underline">{SITE.phoneDisplay}</a> or <Link to="/contact" className="text-[#074240] underline">send us a message</Link>.
            </p>
            </>
          )}
        </div></div>
      </section>

      {/* ── Details / Organizer / Venue ── */}
      <section className="sec">
        <div className="wrap bg-white rounded-[20px] p-6 sm:p-8 lg:p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1fr_1.2fr_1.2fr_1fr] gap-8 lg:gap-10">

          {/* Details */}
          <div className="min-w-0 flex flex-col gap-4">
            <h2 className="t-h3 text-[#151515]">Details</h2>
            <div className="flex flex-col gap-4 break-words">
              {[
                { label: "Date", value: retreat.date },
                { label: "Time", value: retreat.time },
                ...(retreat.prices?.length ? retreat.prices.map((p) => ({ label: p.label, value: p.price })) : [{ label: "Cost", value: retreat.price || "On request" }]),
              ].filter((item) => item.value).map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="t-label text-[#151515]">{item.label}:</span>
                  <span className="t-body text-[#434a4a]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Organizer */}
          <div className="min-w-0 flex flex-col gap-4">
            <h2 className="t-h3 text-[#151515]">Organizer</h2>
            <div className="flex flex-col gap-4 break-words">
              <span className="t-body text-[#434a4a]">{retreat.organizer || SITE.name}</span>
              {[
                { label: "Phone", value: SITE.phoneDisplay },
                { label: "Email", value: SITE.email },
                { label: "Organizer Website", value: SITE.url.replace(/^https?:\/\//, "") },
              ].filter((item) => item.value).map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="t-label text-[#151515]">{item.label}:</span>
                  <span className="t-body text-[#434a4a]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Venue */}
          <div className="min-w-0 flex flex-col gap-4">
            <h2 className="t-h3 text-[#151515]">Venue</h2>
            <div className="flex flex-col gap-4 break-words">
              <div className="flex flex-col gap-1">
                <span className="t-body text-[#434a4a]">{retreat.venueName || retreat.location}</span>
                <span className="t-body text-[#434a4a] whitespace-pre-line">
                  {venue || "Full venue address is shared on booking."}<br />
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue ? (retreat.venueAddress || `${SITE.name} Muni Ki Reti Rishikesh`) : retreat.location)}`} target="_blank" rel="noopener noreferrer" className="link tap">Open in Google Maps</a>
                </span>
              </div>
              {[
                { label: "Phone", value: SITE.phoneDisplay },
                { label: "Bookings", value: SITE.email },
              ].filter((item) => item.value).map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="t-label text-[#151515]">{item.label}:</span>
                  <span className="t-body text-[#434a4a]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map image */}
          <div className="hidden xl:block relative rounded-[20px] overflow-hidden min-h-[220px]">
            <img
              {...fit(retreat.heroImg, ["", "460px", "360px"])}
              alt={`${retreat.name} — ${retreat.location}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Book Your Spot ── */}
      <section className="sec">
        <div className="wrap flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* Left: portrait with rounded top */}
          <div
            className="hidden lg:block relative shrink-0 w-[36%]"
            style={{ height: "560px" }}
          >
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ borderRadius: "300px 300px 20px 20px" }}
            >
              <img
                {...fit(imgBooking, ["", "min(36vw, 520px)", "560px"])}
                alt="Book your spot"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              
            </div>
          </div>

          {/* Right: form */}
          <div className="w-full min-w-0 flex-1 flex flex-col gap-6 lg:gap-8">
            {/* Heading */}
            <div className="flex flex-col gap-4">
              <h2 className="t-h2 text-[#151515]">
                Book Your{" "}
                <span className="accent">Spot</span>
              </h2>
              <p className="t-body text-[#434a4a]">
                Reserve your place on {retreat.name}. Leave your details and our team will confirm availability and send you everything you need to know.
              </p>
            </div>

            {/* Form fields */}
            <form onSubmit={onBook} className="form-grid">
              <CheckedField
                type="text"
                required name="name" autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name" aria-label="Your Name"
                className="field"
              />
              <div className="form-grid form-2">
                <CheckedField
                  type="tel"
                  name="phone" autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your Phone" aria-label="Your Phone"
                  className="field"
                />
                <CheckedField
                  type="email"
                  required name="email" autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your Email" aria-label="Your Email"
                  className="field"
                />
              </div>
              <SelectMenu
                name="retreat"
                value={form.retreat}
                onChange={(v) => setForm((prev) => ({ ...prev, retreat: v }))}
                placeholder="Choose a Retreat"
                options={retreats.map((r) => ({ label: r.name, value: r.slug }))}
              />
              <div className="form-grid form-2">
                <DatePicker value={form.date} onChange={(v) => setForm((p) => ({ ...p, date: v }))} placeholder="Preferred date" ariaLabel="Preferred date" />
                <TimePicker value={form.time} onChange={(v) => setForm((p) => ({ ...p, time: v }))} placeholder="Preferred time" />
              </div>
              <Honeypot />
              <FormError message={sendError} />
              <button type="submit" disabled={sending} className="btn btn-sage w-full">
                {sending ? "Sending…" : "Book Your Spot"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <PrevNext
        prev={retreat.prevSlug ? { to: `/retreats/${retreat.prevSlug}`, title: retreat.prevTitle ?? "" } : null}
        next={retreat.nextSlug ? { to: `/retreats/${retreat.nextSlug}`, title: retreat.nextTitle ?? "" } : null}
      />

    </div>
  );
}