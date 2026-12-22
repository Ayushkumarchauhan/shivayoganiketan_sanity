import { useEffect, useState } from "react";
import { useRouteError } from "react-router";

// ─────────────────────────────────────────────────────────────────────────────
// ERROR PAGE — shown when something goes wrong, instead of a technical message.
// Three versions: no internet · website just updated · something went wrong.
// Kept free of Sanity content and shared components on purpose: whatever broke
// must not be able to break this page too. Links are plain <a> tags so that
// clicking one starts the website fresh.
// ─────────────────────────────────────────────────────────────────────────────
const TEXT = {
  offline: {
    title: "You are offline",
    body: "We can’t reach the internet right now. Check your connection. This page will come back by itself.",
  },
  updated: {
    title: "We’ve just updated the website",
    body: "Your page is from an older version. Refresh once to see the new one.",
  },
  crashed: {
    title: "A brief pause",
    body: "This page didn’t load properly. The rest of the website is fine. Please try again, or contact us and we’ll help you directly.",
  },
} as const;

export function ErrorPage() {
  const error = useRouteError();
  const [online, setOnline] = useState(typeof navigator === "undefined" || navigator.onLine);

  useEffect(() => {
    console.error("[site] Page failed:", error);
    document.title = "Something went wrong — Shiva Yoga Niketan";
    const back = () => window.location.reload();
    const lost = () => setOnline(false);
    window.addEventListener("online", back);
    window.addEventListener("offline", lost);
    return () => { window.removeEventListener("online", back); window.removeEventListener("offline", lost); };
  }, [error]);

  const message = error instanceof Error ? error.message : String(error ?? "");
  const kind = !online ? "offline" : /dynamically imported module|module script|Importing a module|preload/i.test(message) ? "updated" : "crashed";
  const { title, body } = TEXT[kind];

  return (
    <div role="alert" className="bg-[#f8f3ed] min-h-[70vh] flex items-center justify-center px-4 sm:px-6 py-16 sm:py-24">
      <div className="max-w-[640px] flex flex-col items-center text-center gap-7">
        <img src="/favicon-192.png" alt="Shiva Yoga Niketan" width={112} height={112} className="rounded-[24px]" />
        <h1 className="t-h1-long text-[#151515]">{title}</h1>
        <p className="t-body text-[#434a4a] max-w-[500px]">{body}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => window.location.reload()} className="btn btn-teal">
            Try again
          </button>
          <a href="/" className="btn btn-outline">
            Back to Home
          </a>
        </div>
        <p className="t-small text-[#434a4a]">
          Need help now? Call or WhatsApp <a className="text-[#074240] underline" href="tel:+917455855666">+91 74558 55666</a>
        </p>
      </div>
    </div>
  );
}
