import { Link } from "react-router";
import { fit } from "./picture";
import { PageHero, PhotoCard } from "./Kit";
import { useCms } from "../cms/useCms";
import { PROGRAM_IMAGES } from "./siteImages";
import imgHeroBg from "../../assets/site/texture-soft.webp";
import imgHeroPhoto from "../../assets/site/programs-hero.webp";
const imgP2044 = PROGRAM_IMAGES["yoga-course-for-beginners"];
const imgP2045 = PROGRAM_IMAGES["200-hrs-hatha-yoga-teacher-training"];
const imgP2046 = PROGRAM_IMAGES["200-hrs-vinyasa-yoga-teacher-training"];
import imgDiscountPhoto from "../../assets/site/programs-discount.webp";

// ── Program icons ───────────────────────────





// ── Photo program card (with image + yellow title) ───────────────────────────


// ── "Flipped" program card (sage green bg + text + button) ───────────────────


// ── Discount / CTA section ───────────────────────────────────────────────────
function DiscountSection() {
  return (
    <section className="sec">
      <div className="wrap flex flex-col lg:flex-row items-center gap-8 lg:gap-20">
        {/* Photo */}
        <div
          className="w-full lg:w-[46%] h-[300px] sm:h-[400px] lg:h-[460px] rounded-[clamp(90px,14vw,200px)_20px_clamp(90px,14vw,200px)_20px] overflow-hidden shrink-0 relative"
        >
          <img
            {...fit(imgDiscountPhoto, ["(min-width: 1024px)", "min(46vw, 662px)", "460px"], ["(min-width: 640px)", "96vw", "400px"], ["", "94vw", "300px"])}
            alt="Smiling student holding a rolled yoga mat"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 mix-blend-lighten opacity-10 overflow-hidden">
            <img loading="lazy" decoding="async" src={imgHeroBg} alt="" className="absolute w-[200%] h-full top-0 left-[-50%] max-w-none object-cover" />
          </div>
        </div>

        {/* Text + CTA */}
        <div className="w-full lg:flex-1 flex flex-col gap-8 lg:gap-10">
          <div className="flex flex-col gap-4 lg:gap-5">
            <p className="t-label text-[#074240]">
              Early Booking
            </p>
            <h2 className="t-h2 text-[#151515]">
              Book early and save on your teacher training.
            </h2>
            <p className="t-body text-[#434a4a]">
              Reserve your 200-hour course at least one month ahead and pay USD 1200 instead of USD 1450. Vegetarian meals, accommodation and course materials are included.
            </p>
          </div>
          <Link to="/fees-and-registration" className="btn btn-sage self-start">
            Find Out More
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
// ── Built-in cards (shown when Sanity has no published programs; also used to seed Sanity) ──
export const PROGRAM_CARDS = [
  { slug: "yoga-course-for-beginners", title: "Yoga Course for Beginners", image: imgP2044,
    description: "For your own practice, from the very start: four weeks of postures, breathing, meditation and philosophy in Rishikesh." },
  { slug: "200-hrs-hatha-yoga-teacher-training", title: "200 Hrs Hatha Yoga Teacher Training", image: imgP2045,
    description: "A comprehensive certification rooted in classical Hatha yoga — asana, alignment, philosophy, and the art of teaching." },
  { slug: "200-hrs-vinyasa-yoga-teacher-training", title: "200 Hrs Vinyasa Yoga Teacher Training", image: imgP2046,
    description: "Master the flowing, breath-linked sequences of Vinyasa and learn to guide dynamic, creative classes with confidence." },
  { slug: "200-hrs-kundalini-yoga-teacher-training", title: "200 Hrs Kundalini Yoga Teacher Training", image: imgP2044,
    description: "Awaken your energy through kriyas, mantra, and meditation — a transformative training in the yoga of awareness." },
];
const CARD_IMAGES = [imgP2044, imgP2045, imgP2046];

export default function ProgramsPage() {
  const { programs } = useCms();
  const cards = programs
    ? programs.map((p, i) => ({ slug: p.slug, title: p.title, description: p.cardSummary, tag: p.accreditation || p.badge || undefined, image: p.heroImg ?? PROGRAM_IMAGES[p.slug] ?? CARD_IMAGES[i % CARD_IMAGES.length] }))
    : PROGRAM_CARDS.map((c, i) => ({ ...c, tag: i === 0 ? "4 weeks" : undefined }));
  return (
    <div>
      <PageHero long title={<>Yoga Teacher Training <span className="accent">Programs</span></>} image={imgHeroPhoto} imageAlt="Three students in tree pose">
        <p className="t-lead text-[#434a4a] max-w-[480px]">
          Residential 200-hour Hatha, Vinyasa and Kundalini teacher training, plus a gentle beginner course, taught in Rishikesh, India.
        </p>
      </PageHero>

      {/* ── Programs (from Sanity) ── */}
      <section className="sec">
        <h2 className="sr-only">All programs</h2>
        <div className="wrap grid-cards sm:grid-cols-2">
          {cards.map((c) => (
            <PhotoCard key={c.slug} to={`/programs/${c.slug}`} title={c.title} image={c.image} description={c.description} tags={["Rishikesh, India", c.tag]} />
          ))}
        </div>
      </section>

      {/* ── Discount CTA ── */}
      <DiscountSection />

    </div>
  );
}