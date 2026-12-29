import { useState, useEffect, useRef, memo } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Facebook, Twitter, Instagram, Menu, Search, X, Youtube } from "lucide-react";
import { SITE, submitForm, fieldProblem, FieldNote, isFirstInvalid, isRealProfile } from "./SiteExtras";
import { getLenis } from "./SmoothScroll";
import { useCms } from "../cms/useCms";
import { STAR_PATHS } from "./iconPaths";

import imgFooterBg from "../../assets/site/texture-soft.webp";
import logo from "../../assets/site/logo-wide.svg";

// ─── SHARED UI ──────────────────────────────────────────────────────────────

// Lotus: the small sign in front of section labels.
export function LotusIcon({ size = 20, color = "#074240" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" className="shrink-0">
      <path d="M12 3.2c2.5 3.1 3.6 6.2 3.3 9.2-.2 2.3-1.3 4.4-3.3 6.3-2-1.9-3.1-4-3.3-6.3-.3-3 .8-6.1 3.3-9.2Z" />
      <path d="M5.3 6.7c1 .3 1.9.7 2.7 1.2-.7 3.7.1 7 2.4 10-3.5-1.9-5.5-5.7-5.1-11.2ZM18.7 6.7c-1 .3-1.9.7-2.7 1.2.7 3.7-.1 7-2.4 10 3.5-1.9 5.5-5.7 5.1-11.2Z" />
      <path d="M1.5 12.3c.9-.2 1.7-.2 2.5-.1.9 3.3 2.9 5.5 6 6.9-4.3.6-7.3-1.9-8.5-6.8ZM22.5 12.3c-.9-.2-1.7-.2-2.5-.1-.9 3.3-2.9 5.5-6 6.9 4.3.6 7.3-1.9 8.5-6.8Z" />
    </svg>
  );
}

export function SectionBadge({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2">
      <LotusIcon />
      <span className="t-eyebrow text-[#151515]">{text}</span>
    </div>
  );
}

export function StarRating() {
  return (
    <svg width="132" height="24" viewBox="0 0 132 24" fill="none" className="shrink-0">
      {STAR_PATHS.map((d) => <path key={d} d={d} fill="#C3DBC5" />)}
    </svg>
  );
}

/** White pill with the arrow in a pink circle. */
export function ArrowCircleButton({ label, to }: { label: string; to: string }) {
  return (
    <Link to={to} className="btn btn-white">
      {label}
      <i aria-hidden="true"><ArrowRight size={18} /></i>
    </Link>
  );
}

/** Sage button — the normal button of the site. */
export function GreenButton({ label, to }: { label: string; to: string }) {
  return <Link to={to} className="btn btn-sage">{label}</Link>;
}

/** Outline button with a small diagonal arrow. */
export function OutlinedButton({ label, to }: { label: string; to: string }) {
  return <Link to={to} className="btn btn-outline">{label} <ArrowUpRight size={18} aria-hidden="true" /></Link>;
}

// ─── SELECT MENU ──────────────────────────────────────────────────────────────
// A custom dropdown that matches the navbar dropdown styling (white rounded
// panel, soft shadow, teal hover/selected state). Use it in place of a native
// <select> anywhere in a form.
//
//   <SelectMenu
//     value={value}
//     onChange={setValue}
//     placeholder="Choose an option…"
//     options={[{ label: "One", value: "one" }, …]}
//     required            // (optional) preserves HTML form validation
//     name="course"       // (optional) name for the hidden form field
//   />
export interface SelectOption {
  label: string;
  value: string;
}

// ─── LIST WITH A SCROLL BAR THAT STAYS VISIBLE ───────────────────────────────
// Phones and tablets hide the browser's own bar until you scroll, so a long list looks
// finished when it isn't. This bar is always there when there is more to see, and can be dragged.
export function ScrollList({ listRef, className = "", children, ...rest }: React.HTMLAttributes<HTMLDivElement> & { listRef: { readonly current: HTMLDivElement | null } }) {
  const track = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const update = () => {
    const el = listRef.current, bar = track.current;
    if (!el || !bar) return;
    const more = el.scrollHeight - el.clientHeight;
    bar.style.visibility = more > 2 ? "visible" : "hidden";
    fade.current!.style.opacity = more - el.scrollTop > 4 ? "1" : "0";
    const size = Math.max(36, (bar.clientHeight * el.clientHeight) / el.scrollHeight);
    const thumb = bar.firstElementChild as HTMLElement;
    thumb.style.height = `${size}px`;
    thumb.style.transform = `translateY(${more > 0 ? (el.scrollTop / more) * (bar.clientHeight - size) : 0}px)`;
  };
  useEffect(() => { update(); });
  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = listRef.current!, box = track.current!.getBoundingClientRect();
    el.scrollTop = ((e.clientY - box.top) / box.height) * el.scrollHeight - el.clientHeight / 2;
  };
  return (
    <div className="relative">
      <div {...rest} ref={listRef} onScroll={update} className={`no-scrollbar max-h-[264px] overflow-y-auto overscroll-contain pr-5 ${className}`}>{children}</div>
      <div ref={fade} aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-5 h-9 bg-gradient-to-t from-white to-transparent transition-opacity" />
      <div
        aria-hidden="true" className="absolute inset-y-1 right-0 w-4 cursor-pointer touch-none"
        onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); drag(e); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e); }}
      >
        <div ref={track} className="mx-auto h-full w-1.5 rounded-full bg-[#c3dbc5]/60"><div className="w-full rounded-full bg-[#074240]" /></div>
      </div>
    </div>
  );
}

export function SelectMenu({
  value, onChange, options, placeholder = "Select an option", className = "", required = false, name, ariaLabel, icon, id,
}: {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  required?: boolean;
  name?: string;
  ariaLabel?: string;
  icon?: React.ReactNode;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const [missing, setMissing] = useState(false); // "please choose one" shown after sending
  const [up, setUp] = useState(false);
  const [right, setRight] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  const toggle = () => {
    const box = triggerRef.current!.getBoundingClientRect();
    setUp(window.innerHeight - box.bottom < 300 && box.top > 380); // opens upwards near the bottom of the screen
    setRight(box.left + 280 > document.documentElement.clientWidth && box.right > 270);
    setOpen((o) => !o);
  };
  const close = () => { setOpen(false); triggerRef.current?.focus(); };

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!rootRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", away);
    document.addEventListener("focusin", away);
    // Start on the chosen option, or the first one.
    const list = listRef.current;
    const start = list?.querySelector<HTMLElement>('[aria-selected="true"]') ?? list?.querySelector<HTMLElement>("button");
    start?.focus({ preventScroll: true });
    if (list && start) list.scrollTop = start.offsetTop - 90;
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("focusin", away); };
  }, [open]);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); return close(); }
    const items = [...(listRef.current?.querySelectorAll<HTMLElement>("button") ?? [])];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const to = ({ ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 } as Record<string, number>)[e.key];
    if (to === undefined) return;
    e.preventDefault();
    items[Math.max(0, Math.min(items.length - 1, to))]?.focus();
  };

  return (
    <div ref={rootRef} className={`relative min-w-0 ${className || "w-full"}`}>
      <button
        ref={triggerRef} id={id} type="button" onClick={toggle}
        aria-haspopup="listbox" aria-expanded={open} aria-invalid={(missing && !value) || undefined}
        aria-label={ariaLabel && ariaLabel !== placeholder ? `${ariaLabel}: ${selected?.label ?? placeholder}` : selected ? `${placeholder}: ${selected.label}` : placeholder}
        className="field flex items-center justify-between gap-3 text-left"
      >
        <span className={`truncate ${selected ? "" : "field-hint"}`}>{selected ? selected.label : placeholder}</span>
        {icon ?? <ChevronDown size={18} aria-hidden="true" className={`shrink-0 text-[#074240] transition-transform duration-200 ${open ? "rotate-180" : ""}`} />}
      </button>

      {open && (
        <div className={`panel absolute z-40 w-full min-w-[250px] overflow-hidden p-2 ${right ? "right-0" : "left-0"} ${up ? "bottom-full mb-2" : "top-full mt-2"}`}>
          <ScrollList listRef={listRef} role="listbox" aria-label={ariaLabel ?? placeholder} data-lenis-prevent onKeyDown={onListKey} className="relative flex flex-col gap-0.5">
            {options.map((opt) => {
              const isSel = opt.value === value;
              return (
                <button
                  key={opt.value} type="button" role="option" aria-selected={isSel}
                  onClick={() => { onChange(opt.value); close(); }}
                  className={`flex items-center justify-between gap-3 text-left rounded-[14px] px-4 py-2.5 t-small transition-colors focus-visible:outline-none focus-visible:bg-[#c3dbc5]/60 ${isSel ? "bg-[#c3dbc5]/40 text-[#074240]" : "text-[#151515] hover:bg-[#f8f3ed]"}`}
                >
                  {opt.label}
                  {isSel && <Check size={16} aria-hidden="true" className="shrink-0 text-[#074240]" />}
                </button>
              );
            })}
          </ScrollList>
        </div>
      )}

      {/* Hidden mirror keeps native form validation working when `required`. It is
          kept focusable (not display:none) so the browser can show its bubble. */}
      {(required || name) && (
        <input
          tabIndex={-1} aria-hidden="true" required={required} name={name} value={value} onChange={() => {}}
          onInvalid={(e) => { e.preventDefault(); setMissing(true); if (isFirstInvalid(e.currentTarget)) triggerRef.current?.focus(); }}
          className="absolute left-1/2 top-10 w-px h-px opacity-0 pointer-events-none"
        />
      )}
      {missing && !value && !open && <FieldNote>Please choose one.</FieldNote>}
    </div>
  );
}

// Self-contained variant that manages its own state — handy for simple forms
// where the value doesn't need to be lifted up.
export function FormSelect({
  defaultValue = "",
  ...rest
}: Omit<React.ComponentProps<typeof SelectMenu>, "value" | "onChange"> & { defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue);
  return <SelectMenu {...rest} value={value} onChange={setValue} />;
}

// ─── FOOTER NEWSLETTER (sends via submitForm → Web3Forms) ────────────────────
function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const wrong = fieldProblem("email", email, true);
    setProblem(wrong || "Something went wrong. Please try again.");
    if (wrong) { setState("error"); return; }
    setState("loading");
    const res = await submitForm("Newsletter signup", { email });
    setState(res.ok ? "done" : "error");
    if (res.ok) setEmail("");
  };
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2 bg-white border border-[#e8e0d8] rounded-full pl-5 pr-1 py-1 focus-within:border-[#074240] transition-colors w-full sm:w-[320px] lg:w-[400px]">
        <label htmlFor="footer-newsletter" className="sr-only">Email address</label>
        <input
          id="footer-newsletter"
          type="email"
          name="email"
          autoComplete="email"
          required aria-invalid={state === "error" || undefined}
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (state !== "loading") setState("idle"); }}
          placeholder="Your email..."
          className="t-small flex-1 min-w-0 bg-transparent text-[#434a4a] outline-none"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          aria-label="Subscribe to newsletter"
          className="icon-btn !w-11 !h-11 !bg-[#c3dbc5] hover:!bg-[#a8d0ac] disabled:opacity-60"
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <p aria-live="polite" className="t-note min-h-[18px] text-[#434a4a]">
        {state === "done" && "Thank you — you're subscribed."}
        {state === "error" && <span className="text-[#96281b]">{problem}</span>}
      </p>
    </form>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

// Static data hoisted to module level — never recreated on re-render
const NAV_LINKS = [
  { label: "Home",               to: "/",        hasDropdown: false, pages: ["/"] },
  { label: "Retreats & Programs", to: "#",       hasDropdown: true,  pages: ["/retreats", "/programs", "/fees-and-registration"] },
  { label: "Our School",         to: "#",        hasDropdown: true,  pages: ["/about", "/teachers", "/blog"] },
  { label: "Contact Us",         to: "/contact", hasDropdown: false, pages: ["/contact"] },
];

const SCHOOL_DROPDOWN = [
  { label: "About Us",            to: "/about"    },
  { label: "Our Teachers",        to: "/teachers" },
  { label: "Blog & Journal",      to: "/blog"     },
] as const;

// Built-in retreats for the wide menu panel, used only when Sanity does not answer.
const RETREATS_PANEL = [
  { name: "7 Days Meditation & Yoga Retreat",  slug: "7-days-meditation-and-yoga-retreat",  location: "Rishikesh, India" },
  { name: "15 Days Meditation & Yoga Retreat", slug: "15-days-meditation-and-yoga-retreat", location: "Rishikesh, India" },
  { name: "Roots of Stillness", slug: "roots-of-stillness", location: "Tuscany, Italy" },
  { name: "Sacred Flow",        slug: "sacred-flow",        location: "Bali, Indonesia" },
  { name: "Awaken in the Wild", slug: "awaken-in-the-wild", location: "Costa Rica" },
  { name: "Paths of Awakening", slug: "paths-of-awakening", location: "Costa Rica" },
  { name: "Winter of Presence", slug: "winter-of-presence", location: "Lapland, Finland" },
  { name: "The Inner Horizon",  slug: "the-inner-horizon",  location: "Sedona, USA" },
];

const PROGRAMS_DROPDOWN = [
  { label: "Yoga Course for Beginners",              to: "/programs/yoga-course-for-beginners"              },
  { label: "200 Hrs Hatha Yoga Teacher Training",    to: "/programs/200-hrs-hatha-yoga-teacher-training"    },
  { label: "200 Hrs Vinyasa Yoga Teacher Training",  to: "/programs/200-hrs-vinyasa-yoga-teacher-training"  },
  { label: "200 Hrs Kundalini Yoga Teacher Training", to: "/programs/200-hrs-kundalini-yoga-teacher-training" },
] as const;

// Maps a nav label to the dropdown items it should show
const DROPDOWN_ITEMS: Record<string, ReadonlyArray<{ label: string; to: string }>> = {
  "Our School": SCHOOL_DROPDOWN,
};

/** Everything in "Retreats & Programs", for the wide panel and the phone menu. New items from Sanity land in the right group by their location. */
function useOffers() {
  const cms = useCms();
  const retreats = (cms.retreats ?? RETREATS_PANEL).map((r) => ({ to: `/retreats/${r.slug}`, label: r.name.replace(/ Retreat$/, ""), place: r.location }));
  const programs = cms.programs ? cms.programs.map((p) => ({ label: p.title, to: `/programs/${p.slug}` })) : PROGRAMS_DROPDOWN;
  const local = (r: { place: string }) => r.place.startsWith("Rishikesh");
  return {
    local: retreats.filter(local),
    world: retreats.filter((r) => !local(r)),
    programs: programs.map((p) => ({ to: p.to, label: p.label.replace(/ Yoga Teacher Training$/i, ""), note: /teacher training/i.test(p.label) ? "Teacher training" : undefined })),
  };
}

/** "Retreats & Programs" on phones and tablets: three short lists under each other. */
function PhoneOffers({ onPick }: { onPick: () => void }) {
  const { pathname } = useLocation();
  const { local, world, programs } = useOffers();
  const group = (title: string, items: { to: string; label: string }[], all?: { to: string; label: string }) => (
    <div>
      <p className="t-h5 pb-1 text-[#074240]">{title}</p>
      <ul>
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} onClick={onPick} aria-current={pathname === i.to ? "page" : undefined}
              className={`t-body flex min-h-11 items-center border-l-2 py-1.5 pl-4 ${pathname === i.to ? "border-[#074240] text-[#074240]" : "border-[#c3dbc5] text-[#151515]"}`}>
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
      {all && <Link to={all.to} onClick={onPick} className="t-body flex min-h-11 items-center gap-1.5 pl-[18px] text-[#074240]"><span className="link">{all.label}</span><ArrowRight size={16} aria-hidden="true" /></Link>}
    </div>
  );
  return (
    <div className="flex min-h-0 flex-col gap-4 overflow-hidden">
      {group("Retreats in Rishikesh", local)}
      {group("Retreats around the world", world.map((r) => ({ to: r.to, label: `${r.label}, ${r.place.split(",")[0]}` })), { to: "/retreats", label: "See all retreats" })}
      {group("Programs", programs, { to: "/programs", label: "See all programs" })}
      <Link to="/fees-and-registration" onClick={onPick} className="t-body mb-4 flex min-h-12 items-center justify-between rounded-[12px] bg-white px-4 text-[#074240]"><span className="link">Compare all fees</span><ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
  );
}

/** Wide menu panel "Retreats & Programs" on computers. */
function OfferPanel({ onPick }: { onPick: () => void }) {
  const { pathname } = useLocation();
  const { local, world, programs } = useOffers();
  const title = "t-h5 px-3 pb-1.5 text-[#074240]";
  const item = (to: string, label: string, note?: string) => (
    <Link key={to} to={to} onClick={onPick} aria-current={pathname === to ? "page" : undefined}
      className={`flex flex-col rounded-[12px] px-3 py-2 transition-colors ${pathname === to ? "bg-[#c3dbc5]/40 text-[#074240]" : "text-[#151515] hover:bg-[#f8f3ed] hover:text-[#074240]"}`}>
      <span className="t-small">{label}</span>
      {note && <span className="t-note text-[#434a4a]">{note}</span>}
    </Link>
  );
  const all = (to: string, label: string) => (
    <Link to={to} onClick={onPick} className="t-small mt-1 flex min-h-11 items-center gap-1.5 px-3 text-[#074240]"><span className="link">{label}</span><ArrowRight size={16} aria-hidden="true" /></Link>
  );
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)_minmax(0,1fr)] gap-4 p-5 xl:gap-5 xl:p-7">
        <div>
          <p className={title}>Retreats in Rishikesh</p>
          {local.map((r) => item(r.to, r.label))}
        </div>
        <div className="border-x border-[#e8e0d8] px-4 xl:px-5">
          <p className={title}>Retreats around the world</p>
          <div className="grid grid-cols-2">{world.map((r) => item(r.to, r.label, r.place))}</div>
          {all("/retreats", "See all retreats")}
        </div>
        <div>
          <p className={title}>Programs</p>
          {programs.map((p) => item(p.to, p.label, p.note))}
          {all("/programs", "See all programs")}
        </div>
      </div>
      <div className="flex items-center justify-between gap-6 border-t border-[#e8e0d8] bg-[#f8f3ed] px-8 py-1.5 xl:px-10">
        <p className="t-small text-[#434a4a]">Not sure which one suits you?</p>
        <Link to="/fees-and-registration" onClick={onPick} className="t-small flex min-h-11 items-center gap-1.5 text-[#074240]"><span className="link">Compare all fees</span><ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </>
  );
}

export function Navbar() {
  const { programs, retreats, teachers, posts } = useCms();
  // Site search: every word typed must appear in the page name or its kind.
  const searchable = [
    ...(programs ? programs.map((p) => ({ label: p.title, to: `/programs/${p.slug}`, kind: "Program" })) : PROGRAMS_DROPDOWN.map((p) => ({ ...p, kind: "Program" }))),
    ...(retreats ? retreats.map((r) => ({ label: r.name, to: `/retreats/${r.slug}`, kind: `Retreat · ${r.location}` })) : SITEMAP_RETREATS.map((r) => ({ ...r, kind: "Retreat" }))),
    ...(teachers ?? []).filter((t) => t.listed).map((t) => ({ label: t.name, to: `/teachers/${t.slug}`, kind: `Teacher · ${t.title}` })),
    ...(posts ?? []).map((p) => ({ label: p.title, to: `/blog/${p.slug}`, kind: "Journal" })),
    { label: "Home", to: "/", kind: "Page" }, { label: "Retreats", to: "/retreats", kind: "Page" }, { label: "Programs", to: "/programs", kind: "Page" },
    { label: "Fees & Registration", to: "/fees-and-registration", kind: "Page" }, { label: "Contact Us", to: "/contact", kind: "Page · phone email address" }, { label: "Application Form", to: "/application-form", kind: "Page · book apply" },
    ...SCHOOL_DROPDOWN.map((p) => ({ ...p, kind: "Page" })),
  ];
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
  const { pathname } = useLocation();
  const dropdownAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const locked = open || searchOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    // Smooth-scroll engine ignores body overflow — pause it explicitly while an overlay is open.
    const lenis = getLenis();
    if (lenis) { if (locked) lenis.stop(); else lenis.start(); }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, searchOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownAreaRef.current && !dropdownAreaRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    if (openDropdown) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [openDropdown]);

  const searchWords = searchText.toLowerCase().split(/\s+/).filter(Boolean);
  const searchHits = searchWords.length ? searchable.filter((s) => searchWords.every((q) => `${s.label} ${s.kind}`.toLowerCase().includes(q))).slice(0, 7) : [];
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  useLayer(searchOpen, searchRef, () => setSearchOpen(false));
  useLayer(open, menuRef, () => setOpen(false));
  // Any page change closes the menu; so does turning a tablet to the wide layout.
  useEffect(() => { setOpen(false); setOpenDropdown(null); setMobileExpandedItem(null); }, [pathname]);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const shut = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener("change", shut);
    return () => wide.removeEventListener("change", shut);
  }, []);
  const goTo = (to: string) => { setSearchOpen(false); setSearchText(""); navigate(to); };

  const isCurrent = (pages: string[]) => pages.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));

  return (
    <>
      {/* ── Search Overlay — always in DOM, toggled via CSS for instant open/close ── */}
      <div
        ref={searchRef} role="dialog" aria-modal="true" aria-label="Search"
        className={`fixed inset-0 z-[100] bg-[#c3dbc5] flex items-start sm:items-center justify-center pt-20 sm:pt-0 overflow-y-auto transition-[opacity,visibility] duration-200 ${
          searchOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none invisible"
        }`}
        aria-hidden={!searchOpen}
      >
        {/* Close button */}
        <button
          onClick={() => setSearchOpen(false)}
          aria-label="Close search"
          className="absolute top-5 right-5 grid h-11 w-11 place-items-center text-[#074240] hover:opacity-70 transition-opacity"
        >
          <X size={28} aria-hidden="true" />
        </button>

        {/* Search input row */}
        <div className="w-full max-w-[800px] px-6 sm:px-8">
          <form role="search" onSubmit={(e) => { e.preventDefault(); if (searchHits[0]) goTo(searchHits[0].to); }} className="flex items-center justify-between border-b border-[#074240] py-6 sm:py-8 gap-4">
            <input
              ref={searchInputRef}
              type="search"
              aria-label="Search the website"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search..."
              className="flex-1 bg-transparent font-['Marcellus',serif] text-[#074240] text-[28px] sm:text-[40px] lg:text-[52px] tracking-[-2px] outline-none placeholder:text-[#074240]/80 min-w-0"
            />
            <button type="submit" aria-label="Search" className="shrink-0 text-[#074240] hover:opacity-70 transition-opacity">
              <Search size={34} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </form>
          <div aria-live="polite" className="min-h-[260px] pt-4">
            {searchHits.map((s) => (
              <button key={s.to + s.label} type="button" onClick={() => goTo(s.to)} className="w-full flex items-baseline justify-between gap-4 text-left py-3 px-2 rounded-[10px] hover:bg-white/50 transition-colors">
                <span className="font-['Marcellus',serif] text-[#074240] text-[17px] sm:text-[20px]">{s.label}</span>
                <span className="font-['Lato',sans-serif] text-[#074240]/75 text-[12px] sm:text-[13px] text-right shrink-0 max-w-[45%]">{s.kind.split(" · ")[0]}</span>
              </button>
            ))}
            {searchWords.length > 0 && !searchHits.length && (
              <p className="font-['Lato',sans-serif] text-[#074240] text-[16px] px-2 py-3">Nothing found. Try “hatha”, “retreat” or a teacher’s name.</p>
            )}
          </div>
        </div>
      </div>

      {/* ── Main Header ──────────────────────────────────────────── */}
      <header className="w-full sticky top-0 z-50 bg-[#f8f3ed]/95 backdrop-blur-sm border-b border-[#e8e0d8]">
        <div className="max-w-[1520px] mx-auto px-[clamp(1rem,0.4rem+2.6vw,2.5rem)] flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img decoding="async"
              src={logo} width={478} height={96}
              alt="Shiva Yoga Niketan"
              className="h-10 lg:h-11 xl:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav ref={dropdownAreaRef} aria-label="Main" className="hidden lg:flex items-center gap-6 xl:gap-10">
            {NAV_LINKS.map((link) => {
              const active = isCurrent(link.pages);
              const dropOpen = openDropdown === link.label;
              const wide = link.label === "Retreats & Programs";
              return (
                <div
                  key={link.label}
                  className={wide ? "" : "relative"} // the wide panel is placed under the whole header
                  onMouseEnter={() => link.hasDropdown && setOpenDropdown(link.label)}
                  onMouseLeave={() => link.hasDropdown && setOpenDropdown(null)}
                  onFocus={() => link.hasDropdown && setOpenDropdown(link.label)}
                  onBlur={(e) => { if (link.hasDropdown && !e.currentTarget.contains(e.relatedTarget)) setOpenDropdown(null); }}
                  onKeyDown={(e) => { if (e.key === "Escape") setOpenDropdown(null); }}
                >
                  {link.to === "#" ? (
                    <button type="button" aria-expanded={dropOpen} onClick={() => setOpenDropdown(link.label)} className="group flex min-h-11 items-center gap-1.5 cursor-pointer">
                      {navLabel(link.label, active || dropOpen, true, dropOpen)}
                    </button>
                  ) : (
                    <Link to={link.to} aria-current={active ? "page" : undefined} {...(link.hasDropdown ? { "aria-expanded": dropOpen } : {})} onClick={() => setOpenDropdown(null)} className="group flex min-h-11 items-center gap-1.5">
                      {navLabel(link.label, active || dropOpen, link.hasDropdown, dropOpen)}
                    </Link>
                  )}

                  {/* Dropdown panel — outer div uses pt-3 (padding, NOT margin) so the
                      hover zone is seamless from trigger to panel; no gap for mouse to escape.
                      When closed it MUST be pointer-events-none, otherwise the invisible
                      panel box below the link keeps capturing hover and re-opens the menu. */}
                  {link.hasDropdown && (wide ? (
                    // Starts right under the menu word (62 px of the 80 px header), so the mouse never leaves the menu on its way down.
                    <div className={`absolute left-1/2 top-[62px] z-50 w-[min(1100px,calc(100vw-2rem))] -translate-x-1/2 pt-[26px] ${dropOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
                      <div className={`panel overflow-hidden origin-top transition-all duration-200 ${dropOpen ? "visible opacity-100 scale-y-100" : "invisible opacity-0 scale-y-95"}`}>
                        <OfferPanel onPick={() => setOpenDropdown(null)} />
                      </div>
                    </div>
                  ) : (
                    <div className={`absolute top-full left-0 z-50 pt-3 ${dropOpen ? "pointer-events-auto" : "pointer-events-none"} w-[240px]`}>
                      <div className={`panel flex flex-col p-3 origin-top transition-all duration-200 ${dropOpen ? "visible opacity-100 scale-y-100" : "invisible opacity-0 scale-y-95"}`}>
                        {(DROPDOWN_ITEMS[link.label] ?? []).map((item) => (
                          <Link
                            key={item.to} to={item.to} onClick={() => setOpenDropdown(null)} aria-current={pathname === item.to ? "page" : undefined}
                            className={`t-small rounded-[14px] px-4 py-2.5 transition-colors ${pathname === item.to ? "bg-[#c3dbc5]/40 text-[#074240]" : "text-[#151515] hover:bg-[#f8f3ed] hover:text-[#074240]"}`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </nav>

          {/* Desktop right: search + CTA */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            <button
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
              className="grid h-11 w-11 place-items-center text-[#151515] hover:text-[#074240] transition-colors"
            >
              <Search size={22} aria-hidden="true" />
            </button>
            {/* Book Now CTA — opens the application form */}
            <Link
              to="/application-form"
              className="btn btn-white shrink-0"
              aria-label="Book Now"
            >
              Book Now
              <i aria-hidden="true" className="!bg-[#c3dbc5]"><ArrowRight size={18} /></i>
            </Link>
          </div>

          {/* Mobile/Tablet hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="lg:hidden -mr-2.5 grid h-11 w-11 place-items-center cursor-pointer text-[#151515]"
          >
            <Menu size={28} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* ── Phone / tablet menu — fills the whole screen ── */}
      <div
        ref={menuRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
        className={`lg:hidden fixed inset-0 z-[70] flex h-dvh flex-col bg-[#f8f3ed] transition-[opacity,visibility] duration-200 ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        {/* Same height and place as the page header, so the logo and the cross don't jump */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#e8e0d8] px-[clamp(1rem,0.4rem+2.6vw,2.5rem)]">
          <Link to="/" onClick={() => setOpen(false)}>
            <img src={logo} width={478} height={96} alt="Shiva Yoga Niketan — home" decoding="async" className="h-10 w-auto object-contain" />
          </Link>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2.5 grid h-11 w-11 place-items-center text-[#151515]">
            <X size={28} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" data-lenis-prevent className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-[clamp(1rem,0.4rem+2.6vw,2.5rem)] py-3">
          <ul className="mx-auto max-w-[640px]">
            {NAV_LINKS.map((link) => {
              const items = link.hasDropdown ? DROPDOWN_ITEMS[link.label] ?? [] : [];
              const expanded = mobileExpandedItem === link.label;
              const active = isCurrent(link.pages);
              const wide = link.label === "Retreats & Programs";
              const panelId = `menu-${link.label.replace(/\W+/g, "-")}`;
              const big = `t-h2 flex min-h-[60px] flex-1 items-center ${active || expanded ? "text-[#074240]" : "text-[#151515]"}`;
              const toggle = () => setMobileExpandedItem(expanded ? null : link.label);
              const arrow = <ChevronDown size={26} aria-hidden="true" className={`shrink-0 text-[#074240] transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />;
              return (
                <li key={link.label} className="border-b border-[#e8e0d8] last:border-0">
                  {link.to === "#" ? (
                    <button type="button" onClick={toggle} aria-expanded={expanded} aria-controls={panelId} className="flex w-full items-center text-left">
                      <span className={big}>{link.label}</span>
                      <span className="-mr-2.5 grid h-[60px] w-12 place-items-center">{arrow}</span>
                    </button>
                  ) : (
                    <div className="flex items-center">
                      <Link to={link.to} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={big}>{link.label}</Link>
                      {link.hasDropdown && (
                        <button type="button" onClick={toggle} aria-expanded={expanded} aria-controls={panelId} aria-label={`Show all ${link.label.toLowerCase()}`} className="-mr-2.5 grid h-[60px] w-12 place-items-center">{arrow}</button>
                      )}
                    </div>
                  )}
                  {link.hasDropdown && (
                    // Opens to its real height, so a longer list from Sanity is never cut off.
                    <div id={panelId} className={`grid transition-[grid-template-rows,visibility] duration-300 ${expanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                      {wide ? <PhoneOffers onPick={() => setOpen(false)} /> : <ul className="min-h-0 overflow-hidden">
                        {items.map((item) => (
                          <li key={item.to} className="last:pb-4">
                            <Link to={item.to} onClick={() => setOpen(false)} aria-current={pathname === item.to ? "page" : undefined}
                              className={`t-body flex min-h-11 items-center border-l-2 py-1.5 pl-4 ${pathname === item.to ? "border-[#074240] text-[#074240]" : "border-[#c3dbc5] text-[#151515]"}`}>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-[#e8e0d8] px-[clamp(1rem,0.4rem+2.6vw,2.5rem)] pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto grid max-w-[640px] grid-cols-2 gap-3">
            <button type="button" onClick={() => { setOpen(false); setSearchOpen(true); }} className="btn btn-outline"><Search size={18} aria-hidden="true" /> Search</button>
            <Link to="/application-form" onClick={() => setOpen(false)} className="btn btn-teal">Book Now</Link>
          </div>
        </div>
      </div>
    </>
  );
}

/** Text of a menu entry on desktop, with the small arrow when it has a list. */
function navLabel(label: string, on: boolean, hasList: boolean, listOpen: boolean) {
  return (
    <>
      <span className={`accent whitespace-nowrap text-[16px] xl:text-[18px] border-b transition-colors ${on ? "border-[#074240]" : "border-transparent !text-[#151515] group-hover:!text-[#074240]"}`}>{label}</span>
      {hasList && <ChevronDown size={16} aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${listOpen ? "rotate-180" : ""}`} />}
    </>
  );
}

/** Keyboard stays inside an open full-screen layer; Esc closes it; focus returns to the button that opened it. */
function useLayer(open: boolean, ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const items = () => [...(ref.current?.querySelectorAll<HTMLElement>("a[href], button, input") ?? [])].filter((e) => getComputedStyle(e).visibility !== "hidden");
    const first = window.setTimeout(() => (ref.current?.querySelector<HTMLElement>("input") ?? items()[1])?.focus({ preventScroll: true }), 60); // once the layer is visible
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close.current();
      if (e.key !== "Tab") return;
      const list = items(), at = list.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey ? at <= 0 : at === list.length - 1) { e.preventDefault(); list[e.shiftKey ? list.length - 1 : 0]?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(first); document.removeEventListener("keydown", onKey); if (opener?.isConnected) opener.focus({ preventScroll: true }); };
  }, [open, ref]);
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

// ── Static sitemap data — hoisted so Footer never recreates on re-render ──────
const SITEMAP_EXPLORE = [
  { label: "Home",               to: "/"           },
  { label: "About Us",           to: "/about"      },
  { label: "Our Teachers",       to: "/teachers"   },
  { label: "Fees & Registration", to: "/fees-and-registration"    },
  { label: "Blog & Journal",     to: "/blog"       },
  { label: "Contact Us",         to: "/contact"    },
] as const;

const SITEMAP_RETREATS = [
  { label: "All Retreats",          to: "/retreats"                           },
  { label: "Roots of Stillness",    to: "/retreats/roots-of-stillness"        },
  { label: "Sacred Flow",           to: "/retreats/sacred-flow"               },
  { label: "Winter of Presence",    to: "/retreats/winter-of-presence"        },
  { label: "The Inner Horizon",     to: "/retreats/the-inner-horizon"         },
  { label: "Awaken in the Wild",    to: "/retreats/awaken-in-the-wild"        },
  { label: "Paths of Awakening",    to: "/retreats/paths-of-awakening"        },
] as const;

const SITEMAP_PROGRAMS = [
  { label: "All Programs",              to: "/programs"                                        },
  { label: "Yoga For Beginners",        to: "/programs/yoga-course-for-beginners"              },
  { label: "200 Hrs Hatha Training",    to: "/programs/200-hrs-hatha-yoga-teacher-training"    },
  { label: "200 Hrs Vinyasa Training",  to: "/programs/200-hrs-vinyasa-yoga-teacher-training"  },
  { label: "200 Hrs Kundalini Training", to: "/programs/200-hrs-kundalini-yoga-teacher-training" },
] as const;

export const Footer = memo(function Footer() {
  // Footer lists follow Sanity (max 6 each); fall back to the built-in lists.
  const { programs, retreats } = useCms();
  const retreatLinks = retreats ? retreats.slice(0, 6).map((r) => ({ label: r.name, to: `/retreats/${r.slug}` })) : SITEMAP_RETREATS;
  const programLinks = programs ? programs.slice(0, 6).map((p) => ({ label: p.title, to: `/programs/${p.slug}` })) : SITEMAP_PROGRAMS;
  return (
    <footer className="relative isolate overflow-hidden rounded-t-[16px] lg:rounded-t-[20px] mx-[clamp(1rem,0.4rem+2.6vw,2.5rem)] min-[1520px]:mx-auto min-[1520px]:max-w-[1440px]">
      <img
        src={imgFooterBg}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
      />
      <div className="relative z-10">

        {/* ── Newsletter bar ── */}
        <div className="px-6 sm:px-10 py-10 lg:py-14 border-b border-[#151515]/10">
          <div className="wrap flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="t-h3 text-[#151515] max-w-[460px]">
              Enjoy 10% off your first retreat — a gift to welcome your stillness.
            </p>
            <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
              <p className="t-eyebrow text-[#151515]">
                Sign up to Newsletter
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* ── Sitemap grid ── */}
        <div className="px-6 sm:px-10 py-10 lg:py-14 border-b border-[#151515]/10">
          <div className="wrap grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] gap-x-6 gap-y-10 lg:gap-10 xl:gap-16">

            {/* ── Col 1 · Brand ── */}
            <div className="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col gap-5">
              <Link to="/" className="flex items-center">
                <img loading="lazy" decoding="async" src={logo} width={478} height={96} alt="Shiva Yoga Niketan" className="h-11 lg:h-12 max-w-full w-auto object-contain" />
              </Link>
              <p className="t-small text-[#434a4a] max-w-[260px]">
                Ancient wisdom. Modern stillness. A sanctuary for the body, mind, and spirit.
              </p>
              <div className="flex flex-col gap-1">
                {/* NAP (Name / Address / Phone) — must match Google Business Profile exactly. Edit in SITE (SiteExtras.tsx). */}
                <a href={`tel:${SITE.phone}`} className="t-small text-[#151515] hover:text-[#074240] transition-colors">
                  {SITE.phoneDisplay}
                </a>
                <a href={`mailto:${SITE.email}`} className="t-small text-[#151515] hover:text-[#074240] transition-colors">
                  {SITE.email}
                </a>
                <address className="t-small not-italic text-[#434a4a]">
                  {SITE.street}, {SITE.city}, {SITE.region} {SITE.postal}, India
                </address>
              </div>
              {/* Social icons */}
              <div className="flex gap-2 mt-1">
                {([["Facebook", SITE.social.facebook, Facebook], ["Instagram", SITE.social.instagram, Instagram], ["YouTube", SITE.social.youtube, Youtube], ["X (Twitter)", SITE.social.twitter, Twitter]] as const)
                  .filter(([, url]) => isRealProfile(url)) // an icon appears once SITE.social holds the real page
                  .map(([name, url, Icon]) => (
                    <a key={name} href={url} target="_blank" rel="noopener noreferrer me" aria-label={`Shiva Yoga Niketan on ${name}`} className="icon-btn !w-11 !h-11">
                      <Icon size={18} strokeWidth={2} className="text-[#151515]" />
                    </a>
                  ))}
              </div>
            </div>

            {/* ── Col 2 · Explore ── */}
            <div className="flex flex-col gap-4 lg:gap-5">
              <p className="t-h4 text-[#151515]">Explore</p>
              <nav className="flex flex-col gap-2 lg:gap-3" aria-label="Explore">
                {SITEMAP_EXPLORE.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="t-small text-[#151515] hover:text-[#074240] transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* ── Col 3 · Retreats ── */}
            <div className="flex flex-col gap-4 lg:gap-5">
              <p className="t-h4 text-[#151515]">Retreats</p>
              <nav className="flex flex-col gap-2 lg:gap-3" aria-label="Retreats">
                {retreatLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="t-small text-[#151515] hover:text-[#074240] transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* ── Col 4 · Programs & Book ── */}
            <div className="flex flex-col gap-4 lg:gap-5">
              <p className="t-h4 text-[#151515]">Programs</p>
              <nav className="flex flex-col gap-2 lg:gap-3" aria-label="Programs">
                {programLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="t-small text-[#151515] hover:text-[#074240] transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>

          </div>
        </div>

        {/* ── Copyright ── */}
        <div className="px-6 sm:px-10 py-5">
          <div className="wrap flex flex-col lg:flex-row items-center justify-between gap-3">
            <p className="t-small text-[#434a4a]">
              © {new Date().getFullYear()} Shiva Yoga Niketan · All Rights Reserved
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 whitespace-nowrap">
              <Link to="/privacy" className="tap !min-h-[36px] t-small text-[#434a4a] hover:text-[#074240] transition-colors">
                Privacy Policy
              </Link>
              <span className="text-[#434a4a] text-[12px]">·</span>
              <Link to="/terms" className="tap !min-h-[36px] t-small text-[#434a4a] hover:text-[#074240] transition-colors">
                Terms &amp; Conditions
              </Link>
              <span className="text-[#434a4a] text-[12px]">·</span>
              <Link to="/sitemap" className="tap !min-h-[36px] t-small text-[#434a4a] hover:text-[#074240] transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
});