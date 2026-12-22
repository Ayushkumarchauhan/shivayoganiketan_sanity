import { ArticleCard, BookingBox, PageHero, PrevNext } from "./Kit";
import NotFoundPage from "./NotFoundPage";
import { usePageMeta, useJsonLd, absUrl, SITE } from "./SiteExtras";
import { useParams } from "react-router";
import { useMemo } from "react";
import { useCms } from "../cms/useCms";
import { initialsAvatar } from "./imagePlaceholder";
import { POST_IMAGES, TEACHER_IMAGES } from "./siteImages";

import imgArticle1 from "../../assets/site/article-1.webp";
import imgArticle2 from "../../assets/site/article-2.webp";

// ─────────────────────────────────────────────────────────────────────────────
// Teacher data
// ─────────────────────────────────────────────────────────────────────────────

// Built-in content — shown when Sanity has no published teachers (and used to seed Sanity).
export const TEACHERS = [
  // ── Real faculty (linked from /teachers). Verify education / cert / shifts — see Manual_Launch_Tasks.md ──
  {
    slug:        "raj-singh",
    name:        "Raj Singh",
    firstName:   "Raj",
    title:       "Hatha & Ashtanga Teacher",
    photo:       TEACHER_IMAGES["raj-singh"],
    phone:       "+91 74558 55666",
    office:      "+91 74558 55666",
    email:       "info@shivayoganiketan.com",
    bio1:        "Raj leads the daily Hatha and Ashtanga practice at Shiva Yoga Niketan. His classes focus on precise alignment, steady breath and building the strength and discipline that a lifelong practice needs — always taught in the traditional way, step by step.",
    bio2:        "Outside the shala Raj enjoys early-morning walks along the Ganges and time in the Himalayan foothills, and believes that a calm, simple daily routine is the foundation of every good practice.",
    education:   "Traditional yoga training, Rishikesh (to be confirmed)",
    cert:        "Yoga Alliance (to be confirmed)",
    expertise:   "Hatha & Ashtanga Yoga",
    experience:  "Senior faculty at Shiva Yoga Niketan",
    shifts:      [
      { day: "Monday",    time: "09:00 – 14:00" },
      { day: "Wednesday", time: "10:00 – 15:00" },
      { day: "Friday",    time: "08:00 – 13:00" },
      { day: "Tuesday",   time: "11:00 – 16:00" },
      { day: "Thursday",  time: "09:00 – 14:00" },
      { day: "Saturday",  time: "07:00 – 12:00" },
    ],
    art1Title:   "Learning Yoga Together: What the Gurukul Way Teaches",
    art1Tag:     "Tradition",
    art1Img:     imgArticle1,
    art1Slug:    "gurukul-way-learning-yoga-together",
    art2Title:   "Hand Mudras in Meditation: Where to Begin",
    art2Tag:     "Meditation",
    art2Img:     imgArticle2,
    art2Slug:    "hand-mudras-meditation-where-to-begin",
  },
  {
    slug:        "gokul-bisht",
    name:        "Gokul Bisht",
    firstName:   "Gokul",
    title:       "Anatomy & Physiology Teacher",
    photo:       TEACHER_IMAGES["gokul-bisht"],
    phone:       "+91 74558 55666",
    office:      "+91 74558 55666",
    email:       "info@shivayoganiketan.com",
    bio1:        "Gokul teaches the anatomy and physiology modules of our teacher training courses. He helps students understand how the body moves in each asana, how to practise safely, and how to adapt postures for different bodies and abilities.",
    bio2:        "His classes connect modern anatomy with traditional yogic knowledge, so that students leave able to teach with both confidence and care.",
    education:   "Traditional yoga training, Rishikesh (to be confirmed)",
    cert:        "Yoga Alliance (to be confirmed)",
    expertise:   "Yoga Anatomy & Physiology",
    experience:  "Senior faculty at Shiva Yoga Niketan",
    shifts:      [
      { day: "Monday",    time: "09:00 – 14:00" },
      { day: "Wednesday", time: "10:00 – 15:00" },
      { day: "Friday",    time: "08:00 – 13:00" },
      { day: "Tuesday",   time: "11:00 – 16:00" },
      { day: "Thursday",  time: "09:00 – 14:00" },
      { day: "Saturday",  time: "07:00 – 12:00" },
    ],
    art1Title:   "Learning Yoga Together: What the Gurukul Way Teaches",
    art1Tag:     "Tradition",
    art1Img:     imgArticle1,
    art1Slug:    "gurukul-way-learning-yoga-together",
    art2Title:   "Hand Mudras in Meditation: Where to Begin",
    art2Tag:     "Meditation",
    art2Img:     imgArticle2,
    art2Slug:    "hand-mudras-meditation-where-to-begin",
  },
  {
    slug:        "shashank-badoni",
    name:        "Shashank Badoni",
    firstName:   "Shashank",
    title:       "Eclectic Philosopher · Guest Faculty",
    photo:       TEACHER_IMAGES["shashank-badoni"],
    phone:       "+91 74558 55666",
    office:      "+91 74558 55666",
    email:       "info@shivayoganiketan.com",
    bio1:        "Shashank joins Shiva Yoga Niketan as guest faculty for yoga philosophy. His lectures explore the Yoga Sutras of Patanjali, the Bhagavad Gita and the wider Vedic tradition, and how their teachings apply to modern life.",
    bio2:        "Known for lively discussion and open questions, he encourages students to think deeply and experience philosophy as a living practice rather than theory.",
    education:   "Traditional yoga training, Rishikesh (to be confirmed)",
    cert:        "Yoga Alliance (to be confirmed)",
    expertise:   "Yoga Philosophy",
    experience:  "Senior faculty at Shiva Yoga Niketan",
    shifts:      [
      { day: "Monday",    time: "09:00 – 14:00" },
      { day: "Wednesday", time: "10:00 – 15:00" },
      { day: "Friday",    time: "08:00 – 13:00" },
      { day: "Tuesday",   time: "11:00 – 16:00" },
      { day: "Thursday",  time: "09:00 – 14:00" },
      { day: "Saturday",  time: "07:00 – 12:00" },
    ],
    art1Title:   "Learning Yoga Together: What the Gurukul Way Teaches",
    art1Tag:     "Tradition",
    art1Img:     imgArticle1,
    art1Slug:    "gurukul-way-learning-yoga-together",
    art2Title:   "Hand Mudras in Meditation: Where to Begin",
    art2Tag:     "Meditation",
    art2Img:     imgArticle2,
    art2Slug:    "hand-mudras-meditation-where-to-begin",
  },
  {
    slug:        "gopal",
    name:        "Gopal",
    firstName:   "Gopal",
    title:       "Hatha Yoga Master",
    photo:       TEACHER_IMAGES["gopal"],
    phone:       "+91 74558 55666",
    office:      "+91 74558 55666",
    email:       "info@shivayoganiketan.com",
    bio1:        "Gopal is a Hatha Yoga master whose teaching draws on the classical texts, including the Hatha Yoga Pradipika. His classes combine asana, pranayama, shatkarma and meditation as one complete, integrated practice.",
    bio2:        "Patient and grounded, he guides students of every level to find steadiness and ease in their practice.",
    education:   "Traditional yoga training, Rishikesh (to be confirmed)",
    cert:        "Yoga Alliance (to be confirmed)",
    expertise:   "Traditional Hatha Yoga",
    experience:  "Senior faculty at Shiva Yoga Niketan",
    shifts:      [
      { day: "Monday",    time: "09:00 – 14:00" },
      { day: "Wednesday", time: "10:00 – 15:00" },
      { day: "Friday",    time: "08:00 – 13:00" },
      { day: "Tuesday",   time: "11:00 – 16:00" },
      { day: "Thursday",  time: "09:00 – 14:00" },
      { day: "Saturday",  time: "07:00 – 12:00" },
    ],
    art1Title:   "Learning Yoga Together: What the Gurukul Way Teaches",
    art1Tag:     "Tradition",
    art1Img:     imgArticle1,
    art1Slug:    "gurukul-way-learning-yoga-together",
    art2Title:   "Hand Mudras in Meditation: Where to Begin",
    art2Tag:     "Meditation",
    art2Img:     imgArticle2,
    art2Slug:    "hand-mudras-meditation-where-to-begin",
  },
];

// ────────────────────────────────────────────────────────────────────────────
// Small reusable pieces
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
// Page component
// ─────────────────────────────────────────────────────────────────────────────

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// ── Content source: Sanity when published, otherwise the built-in TEACHERS ──
type Teacher = (typeof TEACHERS)[number] & {
  bioParas?: string[]; art1Slug?: string; art2Slug?: string;
  seo?: { metaTitle?: string; metaDescription?: string };
};

function useTeacherList(): Teacher[] {
  const { teachers, posts } = useCms();
  return useMemo(() => {
    if (!teachers) return TEACHERS;
    const tpl = TEACHERS[0];
    // "From the journal" cards: the two newest blog posts (or the built-in samples).
    const a1 = posts?.[0], a2 = posts?.[1];
    return teachers.map((t): Teacher => ({
      ...tpl,
      slug: t.slug, name: t.name, firstName: t.firstName, title: t.title,
      photo: t.photo ?? TEACHER_IMAGES[t.slug] ?? initialsAvatar(t.name),
      phone: t.phone || SITE.phoneDisplay, office: t.phone || SITE.phoneDisplay, email: t.email || SITE.email,
      bio1: t.bio[0] ?? "", bio2: t.bio[1] ?? "", bioParas: t.bio,
      education: t.education, cert: t.cert, expertise: t.expertise, experience: t.experience,
      shifts: t.shifts.length ? t.shifts : tpl.shifts,
      ...(a1 ? { art1Title: a1.title, art1Tag: a1.category, art1Img: a1.img ?? POST_IMAGES[a1.slug] ?? tpl.art1Img, art1Slug: a1.slug } : {}),
      ...(a2 ? { art2Title: a2.title, art2Tag: a2.category, art2Img: a2.img ?? POST_IMAGES[a2.slug] ?? tpl.art2Img, art2Slug: a2.slug } : {}),
      seo: t.seo,
    }));
  }, [teachers, posts]);
}

export default function TeacherProfilePage() {
  const params = useParams();
  const teachers = useTeacherList();
  // Unknown slug → real 404 (prevents "soft 404" duplicate pages in Google).
  if (!teachers.some((t) => t.slug === params.slug)) return <NotFoundPage />;
  return <TeacherProfile key={params.slug} slugParam={params.slug!} teachers={teachers} />;
}

function TeacherProfile({ slugParam, teachers }: { slugParam: string; teachers: Teacher[] }) {

  const idx   = teachers.findIndex((t) => t.slug === slugParam);
  const t     = teachers[idx >= 0 ? idx : 0];
  const prev  = idx > 0 ? teachers[idx - 1] : null;
  const next  = idx < teachers.length - 1 ? teachers[idx + 1] : null;

  usePageMeta({
    title: t.seo?.metaTitle || `${t.name} — ${t.title} | ${SITE.name}`,
    description: t.seo?.metaDescription || `Meet ${t.name}, ${t.title.toLowerCase()} at ${SITE.name} in Rishikesh, India. Learn about their background, teaching style and the courses they lead.`,
  });
  useJsonLd("syn-person-schema", {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t.name,
    jobTitle: t.title,
    worksFor: { "@type": "Organization", name: SITE.name, url: SITE.url },
    url: absUrl(`/teachers/${t.slug}`),
  });

  return (
    <div className="bg-[#f8f3ed]">

      <PageHero tone="white" title={t.name} image={t.photo} imageAlt={t.name} imagePosition="object-top" above={<span className="tag">{t.title}</span>}>
        <dl className="w-full max-w-[480px] t-body text-[#434a4a]">
          {[["Phone", t.phone], ...(t.office && t.office !== t.phone ? [["Office", t.office]] : []), ["Email", t.email]].map(([label, value]) => (
            <div key={label} className="flex gap-4 border-b border-[#8b8a82]/40 items-center py-0.5">
              <dt className="w-[64px] shrink-0">{label}</dt>
              <dd className="min-w-0 break-words"><a href={label === "Email" ? `mailto:${value}` : `tel:${value.replace(/[^+0-9]/g, "")}`} className="tap text-[#151515] hover:text-[#074240] transition-colors">{value}</a></dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* ── Main 2-col layout ── */}
      <section className="sec">
        <div className="wrap flex flex-col lg:flex-row gap-10 lg:gap-14 xl:gap-20 items-start">

          {/* Sidebar: Booking */}
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 order-last lg:order-none lg:sticky lg:top-24">
            <div className="card flex flex-col gap-4">
              <h2 className="t-eyebrow text-[#151515]">Book a Consultation</h2>
              <BookingBox />
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0 flex flex-col gap-12 lg:gap-16">

            {/* Biography */}
            <div className="flex flex-col gap-4 lg:gap-6">
              <h2 className="t-h2 text-[#151515]">
                Short Biography
              </h2>
              {(t.bioParas ?? [t.bio1, t.bio2]).filter(Boolean).map((para, i) => (
                <p key={i} className="t-body text-[#434a4a]">{para}</p>
              ))}
            </div>

            {/* Education */}
            <div className="flex flex-col gap-4 lg:gap-6">
              <h2 className="t-h2 text-[#151515]">
                Education &amp; Experience
              </h2>
              <div className="flex flex-col gap-3">
                {[
                { label: "Education",           value: t.education },
                { label: "Board Certification", value: t.cert },
                { label: "Field of Expertise",  value: t.expertise },
                { label: "Years of Practice",   value: t.experience },
              // Details still marked "to be confirmed" in Sanity stay hidden until they are filled in.
              ].filter(({ value }) => value && !/to be confirmed/i.test(value)).map(({ label, value }) => (
                <div key={label} className="flex flex-col sm:flex-row gap-1 sm:gap-8 border-b border-[#8b8a82]/40 py-3 sm:items-baseline">
                  <p className="t-eyebrow text-[#151515] sm:w-[210px] shrink-0">{label}</p>
                  <p className="t-body text-[#434a4a] flex-1">{value}</p>
                </div>
              ))}
            </div>
            </div>

            {/* Working Shifts */}
            <div className="flex flex-col gap-4 lg:gap-6">
              <h2 className="t-h2 text-[#151515]">
                Working Shifts
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:gap-4">
                {[...t.shifts].sort((a, b) => WEEK.indexOf(a.day.slice(0, 3)) - WEEK.indexOf(b.day.slice(0, 3))).map((s) => (
                  <div key={s.day} className="bg-white rounded-[20px] flex flex-col gap-1 py-4 px-3 text-center">
                    <p className="t-h5 text-[#151515]">{s.day}</p>
                    <p className="t-small text-[#434a4a] whitespace-nowrap">{s.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Articles */}
            <div className="flex flex-col gap-4 lg:gap-6">
              <h2 className="t-h2 text-[#151515]">
                Related Articles
              </h2>
              <div className="grid-cards sm:grid-cols-2">
                {[
                  { title: t.art1Title, tag: t.art1Tag, img: t.art1Img, slug: t.art1Slug },
                  { title: t.art2Title, tag: t.art2Tag, img: t.art2Img, slug: t.art2Slug },
                ].map((a) => <ArticleCard key={a.title} to={a.slug ? `/blog/${a.slug}` : "/blog"} title={a.title} category={a.tag} image={a.img} />)}
              </div>
            </div>

          </div>
        </div>
      </section>

      <PrevNext
        prev={prev && { to: `/teachers/${prev.slug}`, title: prev.name }}
        next={next && { to: `/teachers/${next.slug}`, title: next.name }}
      />

    </div>
  );
}