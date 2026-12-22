import { Check, Facebook, Link as LinkIcon, Share2, Twitter } from "lucide-react";
import { ArticleCard } from "./Kit";
import { submitForm, Honeypot, FormError, CheckedField, usePageMeta, useJsonLd, absUrl, SITE } from "./SiteExtras";
import NotFoundPage from "./NotFoundPage";
import { useState, useMemo } from "react";
import { useCms } from "../cms/useCms";
import articles from "../cms/articles.json";
import { RichText } from "../cms/RichText";
import type { PortableTextBlock } from "@portabletext/react";
import { useParams, Link } from "react-router";
import { initialsAvatar, LCP } from "./imagePlaceholder";
import { fit } from "./picture";
import imgPortrait from "../../assets/site/yogi-bhupesh.webp";
import imgFace from "../../assets/site/yogi-bhupesh-face.webp";
import { POST_IMAGES } from "./siteImages";

import imgTexture from "../../assets/site/texture-soft.webp";
import imgHero1 from "../../assets/site/article-2.webp";
import imgOverlay1 from "../../assets/site/texture-soft.webp";

// ─── Built-in articles (original texts) — used only when Sanity cannot be reached ─
const AUTHOR = "Yogi Bhupesh";
// The founder has a photo; any other writer gets a circle with initials.
const authorPhoto = (name: string) => (name === AUTHOR ? imgFace : initialsAvatar(name));
const authorPortrait = (name: string) => (name === AUTHOR ? imgPortrait : initialsAvatar(name));
const BLOG_POSTS: Post[] = articles.map((a, i) => ({
  id: i + 1, slug: a.slug, category: a.category, title: a.title, excerpt: a.excerpt, body: a.body as unknown as PortableTextBlock[],
  author: AUTHOR, date: "December 22, 2026", publishedAt: "2026-12-22", readTime: "2 min read",
}));

// ─── Social share buttons ─────────────────────────────────────────────────────
function SocialShare({ direction = "row" }: { direction?: "row" | "col" }) {
  const cls = `flex ${direction === "col" ? "flex-col" : "flex-row"} gap-2`;
  const btn = "icon-btn !w-11 !h-11 !bg-[#c3dbc5] hover:!bg-[#a8d0ac] text-[#151515]";
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const title = typeof document !== "undefined" ? document.title : "";
  const openShare = (href: string) => window.open(href, "_blank", "noopener,noreferrer,width=640,height=560");
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };
  // Instagram has no web share URL — use the native share sheet where available, otherwise copy the link.
  const nativeShare = async () => {
    if (navigator.share) { try { await navigator.share({ title, url }); } catch { /* dismissed */ } }
    else copy();
  };
  return (
    <div className={cls}>
      {/* Facebook */}
      <button type="button" onClick={() => openShare(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`)} className={btn} aria-label="Share on Facebook">
        <Facebook size={18} aria-hidden="true" />
      </button>
      {/* Twitter/X */}
      <button type="button" onClick={() => openShare(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`)} className={btn} aria-label="Share on X (Twitter)">
        <Twitter size={18} aria-hidden="true" />
      </button>
      {/* Instagram */}
      <button type="button" onClick={nativeShare} className={btn} aria-label="Share">
        <Share2 size={18} aria-hidden="true" />
      </button>
      {/* Link */}
      <button type="button" onClick={copy} className={btn} aria-label={copied ? "Link copied" : "Copy link"} title={copied ? "Link copied!" : "Copy link"}>
        {copied ? <Check size={18} aria-hidden="true" /> : <LinkIcon size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}

// ─── Author bio card ──────────────────────────────────────────────────────────
function AuthorCard({ name, bio }: { name: string; bio: string }) {
  return (
    <div className="bg-white rounded-[20px] overflow-hidden flex flex-col sm:flex-row gap-0">
      <div className="relative sm:w-[200px] lg:w-[240px] h-[180px] sm:h-auto shrink-0">
        <img src={authorPortrait(name)} alt={name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" />
      </div>
      <div className="flex flex-col gap-4 p-6 lg:p-8 justify-center flex-1">
        <div className="flex flex-col gap-1">
          <p className="t-h4 text-[#151515]">{name}</p>
          <p className="t-label text-[#434a4a]">Author</p>
        </div>
        <p className="t-small text-[#434a4a]">{bio}</p>
        <Link to="/teachers" className="btn btn-sage self-start">
          Meet the Teacher
        </Link>
      </div>
    </div>
  );
}

// ─── Related posts ────────────────────────────────────────────────────────────
function RelatedPosts({ items }: { items: { title: string; category: string; img: string; slug: string }[] }) {
  if (!items.length) return null;
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <h2 className="t-h2-sm text-[#151515]">Related Posts</h2>
      <div className="grid-cards sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <ArticleCard key={p.slug} to={`/blog/${p.slug}`} title={p.title} category={p.category} image={p.img} />)}
      </div>
    </div>
  );
}

// ─── Leave a Reply form ───────────────────────────────────────────────────────
function LeaveReply() {
  const [form, setForm] = useState({ name: "", email: "", comment: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    setSending(true); setSendError(null);
    const res = await submitForm("Blog comment", { ...form, post: window.location.pathname, botcheck: bot });
    setSending(false);
    if (res.ok) setSent(true); else setSendError(res.error);
  };

  return (
    <div id="leave-reply" className="flex flex-col gap-6 lg:gap-8">
      <h2 className="t-h2-sm text-[#151515]">Leave a Comment</h2>
      {sent ? (
        <div className="bg-[#c3dbc5] rounded-[20px] p-8 text-center">
          <p className="t-h4 text-[#151515]">Thank you for your comment!</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="form-grid">
          <div className="form-grid form-2">
            <CheckedField required placeholder="Your Name" aria-label="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field" />
            <CheckedField required type="email" placeholder="Your Email" aria-label="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field" />
          </div>
          <CheckedField area required rows={6} placeholder="Your comment..." aria-label="Your comment" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} className="field" />
          <Honeypot />
          <FormError message={sendError} />
          <button type="submit" disabled={sending} className="btn btn-sage justify-self-start">
            {sending ? "Sending…" : "Submit"}
          </button>
        </form>
      )}
    </div>
  );
}

// ─── Variant 1 Hero — gradient bg + title centred, hero image below ───────────
function HeroVariant1({ post }: { post: Post }) {
  return (
    <section className="sec">
      <div className="relative rounded-[20px] overflow-hidden">
        {/* Gradient texture bg */}
        <img loading="eager" decoding="async" src={imgTexture} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center gap-8 lg:gap-10 px-5 sm:px-10 pt-10 lg:pt-14 pb-0">
          {/* Category + title + meta */}
          <div className="flex flex-col items-center gap-4 lg:gap-6 max-w-[900px] text-center">
            <span className="tag">
              {post.category}
            </span>
            <h1 className="t-h1-long text-[#151515]">
              {post.title}
            </h1>
            {post.excerpt && <p className="t-lead text-[#434a4a] max-w-[680px]">{post.excerpt}</p>}
            {/* Author + date */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <div className="flex items-center gap-3">
                <img loading="eager" decoding="async" src={authorPhoto(post.author)} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
                <span className="t-h5 text-[#151515]">{post.author}</span>
              </div>
              <span className="t-h5 text-[#434a4a]">{post.date}</span>
              <span className="t-small text-[#434a4a]">{post.readTime}</span>
            </div>
          </div>

          {/* Hero image — overlaps bottom of the header section */}
          <div className="relative w-full rounded-t-[20px] overflow-hidden h-[280px] sm:h-[400px] lg:h-[500px]">
            <img {...LCP} loading="eager" decoding="async" {...fit(post.img ?? POST_IMAGES[post.slug] ?? imgHero1, ["(min-width: 1024px)", "min(96vw, 1360px)", "500px"], ["(min-width: 640px)", "94vw", "400px"], ["", "90vw", "280px"])} alt={post.imgAlt || post.title} className="absolute inset-0 w-full h-full object-cover object-center" />
            <img loading="eager" decoding="async" src={imgOverlay1} alt="" className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-10 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Variant 2 Hero — full-bleed image with title overlaid ───────────────────
function HeroVariant2({ post }: { post: Post }) {
  return (
    <section className="sec">
      <div className="relative rounded-[20px] overflow-hidden min-h-[420px] sm:min-h-[500px] lg:min-h-[600px] flex items-center">
        {/* Background: large full-bleed image */}
        <img {...LCP} loading="eager" decoding="async" {...fit(post.img ?? POST_IMAGES[post.slug] ?? imgHero1, ["(min-width: 1024px)", "min(97vw, 1440px)", "640px"], ["(min-width: 640px)", "96vw", "540px"], ["", "94vw", "460px"])} alt={post.imgAlt || post.title} className="absolute inset-0 w-full h-full object-cover object-center" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/65" />
        <img loading="eager" decoding="async" src={imgTexture} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-lighten pointer-events-none" />

        {/* Centered content */}
        <div className="relative z-10 flex flex-col items-center gap-5 lg:gap-6 px-6 sm:px-10 lg:px-[120px] py-16 lg:py-[80px] w-full text-center">
          <span className="tag">
            {post.category}
          </span>
          <h1 className="t-h1-long text-white max-w-[1000px]">
            {post.title}
          </h1>
          {post.excerpt && <p className="t-lead text-white max-w-[680px]">{post.excerpt}</p>}
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <div className="flex items-center gap-3">
              <img loading="eager" decoding="async" src={authorPhoto(post.author)} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
              <span className="t-h5 text-white">{post.author}</span>
            </div>
            <span className="t-h5 text-white">{post.date}</span>
            <span className="t-small text-white">{post.readTime}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
// ── Content source: Sanity when published, otherwise the built-in BLOG_POSTS ──
type Post = {
  id: number; slug: string; category: string; title: string; author: string; date: string; readTime: string;
  img?: string; imgAlt?: string; body?: PortableTextBlock[]; authorBio?: string; excerpt?: string; publishedAt?: string;
  seo?: { metaTitle?: string; metaDescription?: string };
};
const DEFAULT_AUTHOR_BIO = "Yogi Bhupesh is the founder and owner of Shiva Yoga Niketan in Muni Ki Reti, Rishikesh. He writes about yoga, meditation and simple daily practice.";

function usePostList(): Post[] {
  const { posts } = useCms();
  return useMemo(
    () => (posts ? posts.map((p, i): Post => ({ id: i + 1, ...p })) : BLOG_POSTS),
    [posts],
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const posts = usePostList();
  // Unknown slug → real 404 (prevents "soft 404" duplicate pages in Google).
  if (!posts.some((p) => p.slug === slug)) return <NotFoundPage />;
  return <BlogPost key={slug} slug={slug!} posts={posts} />;
}

function BlogPost({ slug, posts }: { slug: string; posts: Post[] }) {
  const idx  = posts.findIndex((p) => p.slug === slug);
  const post = posts[idx >= 0 ? idx : 0];
  // Related: up to 3 other posts (same category first) — or the built-in samples.
  const related = [...posts.filter((p) => p.slug !== slug && p.category === post.category), ...posts.filter((p) => p.slug !== slug && p.category !== post.category)]
        .slice(0, 3)
        .map((p) => ({ title: p.title, category: p.category, slug: p.slug, img: p.img ?? POST_IMAGES[p.slug] ?? imgHero1 }));
  const authorBio = post.authorBio || DEFAULT_AUTHOR_BIO;
  // The article, or just its summary while the article is still empty.
  const article = post.body?.length ? <RichText value={post.body} /> : <p className="t-body text-[#434a4a]">{post.excerpt ?? ""}</p>;

  // Real article title in <title>/OG + BlogPosting rich-result schema.
  usePageMeta({
    title: post.seo?.metaTitle || (post.title.length > 38 ? post.title : `${post.title} | ${SITE.name}`),
    description: post.seo?.metaDescription || post.excerpt || `${post.title} (${post.readTime}). ${post.category} insights by ${post.author} from the ${SITE.name} yoga journal in Rishikesh, India.`,
    type: "article",
    image: post.img,
  });
  const published = new Date(post.publishedAt || post.date);
  useJsonLd("syn-article-schema", {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    articleSection: post.category,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: SITE.ogImage } },
    ...(isNaN(published.getTime()) ? {} : { datePublished: published.toISOString().slice(0, 10) }),
    image: post.img ?? SITE.ogImage,
    mainEntityOfPage: absUrl(`/blog/${post.slug}`),
  });
  const isVariant2 = idx % 2 === 1; // odd-index posts use full-bleed variant

  return (
    <div className="w-full">

      {/* ── Hero (alternate between two variants) ── */}
      {isVariant2 ? <HeroVariant2 post={post} /> : <HeroVariant1 post={post} />}

      {/* ── Article body ── */}
      <section className="sec">
        <div className="wrap">

          {isVariant2 ? (
            /* ── Variant 2: left article + right sticky sidebar ── */
            <div className="flex flex-col lg:flex-row gap-10 xl:gap-[80px] items-start">
              {/* Left: article + share */}
              <div className="flex gap-5 flex-1 min-w-0">
                {/* Vertical share (desktop) */}
                <div className="hidden lg:flex flex-col gap-3 items-center pt-2 shrink-0">
                  <span className="t-h5 text-[#151515] mb-1">Share</span>
                  <SocialShare direction="col" />
                </div>
                {/* Article */}
                <div className="flex-1 min-w-0">
                  {article}
                </div>
              </div>

              {/* Right: author sidebar */}
              <div className="lg:w-[260px] xl:w-[300px] shrink-0 flex flex-col gap-6 lg:sticky lg:top-24">
                {/* Author mini-card */}
                <div className="bg-white rounded-[20px] overflow-hidden flex flex-col">
                  <div className="relative h-[180px]">
                    <img src={authorPortrait(post.author)} alt={post.author} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" />
                  </div>
                  <div className="p-5 flex flex-col gap-3">
                    <div>
                      <p className="t-h5 text-[#151515]">{post.author}</p>
                      <p className="t-label text-[#434a4a]">Author</p>
                    </div>
                    <p className="t-note text-[#434a4a]">
                      {authorBio}
                    </p>
                    <Link to="/teachers" className="btn btn-sage w-full">
                      Meet the Teacher
                    </Link>
                  </div>
                </div>

                {/* Share horizontal (mobile) + vertical label */}
                <div className="lg:hidden flex flex-col gap-3">
                  <p className="t-h5 text-[#151515]">Share</p>
                  <SocialShare direction="row" />
                </div>
              </div>
            </div>
          ) : (
            /* ── Variant 1: full-width article + sticky left share bar ── */
            <div className="flex gap-5 lg:gap-8 items-start">
              {/* Sticky left share column (desktop only) */}
              <div className="hidden lg:flex flex-col gap-3 items-center lg:sticky lg:top-24 shrink-0 pt-2">
                <span className="t-h5 text-[#151515] mb-1">Share</span>
                <SocialShare direction="col" />
              </div>

              {/* Main article */}
              <div className="flex-1 min-w-0">
                {article}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Author bio (full-width, only for Variant 1) ── */}
      {!isVariant2 && (
        <section className="sec-tight">
          <div className="wrap">
            <AuthorCard
              name={post.author}
              bio={authorBio}
            />
          </div>
        </section>
      )}

      {/* ── Mobile share bar ── */}
      <section className="lg:hidden px-4 sm:px-6 pb-8">
        <div className="wrap flex flex-col gap-3">
          <p className="t-h5 text-[#151515]">Share</p>
          <SocialShare direction="row" />
        </div>
      </section>

      {/* ── Related Posts ── */}
      <section className="sec-tight">
        <div className="wrap">
          <RelatedPosts items={related} />
        </div>
      </section>

      {/* ── Leave a Reply ── */}
      <section className="sec-tight">
        <div className="wrap">
          <LeaveReply />
        </div>
      </section>

    </div>
  );
}