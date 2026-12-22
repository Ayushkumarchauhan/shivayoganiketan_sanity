import { PageHero, PhotoCard } from "./Kit";
import { useCms } from "../cms/useCms";
import { RETREAT_IMAGES } from "./siteImages";

// ─── Images ──────────────────────────────────────────────────────────────────
import imgHeroRight from "../../assets/site/retreats-hero.webp";
const imgCard1 = RETREAT_IMAGES["roots-of-stillness"];
const imgCard2 = RETREAT_IMAGES["sacred-flow"];
const imgCard3 = RETREAT_IMAGES["awaken-in-the-wild"];
const imgCard4 = RETREAT_IMAGES["paths-of-awakening"];
const imgCard5 = RETREAT_IMAGES["winter-of-presence"];
const imgCard6 = RETREAT_IMAGES["the-inner-horizon"];

// ─── Retreat data ─────────────────────────────────────────────────────────────
interface Retreat {
  slug: string;
  name: string;
  date: string;
  location: string;
  category: string;
  img: string;
}

const CARD_FALLBACKS = [imgCard1, imgCard2, imgCard3, imgCard4, imgCard5, imgCard6];

// Built-in content — shown when Sanity has no published retreats.
const RETREATS: Retreat[] = [
  {
    slug: "roots-of-stillness",
    name: "Roots of Stillness",
    date: "September 18–24, 2027",
    location: "Tuscany, Italy",
    category: "Yoga & Meditation",
    img: imgCard1,
  },
  {
    slug: "sacred-flow",
    name: "Sacred Flow",
    date: "October 10–17, 2027",
    location: "Bali, Indonesia",
    category: "Intuitive Movement",
    img: imgCard2,
  },
  {
    slug: "awaken-in-the-wild",
    name: "Awaken in the Wild",
    date: "January 5–12, 2027",
    location: "Costa Rica",
    category: "Meditation & Clean Eating",
    img: imgCard3,
  },
  {
    slug: "paths-of-awakening",
    name: "Paths of Awakening",
    date: "January 5–12, 2027",
    location: "Costa Rica",
    category: "Meditation & Clean Eating",
    img: imgCard4,
  },
  {
    slug: "winter-of-presence",
    name: "Winter of Presence",
    date: "December 12–16, 2027",
    location: "Lapland, Finland",
    category: "Yin Yoga & Mindfulness",
    img: imgCard5,
  },
  {
    slug: "the-inner-horizon",
    name: "The Inner Horizon",
    date: "November 2–7, 2027",
    location: "Sedona, USA",
    category: "Spiritual Exploration",
    img: imgCard6,
  },
];


// ─── Page ─────────────────────────────────────────────────────────────────────
export default function RetreatsPage() {
  // Retreat cards come from Sanity when published; otherwise the built-in list below.
  const { retreats } = useCms();
  const list: Retreat[] = retreats
    ? retreats.map((r, i) => ({ slug: r.slug, name: r.name, date: r.date, location: r.location, category: r.badge, img: r.heroImg ?? RETREAT_IMAGES[r.slug] ?? CARD_FALLBACKS[i % CARD_FALLBACKS.length] }))
    : RETREATS;
  return (
    <div className="w-full">

      <PageHero long title={<>Yoga &amp; Meditation <span className="accent">Retreats</span></>} image={imgHeroRight} imageAlt="Woman sitting quietly in tall grass" imagePosition="object-top">
        <p className="t-lead text-[#434a4a] max-w-[480px]">
          Restorative yoga and meditation retreats designed to slow you down — daily practice, breathwork, nourishing food and time in nature.
        </p>
      </PageHero>

      {/* ── Retreats (from Sanity) ── */}
      <section className="sec">
        <h2 className="sr-only">All retreats</h2>
        <div className="wrap grid-cards sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <PhotoCard key={r.slug} to={`/retreats/${r.slug}`} title={r.name} image={r.img} cta="View Retreat" tags={[r.date, r.location, r.category]}
              info={[{ label: "Date", value: r.date }, { label: "Location", value: r.location }, { label: "Style", value: r.category }]} />
          ))}
        </div>
      </section>

    </div>
  );
}