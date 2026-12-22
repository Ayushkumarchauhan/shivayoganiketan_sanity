import { useState } from "react";
import { useNavigate } from "react-router";
import { Clock } from "lucide-react";

import imgHeroPerson from "../../assets/site/contact-hero-yoga-mat.webp";
import imgMap from "../../assets/site/contact-ganges-rishikesh.webp";
import imgMeditationWoman from "../../assets/site/contact-meditation.webp";
import imgTeam from "../../assets/site/contact-class.webp";
import { ArrowCircleButton, SectionBadge, StarRating } from "./ZenShared";
import { PageHero } from "./Kit";
import { FaqSection, TextField, PrimaryButton, SITE, submitForm, Honeypot, FormError, type Faq } from "./SiteExtras";

const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// ─── CONTACT HERO ─────────────────────────────────────────────────────────────

function ContactHero() {
  return (
    <PageHero
      long
      title={<>Contact Us <span className="accent">Easily Online</span>, by Phone or by Dropping In</>}
      image={imgHeroPerson} imageAlt="Woman holding a rolled yoga mat" imagePosition="object-left"
      above={<SectionBadge text="Contact Us" />}
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <ArrowCircleButton label="Ask a Question" to="#ask" />
        <div>
          <p className="t-label text-[#434a4a]">Give us a call</p>
          <a href={`tel:${SITE.phone}`} className="t-h4 tap !min-h-[32px] text-[#151515] hover:text-[#074240] transition-colors">{SITE.phoneDisplay}</a>
        </div>
      </div>
    </PageHero>
  );
}

// ─── CONTACT INFORMATION ─────────────────────────────────────────────────────

function ContactInfoSection() {
  return (
    <section className="sec">
      <div className="wrap flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        {/* Left: info */}
        <div className="w-full flex-1 flex flex-col gap-5 lg:gap-6">
          <h2 className="t-h2 text-[#151515]">
            Contact{" "}
            <span className="accent">Information</span>
          </h2>
          <p className="t-body text-[#434a4a] max-w-[480px]">
            Down to earth, thorough instruction in yoga and mindfulness for the benefit of all bodies.
          </p>
          <div className="flex gap-7 lg:gap-9 flex-wrap">
            <div className="flex flex-col gap-3">
              <p className="t-eyebrow text-[#151515]">
                Address:
              </p>
              <a
                href={mapsUrl(SITE.mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="t-body text-[#434a4a] hover:text-[#074240] transition-colors"
              >
                <p>Laxman Jhula Road, Tapovan</p>
                <p>Rishikesh, Uttarakhand 249192</p>
                <p>India</p>
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <p className="t-eyebrow text-[#151515]">
                Opening Hours:
              </p>
              <div className="t-body text-[#434a4a]">
                <p>Monday – Saturday</p>
                <p>8:00 am – 6:00 pm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Map */}
        <div className="w-full lg:w-[52%] lg:shrink-0">
          <div className="relative w-full h-[260px] sm:h-[360px] lg:h-[460px] rounded-[20px] overflow-hidden">
            <img
              src={imgMap}
              alt="The River Ganges and the hills at Rishikesh"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}




// ─── ASK A QUESTION ──────────────────────────────────────────────────────────

// ─── RESPONSE-TIME PROMISE ─────────────────────────────────────────────────────

function ResponsePromise() {
  return (
    <section className="sec">
      <div className="max-w-[1280px] mx-auto bg-[#c3dbc5] rounded-[20px] px-6 sm:px-10 lg:px-12 py-8 lg:py-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 lg:gap-8">
        <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white flex items-center justify-center shrink-0">
          <Clock size={32} aria-hidden="true" className="text-[#074240]" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="t-h3 text-[#151515]">
            We reply within one business day
          </h2>
          <p className="t-body text-[#434a4a] max-w-[620px]">
            Every enquiry is answered by a real member of our Rishikesh team — never an automated
            bot. Reach us any time on WhatsApp at {SITE.phoneDisplay} for the fastest response.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── REVIEWS ───────────────────────────────────────────────────────────────────

const REVIEWS = [
  { name: "Emma L.", place: "United Kingdom", text: "The 200-hour Hatha training changed how I move and breathe. The teachers are patient, deeply knowledgeable and genuinely kind." },
  { name: "Daniel R.", place: "Germany", text: "A truly authentic Rishikesh experience. The Gurukul method, the food, the philosophy classes — everything felt intentional and grounded." },
  { name: "Priyanka S.", place: "India", text: "I arrived exhausted and left restored. The retreat gave me tools for stillness that I still use every single day back home." },
];

function ReviewsSection() {
  return (
    <section id="reviews" className="sec">
      <div className="wrap flex flex-col gap-8 lg:gap-12">
        <h2 className="t-h2 text-[#151515] text-center">
          What Our Students Say
        </h2>
        <div className="grid-cards lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <div key={r.name} className="bg-white rounded-[20px] border border-[#e8e0d8] p-7 lg:p-9 flex flex-col gap-4">
              <StarRating />
              <p className="t-body text-[#434a4a] flex-1">
                &ldquo;{r.text}&rdquo;
              </p>
              <div>
                <p className="t-h4 text-[#151515]">{r.name}</p>
                <p className="t-small text-[#434a4a]">{r.place}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TEAM PHOTO ────────────────────────────────────────────────────────────────

function TeamSection() {
  return (
    <section className="sec">
      <div className="wrap flex flex-col gap-5 lg:gap-7">
        <div className="w-full h-[260px] sm:h-[380px] lg:h-[460px] rounded-[20px] overflow-hidden">
          <img
            src={imgTeam}
            alt="Students in white during a yoga class"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <p className="t-body text-[#434a4a] max-w-[720px] mx-auto text-center">
          Our teaching family in Rishikesh — a close-knit team of masters, therapists and guest
          faculty devoted to sharing authentic yoga with every student who joins us.
        </p>
      </div>
    </section>
  );
}

// ─── FAQ CONTENT ───────────────────────────────────────────────────────────────

const CONTACT_FAQS: Faq[] = [
  { q: "How quickly will I hear back after enquiring?", a: "We reply to every enquiry within one business day, and usually much sooner. For urgent questions, message us on WhatsApp for a same-day response." },
  { q: "Where exactly are you located?", a: "We are in Tapovan, on Laxman Jhula Road in Rishikesh, Uttarakhand — the heart of India's yoga capital, a short walk from the Ganges." },
  { q: "Do I need prior experience to join a course?", a: "Not at all. Our beginner course is designed for newcomers, while our 200-hour trainings welcome both first-timers and experienced practitioners." },
  { q: "What is included in the course fee?", a: "Fees include tuition, course materials, private accommodation and three vegetarian meals a day. Full inclusions are listed on each program page." },
  { q: "How do I secure my place?", a: "Complete the application form and pay the USD 200 registration fee. Once received, we confirm your spot and send joining details and travel guidance." },
];

function AskQuestionSection() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const validate = () => {
    const e: typeof errors = {};
    if (!formData.name.trim()) e.name = "Please enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) e.email = "Please enter a valid email address.";
    if (formData.message.trim().length < 10) e.message = "Please add a little more detail (10+ characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    const bot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    setLoading(true);
    setSendError(null);
    // Delivered by Web3Forms (see SITE.web3formsKey) → confirmation page.
    const res = await submitForm("Contact enquiry", { ...formData, botcheck: bot });
    setLoading(false);
    if (res.ok) navigate("/thank-you");
    else setSendError(res.error);
  };

  return (
    <section id="ask" className="sec">
      <div className="wrap flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
        {/* Decorative image — woman meditating outdoors */}
        <div className="w-full lg:w-[440px] lg:shrink-0">
          <div
            className="w-full overflow-hidden"
            style={{
              borderRadius: "clamp(120px,22vw,300px) clamp(120px,22vw,300px) 20px 20px",
              height: "clamp(320px, 42vw, 560px)",
            }}
          >
            <img
              src={imgMeditationWoman}
              alt="Woman meditating outdoors"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 flex flex-col gap-7 lg:gap-9 w-full">
          <div className="flex flex-col gap-4 lg:gap-5">
            <h2 className="t-h2 text-[#151515]">
              Ask a Question
            </h2>
            <p className="t-body text-[#434a4a]">
              Down to earth, thorough instruction in yoga and mindfulness for the benefit of all bodies.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 lg:gap-5 w-full">
            {/* Name + Email row */}
            <div className="flex flex-col sm:flex-row gap-4 lg:gap-5">
              <div className="flex-1">
                <TextField
                  label="Name" required
                  value={formData.name}
                  onChange={(v) => setFormData({ ...formData, name: v })}
                  placeholder="Your full name"
                  error={errors.name}
                  success={!!formData.name && !errors.name}
                />
              </div>
              <div className="flex-1">
                <TextField
                  label="E-Mail" type="email" required
                  value={formData.email}
                  onChange={(v) => setFormData({ ...formData, email: v })}
                  placeholder="your@email.com"
                  error={errors.email}
                  success={!!formData.email && !errors.email}
                />
              </div>
            </div>

            {/* Message */}
            <TextField
              label="Your Message" textarea required
              value={formData.message}
              onChange={(v) => setFormData({ ...formData, message: v })}
              placeholder="Write your message here..."
              error={errors.message}
            />

            <Honeypot />
            <FormError message={sendError} />

            {/* Submit */}
            <div className="flex items-center gap-4 flex-wrap">
              <PrimaryButton type="submit" variant="secondary" loading={loading}>
                Send Message
              </PrimaryButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <div>
      <ContactHero />
      <ContactInfoSection />
      <ResponsePromise />
      <ReviewsSection />
      <TeamSection />
      <AskQuestionSection />
      <FaqSection items={CONTACT_FAQS} />
    </div>
  );
}