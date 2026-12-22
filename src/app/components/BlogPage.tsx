import { ArticleCard } from "./Kit";
import { useCms } from "../cms/useCms";
import { POST_IMAGES } from "./siteImages";

// ─── Direct relative imports — physically present in the repo ─────────────────
import coverFallback from "../../assets/site/article-2.webp";
import articles from "../cms/articles.json";

// ─── Static data — hoisted outside component (never re-created on re-render) ──
interface BlogPost {
  id: number;
  img: string;
  category: string;
  title: string;
  slug: string;
}

// Built-in list — shown only when Sanity cannot be reached.
const BLOG_POSTS: BlogPost[] = articles.map((a, i) => ({ id: i + 1, slug: a.slug, title: a.title, category: a.category, img: POST_IMAGES[a.slug] ?? coverFallback }));

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BlogPage() {
  // Posts from Sanity (newest first) when published; otherwise the built-in list.
  const { posts } = useCms();
  const list: BlogPost[] = posts
    ? posts.map((p, i) => ({ id: i + 1, img: p.img ?? POST_IMAGES[p.slug] ?? coverFallback, category: p.category, title: p.title, slug: p.slug }))
    : BLOG_POSTS;
  return (
    <div className="w-full">

      <section className="hero">
        <div className="hero-card !min-h-0 bg-[#c3dbc5] flex items-center justify-center px-6 py-12 sm:py-16 lg:py-20">
          <h1 className="t-h1 text-[#151515] text-center">Blog <span className="accent">&amp; Journal</span></h1>
        </div>
      </section>

      {/* ── Blog grid ── */}
      <section className="sec">
        <div className="wrap">
          <div className="grid-cards sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => <ArticleCard key={p.id} level={2} first={i === 0} to={`/blog/${p.slug}`} title={p.title} category={p.category} image={p.img} />)}
          </div>
        </div>
      </section>

    </div>
  );
}
