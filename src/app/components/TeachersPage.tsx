import { BookingBox, PageHero, TeacherCard } from "./Kit";
import { SectionBadge } from "./Shared";
import { useCms } from "../cms/useCms";
import { initialsAvatar } from "./imagePlaceholder";
import { fit } from "./picture";
import { TEACHER_IMAGES } from "./siteImages";
import imgHeroPhoto from "../../assets/site/teachers-hero.webp";
const imgTeacher1 = TEACHER_IMAGES["raj-singh"];
const imgTeacher2 = TEACHER_IMAGES["gokul-bisht"];
const imgTeacher3 = TEACHER_IMAGES["shashank-badoni"];
const imgTeacher4 = TEACHER_IMAGES["gopal"];
import imgApptPhoto from "../../assets/site/teachers-appointment.webp";
import imgFounder from "../../assets/site/yogi-bhupesh.webp";





// ── Appointment section ───────────────────────────────────────────────────────
function AppointmentSection() {
  return (
    <section className="sec">
      <div className="wrap flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">
        {/* Photo */}
        <div
          className="w-full lg:w-[44%] h-[300px] sm:h-[400px] lg:h-[500px] rounded-[20px_clamp(90px,14vw,200px)_clamp(90px,14vw,200px)_20px] overflow-hidden shrink-0"
        >
          <img
            {...fit(imgApptPhoto, ["(min-width: 1024px)", "min(44vw, 634px)", "500px"], ["(min-width: 640px)", "96vw", "400px"], ["", "94vw", "300px"])}
            alt="Two students practising warrior pose"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Form */}
        <div className="w-full lg:flex-1 flex flex-col gap-6 lg:gap-8">
          <div>
            <h2 className="t-h2 text-[#151515]">
              Sign up for an <span className="accent">Appointment</span>
            </h2>
            <p className="t-small text-[#434a4a] mt-3">
              Book a session with one of our master teachers and begin your journey towards holistic well-being here in Rishikesh.
            </p>
          </div>

          <BookingBox full button="Book an Appointment" />
        </div>
      </div>
    </section>
  );
}

// ── Founder feature ───────────────────────────────────────────────────────────
const FOUNDER_INTRO = [
  "Yogi Bhupesh, one of the leading figures of the fitness movement in Rishikesh, is a yogic healer, traditional martial-art practitioner, thought leader, meditation and breathing expert, body-energy specialist, and much more.",
  "At the tender age of 12 he was drawn to yoga and meditation, and decided to embark on a lifelong journey of fitness. A widely travelled man, he gained his expertise under the tutelage of some of the world's finest fitness gurus. He holds two master's degrees — one in human consciousness and yogic sciences, and the other in philosophy.",
  "Under his guidance, more than 1,000 students have perfected the art of harmonizing the mind, body, and soul through his courses on yoga, breathing techniques, and — of course — his ultimate fitness programme (not for the faint-hearted): martial arts.",
  "The Okinawan Goju-Ryu style — a famous traditional martial-art form — lies at Bhupesh's core. He believes this form cultivates inner discipline far more than outward might and agility, and that harnessing this inner strength calls for the right mentor and steady guidance.",
  "With a deep love for life itself, Bhupesh — in addition to teaching yoga and martial arts — has organized many popular workshops on life skills that address the pressing problems of today's world: stress management, effective time management, and the power of positivity, to name just a few.",
];

const FOUNDER_TOPICS = [
  {
    title: "Yoga and Meditation",
    body: "Yoga is all about turning inwards. With a deep understanding of Hatha, Vinyasa, and Iyengar yoga, Bhupesh has helped people move beyond niche fitness into a world of holistic well-being. His years of practice are clearly reflected in his own demeanour and that of his students — a quality that has drawn several celebrities and renowned figures to seek his guidance. The fundamental unit of existence is the breath, and to treat any problem it is wise to begin healing at that level.",
  },
  {
    title: "Mind, Body, and Soul Connectivity",
    body: "In our busy lives, we often forget to listen to our soul. We blindly follow what our mind tells us, and the body follows suit — disturbing the balance between mind, body, and soul. Through yoga and meditation this balance and rhythm can be beautifully restored. Yogic guru Bhupesh has helped many attain this peace, and in doing so, make their lives better.",
  },
  {
    title: "Using Body Energies — Find the Key to Happiness and Health",
    body: "It is well known that we are governed by our energies. But when it comes to mastering the art of nurturing yourself with positive energy while minimizing the impact of the negative, Bhupesh has a whole world to reveal. Learn the dynamics of energy and its impact on our anatomy and our lives through a man who lives in a state of eternal bliss.",
  },
  {
    title: "Building Inner Discipline through Self-Hypnosis",
    body: "Whether it is yoga, meditation, or martial arts, every path requires building core discipline — turning inwards and settling into a state of self-hypnosis. This is not as easy as it sounds and calls for the right mentoring and hand-holding. Body awareness is extremely important, and every lock requires a different key. That is why Bhupesh believes in offering customized solutions based on each person's body type. Here is your opportunity to explore a whole new you, and to discover the treasure hidden within the universe of the body.",
  },
];

function FounderSection() {
  return (
    <section id="founder" className="sec">
      <div className="wrap flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        {/* Photo + title card */}
        <div className="w-full max-w-[360px] lg:w-[340px] xl:w-[400px] shrink-0 lg:sticky lg:top-24 flex flex-col gap-6">
          <div className="w-full aspect-square lg:aspect-[4/5] rounded-[20px] overflow-hidden">
            <img
              src={imgFounder}
              alt="Yogi Bhupesh, founder of Shiva Yoga Niketan, greeting with folded hands"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="tag self-start">
              Founder &amp; Owner
            </span>
            <h2 className="t-h2-sm text-[#151515]">
              Yogi Bhupesh
            </h2>
            <p className="t-lead accent">
              Unleashing the power within
            </p>
          </div>
        </div>

        {/* Narrative */}
        <div className="flex-1 flex flex-col gap-5 lg:gap-6">
          {FOUNDER_INTRO.map((para, i) => (
            <p key={i} className="t-body text-[#434a4a]">
              {para}
            </p>
          ))}

          <div className="flex flex-col gap-6 lg:gap-8 mt-2">
            {FOUNDER_TOPICS.map((topic) => (
              <div key={topic.title} className="flex flex-col gap-2">
                <h3 className="t-h3 text-[#151515]">
                  {topic.title}
                </h3>
                <p className="t-body text-[#434a4a]">
                  {topic.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Teachers data ─────────────────────────────────────────────────────────────

// Built-in list — shown when Sanity has no published teachers.
export const TEACHERS = [
  { name: "Raj Singh",       title: "Hatha & Ashtanga Teacher",      photo: imgTeacher1,  slug: "raj-singh" },
  { name: "Gokul Bisht",     title: "Anatomy & Physiology Teacher",  photo: imgTeacher2, slug: "gokul-bisht" },
  { name: "Shashank Badoni", title: "Eclectic Philosopher · Guest Faculty", photo: imgTeacher3, slug: "shashank-badoni" },
  { name: "Gopal",           title: "Hatha Yoga Master",             photo: imgTeacher4,  slug: "gopal" },
];

// ── Page ──────────────────────────────────────────────────────────────────────
export default function TeachersPage() {
  // Cards: Sanity teachers with "Show on the Teachers page" ticked, in Display order.
  const { teachers } = useCms();
  const list = teachers
    ? teachers.filter((t) => t.listed).map((t) => ({ name: t.name, title: t.title, slug: t.slug, photo: t.photo ?? TEACHER_IMAGES[t.slug] ?? initialsAvatar(t.name) }))
    : TEACHERS;
  return (
    <div>
      <PageHero long above={<SectionBadge text="Our Teachers" />} title={<>Professional <span className="accent">Yoga Teachers</span> in Rishikesh, India</>} image={imgHeroPhoto} imageAlt="Two women meditating side by side">
        <p className="t-lead text-[#434a4a] max-w-[480px]">
          &ldquo;All our trainers are true masters, each with 20 to 50 years of experience in teaching yoga. They guide you in a flexible, supportive environment and offer their full attention to every student.&rdquo;
        </p>
        <p className="t-label text-[#074240] max-w-[480px]">
          Yoga Masters · Spiritual Meditation · Pranayama &amp; Breathing Techniques · Shatkarmas Cleansing · Philosophy &amp; Satsang
        </p>
      </PageHero>

      {/* ── Founder ── */}
      <FounderSection />

      {/* ── Teacher grid ── */}
      <section className="sec">
        <div className="wrap flex flex-col gap-8 lg:gap-12">
          <h2 className="t-h2 text-[#151515] text-center">
            Meet Our Teachers
          </h2>
          <div className="grid-cards sm:grid-cols-2 lg:grid-cols-4">
            {list.map((t) => <TeacherCard key={t.slug} name={t.name} title={t.title} photo={t.photo} slug={t.slug} />)}
          </div>
        </div>
      </section>

      {/* ── Appointment section ── */}
      <AppointmentSection />

    </div>
  );
}