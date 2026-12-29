import { useState, useEffect, useMemo, useRef, useId, useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router";
import { Check, AlertCircle, ChevronDown, ArrowRight, MessageCircle } from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════════════
// SITE EXTRAS — pre-launch SEO + UX building blocks.
// Everything here reuses the existing Design System tokens:
//   cream #f8f3ed · sage #c3dbc5 · deep teal #074240 · ink #151515
//   grey  #434a4a · muted #8b8a82 · border #e8e0d8
//   Marcellus (headings) · Lato (body/UI) · Playfair Display Italic (accent)
// The ONLY non-brand values are the two functional form-state colours
// (validation red / success teal) — semantic states, not new brand colours.
// ═══════════════════════════════════════════════════════════════════════════════

const ERROR_COLOR = "#96281b"; // semantic validation state only
const SUCCESS_COLOR = "#074240"; // reuses brand teal

// ─── SITE CONSTANTS (edit these in one place) ──────────────────────────────────
export const SITE = {
  name: "Shiva Yoga Niketan",
  url: "https://www.shivayoganiketan.com",
  phone: "+91-7455855666",
  email: "info@shivayoganiketan.com",
  street: "Yog Niketan, Muni Ki Reti, P.O. Shivanand Nagar",
  city: "Rishikesh",
  region: "Uttarakhand",
  postal: "249192",
  country: "IN",
  mapQuery: "Shiva+Yoga+Niketan+Muni+Ki+Reti+Rishikesh",
  // 1200×630 social-share image. Upload the file to /public/og-cover.jpg (see Manual_Launch_Tasks.md).
  ogImage: "https://www.shivayoganiketan.com/og-cover.jpg",
  // Visitor counting. Both start only after a visitor accepts cookies. "" or the XXXX text = off.
  // Google Analytics 4: Admin → Data streams → your website → Measurement ID (starts with "G-").
  gaMeasurementId: "G-4TK3KCW4TN",
  // Microsoft Clarity (free heat maps and recordings): Settings → Overview → Project ID.
  clarityId: "",
  // Google Search Console HTML-tag verification code (content="…" value only). Leave "" until you have it.
  googleSiteVerification: "",
  // WhatsApp number in international format, digits only (used for wa.me links).
  whatsapp: "917455855666",
  // Human-friendly phone display.
  phoneDisplay: "+91 74558 55666",
  // The pin of the school's own Google Maps listing (22 December 2026).
  geo: { lat: 30.1198583, lng: 78.3031333 },
  // Opening hours in schema.org format.
  openingHours: ["Mo-Sa 08:00-18:00"],
  // Social profiles. Generic homepages ("https://facebook.com") are treated as placeholders and
  // are NOT emitted into structured data. Replace with your real profile URLs.
  social: {
    facebook: "https://www.facebook.com/ShivaYogaNiketan/",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    youtube: "https://youtube.com",
  },
  // ── Form delivery ──
  // Free Web3Forms access key (https://web3forms.com → enter your email → copy the key).
  // While this is a placeholder, forms run in DEMO mode (they validate + show success but send nothing).
  web3formsKey: "6ee97eab-93a1-4765-a235-551942a612b1",
};

/** True when a social URL is a real profile (not a bare placeholder homepage). */
export function isRealProfile(url: string) {
  try { return new URL(url).pathname.replace(/\/+$/, "").length > 0; } catch { return false; }
}

// ═══════════════════════════════════════════════════════════════════════════════
// 0 · FORM DELIVERY — one helper used by every form on the site.
//     Sends to Web3Forms (email to your inbox, no backend needed).
// ═══════════════════════════════════════════════════════════════════════════════
export type FormResult = { ok: true; demo?: boolean } | { ok: false; error: string };

export async function submitForm(formName: string, data: Record<string, string | boolean | undefined>): Promise<FormResult> {
  const key = SITE.web3formsKey;
  const payload = {
    access_key: key,
    subject: `New ${formName} — ${SITE.name} website`,
    from_name: `${SITE.name} Website`,
    form: formName,
    page: typeof window !== "undefined" ? window.location.href : "",
    ...data,
  };

  // Analytics conversion event (only fires if GA was consented + loaded).
  if (typeof window !== "undefined" && window.gtag) window.gtag("event", "generate_lead", { form_name: formName });

  if (!key || key.startsWith("YOUR_")) {
    // DEMO MODE — no key configured yet.
    console.warn(`[submitForm] DEMO MODE: "${formName}" was not sent. Set SITE.web3formsKey in SiteExtras.tsx.`, payload);
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, demo: true };
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.success !== false) return { ok: true };
    return { ok: false, error: json.message || "Something went wrong. Please try again." };
  } catch {
    return { ok: false, error: `Network error — please try again, or email us at ${SITE.email}.` };
  }
}

/** Hidden honeypot field — bots fill it, humans don't. Web3Forms discards submissions where it is checked. */
export function Honeypot() {
  return <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />;
}

// ═══════════════════════════════════════════════════════════════════════════════
// 0a · FIELD CHECKS — one set of rules for every form.
//      The format is checked here. Whether an address or number really exists can
//      only be known by writing to it.
// ═══════════════════════════════════════════════════════════════════════════════
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

/** What is wrong with a value, in words for the visitor. "" = nothing. */
export function fieldProblem(type: string, value: string, required = false, minText = 0): string {
  const v = value.trim();
  if (!v) {
    if (!required) return "";
    return type === "email" ? "Please enter your email address." : type === "tel" ? "Please enter your phone number." : "Please fill in this field.";
  }
  if (type === "email") {
    if (!v.includes("@")) return "The @ sign is missing, e.g. name@gmail.com.";
    if (!EMAIL.test(v) || v.includes("..") || /^\.|\.@/.test(v)) return "This email address isn’t complete, e.g. name@gmail.com.";
    if (/\.(con|cmo|ocm|vom|xom|coom)$/i.test(v)) return "Please check the ending: did you mean .com?";
  }
  if (type === "tel") {
    if (/[^\d\s()+.-]/.test(v) || v.lastIndexOf("+") > 0) return "Please use numbers only, e.g. +91 98765 43210.";
    const plus = v.startsWith("+") || v.startsWith("00");
    const digits = v.replace(/\D/g, "").replace(/^00/, "");
    if (digits.length < 8) return "This number is too short. Please check it.";
    if (digits.length > 15) return "This number is too long. Please check it.";
    if (/^(\d)\1+$/.test(digits)) return "Please enter a real phone number.";
    if (digits.startsWith("91") && plus && digits.length !== 12) return "An Indian number has 10 digits after +91.";
    if (!plus && !/^(?:91|0)?[6-9]\d{9}$/.test(digits)) return "Please add your country code, e.g. +91 or +44.";
  }
  if (minText && v.length < minText) return `Please add a little more detail (at least ${minText} letters).`;
  return "";
}

const COMMON = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "rediffmail.com", "live.com"];
const TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gnail.com": "gmail.com", "gmail.co": "gmail.com", "gmaill.com": "gmail.com", "gmal.com": "gmail.com", "gmail.in": "gmail.com",
  "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yhoo.com": "yahoo.com", "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmai.com": "hotmail.com",
  "outlok.com": "outlook.com", "outloo.com": "outlook.com", "iclod.com": "icloud.com", "icloud.co": "icloud.com", "redifmail.com": "rediffmail.com",
};
/** "anna@gmial.com" → "anna@gmail.com"; nothing when the address looks fine. */
function emailSuggestion(value: string) {
  const [name, domain] = value.trim().split("@");
  const d = domain?.toLowerCase();
  if (!name || !d || COMMON.includes(d)) return "";
  const better = TYPOS[d] ?? TYPOS[d.replace(/\.(con|cmo|ocm|vom|xom|coom)$/, ".com")] ?? COMMON.find((c) => c === d.replace(/\.(con|cmo|ocm|vom|xom|coom)$/, ".com"));
  return better ? `${name}@${better}` : "";
}

export function FieldNote({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className="t-note mt-1.5 flex items-start gap-1.5" style={{ color: ERROR_COLOR }}>
      <AlertCircle size={14} aria-hidden="true" className="mt-[0.25em] shrink-0" /> <span>{children}</span>
    </p>
  );
}

/** True for the first field with a mistake, so only that one takes the cursor. */
export const isFirstInvalid = (el: HTMLInputElement) => el.form?.querySelector("input:invalid, textarea:invalid, select:invalid") === el;

/** Drop-in for <input> and <textarea>: checks when the visitor leaves the field and again on sending. */
export function CheckedField({ area, rows, ariaLabel, minText, onChange, onBlur, className = "field", ...rest }:
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "onBlur"> & {
    area?: boolean; rows?: number; ariaLabel?: string; minText?: number;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onBlur?: () => void;
  }) {
  const ref = useRef<HTMLInputElement>(null);
  const noteId = useId();
  const [error, setError] = useState("");
  const [better, setBetter] = useState("");

  const check = () => {
    const el = ref.current;
    if (!el) return "";
    const problem = fieldProblem(area ? "text" : el.type, el.value, el.required, minText);
    el.setCustomValidity(problem); // stops the form from being sent
    return problem;
  };
  useEffect(() => { check(); });

  const props = {
    ...rest, ref, className, "aria-label": ariaLabel ?? rest["aria-label"],
    "aria-invalid": !!error || undefined, "aria-describedby": error || better ? noteId : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => { onChange?.(e); setBetter(""); if (error) setError(check()); },
    onBlur: () => { if (ref.current?.value.trim()) { setError(check()); if (rest.type === "email") setBetter(emailSuggestion(ref.current.value)); } onBlur?.(); },
    onInvalid: (e: React.FormEvent<HTMLInputElement>) => {
      e.preventDefault(); // our own message instead of the browser's bubble
      setError(check());
      if (isFirstInvalid(e.currentTarget)) e.currentTarget.focus();
    },
  };
  const use = () => {
    const el = ref.current!;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(el, better);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    setBetter(""); setError(""); check();
  };

  return (
    <div className="min-w-0 w-full">
      {area ? <textarea rows={rows} {...(props as unknown as React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.RefAttributes<HTMLTextAreaElement>)} /> : <input {...props} />}
      {better ? (
        <p id={noteId} role="status" className="t-note mt-1.5 text-[#151515]">
          Did you mean <button type="button" onClick={use} className="link tap font-bold">{better}</button>?
        </p>
      ) : error ? <FieldNote id={noteId}>{error}</FieldNote> : null}
    </div>
  );
}

/** Inline error line for failed submissions (DS typography, semantic error colour). */
export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="t-small flex items-center gap-1.5" style={{ color: ERROR_COLOR }}>
      <AlertCircle size={14} /> {message}
    </p>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 0b · SKIP LINK — keyboard / screen-reader users jump straight to content.
// ═══════════════════════════════════════════════════════════════════════════════
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#074240] focus:px-5 focus:py-3 focus:font-['Lato',sans-serif] focus:text-white focus:text-[14px]"
    >
      Skip to main content
    </a>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 1 · PRIMARY / SECONDARY BUTTON — with loading & disabled states
//     (deep-teal fill = primary CTA used across the site)
// ═══════════════════════════════════════════════════════════════════════════════
interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  to?: string;
  href?: string;
  className?: string;
}

export function PrimaryButton({
  children, onClick, type = "button", variant = "primary",
  loading = false, disabled = false, fullWidth = false, to, href, className = "",
}: PrimaryButtonProps) {
  const cls = `btn ${variant === "primary" ? "btn-teal" : "btn-sage"} ${fullWidth ? "w-full" : ""} ${className}`;

  const inner = loading ? (
    <>
      <Spinner />
      <span>Please wait…</span>
    </>
  ) : (
    children
  );

  if (to && !loading && !disabled) return <Link to={to} className={cls}>{inner}</Link>;
  if (href && !loading && !disabled) return <a href={href} className={cls}>{inner}</a>;

  return (
    <button type={type} onClick={onClick} disabled={loading || disabled} className={cls} aria-busy={loading}>
      {inner}
    </button>
  );
}

function Spinner({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="animate-spin" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 2 · TEXT FIELD — with error / success states
// ═══════════════════════════════════════════════════════════════════════════════
interface TextFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  id?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  success?: boolean;
  textarea?: boolean;
  minText?: number;
  autoComplete?: string;
}

export function TextField({
  label, value, onChange, id, type = "text", placeholder,
  required, success, textarea, minText, autoComplete,
}: TextFieldProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="field-label">
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      <CheckedField
        id={fieldId} area={textarea} rows={6} type={type} value={value} onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} required={required} minText={minText} autoComplete={autoComplete}
      />
      {success && !fieldProblem(type, value, true, minText) && (
        <p className="t-note flex items-center gap-1.5" style={{ color: SUCCESS_COLOR }}>
          <Check size={14} /> Looks good.
        </p>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 3 · PAGE NAMES — used for the page trail that Google reads (not shown on the page)
// ═══════════════════════════════════════════════════════════════════════════════
const CRUMB_LABELS: Record<string, string> = {
  about: "About Us", teachers: "Our Teachers", programs: "Programs",
  retreats: "Retreats", blog: "Blog & Journal", contact: "Contact Us",
  prices: "Prices", appointment: "Application Form", privacy: "Privacy Policy",
  terms: "Terms & Conditions", sitemap: "Sitemap", "thank-you": "Thank You",
};

function deslugify(seg: string) {
  return seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// ═══════════════════════════════════════════════════════════════════════════════
// 4 · FAQ SECTION — reusable accordion (DS card styling)
// ═══════════════════════════════════════════════════════════════════════════════
export interface Faq { q: string; a: string; }

/** The part of a dropdown that opens and closes smoothly. The text is always in the page, so search engines can read closed answers too. */
export function AccPanel({ open, id, children }: { open: boolean; id?: string; children: React.ReactNode }) {
  return <div id={id} data-open={open} className="acc-panel"><div>{children}</div></div>;
}

export function FaqSection({ title = "Frequently Asked Questions", items }: { title?: string; items: Faq[] }) {
  const [open, setOpen] = useState<number>(0);
  // FAQPage rich-result schema, generated from the same items that are rendered.
  useJsonLd("syn-faq-schema", items.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  } : null);
  return (
    <section className="sec">
      <div className="max-w-[880px] mx-auto stack-lg">
        <h2 className="t-h2 text-[#151515] text-center">
          {title}
        </h2>
        <div className="flex flex-col gap-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="bg-white rounded-[20px] border border-[#e8e0d8] overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="acc-btn px-5 lg:px-7 py-4"
                >
                  <span className={`t-h4 ${isOpen ? "text-[#074240]" : "text-[#151515]"}`}>
                    {item.q}
                  </span>
                  <ChevronDown size={20} aria-hidden="true" />
                </button>
                <AccPanel open={isOpen}>
                  <p className="t-body px-5 lg:px-7 pb-5 text-[#434a4a]">{item.a}</p>
                </AccPanel>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 5 · STICKY MOBILE CTA — bottom bar, mobile breakpoint only
// ═══════════════════════════════════════════════════════════════════════════════
export function StickyMobileCTA() {
  const { pathname } = useLocation();
  // Hide on the booking page itself (already the destination).
  if (pathname.startsWith("/application-form")) return null;
  return (
    <nav aria-label="Quick contact" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-[#e8e0d8] px-3 sm:px-4 py-3 flex items-center gap-2 sm:gap-3 shadow-[0_-6px_20px_rgba(7,66,64,0.08)]">
      <a href={`tel:${SITE.phone}`} className="btn btn-outline shrink-0 !px-3 min-[375px]:!px-5">
        Call
      </a>
      <a
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi! I'd like to know more about your yoga courses.")}`}
        target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
        className="btn btn-outline shrink-0 !px-4"
      >
        <MessageCircle size={18} aria-hidden="true" /> <span className="hidden min-[375px]:inline">WhatsApp</span>
      </a>
      <Link to="/application-form" className="btn btn-teal flex-1 min-w-0 whitespace-nowrap !px-3">
        Book Your Place <ArrowRight size={18} aria-hidden="true" className="max-[374px]:hidden" />
      </Link>
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 6 · COOKIE BANNER — bottom banner, DS styling. Gates analytics.
// ═══════════════════════════════════════════════════════════════════════════════
const CONSENT_KEY = "syn-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) setVisible(true);
    else if (stored === "accepted") loadAnalytics();
  }, []);

  const decide = (choice: "accepted" | "declined") => {
    localStorage.setItem(CONSENT_KEY, choice);
    setVisible(false);
    if (choice === "accepted") loadAnalytics();
  };

  if (!visible) return null;

  return (
    <div role="region" aria-label="Cookie notice" className="fixed bottom-0 inset-x-0 z-50 lg:bottom-4 lg:inset-x-auto lg:right-4 lg:max-w-[440px]">
      <div className="m-3 lg:m-0 bg-white rounded-[20px] border border-[#e8e0d8] shadow-[0_12px_40px_rgba(7,66,64,0.16)] p-5 lg:p-6 flex flex-col gap-4">
        <p className="t-h4 text-[#151515]">
          We value your privacy
        </p>
        <p className="t-small text-[#434a4a]">
          We use cookies to improve your experience and understand site traffic. See our{" "}
          <Link to="/privacy" className="text-[#074240] underline">Privacy Policy</Link>.
        </p>
        <div className="flex items-center gap-3">
          <button onClick={() => decide("declined")} className="btn btn-outline flex-1">
            Decline
          </button>
          <button onClick={() => decide("accepted")} className="btn btn-teal flex-1">
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 7 · ANALYTICS (GA4) — loaded only after cookie consent
// ═══════════════════════════════════════════════════════════════════════════════
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; clarity?: (...args: unknown[]) => void; }
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

let analyticsLoaded = false;
function loadAnalytics() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  const ga = SITE.gaMeasurementId as string, clarity = SITE.clarityId as string;

  if (/^G-/.test(ga) && !ga.includes("XXXX")) {
    addScript(`https://www.googletagmanager.com/gtag/js?id=${ga}`);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer!.push(arguments); };
    window.gtag("js", new Date());
    // Page changes inside the website are counted by Google's own "enhanced measurement".
    window.gtag("config", ga);
    // Which people get in touch: taps on phone, WhatsApp and e-mail. (Forms send "generate_lead".)
    document.addEventListener("click", (e) => {
      const href = (e.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
      const method = href.startsWith("tel:") ? "phone" : href.startsWith("mailto:") ? "email" : href.includes("wa.me/") ? "whatsapp" : "";
      if (method) window.gtag?.("event", "contact", { method, page_path: window.location.pathname });
    });
  }
  if (/^[a-z0-9]{6,}$/.test(clarity)) {
    const queue: unknown[] = [];
    window.clarity = Object.assign(function () { queue.push(arguments); }, { q: queue });
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    addScript(`https://www.clarity.ms/tag/${clarity}`);
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// 8 · ROUTE HEAD — unique <title>, meta description, OG/Twitter, canonical,
//     favicon, JSON-LD, per route. One place covers every page.
// ═══════════════════════════════════════════════════════════════════════════════
interface Meta { title: string; description: string; }

// Titles ≈ 50–60 chars · Descriptions ≈ 120–160 chars, unique per page.
const SEO_MAP: Record<string, Meta> = {
  "/": {
    title: "Yoga Teacher Training in Rishikesh, India | Shiva Yoga Niketan",
    description: "200-hour Hatha, Vinyasa and Kundalini yoga teacher training, a beginner course and yoga retreats in Muni Ki Reti, Rishikesh. See dates and fees.",
  },
  "/about": {
    title: "About Us | Shiva Yoga Niketan, Yoga School in Rishikesh",
    description: "Shiva Yoga Niketan is a yoga school in Muni Ki Reti, Rishikesh, founded by Yogi Bhupesh. Read about our teaching, our teachers and daily life.",
  },
  "/teachers": {
    title: "Our Teachers | Shiva Yoga Niketan, Rishikesh",
    description: "Meet founder Yogi Bhupesh and the teachers of Hatha, Ashtanga, philosophy, anatomy and meditation at Shiva Yoga Niketan in Rishikesh, India.",
  },
  "/programs": {
    title: "Yoga Teacher Training Programs in Rishikesh | 200 Hour",
    description: "Compare our 200-hour Hatha, Vinyasa and Kundalini yoga teacher training courses and the four-week yoga course for beginners in Rishikesh, India.",
  },
  "/retreats": {
    title: "Yoga and Meditation Retreats in Rishikesh, India",
    description: "7-day and 15-day yoga and meditation retreats in Rishikesh, at the foot of the Himalayas, open all year. See what is included, prices and dates.",
  },
  "/blog": {
    title: "Blog & Journal — Shiva Yoga Niketan, Rishikesh",
    description: "Reflections on yoga, pranayama, meditation and mindful living from the teachers of Shiva Yoga Niketan in Rishikesh, India. Read our journal.",
  },
  "/contact": {
    title: "Contact Us — Shiva Yoga Niketan, Rishikesh",
    description: "Get in touch with Shiva Yoga Niketan in Rishikesh. Find our address, map and directions, phone, email and answers to common questions.",
  },
  "/fees-and-registration": {
    title: "Fees & Registration | Yoga Teacher Training Cost, Rishikesh",
    description: "What our 200-hour yoga teacher training, beginner course and yoga retreats in Rishikesh cost, what the fee includes, course dates and how to register.",
  },
  "/application-form": {
    title: "Application Form — Shiva Yoga Niketan, Rishikesh",
    description: "Complete your application to join a yoga teacher training course or retreat at Shiva Yoga Niketan in Rishikesh. Registration fee USD 200.",
  },
  "/privacy": {
    title: "Privacy Policy — Shiva Yoga Niketan, Rishikesh",
    description: "Learn how Shiva Yoga Niketan collects, uses and protects your personal information when you use our website and enrol in our courses.",
  },
  "/terms": {
    title: "Terms & Conditions — Shiva Yoga Niketan, Rishikesh",
    description: "Read the terms and conditions governing bookings, payments, cancellations and use of the Shiva Yoga Niketan website and yoga courses.",
  },
  "/sitemap": {
    title: "Sitemap — Browse Every Page of Shiva Yoga Niketan",
    description: "A complete sitemap of Shiva Yoga Niketan: courses, retreats, teachers, blog, contact and policy pages, all in one convenient place.",
  },
  "/thank-you": {
    title: "Thank You — Shiva Yoga Niketan, Rishikesh",
    description: "Thank you for reaching out to Shiva Yoga Niketan. Your message has been received and our team will respond within one business day.",
  },
};

const DYNAMIC_META: { prefix: string; make: (slug: string) => Meta }[] = [
  { prefix: "/teachers/", make: (s) => ({ title: `${deslugify(s)} — Yoga Teacher | Shiva Yoga Niketan`, description: `Meet ${deslugify(s)}, a yoga teacher at Shiva Yoga Niketan in Rishikesh. Explore their background, style and the classes they lead.` }) },
  { prefix: "/programs/", make: (s) => ({ title: `${deslugify(s)} — Shiva Yoga Niketan Rishikesh`, description: `Full details of the ${deslugify(s)} at Shiva Yoga Niketan in Rishikesh: syllabus, daily schedule, dates, fees and how to apply.` }) },
  { prefix: "/retreats/", make: (s) => ({ title: `${deslugify(s)} Retreat — Shiva Yoga Niketan`, description: `Discover the ${deslugify(s)} retreat at Shiva Yoga Niketan in Rishikesh: what to expect, itinerary, inclusions, dates and booking details.` }) },
  { prefix: "/blog/", make: (s) => ({ title: `${deslugify(s)} — Shiva Yoga Niketan Journal`, description: `Read "${deslugify(s)}" on the Shiva Yoga Niketan journal — insights on yoga, meditation and mindful living from our Rishikesh teachers.` }) },
];

const NOT_FOUND_META: Meta = {
  title: "Page Not Found (404) — Shiva Yoga Niketan",
  description: "The page you are looking for could not be found. Return to the Shiva Yoga Niketan homepage to explore our yoga courses and retreats.",
};

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

// Favicon — the seated figure from the Shiva Yoga Niketan logo. Files are in /public.
const FAVICON = "/favicon-48.png?v=4";

// ─── Page-level overrides ──────────────────────────────────────────────────────
// Detail pages call usePageMeta() with their REAL title/description (instead of the
// slug-derived fallback), and the 404 page calls it with noindex. RouteHead
// subscribes to this tiny store so overrides win regardless of effect order.
export interface PageMeta extends Meta { noindex?: boolean; image?: string; type?: "website" | "article"; }
let overrideMeta: PageMeta | null = null;
const listeners = new Set<() => void>();
const metaStore = {
  set(m: PageMeta | null) { overrideMeta = m; listeners.forEach((l) => l()); },
  get: () => overrideMeta,
  subscribe(l: () => void) { listeners.add(l); return () => { listeners.delete(l); }; },
};

/** While the pages are written to HTML files (scripts/prerender.mjs) there is no browser,
 *  so the head of the page is collected here instead. */
export const builtHead: { base: Meta | null; meta: PageMeta | null; known: boolean; jsonLd: Record<string, object> } = { base: null, meta: null, known: true, jsonLd: {} };

export function usePageMeta(meta: PageMeta | null) {
  if (import.meta.env.SSR && meta) builtHead.meta = meta;
  const key = meta ? JSON.stringify(meta) : "";
  useEffect(() => {
    if (!meta) return;
    metaStore.set(meta);
    return () => metaStore.set(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

/** Injects a JSON-LD <script> for the lifetime of the calling component. */
export function useJsonLd(id: string, data: object | null) {
  if (import.meta.env.SSR && data) builtHead.jsonLd[id] = data;
  const json = data ? JSON.stringify(data) : "";
  useEffect(() => {
    if (!json) return;
    let tag = document.getElementById(id) as HTMLScriptElement | null;
    if (!tag) {
      tag = document.createElement("script");
      tag.type = "application/ld+json";
      tag.id = id;
      document.head.appendChild(tag);
    }
    tag.text = json;
    return () => { tag?.remove(); };
  }, [id, json]);
}

/** Absolute URL helper for structured data. */
export const absUrl = (path: string) => SITE.url + (path === "/" ? "" : path);

// Routes that must never be indexed by search engines.
const NOINDEX_ROUTES = ["/thank-you"];

// Who the school is, in the form search engines and AI assistants read. Facts only: no
// ratings are marked up, because the reviews on this site are not from a review platform.
const SITE_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": SITE.url + "/#business",
      name: SITE.name,
      alternateName: ["Shivayoga Niketan", "Shiva Yoga Niketan Rishikesh"],
      description: "Yoga school in Muni Ki Reti, Rishikesh, India: 200-hour Hatha, Vinyasa and Kundalini yoga teacher training, a yoga course for beginners and meditation and yoga retreats.",
      url: SITE.url + "/",
      telephone: SITE.phone,
      email: SITE.email,
      image: SITE.ogImage,
      logo: SITE.url + "/favicon-192.png",
      founder: { "@type": "Person", "@id": SITE.url + "/#founder", name: "Yogi Bhupesh", jobTitle: "Founder and yoga teacher", url: SITE.url + "/teachers" },
      address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.postal, addressCountry: SITE.country },
      geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      openingHours: SITE.openingHours,
      hasMap: `https://www.google.com/maps/search/?api=1&query=${SITE.mapQuery}`,
      knowsAbout: ["Yoga teacher training", "Hatha yoga", "Vinyasa yoga", "Kundalini yoga", "Meditation", "Pranayama"],
      sameAs: Object.values(SITE.social).filter(isRealProfile),
    },
    { "@type": "WebSite", "@id": SITE.url + "/#website", url: SITE.url + "/", name: SITE.name, inLanguage: "en", publisher: { "@id": SITE.url + "/#business" } },
  ],
};

export function RouteHead() {
  const { pathname } = useLocation();
  useJsonLd("syn-local-schema", SITE_GRAPH);
  const override = useSyncExternalStore(metaStore.subscribe, metaStore.get, metaStore.get);

  const baseMeta: Meta = useMemo(() => {
    if (SEO_MAP[pathname]) return SEO_MAP[pathname];
    const dyn = DYNAMIC_META.find((d) => pathname.startsWith(d.prefix) && pathname.length > d.prefix.length);
    if (dyn) return dyn.make(pathname.slice(dyn.prefix.length));
    return NOT_FOUND_META;
  }, [pathname]);

  const meta: PageMeta = override ?? baseMeta;
  const isKnown = !!SEO_MAP[pathname] || DYNAMIC_META.some((d) => pathname.startsWith(d.prefix) && pathname.length > d.prefix.length);
  if (import.meta.env.SSR) { builtHead.base = baseMeta; builtHead.known = isKnown && !NOINDEX_ROUTES.includes(pathname); }
  const noindex = !!override?.noindex || NOINDEX_ROUTES.includes(pathname) || !isKnown;

  // One-time head setup (lang, favicon, theme colour, verification, site-wide schema).
  useEffect(() => {
    document.documentElement.lang = "en";
    upsertLink("icon", FAVICON);
    upsertLink("apple-touch-icon", "/apple-touch-icon.png?v=4");
    upsertMeta('meta[name="theme-color"]', { name: "theme-color", content: "#074240" });
    upsertMeta('meta[name="viewport"]', { name: "viewport", content: "width=device-width, initial-scale=1" });
    upsertMeta('meta[property="og:locale"]', { property: "og:locale", content: "en_IN" });
    if (SITE.googleSiteVerification) {
      upsertMeta('meta[name="google-site-verification"]', { name: "google-site-verification", content: SITE.googleSiteVerification });
    }
  }, []);

  // Per-route meta.
  useEffect(() => {
    const canonical = absUrl(pathname.replace(/\/+$/, "") || "/");
    const image = meta.image ?? SITE.ogImage;
    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: "description", content: meta.description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: noindex ? "noindex, follow" : "index, follow, max-image-preview:large" });

    // Canonical only for indexable pages.
    const existingCanon = document.head.querySelector('link[rel="canonical"]');
    if (noindex) existingCanon?.remove();
    else upsertLink("canonical", canonical);

    // Open Graph
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: meta.type ?? "website" });
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name", content: SITE.name });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: meta.title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: meta.description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: image });
    upsertMeta('meta[property="og:image:width"]', { property: "og:image:width", content: "1200" });
    upsertMeta('meta[property="og:image:height"]', { property: "og:image:height", content: "630" });

    // Twitter / X
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: meta.title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: meta.description });
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: image });
  }, [pathname, meta, noindex]);

  // BreadcrumbList schema for every indexable non-home route.
  const segments = pathname.split("/").filter(Boolean);
  const crumbSchema = segments.length && !noindex
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
          ...segments.map((seg, i) => {
            const isLast = i === segments.length - 1;
            const label = isLast && override ? override.title.split(" — ")[0].split(" | ")[0] : CRUMB_LABELS[seg] ?? deslugify(seg);
            return { "@type": "ListItem", position: i + 2, name: label, item: absUrl("/" + segments.slice(0, i + 1).join("/")) };
          }),
        ],
      }
    : null;
  useJsonLd("syn-breadcrumb-schema", crumbSchema);

  // Screen readers hear the name of the new page after every click (a normal website does this by itself).
  const first = useRef(pathname);
  const [moved, setMoved] = useState(false);
  useEffect(() => { if (pathname !== first.current) setMoved(true); }, [pathname]);
  return <p className="sr-only" aria-live="polite">{moved ? meta.title : ""}</p>;
}
