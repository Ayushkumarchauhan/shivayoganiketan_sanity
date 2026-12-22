import { fit } from "./picture";
import { submitForm, Honeypot, FormError, CheckedField, FieldNote, isFirstInvalid } from "./SiteExtras";
import { DatePicker } from "./Kit";
import { CalendarCheck, Leaf, Sparkles } from "lucide-react";
import { useState, useEffect, cloneElement, isValidElement } from "react";
import { useCms } from "../cms/useCms";
import { Link, useSearchParams, useLocation } from "react-router";
import { SelectMenu } from "./Shared";


// ─── Images ───────────────────────────────────────────────────────────────────
import imgYoga from "../../assets/site/appointment-hero.webp";
import imgTexture from "../../assets/site/texture-soft.webp";

// ─────────────────────────────────────────────────────────────────────────────
// Application Form data
//
// ▸ COURSES and COURSE DATES come from the Programs in Sanity (each program's
//   "Upcoming course dates"). The lists below are only used if Sanity is empty.
// ▸ To edit the REGISTRATION FEE shown in the heading, change REGISTRATION_FEE.
// ─────────────────────────────────────────────────────────────────────────────
const COURSES = [
  "Yoga Course For Beginners",
  "200 Hrs Hatha Yoga Teacher Training",
  "200 Hrs Vinyasa Yoga Teacher Training",
  "200 Hrs Kundalini Yoga Teacher Training",
];

const COURSE_DATES = [
  "7th January 2027 – 3rd February 2027",
  "7th February 2027 – 3rd March 2027",
  "7th March 2027 – 3rd April 2027",
  "7th April 2027 – 3rd May 2027",
  "7th May 2027 – 3rd June 2027",
  "7th June 2027 – 3rd July 2027",
  "7th July 2027 – 3rd August 2027",
  "7th August 2027 – 3rd September 2027",
  "7th September 2027 – 3rd October 2027",
];

const REGISTRATION_FEE = "USD 200";

function AppField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="field-label" aria-hidden="true">{label}{required && " *"}</span>
      {isValidElement<Record<string, string>>(children)
        ? cloneElement(children, typeof children.type === "string" ? { "aria-label": label } : { ariaLabel: label })
        : children}
    </div>
  );
}

const EMPTY_APP = {
  name: "", email: "", gender: "", course: "", date1: "", date2: "", date3: "",
  address: "", mobile: "", dob: "", occupation: "", country: "", message: "", accept: false,
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AppointmentPage() {
  const [searchParams] = useSearchParams();
  // The program pages link here with ?course=…&date=… to pre-fill the form.
  const presetCourse = searchParams.get("course") ?? "";
  const presetDate = searchParams.get("date") ?? "";

  // Courses = program names; dates = every program's upcoming dates (de-duplicated).
  const { programs } = useCms();
  const courses = programs ? programs.map((p) => p.title) : COURSES;
  const cmsDates = programs ? [...new Set(programs.flatMap((p) => (p.dates ?? []).map((d) => d.period)))] : null;
  const courseDates = cmsDates ? (cmsDates.length ? cmsDates : ["Flexible — we'll discuss dates with you"]) : COURSE_DATES;

  // Name / phone / email typed in a short enquiry box on another page (see BookingBox).
  const typed = (useLocation().state as { typed?: { name: string; mobile: string; email: string; message?: string } } | null)?.typed;
  const [f, setF] = useState({ ...EMPTY_APP, ...typed });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setF((prev) => ({
      ...prev,
      course: courses.includes(presetCourse) ? presetCourse : prev.course,
      date1: courseDates.includes(presetDate) ? presetDate : prev.date1,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetCourse, presetDate, programs]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((prev) => ({ ...prev, [k]: e.target.value }));

  const [acceptError, setAcceptError] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    setSending(true);
    setSendError(null);
    const res = await submitForm("Course application", { ...f, botcheck: bot } as Record<string, string | boolean | undefined>);
    setSending(false);
    if (res.ok) setSubmitted(true);
    else setSendError(res.error);
  };

  const dateOptions = courseDates.map((d) => ({ label: d, value: d }));

  return (
    <div className="w-full">


      {/* ── Main form card ── */}
      <section className="sec">
        <div className="wrap rounded-[20px] flex flex-col lg:flex-row">

          {/* ── Left: green form panel ── */}
          <div className="bg-[#c3dbc5] flex-1 lg:max-w-[680px] xl:max-w-[740px] flex flex-col gap-6 lg:gap-8 p-5 sm:p-10 lg:p-12 xl:p-14 rounded-t-[20px] lg:rounded-tr-none lg:rounded-l-[20px]">

            {/* Heading */}
            <div className="flex flex-col gap-3">
              <h1 className="t-h1-long text-[#151515]">
                Application Form
              </h1>
              <p className="t-small text-[#074240]">
                Registration fee — {REGISTRATION_FEE}
              </p>
            </div>

            {/* Form */}
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <div className="w-16 h-16 rounded-full bg-[#074240] flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12L10 17L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2 className="t-h3 text-[#151515]">
                  Application Received
                </h2>
                <p className="t-small text-[#434a4a] max-w-[420px]">
                  Thank you, <strong>{f.name || "friend"}</strong>. We have received your application
                  {f.course ? <> for <strong>{f.course}</strong></> : null}. Our team will contact you shortly with the next steps.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setF({ ...EMPTY_APP }); }}
                  className="btn btn-outline"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AppField label="Your Name" required>
                    <CheckedField required value={f.name} onChange={set("name")} type="text" autoComplete="name" className="field" />
                  </AppField>
                  <AppField label="Your Email" required>
                    <CheckedField required value={f.email} onChange={set("email")} type="email" autoComplete="email" className="field" />
                  </AppField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AppField label="Your Gender" required>
                    <SelectMenu
                      required
                      value={f.gender}
                      onChange={(v) => setF((p) => ({ ...p, gender: v }))}
                      placeholder="Please choose"
                      options={["Male", "Female", "Other"].map((g) => ({ label: g, value: g }))}
                    />
                  </AppField>
                  <AppField label="Select Your Course" required>
                    <SelectMenu
                      required
                      value={f.course}
                      onChange={(v) => setF((p) => ({ ...p, course: v }))}
                      placeholder="Please choose"
                      options={courses.map((c) => ({ label: c, value: c }))}
                    />
                  </AppField>
                </div>

                {/* Three preferred course-date choices */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {([
                    { key: "date1", label: "Date, 1st choice", req: true },
                    { key: "date2", label: "Date, 2nd choice", req: false },
                    { key: "date3", label: "Date, 3rd choice", req: false },
                  ] as const).map((d) => (
                    <AppField key={d.key} label={d.label} required={d.req}>
                      <SelectMenu
                        required={d.req}
                        value={f[d.key]}
                        onChange={(v) => setF((p) => ({ ...p, [d.key]: v }))}
                        placeholder="Choose"
                        options={dateOptions}
                      />
                    </AppField>
                  ))}
                </div>

                <AppField label="Address">
                  <input value={f.address} onChange={set("address")} type="text" autoComplete="street-address" className="field" />
                </AppField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AppField label="Your Mobile" required>
                    <CheckedField required value={f.mobile} onChange={set("mobile")} type="tel" autoComplete="tel" className="field" />
                  </AppField>
                  <AppField label="Date of Birth">
                    <DatePicker birthDate value={f.dob} onChange={(v) => setF((p) => ({ ...p, dob: v }))} />
                  </AppField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AppField label="Occupation">
                    <input value={f.occupation} onChange={set("occupation")} type="text" className="field" />
                  </AppField>
                  <AppField label="Country">
                    <input value={f.country} onChange={set("country")} type="text" autoComplete="country-name" className="field" />
                  </AppField>
                </div>

                <AppField label="Your Message">
                  <textarea value={f.message} onChange={set("message")} rows={4} className="field" />
                </AppField>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    required
                    type="checkbox"
                    checked={f.accept}
                    onChange={(e) => { setF((p) => ({ ...p, accept: e.target.checked })); setAcceptError(false); }}
                    onInvalid={(e) => { e.preventDefault(); setAcceptError(true); if (isFirstInvalid(e.currentTarget)) e.currentTarget.focus(); }}
                    aria-invalid={acceptError || undefined}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[#074240] cursor-pointer"
                  />
                  <span className="t-small text-[#434a4a]">
                    I accept the <Link to="/terms" target="_blank" className="link">Terms &amp; Conditions</Link> and <Link to="/privacy" target="_blank" className="link">Privacy Policy</Link>.
                  </span>
                </label>
                {acceptError && <FieldNote>Please accept the terms to continue.</FieldNote>}

                <Honeypot />
                <FormError message={sendError} />

                {/* Submit */}
                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="btn btn-teal w-full"
                >
                  {sending ? "Sending…" : "Submit Application"}
                </button>

              </form>
            )}
          </div>

          {/* ── Right: photo panel ── */}
          <div className="relative lg:flex-1 h-[260px] sm:h-[360px] lg:h-auto overflow-hidden rounded-b-[20px] lg:rounded-bl-none lg:rounded-r-[20px]">
            <img loading="lazy" decoding="async"
              src={imgTexture}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-5 mix-blend-hard-light pointer-events-none z-10"
            />
            <img loading="lazy" decoding="async"
              {...fit(imgYoga, ["(min-width: 1024px)", "min(50vw, 720px)", "1000px"], ["(min-width: 640px)", "96vw", "360px"], ["", "94vw", "260px"])}
              alt="Woman sitting in a yoga pose at home"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            {/* Subtle dark overlay */}
            <div className="absolute inset-0 bg-black/9" />
          </div>
        </div>
      </section>

      {/* ── Why book with us ── */}
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {[
              {
                Icon: Leaf,
                title: "Expert Guidance",
                body: "Our certified instructors tailor each session to your individual journey and well-being goals.",
              },
              {
                Icon: CalendarCheck,
                title: "Flexible Scheduling",
                body: "Choose dates and times that suit your lifestyle — morning, afternoon, or weekend sessions available.",
              },
              {
                Icon: Sparkles,
                title: "Personalised Experience",
                body: "From retreat selection to program design, every detail is curated with intention just for you.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-[20px] p-6 lg:p-8 flex flex-col gap-4"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c3dbc5]"><item.Icon size={26} aria-hidden="true" className="text-[#074240]" /></span>
                <h2 className="t-h4 text-[#151515]">
                  {item.title}
                </h2>
                <p className="t-small text-[#434a4a]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
