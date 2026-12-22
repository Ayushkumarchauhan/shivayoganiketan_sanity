import { fit } from "./picture";
import { Link } from "react-router";
import { ArrowUpRight, CalendarDays, Check, MapPin } from "lucide-react";
import { PageHero } from "./Kit";
import { SITE } from "./SiteExtras";
import { useProgramList } from "./ProgramDetailPage";
import { retreatEnds, useRetreatList } from "./RetreatDetailPage";
import imgHeroRight from "../../assets/site/prices-hero.webp";

// ═══════════════════════════════════════════════════════════════════════════════
// PRICES — nothing is typed on this page. Every price, date and note comes from the
// programs and retreats in Sanity (the same fields their own pages use), so changing
// a fee there changes it here too:
//   Programs → Fees & dates   (Fees, Registration fee, Fee notes, Dates, Fee includes)
//   Retreats → Basics         (Price, Price list, Dates)
// ═══════════════════════════════════════════════════════════════════════════════

interface Row { label: string; price: string }

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
/** "7th January 2027 – 3rd February 2027" → the day the course starts. */
function startOf(period: string): number | null {
  const m = period.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3})[a-z]*\.?,?\s*(\d{4})/);
  const month = m ? MONTHS.indexOf(m[2].toLowerCase()) : -1;
  return m && month >= 0 ? new Date(+m[3], month, +m[1]).getTime() : null;
}
function nextDate(dates: { period: string }[] | undefined) {
  if (!dates?.length) return undefined;
  const now = Date.now();
  return (dates.find((d) => { const t = startOf(d.period); return t === null || t >= now; }))?.period;
}

function PriceRows({ rows }: { rows: Row[] }) {
  return (
    <dl>
      {rows.map((r, i) => (
        <div key={r.label + i} className="flex items-baseline justify-between gap-4 border-b border-[#e8e0d8] py-3 last:border-0">
          <dt className="t-small text-[#434a4a]">{r.label}</dt>
          <dd className={`${i === 0 ? "t-h4 text-[#074240]" : "t-h5 text-[#151515]"} min-w-0 text-right sm:shrink-0`}>{r.price}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function PricesPage() {
  const programs = useProgramList().filter((p) => p.fees?.length || p.registrationFee);
  // Retreats whose last day has passed are left out.
  const retreats = useRetreatList().filter((r) => { const end = retreatEnds(r); return !end || new Date(`${end}T23:59:59`).getTime() >= Date.now(); });

  // Shown once for all courses: what every one of them includes, and every different fee note.
  const included = programs.length ? (programs[0].includes ?? []).filter((x) => programs.every((p) => p.includes?.includes(x))) : [];
  const notes = [...new Set(programs.flatMap((p) => p.feesNotes ?? []))];

  return (
    <div>
      <PageHero title={<>Fees <span className="accent">&amp; Registration</span></>} image={imgHeroRight} imageAlt="Woman smiling in a seated yoga pose">
        <p className="t-lead text-[#434a4a] max-w-[480px]">
          What each course and retreat in Rishikesh costs, what the fee covers and when the next one begins.
        </p>
        <div className="flex flex-wrap gap-3">
          {programs.length > 0 && <a href="#courses" className="btn btn-teal">Course fees</a>}
          {retreats.length > 0 && <a href="#retreats" className="btn btn-outline">Retreat prices</a>}
        </div>
      </PageHero>

      {/* ── Programs ── */}
      {programs.length > 0 && (
        <section id="courses" className="sec">
          <div className="wrap stack-lg">
            <h2 className="t-h2 text-[#151515]">Teacher Training <span className="accent">&amp; Courses</span></h2>
            <div className="grid-cards md:grid-cols-2">
              {programs.map((p) => {
                const next = nextDate(p.dates);
                const course = encodeURIComponent(p.title);
                return (
                  <article key={p.slug} className="card flex h-full flex-col gap-5">
                    <div className="flex flex-col items-start gap-3">
                      {(p.accreditation || p.badge) && <span className="tag">{p.accreditation || p.badge}</span>}
                      <h3 className="t-h3 text-[#151515]">{p.title}</h3>
                      {next && (
                        <p className="t-small flex items-start gap-2 text-[#434a4a]">
                          <CalendarDays size={18} aria-hidden="true" className="mt-[0.2em] shrink-0 text-[#074240]" /> Next course: {next}
                        </p>
                      )}
                    </div>
                    <PriceRows rows={[...(p.fees ?? []), ...(p.registrationFee ? [{ label: "Registration fee", price: p.registrationFee }] : [])]} />
                    <div className="mt-auto flex flex-wrap gap-3">
                      <Link to={`/application-form?course=${course}${next ? `&date=${encodeURIComponent(next)}` : ""}`} className="btn btn-sage !px-5">Apply Now</Link>
                      <Link to={`/programs/${p.slug}`} className="btn btn-outline !px-5" aria-label={`View Course: ${p.title}`}>View Course <ArrowUpRight size={18} aria-hidden="true" /></Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {(included.length > 0 || notes.length > 0) && (
              <div className="grid gap-8 rounded-[20px] bg-[#c3dbc5] p-6 sm:p-8 lg:grid-cols-2 lg:gap-16 lg:p-12">
                {included.length > 0 && (
                  <div className="flex flex-col gap-4">
                    <h3 className="t-h3 text-[#151515]">Every course fee includes</h3>
                    <ul className="flex flex-col gap-2.5">
                      {included.map((x) => <li key={x} className="t-body flex gap-3 text-[#151515]"><Check size={20} aria-hidden="true" className="mt-[0.25em] shrink-0 text-[#074240]" /> {x}</li>)}
                    </ul>
                  </div>
                )}
                {notes.length > 0 && (
                  <div className="flex flex-col gap-4">
                    <h3 className="t-h3 text-[#151515]">How payment works</h3>
                                        {notes.map((n) => <p key={n} className="t-body text-[#151515]">{n}</p>)}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Retreats ── */}
      {retreats.length > 0 && (
        <section id="retreats" className="sec">
          <div className="wrap stack-lg">
            <h2 className="t-h2 text-[#151515]">Retreat <span className="accent">Prices</span></h2>
            <div className="grid-cards md:grid-cols-2">
              {retreats.map((r) => {
                const rows: Row[] = r.prices?.length ? r.prices : [{ label: "Price per person", price: r.price || "On request" }];
                const ask = rows.length === 1 && /request/i.test(rows[0].price);
                return (
                  <article key={r.slug} className="card grid h-full gap-5 sm:grid-cols-[40%_1fr] sm:gap-7">
                    <img {...fit(r.heroImg, ["(min-width: 768px)", "min(20vw, 300px)", "430px"], ["(min-width: 640px)", "40vw", "340px"], ["", "88vw", "200px"])} alt="" loading="lazy" decoding="async" className="h-[200px] w-full rounded-[20px] object-cover sm:h-full sm:min-h-[260px]" />
                    <div className="flex min-w-0 flex-col gap-4">
                      <h3 className="t-h3 text-[#151515]">{r.name}</h3>
                      <div className="t-small flex flex-col gap-1.5 text-[#434a4a]">
                        <span className="flex gap-2"><CalendarDays size={18} aria-hidden="true" className="mt-[0.2em] shrink-0 text-[#074240]" /> {r.date}</span>
                        <span className="flex gap-2"><MapPin size={18} aria-hidden="true" className="mt-[0.2em] shrink-0 text-[#074240]" /> {r.location}</span>
                      </div>
                      <PriceRows rows={rows} />
                      <div className="mt-auto flex flex-wrap gap-3">
                        <Link to={`/retreats/${r.slug}`} className="btn btn-sage !px-5" aria-label={`View Retreat: ${r.name}`}>View Retreat</Link>
                        {ask && <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hello, please send me the price of the ${r.name}.`)}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline !px-5">Ask the Price</a>}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
