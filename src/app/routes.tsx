import { Outlet, redirect, useNavigation, type RouteObject } from "react-router";
import { useEffect, useState } from "react";
import { Navbar, Footer } from "./components/Shared";
import { RouteHead, CookieBanner, StickyMobileCTA, SkipLink } from "./components/SiteExtras";
import { ScrollManager } from "./components/SmoothScroll";
import { loadCms, takeNewerContent } from "./cms/content";
import { ErrorPage } from "./components/ErrorPage";
import logo from "../assets/site/logo-wide.svg";

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE CHUNKS — one importer per page.
// Shared by (a) the router's `lazy` loaders and (b) the prefetcher below, so a
// chunk fetched early on hover/idle is the exact same module the router uses
// (the browser + bundler cache it — no double download).
// ═══════════════════════════════════════════════════════════════════════════════
const pages = {
  home:           () => import("./components/YogaLandingPage"),
  contact:        () => import("./components/ContactPage"),
  teachers:       () => import("./components/TeachersPage"),
  teacher:        () => import("./components/TeacherProfilePage"),
  programs:       () => import("./components/ProgramsPage"),
  program:        () => import("./components/ProgramDetailPage"),
  about:          () => import("./components/AboutPage"),
  blog:           () => import("./components/BlogPage"),
  blogPost:       () => import("./components/BlogPostPage"),
  retreats:       () => import("./components/RetreatsPage"),
  retreat:        () => import("./components/RetreatDetailPage"),
  prices:         () => import("./components/PricesPage"),
  appointment:    () => import("./components/AppointmentPage"),
  thankYou:       () => import("./components/ThankYouPage"),
  privacy:        () => import("./components/PrivacyPolicyPage"),
  terms:          () => import("./components/TermsPage"),
  sitemap:        () => import("./components/SitemapPage"),
  notFound:       () => import("./components/NotFoundPage"),
} as const;
type PageKey = keyof typeof pages;

/** Converts an importer into React Router's `lazy` shape. */
const lazy = (key: PageKey) => async () => {
  try {
    return { Component: (await pages[key]()).default };
  } catch (err) {
    // Usually the site was updated while this tab was open, so the old page file is gone.
    // Reload once to pick up the new version; if that doesn't help, <ErrorPage /> is shown.
    if (navigator.onLine && firstReloadInAWhile()) {
      window.location.reload();
      return new Promise<never>(() => {}); // keep the current page until the reload happens
    }
    throw err;
  }
};

function firstReloadInAWhile() {
  try {
    const last = Number(sessionStorage.getItem("syn-reload-at") ?? 0);
    if (Date.now() - last < 60_000) return false;
    sessionStorage.setItem("syn-reload-at", String(Date.now()));
    return true;
  } catch {
    return false; // storage blocked: don't risk a reload loop
  }
}

/** Maps a pathname to the chunk that renders it (used by the prefetcher). */
function pageFor(pathname: string): PageKey | null {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/") return "home";
  const [, first, second] = p.split("/");
  const table: Record<string, [PageKey, PageKey?]> = {
    contact: ["contact"], teachers: ["teachers", "teacher"], programs: ["programs", "program"],
    about: ["about"], blog: ["blog", "blogPost"], retreats: ["retreats", "retreat"],
    "fees-and-registration": ["prices"], "application-form": ["appointment"], "thank-you": ["thankYou"],
    privacy: ["privacy"], terms: ["terms"], sitemap: ["sitemap"],
  };
  const hit = table[first];
  if (!hit) return null;
  return second ? hit[1] ?? hit[0] : hit[0];
}

const prefetched = new Set<PageKey>();
function prefetch(key: PageKey | null) {
  if (!key || prefetched.has(key)) return;
  prefetched.add(key);
  pages[key]().catch(() => prefetched.delete(key)); // allow retry if offline
}

// Respect "Data Saver" / very slow connections — no speculative downloads there.
function canSpeculate() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !(c?.saveData || /(^|-)2g$/.test(c?.effectiveType ?? ""));
}

// ── Prefetcher ────────────────────────────────────────────────────────────────
// 1. Intent: when a pointer hovers / a finger touches / keyboard focuses an
//    internal link, start downloading that page's chunk (~100–300 ms head start).
// 2. Idle: once the current page is idle, quietly warm the most-visited pages.
function usePrefetch() {
  useEffect(() => {
    if (!canSpeculate()) return;

    const onIntent = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.origin !== window.location.origin || a.target === "_blank") return;
      prefetch(pageFor(a.pathname));
    };
    document.addEventListener("pointerover", onIntent, { passive: true });
    document.addEventListener("touchstart", onIntent, { passive: true });
    document.addEventListener("focusin", onIntent);

    const IDLE_WARM: PageKey[] = ["programs", "program", "appointment", "contact", "retreats", "about"];
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const timer = window.setTimeout(() => {
      const run = () => IDLE_WARM.forEach((k, i) => window.setTimeout(() => prefetch(k), i * 250));
      ric ? ric(run, { timeout: 4000 }) : run();
    }, 2500); // wait until after first paint + LCP

    return () => {
      document.removeEventListener("pointerover", onIntent);
      document.removeEventListener("touchstart", onIntent);
      document.removeEventListener("focusin", onIntent);
      window.clearTimeout(timer);
    };
  }, []);
}

// ── Initial-load shell (only shown before the very first page chunk arrives) ──
// The outline of a page in soft blocks, so the real page seems to arrive sooner.
function PageLoader() {
  const block = "animate-pulse bg-[#e9e1d7]";
  return (
    <div className="flex min-h-screen flex-col bg-[#f8f3ed]" role="status" aria-label="Loading">
      <div className="border-b border-[#e8e0d8]">
        <div className="mx-auto flex h-16 max-w-[1520px] items-center justify-between px-[clamp(1rem,0.4rem+2.6vw,2.5rem)] lg:h-20">
          <img src={logo} width={478} height={96} alt="" className="h-10 w-auto object-contain lg:h-11 xl:h-12" />
          <div className="hidden gap-9 lg:flex">{[0, 1, 2, 3].map((i) => <div key={i} className={`h-3 w-20 rounded-full ${block}`} />)}</div>
          <div className={`h-6 w-7 rounded-[8px] lg:h-12 lg:w-[150px] lg:rounded-full ${block}`} />
        </div>
      </div>
      <div className="hero flex flex-col gap-5">
        <div className={`hero-card flex h-[clamp(420px,62svh,640px)] flex-col items-center justify-center gap-4 ${block}`}>
          <div className="h-8 w-[min(60vw,460px)] rounded-[12px] bg-[#f8f3ed] lg:h-12" />
          <div className="h-8 w-[min(44vw,320px)] rounded-[12px] bg-[#f8f3ed] lg:h-12" />
          <div className="h-3 w-[min(52vw,380px)] rounded-full bg-[#f8f3ed]" />
        </div>
        <div className="mx-auto grid w-full max-w-[1440px] gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => <div key={i} className={`h-[280px] rounded-[20px] ${i ? "hidden md:block" : ""} ${block}`} />)}
        </div>
      </div>
    </div>
  );
}

// ── Route-change progress bar ─────────────────────────────────────────────────
// The current page STAYS on screen while the next chunk loads (no blank flash /
// layout jump). A slim teal bar appears only if loading takes longer than 150 ms,
// so prefetched (instant) navigations show nothing at all.
function NavProgress({ active }: { active: boolean }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!active) { setVisible(false); return; }
    const t = window.setTimeout(() => setVisible(true), 150);
    return () => window.clearTimeout(t);
  }, [active]);
  if (!visible) return null;
  return (
    <div className="fixed top-0 inset-x-0 z-[90] h-[3px] overflow-hidden bg-[#c3dbc5]/50" role="progressbar" aria-label="Loading page">
      <div className="h-full w-1/3 bg-[#074240] rounded-full animate-[page-progress_1.1s_ease-in-out_infinite]" />
      <style>{`@keyframes page-progress { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }`}</style>
    </div>
  );
}

// ── Shared Root layout ────────────────────────────────────────────────────────
// Navbar & Footer mount ONCE and persist across all route transitions.
function Root() {
  const navigation = useNavigation();
  usePrefetch();

  return (
    <div className="min-h-screen bg-[#f8f3ed]">
      {/* Smooth scrolling + pre-paint scroll reset on route change (fixes footer flash). Must sit inside the router. */}
      <ScrollManager />
      {/* Keyboard users: first Tab stop jumps past the navbar to the page content. */}
      <SkipLink />
      {/* Per-route SEO head (title, meta, OG/Twitter, canonical, favicon, JSON-LD). */}
      <RouteHead />
      <NavProgress active={navigation.state === "loading"} />

      {/*
        Navbar is intentionally OUTSIDE the overflow-x-hidden wrapper below.
        `position: sticky` stops working when an ancestor has overflow set,
        so keeping Navbar here lets it stick to the real viewport edge.
      */}
      <Navbar />

      {/* overflow-x-hidden scoped to content + footer so wide sections are clipped without breaking the sticky navbar. "clip", not "hidden": hidden stops everything sticky inside. */}
      <div className="overflow-x-hidden supports-[overflow:clip]:overflow-x-clip pb-[72px] lg:pb-0">
        <main id="main-content" tabIndex={-1} className="relative z-[1] outline-none">
          <Outlet />
        </main>
        <Footer />
      </div>

      {/* Global chrome */}
      <StickyMobileCTA />
      <CookieBanner />
    </div>
  );
}

// ── Route config ──────────────────────────────────────────────────────────────
// React Router's own `lazy` fetches the chunk BEFORE rendering the route, so
// components never suspend during render.
// Exported separately so tests / pre-rendering can reuse the exact same routes.
export const routes: RouteObject[] = [
  {
    id: "root",
    path: "/",
    Component: Root,
    HydrateFallback: PageLoader,
    // Published content from Sanity (Programs, Retreats, Teachers, Blog) — fetched ONCE
    // per visit in a single request, before the first page renders (no content flicker).
    // Falls back to the built-in content if Sanity is slow (> 3.5 s) or unreachable.
    loader: () => loadCms(),
    shouldRevalidate: () => takeNewerContent(),
    // Safety net 1: the menu, footer or loader itself failed → stand-alone error page.
    ErrorBoundary: ErrorPage,
    children: [{
      // Safety net 2: one page failed → the menu and footer stay, only the page is replaced.
      ErrorBoundary: ErrorPage,
      children: [
      { index: true,              lazy: lazy("home") },
      { path: "contact",          lazy: lazy("contact") },
      { path: "teachers",         lazy: lazy("teachers") },
      { path: "teachers/:slug",   lazy: lazy("teacher") },
      { path: "programs",         lazy: lazy("programs") },
      { path: "programs/:slug",   lazy: lazy("program") },
      { path: "about",            lazy: lazy("about") },
      { path: "blog",             lazy: lazy("blog") },
      { path: "blog/:slug",       lazy: lazy("blogPost") },
      { path: "retreats",         lazy: lazy("retreats") },
      { path: "retreats/:slug",   lazy: lazy("retreat") },
      { path: "fees-and-registration", lazy: lazy("prices") },
      { path: "application-form", lazy: lazy("appointment") },
      // Old addresses (also in public/_redirects).
      { path: "prices",           loader: ({ request }) => redirect("/fees-and-registration" + new URL(request.url).search) },
      { path: "appointment",      loader: ({ request }) => redirect("/application-form" + new URL(request.url).search) },
      { path: "thank-you",        lazy: lazy("thankYou") },
      { path: "privacy",          lazy: lazy("privacy") },
      { path: "terms",            lazy: lazy("terms") },
      { path: "sitemap",          lazy: lazy("sitemap") },
      { path: "*",                lazy: lazy("notFound") }, // custom 404
      ],
    }],
  },
];
