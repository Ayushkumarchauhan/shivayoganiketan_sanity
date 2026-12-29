import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { AccPanel, FaqSection, submitForm, Honeypot, FormError, CheckedField } from "./SiteExtras";
import { schoolFaqs, upcoming } from "../seo";
import { CardRow, DatePicker, PhotoCard, TeacherCard } from "./Kit";
import { ChevronDown } from "lucide-react";
import { useCms } from "../cms/useCms";
import { initialsAvatar, LCP } from "./imagePlaceholder";
import { fit, phoneCrop } from "./picture";
import { PROGRAM_IMAGES, RETREAT_IMAGES, TEACHER_IMAGES } from "./siteImages";
import {
  SectionBadge,
  StarRating,
  ArrowCircleButton,
  GreenButton,
  OutlinedButton,
  SelectMenu,
} from "./Shared";
import imgFrame1000007866 from "../../assets/site/home-hero-tree-pose-mountains.webp";
import imgFrame1000007867 from "../../assets/site/texture-soft.webp";
import logoMark from "../../assets/site/logo-mark.svg";
import imgHome2 from "../../assets/site/home-next-retreat-valley.webp";
import imgP2044 from "../../assets/site/home-daily-yoga.webp";
import imgP2045 from "../../assets/site/home-daily-meditation.webp";
import imgP2046 from "../../assets/site/home-stays.webp";
import imgP2047 from "../../assets/site/home-meals.webp";
import imgScreenshot20250724At1547072 from "../../assets/site/home-about-singing-bowl.webp";
const imgP2048 = PROGRAM_IMAGES["yoga-course-for-beginners"];
const imgP2049 = PROGRAM_IMAGES["200-hrs-hatha-yoga-teacher-training"];
const imgP2050 = PROGRAM_IMAGES["200-hrs-vinyasa-yoga-teacher-training"];
const imgP2051 = PROGRAM_IMAGES["200-hrs-kundalini-yoga-teacher-training"];
const imgP2052 = RETREAT_IMAGES["15-days-meditation-and-yoga-retreat"];
import imgFrame1000007885 from "../../assets/site/texture-rainbow.webp";
import imgRectangle40277 from "../../assets/site/home-video-1.webp";
import imgRectangle40278 from "../../assets/site/home-video-2.webp";
import imgRectangle40317 from "../../assets/site/gallery-class-1.webp";
import imgRectangle40311 from "../../assets/site/gallery-terrace.webp";
import imgRectangle40316 from "../../assets/site/gallery-class-2.webp";
import imgRectangle40315 from "../../assets/site/gallery-shiva-statue.webp";
import imgRectangle40313 from "../../assets/site/gallery-ghat.webp";
import imgRectangle40314 from "../../assets/site/gallery-studio.webp";
import imgRectangle40318 from "../../assets/site/gallery-class-3.webp";
import imgVector1 from "../../assets/site/icon-flower-small.webp";
import imgClass from "../../assets/site/contact-class.webp";
import imgHome4 from "../../assets/site/home-booking.webp";

// ─── HERO ──────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="sec">
      <div className="hero-card h-[clamp(500px,calc(100svh-110px),860px)]">
        {/* Background — above fold: eager + high priority */}
        <picture>
          <source media="(max-width: 500px) and (max-aspect-ratio: 3/5)" {...phoneCrop(imgFrame1000007866, ["", "94vw", "clamp(500px, 100svh - 110px, 860px)"])} />
          <img {...LCP} loading="eager" decoding="async" {...fit(imgFrame1000007866, ["", "min(97vw, 1440px)", "clamp(500px, 100svh - 110px, 860px)"])} alt="" className="absolute inset-0 w-full h-full object-cover object-center" />
        </picture>
        <img loading="eager" decoding="async" src={imgFrame1000007867} alt="" className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-70" />

        {/* Content overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-10">
          <div className="relative bg-white/70 backdrop-blur-sm rounded-[20px] px-5 sm:px-10 lg:px-14 py-8 sm:py-12 flex flex-col items-center gap-5 lg:gap-7 max-w-[640px] w-full mx-auto text-center">
            <h1 className="flex flex-col items-center gap-3 lg:gap-4 text-[#151515]">
              <span className="t-eyebrow">Yoga Teacher Training &amp; Retreats in Rishikesh, India</span>
              <span className="t-h1">Awaken Your <br />Inner <span className="accent">Stillness</span></span>
            </h1>

            {/* Sub-text */}
            <p className="t-lead text-[#434a4a] max-w-[440px]">
              Join us for a transformative journey through yoga, breath, and meditation — in nature's embrace.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <OutlinedButton label="Explore Retreats" to="/retreats" />
              <GreenButton label="Book Your Spot" to="/application-form" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── WELCOME ──────────────────────────────────────────────────────────────────

function WelcomeSection() {
  return (
    <section className="sec">
      <div className="wrap flex flex-col items-center gap-8 lg:gap-12">
        {/* Lotus icon */}
        <div className="flex flex-col items-center gap-5 lg:gap-6">
          <img src={logoMark} alt="" loading="lazy" decoding="async" className="w-[90px] h-[90px] sm:w-[120px] sm:h-[120px] lg:w-[150px] lg:h-[150px]" />
          <SectionBadge text="Welcome to Shiva Yoga Niketan" />
        </div>
        {/* Quote */}
        <p className="t-quote text-[#151515] text-center max-w-[900px]">
          Shiva Yoga Niketan is the dream of a few simple yoga teachers who wish to live a quiet life in nature, and to instruct a small number of committed, advanced students — rooted in the universal principles of Love, Peace and Wisdom.
        </p>
      </div>
    </section>
  );
}

// ─── NEXT RETREAT ─────────────────────────────────────────────────────────────

// The first retreat in Rishikesh from Sanity.
function NextRetreatSection() {
  const { retreats } = useCms();
  const r = retreats?.filter((x) => x.location.startsWith("Rishikesh")).at(-1)
    ?? { name: "7 Days Meditation & Yoga Retreat", slug: "7-days-meditation-and-yoga-retreat", date: "Year-round", price: "From USD 400", tagline: "A week of yoga and meditation in Rishikesh, at the foot of the Himalayas." };
  return (
    <section className="sec">
      <div className="wrap flex flex-col lg:flex-row items-center gap-10 lg:gap-[100px]">
        {/* Image */}
        <div className="w-full lg:w-[46%] lg:shrink-0">
          <div className="w-full h-[300px] sm:h-[420px] lg:h-[560px] overflow-hidden rounded-t-[16px] lg:rounded-tl-[20px] lg:rounded-tr-[20px] rounded-b-[120px] sm:rounded-b-[200px] lg:rounded-b-[300px]">
            <img {...fit(imgHome2, ["(min-width: 1024px)", "min(46vw, 662px)", "560px"], ["(min-width: 640px)", "96vw", "420px"], ["", "94vw", "300px"])} alt="Retreat landscape" loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center lg:items-start gap-8 lg:gap-10 flex-1 text-center lg:text-left">
          <SectionBadge text="Next Retreat" />
          <h2 className="t-h2 text-[#151515]">{r.name} <br /><span className="accent">in Rishikesh</span></h2>
          <p className="t-label text-[#434a4a] opacity-80">
            {[r.date, r.price].filter(Boolean).join(" / ")}
          </p>
          <p className="t-lead text-[#434a4a] max-w-[520px]">
            {r.tagline}
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <ArrowCircleButton label="View Retreat" to={`/retreats/${r.slug}`} />
            <GreenButton label="Book Your Spot" to="/application-form" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── MODULE-LEVEL STATIC DATA ─────────────────────────────────────────────────
// Hoisted here so these objects are never recreated on re-render.

const WHATS_INCLUDED_ITEMS = [
  { img: imgP2044, title: "Daily Yoga Classes",        desc: "Grounding practices to start and end your day.",             borderRadius: "rounded-[clamp(70px,14vw,180px)_20px_20px_20px]" },
  { img: imgP2045, title: "Daily Meditation Classes",  desc: "Guided practices to ground, center, and awaken.",            borderRadius: "rounded-[clamp(70px,14vw,180px)_clamp(70px,14vw,180px)_20px_20px]" },
  { img: imgP2046, title: "Sustainable Stays",         desc: "Eco-friendly spaces designed for rest and renewal.",         borderRadius: "rounded-[20px_clamp(70px,14vw,180px)_20px_20px]" },
  { img: imgP2047, title: "Organic, plant-based meals",desc: "Plant-powered nourishment made with love.",                  borderRadius: "rounded-[20px_20px_clamp(70px,14vw,180px)_clamp(70px,14vw,180px)]" },
];

const STATS = [
  { number: "450+", label: "Hearts Reconnected Through Retreats",  cta: "Explore Retreats", to: "/retreats" },
  { number: "200",  label: "Hours in Every Teacher Training",      cta: "Explore Programs", to: "/programs" },
  { number: "98%",  label: "Of Guests Return or Recommend Us",     cta: "Explore Reviews", to: "/#reviews" },
];

// Homepage teacher-training / retreat showcase. `href` points each card to the
// right place — trainings have detail pages under /programs, the two retreats
// link to the retreats listing. Dates & prices are easy to edit here.
export const RETREATS = [
  { title: "Yoga Course for Beginners",      href: "/programs/yoga-course-for-beginners",              img: imgP2048, date: "4-Week Course",     location: "Rishikesh, India", type: "4 weeks",           price: "On request", desc: "For your own practice, from the very start: four weeks of postures, breathing, meditation and philosophy in Rishikesh." },
  { title: "200 Hr Hatha Yoga TTC",          href: "/programs/200-hrs-hatha-yoga-teacher-training",    img: imgP2049, date: "7 Jul – 3 Aug 2027", location: "Rishikesh, India", type: "Teacher Training", price: "USD 1450", desc: "A residential 200-hour Hatha teacher training: practice, philosophy, anatomy and teaching." },
  { title: "200 Hr Vinyasa Yoga TTC",        href: "/programs/200-hrs-vinyasa-yoga-teacher-training",  img: imgP2050, date: "7 Jul – 3 Aug 2027", location: "Rishikesh, India", type: "Teacher Training", price: "USD 1450", desc: "A residential 200-hour Vinyasa training, open to beginner trainees and practitioners alike." },
  { title: "200 Hr Kundalini Yoga TTC",      href: "/programs/200-hrs-kundalini-yoga-teacher-training",img: imgP2051, date: "7 Jul – 3 Aug 2027", location: "Rishikesh, India", type: "Teacher Training", price: "USD 1450", desc: "Blend academic knowledge with primary yoga practice on this residential program." },
  { title: "15 Days Meditation & Yoga Retreat", href: "/retreats",                                    img: imgP2052, date: "Year-round",        location: "Rishikesh, India", type: "Retreat",           price: "From USD 650", desc: "One of the most precise and affordable 15-day rejuvenating yoga experiences, offered all year round." },
  { title: "7 Days Meditation & Yoga Retreat",  href: "/retreats",                                    img: imgP2049, date: "Year-round",        location: "Rishikesh, India", type: "Retreat",           price: "From USD 400", desc: "A wonderful recreating holiday for beginners and instructors — understand your body and its patterns." },
];

const INSTRUCTORS = [
  { name: "Raj Singh",       title: "Hatha & Ashtanga Teacher",              slug: "raj-singh",       photo: TEACHER_IMAGES["raj-singh"] },
  { name: "Gokul Bisht",     title: "Anatomy & Physiology Teacher",          slug: "gokul-bisht",     photo: TEACHER_IMAGES["gokul-bisht"] },
  { name: "Shashank Badoni", title: "Eclectic Philosopher · Guest Faculty",  slug: "shashank-badoni", photo: TEACHER_IMAGES["shashank-badoni"] },
];

const REVIEWS = [
  { quote: "\"I came to this retreat overwhelmed by life. Each practice, each meal, each moment of stillness helped me soften. I found a sense of peace I hadn't felt in years — it truly changed something deep inside.\"", author: "Emily R., Roots of Stillness – Tuscany", img: initialsAvatar("Emily R") },
  { quote: "\"Something about the silence, the land, and the guided reflections helped me peel back layers I didn't even know I was holding onto. This retreat helped me see myself clearly, and I carry that with me every day.\"", author: "Alina K., The Inner Horizon – Sedona", img: initialsAvatar("Alina K") },
  { quote: "\"I had been living in my head for too long. The quiet mornings, the slow yoga, the nourishing food — they all helped me soften back into my body. I left feeling radiant and real again.\"", author: "Sofia G., Roots of Stillness – Tuscany", img: initialsAvatar("Sofia G") },
  { quote: "\"From the ocean meditations to the gentle movement sessions, every detail of the retreat felt like it was designed for deep healing. I left feeling lighter, clearer, and more connected to myself.\"", author: "David M., Sacred Flow – Bali", img: initialsAvatar("David M") },
  { quote: "The snow, the stillness, the candlelit evenings — it all created a space where I could finally slow down. This retreat helped me reconnect with the part of myself that knows how to just be.\"", author: "Jonas L., Winter of Presence – Finland", img: initialsAvatar("Jonas L") },
  { quote: "\"This wasn't just a break. It was a return to presence. The jungle, the people, the practices — they brought me back to my breath, to my body, to a feeling of aliveness I had forgotten.\"", author: "Priya S., Awaken in the Wild – Costa Rica", img: initialsAvatar("Priya S") },
  { quote: "\"There was something sacred about the whole experience. I felt held, seen, and supported — not just by the facilitators, but by the space itself. I returned home with more clarity and more heart.\"", author: "Mateo B., Sacred Flow – Bali", img: initialsAvatar("Mateo B") },
];

const VIDEO_THUMBS = [imgRectangle40277, imgRectangle40278];
const GALLERY_ROW1 = [imgRectangle40317, imgRectangle40311, imgRectangle40316];
const GALLERY_ALT = ["A large yoga class in white at the hall", "Morning practice on the terrace", "Students in boat pose on red mats", "The Shiva statue in the River Ganges, Rishikesh", "Bathing steps beside the River Ganges", "Boat pose practice in the wooden studio", "Students in prayer position during class"];
const GALLERY_ROW2 = [imgRectangle40315, imgRectangle40313, imgRectangle40314, imgRectangle40318];

// What a stay offers. Describes the days at the school and never promises to treat an illness.
// Facts come from the retreat and course pages: change them here if the daily programme changes.
const BENEFITS = [
  { id: "stress", label: "Stress & Tension",
    text: "Stepping away from daily noise is a good start. Our retreat days begin before sunrise with breathwork and a slow, grounding practice, and afternoons are free for rest or a walk in nature. Many people find that regular yoga and breathing practice help them feel calmer.",
    link: "See the 7-day yoga retreat", to: "/retreats/7-days-meditation-and-yoga-retreat" },
  { id: "stiffness", label: "Stiff Back, Neck & Shoulders",
    text: "Long hours of sitting leave many of us stiff. Our retreats in Rishikesh start the day with a slow, grounding practice and include workshops on alignment. Every session has variations for beginners, and groups are kept small. Tell your teacher about any pain or injury before class, so the practice can be adapted for you.",
    link: "See the yoga course for beginners", to: "/programs/yoga-course-for-beginners" },
  { id: "sleep", label: "Better Sleep Habits",
    text: "An early start and a quiet evening give the day a steady shape. Retreat evenings are for restorative yoga, yoga nidra (guided deep relaxation) or a candle-lit meditation. Fifteen days give you time to settle into this rhythm and take a simple evening routine home.",
    link: "See the 15-day yoga retreat", to: "/retreats/15-days-meditation-and-yoga-retreat" },
  { id: "food", label: "Simple Food & Daily Rhythm",
    text: "Meals at the school are vegetarian. On retreat, the morning practice is followed by a sattvic breakfast: fresh, simple food in the yogic tradition. Teachers and students share the same daily rhythm, so you can ask your questions over breakfast as easily as in class.",
    link: "Read about our school", to: "/about" },
];

// ─── TESTIMONIAL SUB-COMPONENTS (module-level — not nested inside parent) ─────
// Defining these inside TestimonialsSection would give React a new component
// type on every render, forcing full unmount/remount of all 9 instances.

type ReviewItem = { quote: string; author: string; img: string };

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <div className="bg-white rounded-[20px] p-6 lg:p-8 flex flex-col gap-5 break-inside-avoid mb-5 lg:mb-[30px]">
      <StarRating />
      <p className="t-body text-[#151515]">
        {review.quote}
      </p>
      <div className="flex items-center gap-4">
        <img src={review.img} alt="" loading="lazy" decoding="async" className="w-14 h-14 rounded-full object-cover shrink-0" />
        <p className="t-h5 text-[#074240]">
          {review.author}
        </p>
      </div>
    </div>
  );
}

function VideoCard({ src }: { src: string }) {
  return (
    <div className="relative h-[220px] sm:h-[300px] lg:h-[440px] rounded-[20px] overflow-hidden group break-inside-avoid mb-5 lg:mb-[30px]">
      <img
        {...fit(src, ["(min-width: 1024px)", "min(33vw, 470px)", "440px"], ["(min-width: 640px)", "50vw", "300px"], ["", "94vw", "220px"])}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ willChange: "transform" }}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
    </div>
  );
}

// ─── WHAT'S INCLUDED ──────────────────────────────────────────────────────────

function WhatsIncludedSection() {
  return (
    <section className="sec">
      <div className="wrap stack-lg">
        <h2 className="t-h2 text-[#151515] text-center">What&rsquo;s included</h2>
        <div className="grid-cards grid-cols-2 lg:grid-cols-4">
          {WHATS_INCLUDED_ITEMS.map((item) => (
            <div key={item.title} className="flex flex-col gap-3">
              <div className={`aspect-[4/5] lg:aspect-[3/4] w-full overflow-hidden ${item.borderRadius}`}>
                <img {...fit(item.img, ["(min-width: 1024px)", "min(24vw, 345px)", "min(32vw, 460px)"], ["", "48vw", "60vw"])} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <h3 className="t-h3 text-[#151515]">{item.title}</h3>
              <p className="t-small text-[#434a4a]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT / UNIQUE ───────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section className="sec bg-[#f8f3ed]">
      <div className="wrap flex flex-col lg:flex-row items-center gap-10 lg:gap-[100px]">
        {/* Content */}
        <div className="flex flex-col gap-5 lg:gap-7 flex-1 order-2 lg:order-1">
          <div className="flex flex-col gap-4 lg:gap-5">
            <SectionBadge text="About us" />
            <h2 className="t-h2 text-[#151515]">
              What Makes Shiva Yoga Niketan{" "}
              <span className="accent">Different</span>
            </h2>
          </div>
          <p className="t-body text-[#434a4a]">
            We are modeled around non-sectarian and non-religious teachings, rooted in the universal principles of Love, Peace and Wisdom. We consider all beings to be Divine, with the potential to live an amazing, healthy and peaceful life under any of the circumstances of this challenging modern lifestyle.
          </p>
          <p className="t-body text-[#434a4a]">
            We do not represent any particular tradition or style. Most of our teachers have their own gurus and practices, but we never impose a single path — we present the best wisdom from all traditions. We don't teach you what is Truth; instead, we assist you in finding your own Truth.
          </p>
          <div className="flex"><GreenButton label="Read Our Story" to="/about" /></div>
        </div>

        {/* Flower image */}
        <div className="order-1 lg:order-2 shrink-0 w-full max-w-[380px] sm:max-w-[480px] lg:max-w-none lg:w-[46%]">
          <div className="aspect-square overflow-hidden" style={{ borderRadius: "40% 40% 50% 50% / 40% 40% 50% 50%" }}>
            <img
              {...fit(imgScreenshot20250724At1547072, ["(min-width: 1024px)", "min(46vw, 662px)", "min(46vw, 662px)"], ["(min-width: 640px)", "480px", "480px"], ["", "380px", "380px"])}
              alt="Singing bowls being played during a sound-healing session"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────

function StatsSection() {
  return (
    <section className="sec">
      <div className="wrap grid grid-cols-1 sm:grid-cols-3">
        {STATS.map((stat, i) => (
          <div
            key={stat.number}
            className={`flex flex-col gap-4 py-7 first:pt-0 last:pb-0 sm:py-0 sm:px-6 lg:px-10 sm:first:pl-0 sm:last:pr-0 ${i > 0 ? "border-t sm:border-t-0 sm:border-l border-[#8b8a82]/30" : ""}`}
          >
            <p className="t-stat accent !text-[#151515]">{stat.number}</p>
            <p className="t-h3 text-[#074240]">{stat.label}</p>
            <div className="mt-auto flex pt-2"><ArrowCircleButton label={stat.cta} to={stat.to} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── UPCOMING RETREATS ────────────────────────────────────────────────────────

type Retreat = typeof RETREATS[0];


// Upcoming cards = programs + retreats marked "Show on homepage" in Sanity.
// Either half falls back to the built-in cards if that list isn't in Sanity yet.
const UPCOMING_IMGS = [imgP2048, imgP2049, imgP2050, imgP2051, imgP2052];
function useUpcoming(): Retreat[] {
  const { programs, retreats } = useCms();
  const progCards: Retreat[] = programs
    ? programs.filter((p) => p.featured).map((p, i) => ({
        title: p.title, href: `/programs/${p.slug}`, img: p.heroImg ?? PROGRAM_IMAGES[p.slug] ?? UPCOMING_IMGS[i % UPCOMING_IMGS.length],
        date: p.dates?.[0]?.period ?? p.duration ?? "", location: "Rishikesh, India",
        type: p.accreditation || p.badge, price: p.dates?.[0]?.price ?? p.fees?.[0]?.price ?? "On request", desc: p.cardSummary,
      }))
    : RETREATS.filter((r) => r.href.startsWith("/programs/"));
  const retreatCards: Retreat[] = retreats
    ? retreats.filter((r) => r.featured).map((r, i) => ({
        title: r.name, href: `/retreats/${r.slug}`, img: r.heroImg ?? RETREAT_IMAGES[r.slug] ?? UPCOMING_IMGS[(i + 4) % UPCOMING_IMGS.length],
        date: r.date, location: r.location, type: r.badge || "Retreat", price: r.price || "On request", desc: r.tagline,
      }))
    : RETREATS.filter((r) => !r.href.startsWith("/programs/"));
  return [...progCards, ...retreatCards];
}

function UpcomingRetreatsSection() {
  const upcoming = useUpcoming();
  return (
    <section className="sec !px-0">
      <div className="sec !py-0">
        <div className="wrap flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 pb-8 lg:pb-12">
          <div className="flex flex-col gap-3">
            <SectionBadge text="Teacher Training in Rishikesh" />
            <h2 className="t-h2 text-[#151515]">Yoga Teacher <span className="accent">Training</span></h2>
            <p className="t-label text-[#434a4a]">Hatha · Kundalini · Vinyasa · Meditation</p>
          </div>
          <div className="flex shrink-0"><OutlinedButton label="View all Programs" to="/programs" /></div>
        </div>
      </div>
      <CardRow label="Programs and retreats">
        {(duplicate) => upcoming.map((r) => (
          <PhotoCard
            key={`${r.href}-${duplicate}`} duplicate={duplicate} to={r.href} title={r.title} image={r.img}
            tags={[r.date, r.location, r.type]}
            info={[{ label: "Dates", value: r.date }, { label: "Location", value: r.location }, { label: "Style", value: r.type }, { label: "Fee", value: r.price }]}
            className="w-[min(78vw,320px)] sm:w-[340px] lg:w-[380px]"
          />
        ))}
      </CardRow>
    </section>
  );
}

// ─── TEAM ─────────────────────────────────────────────────────────────────────

function InstructorsSection() {
  // First 3 teachers listed in Sanity, else the built-in three.
  const { teachers } = useCms();
  const instructors = teachers
    ? teachers.filter((t) => t.listed).slice(0, 3).map((t) => ({ name: t.name, title: t.title, slug: t.slug, photo: t.photo ?? TEACHER_IMAGES[t.slug] ?? initialsAvatar(t.name) }))
    : INSTRUCTORS;
  return (
    <section className="sec">
      <div className="wrap stack-lg">
        <div className="flex flex-col items-center gap-3 text-center">
          <SectionBadge text="Meet our team" />
          <h2 className="t-h2 text-[#151515]">Meet the People <span className="accent">Who Make It Sacred</span></h2>
        </div>
        <div className="grid-cards sm:grid-cols-3">
          {instructors.map((t) => <TeacherCard key={t.slug} {...t} />)}
        </div>
        <div className="flex justify-center"><GreenButton label="Meet the Team" to="/teachers" /></div>
      </div>
    </section>
  );
}

// ─── COUNTDOWN ────────────────────────────────────────────────────────────────

// Defined outside any component so the reference is stable across renders

function useCountdown(target: number) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, target - Date.now());
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

// Counts down to the next 200-hour course that has a date in Sanity; hidden when there is none.
function CountdownSection() {
  const { programs } = useCms();
  const next = (programs ?? []).filter((p) => /^200/.test(p.title)).flatMap((p) => upcoming(p.dates)).sort((a, b) => a.start.getTime() - b.start.getTime())[0];
  const { d, h, m, s } = useCountdown(next?.start.getTime() ?? 0);
  if (!next) return null;

  const units = [
    { value: d, label: "Days" },
    { value: h, label: "Hrs" },
    { value: m, label: "Mins" },
    { value: s, label: "Secs" },
  ];

  return (
    <section className="sec">
      <div className="wrap relative rounded-[20px] overflow-hidden py-14 sm:py-20 lg:py-24 flex items-center justify-center">
        <img src={imgFrame1000007885} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
        <img src={imgFrame1000007867} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-85" />

        <div className="relative z-10 flex flex-col items-center gap-7 lg:gap-9 px-4 text-center">
          <h2 className="t-h2 text-[#151515]">Next 200 Hour <br /><span className="accent">Yoga Teacher Training</span></h2>
          <p className="t-lead text-[#151515]">{next.period}</p>

          {/* Timer */}
          <div className="grid grid-cols-4 gap-3 sm:gap-8 lg:gap-12" role="timer">
            {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center gap-1">
              <p className="accent tabular-nums !text-[#151515] leading-[1.2] text-[clamp(2.5rem,1.5rem+4.4vw,5.5rem)]">{String(unit.value).padStart(2, "0")}</p>
              <p className="t-label text-[#151515]">{unit.label}</p>
            </div>
            ))}
          </div>

          <ArrowCircleButton label="Book Your Spot" to="/application-form" />
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  return (
    <section id="reviews" className="sec">
      <div className="wrap flex flex-col gap-8 lg:gap-12">
        {/* Heading */}
        <h2 className="t-h2 text-[#151515] text-center">
          Stories of{" "}
          <span className="accent">Stillness & Transformation</span>
        </h2>

        {/* Masonry — 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 lg:gap-6">
          <ReviewCard review={REVIEWS[0]} />
          <VideoCard src={VIDEO_THUMBS[0]} />
          <ReviewCard review={REVIEWS[3]} />
          <ReviewCard review={REVIEWS[1]} />
          <ReviewCard review={REVIEWS[4]} />
          <VideoCard src={VIDEO_THUMBS[1]} />
          <ReviewCard review={REVIEWS[2]} />
          <ReviewCard review={REVIEWS[5]} />
          <ReviewCard review={REVIEWS[6]} />
        </div>

        <div className="flex justify-center">
          <GreenButton label="More Reviews" to="/contact#reviews" />
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────

function GallerySection() {
  const photos = [...GALLERY_ROW1, ...GALLERY_ROW2];
  return (
    <section className="sec">
      <div className="wrap grid grid-cols-2 sm:grid-cols-12 gap-3 lg:gap-5">
        {photos.map((img, i) => (
          <div key={i} className={`relative rounded-[20px] overflow-hidden aspect-square sm:aspect-[4/3] ${i === 1 ? "order-first col-span-2 !aspect-[2/1] sm:!aspect-[4/3] sm:order-none" : ""} ${i < 3 ? "sm:col-span-4" : "sm:col-span-3"}`}>
            <img {...fit(img, ["(min-width: 640px)", i < 3 ? "min(33vw, 470px)" : "min(25vw, 350px)", i < 3 ? "min(25vw, 353px)" : "min(19vw, 263px)"], ["", i === 1 ? "94vw" : "48vw", "48vw"])} alt={i === 1 ? "" : GALLERY_ALT[i]} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            {i === 1 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#f8f3ed]/80 p-3 text-center">
                <p className="t-eyebrow text-[#074240]">Photo gallery</p>
                <h2 className="t-h2-sm text-[#151515]">Retreat Life in Photos</h2>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── WELLNESS ─────────────────────────────────────────────────────────────────

function WellnessSection() {
  const [expanded, setExpanded] = useState<string>(BENEFITS[0].id);

  return (
    <section className="sec">
      <div className="wrap flex flex-col gap-7 lg:gap-9">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col gap-4 lg:gap-5">
            <SectionBadge text="Why Come to Rishikesh" />
            <h2 className="t-h2 text-[#151515]">
              How a Yoga Retreat in Rishikesh <span className="accent">Can Help You</span>
            </h2>
          </div>
          <img src={imgVector1} alt="" loading="lazy" decoding="async" className="w-[60px] h-[60px] lg:w-[120px] lg:h-[120px] shrink-0 hidden sm:block" />
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">
          {/* Accordion */}
          <div className="flex flex-col gap-3.5 w-full lg:w-[52%] lg:shrink-0">
            {BENEFITS.map((b) => {
              const isOpen = b.id === expanded;
              return (
                <div key={b.id} className={`rounded-[20px] px-5 lg:px-7 py-3 transition-colors duration-300 ${isOpen ? "bg-[#c3dbc5]" : "bg-white"}`}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`benefit-${b.id}`} onClick={() => setExpanded(isOpen ? "" : b.id)} className="acc-btn">
                      <span className="t-h4 text-[#151515]">{b.label}</span>
                      <ChevronDown size={20} aria-hidden="true" />
                    </button>
                  </h3>
                  <AccPanel id={`benefit-${b.id}`} open={isOpen}>
                    <div className="pb-2">
                      <p className="t-body text-[#151515]">{b.text}</p>
                      <Link to={b.to} className="t-body link tap">{b.link}</Link>
                    </div>
                  </AccPanel>
                </div>
              );
            })}
            <p className="t-small text-[#434a4a] px-1 pt-1">
              Yoga does not replace medical care. If you have a health condition, ask your doctor first and tell us before you book.
            </p>
          </div>

          {/* Image */}
          <div className="w-full lg:flex-1">
            <div className="w-full h-[300px] sm:h-[420px] lg:h-[520px] overflow-hidden rounded-t-[16px] lg:rounded-t-[20px] rounded-b-[120px] sm:rounded-b-[200px] lg:rounded-b-[300px]">
              <img {...fit(imgClass, ["(min-width: 1024px)", "min(48vw, 690px)", "520px"], ["(min-width: 640px)", "96vw", "420px"], ["", "94vw", "300px"])} alt="Yoga students in white stretching their arms out to the sides during a class in the practice hall" loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── BOOKING FORM ─────────────────────────────────────────────────────────────

function BookingSection() {
  const navigate = useNavigate();
  const { retreats } = useCms();
  const retreatOptions = retreats
    ? retreats.map((r) => ({ label: `${r.name} – ${r.location}`, value: r.slug }))
    : [
        { label: "Roots of Stillness – Tuscany",     value: "roots-of-stillness"  },
        { label: "Sacred Flow – Bali",               value: "sacred-flow"         },
        { label: "Awaken in the Wild – Costa Rica",  value: "awaken-in-the-wild"  },
        { label: "Winter of Presence – Finland",     value: "winter-of-presence"  },
        { label: "The Inner Horizon – Sedona",       value: "the-inner-horizon"   },
      ];
  const [retreat, setRetreat] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    setSending(true); setSendError(null);
    const res = await submitForm("Retreat booking (homepage)", { ...data, retreat, botcheck: fd.has("botcheck") });
    setSending(false);
    if (res.ok) navigate("/thank-you"); else setSendError(res.error);
  };

  return (
    <section className="sec">
      <div className="wrap flex flex-col lg:flex-row items-stretch gap-8 lg:gap-20">
        {/* Image — hidden on mobile, shown on tablet+ */}
        <div className="hidden md:block w-full lg:w-[44%] lg:shrink-0">
          <div className="w-full h-[360px] lg:h-[600px] overflow-hidden rounded-b-[16px] lg:rounded-b-[20px] rounded-t-[120px] sm:rounded-t-[200px] lg:rounded-t-[300px]">
            <img {...fit(imgHome4, ["(min-width: 1024px)", "min(44vw, 634px)", "600px"], ["", "96vw", "360px"])} alt="Booking" loading="lazy" decoding="async" className="w-full h-full object-cover object-center scale-x-[-1]" />
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 flex flex-col justify-center gap-7 lg:gap-9">
          <div className="flex flex-col gap-4 lg:gap-5">
            <SectionBadge text="Book your spot" />
            <h2 className="t-h2 text-[#151515]">
              Reserve Your Place{" "}
              <span className="accent">on the Retreat</span>
            </h2>
          </div>

          <form className="flex flex-col gap-3.5" onSubmit={onSubmit}>
            <CheckedField
              type="text"
              name="name"
              autoComplete="name"
              required
              aria-label="Your name"
              placeholder="Your Name"
              className="field"
            />
            <div className="flex flex-col sm:flex-row gap-3.5">
              <CheckedField
                type="tel"
                name="phone"
                autoComplete="tel"
                aria-label="Your phone"
                placeholder="Your Phone"
                className="field"
              />
              <CheckedField
                type="email"
                name="email"
                autoComplete="email"
                required
                aria-label="Your email"
                placeholder="Your Email"
                className="field"
              />
            </div>
            <SelectMenu value={retreat} onChange={setRetreat} placeholder="Choose a Retreat" options={retreatOptions} />
            <DatePicker name="date" placeholder="Preferred date" ariaLabel="Preferred date" />
            <Honeypot />
            <FormError message={sendError} />
            <button
              type="submit"
              disabled={sending}
              className="btn btn-sage w-full"
            >
              {sending ? "Sending…" : "Book Your Spot"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}


// ─── QUESTIONS ────────────────────────────────────────────────────────────────
function HomeFaqs() {
  const { programs, retreats } = useCms();
  return <FaqSection title="Yoga in Rishikesh: Common Questions" items={schoolFaqs(programs, retreats)} />;
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

export default function YogaLandingPage() {
  return (
    <div>
      <HeroSection />
      <WelcomeSection />
      <NextRetreatSection />
      <WhatsIncludedSection />
      <AboutSection />
      <StatsSection />
      <UpcomingRetreatsSection />
      <InstructorsSection />
      <CountdownSection />
      <TestimonialsSection />
      <GallerySection />
      <WellnessSection />
      <BookingSection />
      <HomeFaqs />
    </div>
  );
}