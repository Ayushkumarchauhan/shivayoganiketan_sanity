import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCms } from "../cms/useCms";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { LCP } from "./imagePlaceholder";
import { fit, fitCrop, type Box } from "./picture";
import { ScrollList, SelectMenu } from "./Shared";
import { CheckedField } from "./SiteExtras";
import { FLOWER_PATH } from "./iconPaths";
import imgTexture from "../../assets/site/texture-soft.webp";

// ═══════════════════════════════════════════════════════════════════════════════
// DESIGN KIT — the shared building blocks of every page.
// Text sizes, spacing, buttons and fields are CSS classes in src/styles/theme.css
// (t-h1, sec, btn, field …). Rules: guidelines/Design_Rules.md
// ═══════════════════════════════════════════════════════════════════════════════

// ─── PAGE HERO — rounded card: text on the left, photo on the right ────────────
export function PageHero({
  title, long = false, image, imageAlt, imagePosition = "object-center", tone = "texture", children, above,
}: {
  title: React.ReactNode;
  /** Long titles (courses, sentences) use the smaller of the two H1 sizes. */
  long?: boolean;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  tone?: "texture" | "white";
  /** Small line or tag above the title. */
  above?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="hero">
      <div className={`hero-card grid md:grid-cols-2 ${tone === "white" ? "bg-white" : "bg-[#fae1fb]"}`}>
        {tone === "texture" && (
          <img src={imgTexture} alt="" decoding="async" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
        )}
        <div className="hero-text">
          {above}
          <h1 className={`${long ? "t-h1-long" : "t-h1"} text-[#151515]`}>{title}</h1>
          {children}
        </div>
        <div className="relative h-[260px] sm:h-[340px] md:h-auto">
          <img {...LCP} loading="eager" decoding="async" {...fit(image, ["(min-width: 768px)", "min(50vw, 720px)", "clamp(580px, 42vw, 640px)"], ["(min-width: 640px)", "96vw", "340px"], ["", "94vw", "260px"])} alt={imageAlt} className={`absolute inset-0 w-full h-full object-cover ${imagePosition}`} />
        </div>
      </div>
    </section>
  );
}

// ─── PHOTO CARD — retreats and programs, everywhere on the site ────────────────
// The whole card is one link. With a mouse, a sage panel with the details slides up.
export interface PhotoCardProps {
  to: string;
  title: string;
  image: string;
  tags?: (string | undefined)[];
  info?: { label: string; value?: string }[];
  description?: string;
  cta?: string;
  className?: string;
  /** Second copy inside a looping row: hidden from keyboards and screen readers. */
  duplicate?: boolean;
}
const FLOWER = FLOWER_PATH;
// Size of the card: in a moving row (fixed width) and in a grid.
const ROW: Box[] = [["(min-width: 1024px)", "380px", "520px"], ["(min-width: 640px)", "340px", "440px"], ["", "min(78vw, 320px)", "380px"]];
const GRID: Box[] = [["(min-width: 1024px)", "min(50vw, 710px)", "520px"], ["(min-width: 640px)", "50vw", "440px"], ["", "94vw", "380px"]];

export function PhotoCard({ to, title, image, tags = [], info = [], description, cta = "View Details", className = "", duplicate }: PhotoCardProps) {
  return (
    <Link
      to={to}
      {...(duplicate ? { tabIndex: -1, "aria-hidden": true } : {})}
      className={`group relative block overflow-hidden rounded-[20px] h-[380px] sm:h-[440px] lg:h-[520px] ${className}`}
    >
      <img {...(className ? fitCrop(image, 0.86, ...ROW) : fitCrop(image, 1.6, ...GRID))} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="photo-shade absolute inset-0" />

      <div className="relative z-10 flex h-full flex-col justify-between gap-4 p-5 lg:p-7">
        <h3 className="t-h3 flex items-start gap-3 text-[#fcff91]">
          <svg width="20" height="20" viewBox="0 0 25 25" fill="#fcff91" fillRule="evenodd" aria-hidden="true" className="shrink-0 mt-[0.32em]"><path d={FLOWER} /></svg>
          {title}
        </h3>
        <div className="flex flex-col items-end gap-2">
          {tags.filter(Boolean).map((t) => <span key={t} className="tag tag-photo">{t}</span>)}
        </div>
      </div>

      <div aria-hidden="true" className="absolute inset-0 z-20 overflow-hidden rounded-[20px] bg-[#c3dbc5] translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
        <img src={imgTexture} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="relative flex h-full flex-col items-start justify-between gap-4 p-5 lg:p-7">
          <div className="flex flex-col gap-4">
            <p className="t-h3 text-[#151515]">{title}</p>
            {description && <p className="t-body text-[#151515]">{description}</p>}
            {info.filter((i) => i.value).map((i) => (
              <p key={i.label} className="t-small text-[#151515]"><span className="t-label mr-2">{i.label}</span>{i.value}</p>
            ))}
          </div>
          <span className="btn btn-outline">{cta} <ArrowUpRight size={18} /></span>
        </div>
      </div>
    </Link>
  );
}

// ─── CARD ROW — slowly moving row of cards with arrows; swipe on phones ────────
// It stops while the mouse, a finger or the keyboard is on it, and never moves for
// visitors who switched on "reduce motion".
export function CardRow({ label, children }: { label: string; children: (duplicate: boolean) => React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const pos = useRef(0);
  const SPEED = 0.55; // px per frame

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false, raf = 0;
    const tick = () => {
      if (!paused.current) {
        const half = (el.scrollWidth - parseFloat(getComputedStyle(el).paddingLeft)) / 2;
        pos.current = (pos.current + SPEED) % half;
        el.scrollLeft = pos.current;
      }
      raf = onScreen ? requestAnimationFrame(tick) : 0;
    };
    // Runs only while the row is on screen.
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !raf) raf = requestAnimationFrame(tick);
    }, { rootMargin: "100px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const resumeTimer = useRef(0);
  const hold = () => { paused.current = true; window.clearTimeout(resumeTimer.current); };
  const release = (wait = 0) => {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => { pos.current = track.current?.scrollLeft ?? 0; paused.current = false; }, wait);
  };
  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    hold();
    const width = card.offsetWidth + 24;
    const half = el.scrollWidth / 2;
    if (dir < 0 && el.scrollLeft < width) el.scrollLeft += half - parseFloat(getComputedStyle(el).paddingLeft) / 2;
    el.scrollBy({ left: dir * width, behavior: "smooth" });
    release(2500);
  }, []);

  const arrow = "icon-btn absolute top-1/2 -translate-y-1/2 z-30 shadow-[0_4px_20px_rgba(0,0,0,0.14)]";
  return (
    <div role="group" aria-label={label}>
      <div className="relative" onFocus={hold} onBlur={() => release(500)}>
      <div
        ref={track}
        className="no-scrollbar bleed flex gap-6 overflow-x-auto"
        onMouseEnter={hold} onMouseLeave={() => release()}
        onTouchStart={hold} onTouchEnd={() => release(2500)}
      >
        {children(false)}
        {children(true)}
      </div>
      <button type="button" onClick={() => step(-1)} aria-label="Previous" className={`${arrow} left-1 sm:left-3`}><ArrowLeft size={20} /></button>
      <button type="button" onClick={() => step(1)} aria-label="Next" className={`${arrow} right-1 sm:right-3`}><ArrowRight size={20} /></button>
      </div>
    </div>
  );
}

// ─── PREVIOUS / NEXT — bottom of every detail page ─────────────────────────────
interface NavItem { to: string; title: string }
export function PrevNext({ prev, next }: { prev?: NavItem | null; next?: NavItem | null }) {
  if (!prev && !next) return null;
  const side = (item: NavItem, dir: "Previous" | "Next") => (
    <Link to={item.to} className={`group flex min-w-0 items-center gap-3 sm:gap-4 ${dir === "Next" ? "col-start-2 flex-row-reverse text-right" : ""}`}>
      <span className="icon-btn icon-btn-sage group-hover:bg-[#074240] group-hover:text-white">
        {dir === "Next" ? <ArrowRight size={20} /> : <ArrowLeft size={20} />}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="t-label text-[#434a4a]">{dir}</span>
        <span className="t-h5 text-[#151515] transition-colors group-hover:text-[#074240]">{item.title}</span>
      </span>
    </Link>
  );
  return (
    <nav aria-label="Previous and next" className="sec-end">
      <div className="wrap grid grid-cols-2 gap-4 sm:gap-8">
        {prev && side(prev, "Previous")}
        {next && side(next, "Next")}
      </div>
    </nav>
  );
}

// ─── DATE PICKER ───────────────────────────────────────────────────────────────
// Same look as SelectMenu. The value is "2027-03-24", like a normal date field.
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (v: string) => { const [y, m, d] = v.split("-").map(Number); return y && m && d ? new Date(y, m - 1, d) : null; };
const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };

export function DatePicker({
  value, onChange, defaultValue = "", name, placeholder = "Choose a date", ariaLabel = "Date", className = "", birthDate = false, id,
}: {
  value?: string;
  onChange?: (v: string) => void;
  defaultValue?: string;
  name?: string;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  /** true = past dates only, opens on the year list; false = today or later. */
  birthDate?: boolean;
  id?: string;
}) {
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const chosen = parse(current);
  const today = startOfToday();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [right, setRight] = useState(false);
  const [view, setView] = useState<"days" | "months" | "years">("days");
  const [shown, setShown] = useState(() => chosen ?? (birthDate ? new Date(today.getFullYear() - 30, 0, 1) : today));
  const [focusDay, setFocusDay] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const year = shown.getFullYear(), month = shown.getMonth();
  const min = birthDate ? new Date(today.getFullYear() - 100, 0, 1) : today;
  const max = birthDate ? today : new Date(today.getFullYear() + 3, 11, 31);
  const allowed = (d: Date) => d >= min && d <= max;

  const close = (focus = true) => { setOpen(false); if (focus) trigger.current?.focus(); };
  const toggle = () => {
    if (open) return close();
    const box = trigger.current!.getBoundingClientRect();
    setUp(window.innerHeight - box.bottom < 390 && box.top > 390 + 80);
    setRight(box.left + 300 > document.documentElement.clientWidth && box.right > 290);
    if (chosen) setShown(chosen);
    setView(birthDate && !chosen ? "years" : "days");
    setFocusDay(null);
    setOpen(true);
  };
  const pick = (d: Date) => { const v = iso(d); setOwn(v); onChange?.(v); close(); };

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("focusin", away); document.removeEventListener("keydown", key); };
  }, [open]);

  // Opening moves the keyboard into the calendar; the year list starts at the shown year.
  useEffect(() => {
    if (!open) return;
    const el = grid.current;
    const target = (focusDay && el?.querySelector<HTMLElement>(`[data-day="${focusDay}"]`)) || el?.querySelector<HTMLElement>("[data-start]") || el?.querySelector<HTMLElement>("button:not(:disabled)");
    target?.focus({ preventScroll: true });
    if (view === "years" && target && el) el.scrollTop = target.offsetTop - el.offsetTop - 88;
  }, [open, view, focusDay]);

  const move = (e: React.KeyboardEvent, from: Date) => {
    const days = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 } as Record<string, number>)[e.key];
    if (!days) return;
    e.preventDefault();
    const to = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days);
    if (!allowed(to)) return;
    setShown(to);
    setFocusDay(iso(to));
  };

  const lead = (new Date(year, month, 1).getDay() + 6) % 7; // weeks start on Monday
  const cells = Array.from({ length: lead + new Date(year, month + 1, 0).getDate() }, (_, i) => (i < lead ? null : new Date(year, month, i - lead + 1)));
  const firstOk = cells.find((d) => d && allowed(d));
  const start = cells.find((d) => d && chosen && iso(d) === iso(chosen)) ?? cells.find((d) => d && iso(d) === iso(today)) ?? firstOk;
  const canPrev = view === "days" && new Date(year, month, 0) >= min;
  const canNext = view === "days" && new Date(year, month + 1, 1) <= max;
  const years = Array.from({ length: max.getFullYear() - min.getFullYear() + 1 }, (_, i) => (birthDate ? max.getFullYear() - i : min.getFullYear() + i));
  const cell = "flex items-center justify-center rounded-full t-small transition-colors disabled:opacity-30 disabled:cursor-not-allowed";
  const look = (on: boolean) => (on ? "bg-[#074240] text-white" : "text-[#151515] enabled:hover:bg-[#c3dbc5]");

  return (
    <div ref={root} className={`relative min-w-0 ${className || "w-full"}`}>
      <button
        ref={trigger} id={id} type="button" onClick={toggle}
        aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? panelId : undefined}
        aria-label={chosen ? `${ariaLabel}: ${chosen.getDate()} ${MONTHS[chosen.getMonth()]} ${chosen.getFullYear()}` : ariaLabel === placeholder ? ariaLabel : `${ariaLabel}: ${placeholder}`}
        className="field flex items-center justify-between gap-3 text-left"
      >
        <span className={`truncate ${chosen ? "" : "field-hint"}`}>
          {chosen ? `${chosen.getDate()} ${MONTHS[chosen.getMonth()].slice(0, 3)} ${chosen.getFullYear()}` : placeholder}
        </span>
        <CalendarDays size={18} className="shrink-0 text-[#074240]" aria-hidden="true" />
      </button>
      {name && <input type="hidden" name={name} value={current} />}

      {open && (
        <div id={panelId} role="dialog" aria-label={ariaLabel} className={`panel absolute z-40 w-full min-w-[272px] max-w-[340px] p-4 ${right ? "right-0" : "left-0"} ${up ? "bottom-full mb-2" : "top-full mt-2"}`}>
          <div className="flex items-center justify-between gap-2 pb-3">
            <button type="button" aria-label="Previous month" disabled={!canPrev} onClick={() => { setFocusDay(null); setShown(new Date(year, month - 1, 1)); }} className={`${cell} w-10 h-10 enabled:hover:bg-[#c3dbc5] ${view === "days" ? "" : "invisible"}`}><ChevronLeft size={20} /></button>
            <button type="button" onClick={() => setView(view === "years" ? "days" : "years")} className="t-h5 flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[#151515] hover:bg-[#c3dbc5] transition-colors" aria-label={`${MONTHS[month]} ${year}, change month or year`}>
              {view === "days" ? `${MONTHS[month]} ${year}` : view === "months" ? year : "Choose a year"}
              <ChevronDown size={16} className={`transition-transform duration-200 ${view === "days" ? "" : "rotate-180"}`} />
            </button>
            <button type="button" aria-label="Next month" disabled={!canNext} onClick={() => { setFocusDay(null); setShown(new Date(year, month + 1, 1)); }} className={`${cell} w-10 h-10 enabled:hover:bg-[#c3dbc5] ${view === "days" ? "" : "invisible"}`}><ChevronRight size={20} /></button>
          </div>

          <ScrollList listRef={grid} data-lenis-prevent className={view === "years" ? "" : "!max-h-none !overflow-visible !pr-0"}>
            {view === "days" && (
              <div className="grid grid-cols-7 gap-y-1 justify-items-center">
                {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} aria-hidden="true" className="t-note py-1 text-[#434a4a]">{d}</span>)}
                {cells.map((d, i) => d ? (
                  <button
                    key={iso(d)} type="button" data-day={iso(d)} disabled={!allowed(d)}
                    {...(d === start ? { "data-start": "" } : {})}
                    onClick={() => pick(d)} onKeyDown={(e) => move(e, d)}
                    aria-label={`${d.getDate()} ${MONTHS[month]} ${year}`} aria-pressed={!!chosen && iso(d) === iso(chosen)}
                    className={`${cell} w-9 h-9 ${look(!!chosen && iso(d) === iso(chosen))} ${iso(d) === iso(today) ? "ring-1 ring-inset ring-[#074240]" : ""}`}
                  >{d.getDate()}</button>
                ) : <span key={`x${i}`} />)}
              </div>
            )}
            {view === "months" && (
              <div className="grid grid-cols-3 gap-2">
                {MONTHS.map((m, i) => (
                  <button key={m} type="button" disabled={new Date(year, i + 1, 0) < min || new Date(year, i, 1) > max} onClick={() => { setFocusDay(null); setShown(new Date(year, i, 1)); setView("days"); }}
                    className={`${cell} h-11 ${look(!!chosen && chosen.getFullYear() === year && chosen.getMonth() === i)}`} aria-label={`${m} ${year}`}>{m.slice(0, 3)}</button>
                ))}
              </div>
            )}
            {view === "years" && (
              <div className="grid grid-cols-3 gap-2">
                {years.map((y) => (
                  <button key={y} type="button" {...(y === year ? { "data-start": "" } : {})} onClick={() => { setShown(new Date(y, birthDate ? 0 : Math.max(month, y === min.getFullYear() ? min.getMonth() : 0), 1)); setView("months"); }}
                    className={`${cell} h-11 ${look(y === chosen?.getFullYear())}`}>{y}</button>
                ))}
              </div>
            )}
          </ScrollList>

          {current && (
            <button type="button" onClick={() => { setOwn(""); onChange?.(""); close(); }} className="link t-small mt-3">Clear date</button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── TIME PICKER — half-hour steps, 6 am to 8 pm (the opening hours in SITE) ───
const TIMES = Array.from({ length: 29 }, (_, i) => {
  const h = 6 + Math.floor(i / 2), m = i % 2 ? "30" : "00";
  return { value: `${String(h).padStart(2, "0")}:${m}`, label: `${((h + 11) % 12) + 1}:${m} ${h < 12 ? "AM" : "PM"}` };
});
export function TimePicker({ value, onChange, name, placeholder = "Choose a time", className = "" }: {
  value?: string; onChange?: (v: string) => void; name?: string; placeholder?: string; className?: string;
}) {
  const [own, setOwn] = useState("");
  return (
    <SelectMenu
      value={value ?? own} onChange={(v) => { setOwn(v); onChange?.(v); }}
      options={TIMES} name={name} placeholder={placeholder} ariaLabel="Preferred time" className={className}
      icon={<Clock size={18} className="shrink-0 text-[#074240]" aria-hidden="true" />}
    />
  );
}

// ─── SHORT BOOKING BOX ─────────────────────────────────────────────────────────
// Everything typed here is carried into the application form (in memory, never in
// the web address), so nobody has to type it twice.
export function BookingBox({ full = false, button = "Book Now", buttonClass = "btn-sage" }: {
  /** true = also asks for e-mail and retreat, in two columns. */
  full?: boolean; button?: string; buttonClass?: string;
}) {
  const navigate = useNavigate();
  const { retreats } = useCms();
  const [f, setF] = useState({ name: "", mobile: "", email: "", retreat: "", date: "", time: "" });
  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));
  const input = (k: "name" | "mobile" | "email", label: string, type: string, auto: string) => (
    <CheckedField type={type} name={k} autoComplete={auto} aria-label={label} placeholder={label} value={f[k]} onChange={(e) => set(k)(e.target.value)} className="field" />
  );
  return (
    <form
      className="form-grid w-full"
      onSubmit={(e) => {
        e.preventDefault();
        const wishes = [f.retreat && `Retreat: ${f.retreat}`, f.date && `Preferred date: ${f.date}`, f.time && `Preferred time: ${f.time}`].filter(Boolean).join("\n");
        navigate("/application-form", { state: { typed: { name: f.name, mobile: f.mobile, email: f.email, message: wishes } } });
      }}
    >
      {input("name", "Your Name", "text", "name")}
      <div className={`form-grid ${full ? "form-2" : ""}`}>
        {input("mobile", "Your Phone", "tel", "tel")}
        {full && input("email", "Your Email", "email", "email")}
      </div>
      {full && (
        <SelectMenu value={f.retreat} onChange={set("retreat")} placeholder="Choose a Retreat" options={(retreats ?? []).map((r) => ({ label: r.name, value: r.name })).concat(retreats ? [] : [{ label: "Meditation & Yoga Retreat", value: "Meditation & Yoga Retreat" }])} />
      )}
      <div className={`form-grid ${full ? "form-2" : ""}`}>
        <DatePicker value={f.date} onChange={set("date")} placeholder="Preferred date" ariaLabel="Preferred date" />
        <TimePicker value={f.time} onChange={set("time")} placeholder="Preferred time" />
      </div>
      <button type="submit" className={`btn ${buttonClass} w-full`}>{button}</button>
    </form>
  );
}

// ─── TEACHER CARD — home, about and teachers pages ─────────────────────────────
/** `compact` = the smaller version inside a course page. `to` = another address than the teacher's own page. `tag` = a small label on the photo of the large card. */
export function TeacherCard({ name, title, photo, slug, compact = false, to = `/teachers/${slug}`, tag }: { name: string; title: string; photo: string; slug: string; compact?: boolean; to?: string; tag?: string }) {
  if (compact) return (
    <Link to={to} className="card group flex h-full items-center gap-4 !p-4 sm:flex-col sm:items-stretch sm:!p-5">
      <div className="aspect-square w-24 shrink-0 overflow-hidden rounded-[20px] sm:w-full">
        <img {...fitCrop(photo, 1, ["(min-width: 640px)", "min(30vw, 300px)", "min(30vw, 300px)"], ["", "96px", "96px"])} alt={name} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="t-h4 text-[#151515]">{name}</h3>
        <p className="t-small text-[#074240]">{title}</p>
        <span className="mt-auto pt-1"><ArrowText>Open Profile</ArrowText></span>
      </div>
    </Link>
  );
  return (
    <Link to={to} className="card group flex h-full flex-col gap-5">
      <div>
        <h3 className="t-h3 text-[#151515]">{name}</h3>
        <p className="t-small text-[#074240]">{title}</p>
      </div>
      <div className="relative mt-auto aspect-square w-full overflow-hidden rounded-[20px_clamp(60px,9vw,120px)_20px_20px]">
        {tag && <span className="tag tag-photo absolute bottom-3 left-3 z-10">{tag}</span>}
        <img {...fitCrop(photo, 1, ["(min-width: 1024px)", "min(33vw, 460px)", "min(33vw, 460px)"], ["(min-width: 640px)", "50vw", "50vw"], ["", "94vw", "94vw"])} alt={name} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
      </div>
      <span className="btn btn-outline self-start !px-4 lg:!px-6 group-hover:bg-[#151515] group-hover:text-white">Open Profile <ArrowUpRight size={18} aria-hidden="true" /></span>
    </Link>
  );
}

/** "Read More →" style text link with the small diagonal arrow. */
export function ArrowText({ children }: { children: React.ReactNode }) {
  return <span className="t-small inline-flex items-center gap-1.5 text-[#151515] group-hover:text-[#074240] transition-colors">{children} <ArrowUpRight size={18} aria-hidden="true" /></span>;
}

// ─── ARTICLE CARD — blog page, related posts, teacher profiles ─────────────────
/** `first`: the card at the top of the page; its photo loads before everything else. */
export function ArticleCard({ to, title, category, image, level = 3, first }: { to: string; title: string; category: string; image: string; level?: 2 | 3; first?: boolean }) {
  const Title = level === 2 ? "h2" : "h3";
  return (
    <Link to={to} className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img {...fitCrop(image, 1.6, ["(min-width: 1024px)", "min(36vw, 510px)", "min(23vw, 320px)"], ["(min-width: 640px)", "50vw", "31vw"], ["", "94vw", "59vw"])} alt="" {...(first ? LCP : {})} loading={first ? "eager" : "lazy"} decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="tag tag-photo absolute bottom-3 left-5 lg:left-6">{category}</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 lg:p-6">
        <Title className="t-h3 text-[#151515]">{title}</Title>
        <span className="mt-auto"><ArrowText>Read More</ArrowText></span>
      </div>
    </Link>
  );
}
