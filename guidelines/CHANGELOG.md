# Changelog

Newest first. Add a short entry for every change: what and why. Shortened on 23 December 2026; the long version, with every file and test, is in the
Git history of this file (commit "Uptime alert", `ce1f6e3`).

## 23 December 2026

- **v1.6.2, lighter pictures:** every screen gets a picture of the right size (`scripts/pictures.ts`, `picture.ts`); Sanity photos are no longer blown up beyond their real size.
  Checked: 1,119 pictures on eight kinds of screens, none smaller than the screen can show. Home page: styles inside the page and the photo before the scripts.
  Last template text (backup articles on teacher pages) replaced.
- **v1.6.1, template leftovers removed:** `ZenShared.tsx` is now `Shared.tsx`; old Figma files, unused parts, seven unused pictures and about half of the installed
  packages are gone. Vite updated to 6.4.6 (security). The pages look the same: all compared on phone and desktop.
- **Guides cleaned up:** finished steps, old Netlify and Figma notes and repeated rules removed. The guides for Sanity and VS Code were rewritten in simple steps;
  `ZenRetreat_VS_Code_Guide.md` is now `VS_Code_Guide.md`.
- **Uptime alert:** `.github/workflows/uptime.yml` opens the website every 30 minutes; an e-mail is sent if three tries in a row fail.
- **Google Business Profile** opened again and filled in. Google Analytics seen working in Realtime.
- **Sanity → Cloudflare webhook:** publishing in Sanity builds the website again.

## 22 December 2026

- **Accounts:** Search Console, info@, support@ and all forms go to bhupesh.yoga@gmail.com. Cloudflare Web Analytics on.
- **v1.6.0, SEO and AI search:** every page is written as HTML in the build, with sitemap and `llms.txt` from Sanity; true 404 answers; old WordPress addresses
  forward; questions, dates and prices for search engines (`src/app/seo.ts`). Google Analytics starts only after consent.
- **v1.5.0:** all forms check what is typed. Real address and info@ everywhere. Lilac square tags. Founder's photo. Lotus icon. Pause button under moving rows removed.
  `/prices` became `/fees-and-registration`, `/appointment` became `/application-form`; the old addresses forward.
- **v1.3.0, design and accessibility:** one set of sizes (`Design_Rules.md`), shared parts in `Kit.tsx`, full-screen phone menu, own date picker, no breadcrumbs.
  Prices page follows Sanity; six invented packages removed. Nine original articles replaced copied ones. Six sample teachers and the invented comments removed. Moved to Cloudflare.
- **Error pages:** offline, "just updated" and 404 pages. A wrong value in Sanity no longer breaks a page.
- **Pictures:** placeholders replaced with the owner's photos (`.webp`). Dates moved to 2027.

## Before December 2026

- **31 October:** Sanity for programs, retreats, teachers and articles. Smooth scrolling (`SmoothScroll.tsx`). Faster loading. All forms connected to Web3Forms.
- **17 September:** 404, thank-you, privacy, terms and sitemap pages; cookie notice; titles for Google.
- **Start:** website exported from Figma.
