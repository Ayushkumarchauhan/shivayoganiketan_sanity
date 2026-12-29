# Changelog

Newest first. Add a short entry for every change: what and why. Shortened on 23 December 2026; the long version, with every file and test, is in the
Git history of this file (commit "Uptime alert", `ce1f6e3`).

## 29 December 2026

- **Beginners course, new page:** written for people who learn for themselves, not for future teachers: who it is for, six topics, the day, dates beside the fee, what is included,
  a comparison of all four courses and two new questions. "Teaching practicums" and the group discount are gone. Text: `studio/seed/beginners.json`; into Sanity with `update-beginners.mjs`.
- **All four course pages:** no tag in the header; duration, place, next start and certificate stand there instead. Dates in two columns beside the fee; past dates hide by themselves.
  "Previous / next course" is replaced by "Which course suits you?". Lunch is 1:00 to 2:00 pm.
- **Side cards on course pages:** on computers Book a Consultation stays in view below Our Programs while the text scrolls; side by side on tablets, stacked on phones. (`overflow-x-hidden` around the page had switched off everything sticky; now `clip`.)
- **New boxes in Sanity (Programs):** Choose this course if you, Choose another course if you, Certificate, Extra questions and answers.
- **About page:** "a small yoga school" is now "a yoga school", also in the page's Google description and the questions for search engines.
  Yogi Bhupesh (Katha Vachak & Lecturer) is the first card under Our Professional Team, with a Founder tag; it opens his section on the teachers page.
- **Home page, "How a Yoga Retreat in Rishikesh Can Help You"** (was "Supporting Your Journey Back to Balance"): four topics, each with an answer and a link; before, four of
  five had no text and did not open. No promise to treat an illness, and a line about medical care. Topic names are real headings. The massage photo is now a class photo.
- **Yoga Alliance claims removed** ("accredited", "compliant") from the courses, the home page and the Programs page, until the school is registered.
  In Sanity: `studio/seed/update-claims.mjs`.
- **Dropdowns** (questions on every page, course topics, home page topics) slide open and closed instead of jumping: one shared part, `AccPanel`.
- **Menu:** Home, Retreats & Programs, Our School, Contact Us. Retreats & Programs opens a wide panel (on phones a list): Rishikesh, around the world, programs, and "Compare all fees".
  A new retreat in Sanity lands in the right group by its location. "Pages" is now "Our School" (About Us, Our Teachers, Blog & Journal).
- **Loading screen:** the outline of a page instead of a spinner. Visitors rarely see it, because every page is already written as HTML.
- **Tags:** outline instead of lilac; on photos see-through black with white text (`tag-photo`).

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
