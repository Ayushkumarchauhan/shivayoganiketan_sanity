import { Link } from "react-router";
import { useCms } from "../cms/useCms";

const GROUPS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: "Main",
    links: [
      { to: "/", label: "Home" },
      { to: "/about", label: "About Us" },
      { to: "/teachers", label: "Our Teachers" },
      { to: "/contact", label: "Contact Us" },
      { to: "/fees-and-registration", label: "Fees & Registration" },
      { to: "/application-form", label: "Application Form" },
    ],
  },
  {
    title: "Programs",
    links: [
      { to: "/programs", label: "All Programs" },
      { to: "/programs/yoga-course-for-beginners", label: "Yoga Course for Beginners" },
      { to: "/programs/200-hrs-hatha-yoga-teacher-training", label: "200 Hrs Hatha Teacher Training" },
      { to: "/programs/200-hrs-vinyasa-yoga-teacher-training", label: "200 Hrs Vinyasa Teacher Training" },
      { to: "/programs/200-hrs-kundalini-yoga-teacher-training", label: "200 Hrs Kundalini Teacher Training" },
    ],
  },
  {
    title: "Retreats",
    links: [
      { to: "/retreats", label: "All Retreats" },
      { to: "/retreats/15-days-meditation-and-yoga-retreat", label: "15 Days Meditation & Yoga Retreat" },
      { to: "/retreats/7-days-meditation-and-yoga-retreat", label: "7 Days Meditation & Yoga Retreat" },
      { to: "/retreats/roots-of-stillness", label: "Roots of Stillness" },
      { to: "/retreats/sacred-flow", label: "Sacred Flow" },
      { to: "/retreats/winter-of-presence", label: "Winter of Presence" },
      { to: "/retreats/the-inner-horizon", label: "The Inner Horizon" },
      { to: "/retreats/awaken-in-the-wild", label: "Awaken in the Wild" },
      { to: "/retreats/paths-of-awakening", label: "Paths of Awakening" },
    ],
  },
  {
    title: "Teachers",
    links: [
      { to: "/teachers", label: "All Teachers" },
      { to: "/teachers/raj-singh", label: "Raj Singh" },
      { to: "/teachers/gokul-bisht", label: "Gokul Bisht" },
      { to: "/teachers/shashank-badoni", label: "Shashank Badoni" },
      { to: "/teachers/gopal", label: "Gopal" },
    ],
  },
  {
    title: "Journal",
    links: [
      { to: "/blog", label: "Blog & Journal" },
      { to: "/blog/gentle-yoga-for-older-beginners", label: "Gentle Yoga for Older Beginners: How to Start Safely" },
      { to: "/blog/returning-to-yoga-after-a-break", label: "Returning to Yoga After a Break: A Patient Four-Week Plan" },
      { to: "/blog/gurukul-way-learning-yoga-together", label: "Learning Yoga Together: What the Gurukul Way Teaches" },
      { to: "/blog/simple-morning-yoga-routine", label: "A Simple Morning Yoga Routine You Can Keep" },
      { to: "/blog/moving-with-the-breath-vinyasa", label: "Moving With the Breath: The Heart of Vinyasa" },
      { to: "/blog/hand-mudras-meditation-where-to-begin", label: "Hand Mudras in Meditation: Where to Begin" },
      { to: "/blog/practising-yoga-outdoors", label: "Practising Yoga Outdoors: What to Know Before You Roll Out the Mat" },
      { to: "/blog/silence-in-a-yoga-retreat", label: "Why Silence Belongs in a Yoga Retreat" },
      { to: "/blog/five-minute-gratitude-practice", label: "A Five-Minute Gratitude Practice to Close Your Day" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms & Conditions" },
      { to: "/sitemap", label: "Sitemap" },
    ],
  },
];

export default function SitemapPage() {
  // Detail-page links follow Sanity when published (keeps the "All …" link first).
  const cms = useCms();
  const dynamic: Record<string, { to: string; label: string }[] | null> = {
    Programs: cms.programs?.map((p) => ({ to: `/programs/${p.slug}`, label: p.title })) ?? null,
    Retreats: cms.retreats?.map((r) => ({ to: `/retreats/${r.slug}`, label: r.name })) ?? null,
    Teachers: cms.teachers?.map((t) => ({ to: `/teachers/${t.slug}`, label: t.name })) ?? null,
    Journal: cms.posts?.map((b) => ({ to: `/blog/${b.slug}`, label: b.title })) ?? null,
  };
  const groups = GROUPS.map((g) => (dynamic[g.title] ? { ...g, links: [g.links[0], ...dynamic[g.title]!] } : g));
  return (
    <div className="bg-[#f8f3ed]">

      <section className="sec">
        <div className="wrap flex flex-col gap-4">
          <h1 className="t-h1-long text-[#151515]">
            Sitemap
          </h1>
          <p className="t-body text-[#434a4a] max-w-[640px]">
            Every page of Shiva Yoga Niketan in one place. Choose a section below to jump straight
            to what you&rsquo;re looking for.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {groups.map((group) => (
            <div key={group.title} className="bg-white rounded-[20px] border border-[#e8e0d8] p-6 lg:p-8 flex flex-col gap-4">
              <h2 className="t-eyebrow text-[#151515]">
                {group.title}
              </h2>
              <nav className="flex flex-col gap-2.5" aria-label={`${group.title} pages`}>
                {group.links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="t-small text-[#434a4a] hover:text-[#074240] transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
