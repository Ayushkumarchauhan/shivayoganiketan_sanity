import { BookingBox, CardRow, PageHero, PhotoCard, TeacherCard } from "./Kit";
import { Link } from "react-router";
import { useCms } from "../cms/useCms";
import { StarRating, SectionBadge } from "./Shared";
import { initialsAvatar } from "./imagePlaceholder";
import { fit } from "./picture";
import { RETREAT_IMAGES, TEACHER_IMAGES } from "./siteImages";
// Images
import imgFrame from "../../assets/site/texture-soft.webp";
import imgHeroLeft from "../../assets/site/about-hero.webp";
import imgAbout from "../../assets/site/about-us.webp";
import imgStory1 from "../../assets/site/about-story-1.webp";
import imgStory2 from "../../assets/site/about-story-2.webp";
import imgStory3 from "../../assets/site/about-story-3.webp";
import imgFounder from "../../assets/site/yogi-bhupesh.webp";
const imgRetreat1 = RETREAT_IMAGES["roots-of-stillness"];
const imgRetreat2 = RETREAT_IMAGES["sacred-flow"];
const imgRetreat3 = RETREAT_IMAGES["awaken-in-the-wild"];
const imgRetreat4 = RETREAT_IMAGES["winter-of-presence"];
const imgRetreat5 = RETREAT_IMAGES["the-inner-horizon"];





const RETREAT_FALLBACKS = [imgRetreat1, imgRetreat2, imgRetreat3, imgRetreat4, imgRetreat5];

const SPECIALTIES = [
  { image: imgRetreat1, title: "Roots of Stillness", slug: "roots-of-stillness", date: "September 18–24, 2027", location: "Tuscany, Italy",   type: "Yoga & Meditation"         },
  { image: imgRetreat2, title: "Sacred Flow",         slug: "sacred-flow",        date: "October 10–17, 2027",  location: "Bali, Indonesia",  type: "Intuitive Movement"        },
  { image: imgRetreat3, title: "Awaken in the Wild",  slug: "awaken-in-the-wild", date: "January 5–12, 2027",   location: "Costa Rica",       type: "Meditation & Clean Eating" },
  { image: imgRetreat4, title: "Winter of Presence",  slug: "winter-of-presence", date: "December 12–16, 2027", location: "Lapland, Finland", type: "Yin Yoga & Mindfulness"    },
  { image: imgRetreat5, title: "The Inner Horizon",   slug: "the-inner-horizon",  date: "November 2–7, 2027",   location: "Sedona, USA",      type: "Spiritual Exploration"     },
];


// ── Testimonial card ──────────────────────────────────────────────────────────
function TestimonialCard({ quote, author, avatar }: { quote: string; author: string; avatar: string }) {
  return (
    <div className="card flex flex-col gap-5">
      <StarRating />
      <p className="t-body text-[#151515] flex-1">{quote}</p>
      <div className="flex items-center gap-4">
        <img src={avatar} alt="" loading="lazy" decoding="async" className="w-14 h-14 rounded-full object-cover shrink-0" />
        <p className="t-h5 text-[#074240]">{author}</p>
      </div>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  // Retreat cards: Sanity retreats marked "Show on homepage / About", else the built-in list.
  const { retreats, teachers } = useCms();
  const specialties = retreats
    ? retreats.filter((r) => r.featured).map((r, i) => ({ image: r.heroImg ?? RETREAT_IMAGES[r.slug] ?? RETREAT_FALLBACKS[i % RETREAT_FALLBACKS.length], title: r.name, slug: r.slug, date: r.date, location: r.location, type: r.badge }))
    : SPECIALTIES;
  // Team cards: the founder (see below), then the first 3 listed teachers from Sanity, else the built-in three.
  const team = teachers
    ? teachers.filter((t) => t.listed).slice(0, 3).map((t) => ({ name: t.name, title: t.title, slug: t.slug, photo: t.photo ?? TEACHER_IMAGES[t.slug] ?? initialsAvatar(t.name) }))
    : [
        { name: "Raj Singh",   title: "Hatha & Ashtanga Teacher",     slug: "raj-singh",   photo: TEACHER_IMAGES["raj-singh"] },
        { name: "Gokul Bisht", title: "Anatomy & Physiology Teacher", slug: "gokul-bisht", photo: TEACHER_IMAGES["gokul-bisht"] },
        { name: "Gopal",       title: "Hatha Yoga Master",            slug: "gopal",       photo: TEACHER_IMAGES["gopal"] },
      ];
  return (
    <div>

      {/* ── 1. Hero ── */}
      <PageHero
        title={<>Why Study <span className="accent">Yoga</span> With Us?</>}
        image={imgHeroLeft} imageAlt="Woman meditating with her hands in prayer"
        above={<SectionBadge text="About Us" />}
      >
        <p className="t-lead text-[#434a4a] max-w-[480px]">
          Authentic Hatha, Vinyasa and Kundalini yoga taught in the traditional way by experienced teachers in Rishikesh — the yoga capital of the world.
        </p>
      </PageHero>

      {/* ── 2. About Us ── */}
      <section className="sec">
        <div className="wrap flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">
          {/* Photo */}
          <div className="w-full lg:flex-none lg:w-[520px] xl:w-[600px] h-[360px] sm:h-[460px] lg:h-[500px] relative overflow-hidden rounded-tl-[clamp(120px,22vw,300px)] rounded-tr-[20px] rounded-bl-[20px] rounded-br-[20px] shrink-0">
            <img {...fit(imgAbout, ["(min-width: 1024px)", "600px", "500px"], ["(min-width: 640px)", "96vw", "460px"], ["", "94vw", "360px"])} alt="About Us" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            <img src={imgFrame} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-15 pointer-events-none" />
          </div>
          {/* Text */}
          <div className="flex flex-col gap-5 lg:gap-6">
            <h2 className="t-h2 text-[#151515]">About Us</h2>
            <p className="t-body text-[#434a4a]">
              Shiva Yoga Niketan is a yoga school in Muni Ki Reti, Rishikesh. We teach Hatha, Vinyasa and Kundalini yoga together with breathing practice, meditation and philosophy. Our groups are kept small, meals are vegetarian, and teachers and students share the same daily rhythm, so that questions can be asked over breakfast as easily as in class.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. Our Story ── */}
      <section className="sec">
        <div className="wrap flex flex-col lg:flex-row gap-5 lg:gap-[20px] items-stretch lg:min-h-[580px]">
          {/* Left: text + 2 small photos */}
          <div className="flex flex-col gap-8 lg:gap-12 justify-between w-full lg:w-[520px] xl:w-[620px] shrink-0 lg:h-full">
            <div className="flex flex-col gap-4 lg:gap-5">
              <h2 className="t-h2 text-[#151515]">Our Story</h2>
              <p className="t-body text-[#434a4a]">
                The school began as the dream of a few yoga teachers who wanted a quiet life close to nature and a handful of committed students to teach. That is still how we work. Some students arrive with years of practice and others with none at all, and we begin from where each of them stands.
              </p>
            </div>
            <div className="flex gap-4 lg:gap-[20px] h-[180px] sm:h-[240px] lg:h-[300px]">
              <div className="flex-1 relative rounded-[20px] overflow-hidden">
                <img {...fit(imgStory2, ["(min-width: 1024px)", "310px", "300px"], ["(min-width: 640px)", "50vw", "240px"], ["", "48vw", "180px"])} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                <img src={imgFrame} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-15 pointer-events-none" />
              </div>
              <div className="flex-1 relative rounded-[20px] overflow-hidden">
                <img {...fit(imgStory1, ["(min-width: 1024px)", "310px", "300px"], ["(min-width: 640px)", "50vw", "240px"], ["", "48vw", "180px"])} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                <img src={imgFrame} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-15 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right: tall asymmetric photo */}
          <div className="flex-1 min-w-0 h-[360px] sm:h-[460px] lg:h-auto relative rounded-tl-[20px] rounded-tr-[20px] rounded-bl-[20px] rounded-br-[clamp(120px,22vw,300px)] overflow-hidden">
            <img {...fit(imgStory3, ["(min-width: 1024px)", "min(60vw, 800px)", "640px"], ["(min-width: 640px)", "96vw", "460px"], ["", "94vw", "360px"])} alt="Our story" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" />
            <img src={imgFrame} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover mix-blend-hard-light opacity-15 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ── 4. Our Professional Team ── */}
      <section className="sec">
        <div className="wrap flex flex-col gap-8 lg:gap-12 items-center">
          <h2 className="t-h2 text-[#151515] text-center">
            Our Professional Team
          </h2>
          <div className="grid-cards sm:grid-cols-2 lg:grid-cols-4 w-full">
            {/* The founder has no profile page of his own: his card opens his section on the teachers page. */}
            <TeacherCard name="Yogi Bhupesh" title="Katha Vachak & Lecturer" slug="yogi-bhupesh" photo={imgFounder} to="/teachers#founder" tag="Founder" />
            {team.map((t) => <TeacherCard key={t.slug} {...t} />)}
          </div>
          <Link to="/teachers" className="btn btn-sage">
            Meet the Team
          </Link>
        </div>
      </section>

      {/* ── 5. Areas of Specialty / Retreats ── */}
      <section className="sec !px-0">
        <div className="sec !py-0">
          <div className="wrap flex flex-col items-center gap-3 pb-8 lg:pb-12 text-center">
            <SectionBadge text="Areas of Specialty" />
            <h2 className="t-h2 text-[#151515] max-w-[760px]">We can help you with the following conditions:</h2>
          </div>
        </div>
        <CardRow label="Retreats">
          {(duplicate) => specialties.map((r) => (
            <PhotoCard
              key={`${r.slug}-${duplicate}`} duplicate={duplicate} to={`/retreats/${r.slug}`} title={r.title} image={r.image} cta="View Retreat"
              tags={[r.date, r.location, r.type]}
              info={[{ label: "Date", value: r.date }, { label: "Location", value: r.location }, { label: "Style", value: r.type }]}
              className="w-[min(78vw,320px)] sm:w-[340px] lg:w-[380px]"
            />
          ))}
        </CardRow>
      </section>

      {/* ── 6. Testimonials ── */}
      <section className="sec">
        <div className="wrap flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="t-h2 text-[#151515]">
              Real People. Real Results
            </h2>
            <Link to="/contact#reviews" className="btn btn-sage self-start sm:self-auto shrink-0">
              More Reviews
            </Link>
          </div>
          <div className="grid-cards lg:grid-cols-3">
            <TestimonialCard
              quote={`"I came to this retreat overwhelmed by life. Each practice, each meal, each moment of stillness helped me soften. I found a sense of peace I hadn't felt in years — it truly changed something deep inside."`}
              author="Emily R., Roots of Stillness – Tuscany"
              avatar={initialsAvatar("Emily R")}
            />
            <TestimonialCard
              quote={`"Something about the silence, the land, and the guided reflections helped me peel back layers I didn't even know I was holding onto. This retreat helped me see myself clearly, and I carry that with me every day."`}
              author="Alina K., The Inner Horizon – Sedona"
              avatar={initialsAvatar("Alina K")}
            />
            <TestimonialCard
              quote={`"I had been living in my head for too long. The quiet mornings, the slow yoga, the nourishing food — they all helped me soften back into my body. I left feeling radiant and real again."`}
              author="Sofia G., Roots of Stillness – Tuscany"
              avatar={initialsAvatar("Sofia G")}
            />
          </div>
        </div>
      </section>

      {/* ── 7. Appointment CTA ── */}
      <section className="sec">
        <div className="wrap bg-[#c3dbc5] rounded-[20px] relative">
          {/* Subtle texture */}
          <img src={imgFrame} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full rounded-[20px] object-cover opacity-20 pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-7 lg:gap-9 items-center px-6 sm:px-10 lg:px-[80px] py-12 lg:py-[70px]">
            {/* Heading */}
            <div className="flex flex-col gap-4 items-center text-center max-w-[680px]">
              <SectionBadge text="Schedule your visit online" />
              <h2 className="t-h2 text-[#151515]">
                Take the next step and schedule an appointment today
              </h2>
            </div>

            <div className="w-full max-w-[860px]"><BookingBox full button="Book an Appointment" buttonClass="btn-teal" /></div>
          </div>
        </div>
      </section>

    </div>
  );
}