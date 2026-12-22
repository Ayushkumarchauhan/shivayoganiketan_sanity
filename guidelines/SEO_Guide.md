# SEO Guide — Google and AI search

Written 22 December 2026. White-hat only: no fake reviews, no bought links, no hidden text, no claims that are not true.

## 1. What was wrong

| Finding | How it was checked |
|---|---|
| **Google holds no page of this website.** | `site:shivayoganiketan.com` gives no result |
| **The old WordPress site was hacked.** Its backup holds casino and loan pages in Spanish, Turkish, Portuguese and Ukrainian. This is a likely reason for the first point, not a proven one; Search Console shows it. | Database in the WordPress backup |
| **Pages were empty without JavaScript.** AI crawlers do not run JavaScript, so ChatGPT and others used AyurUniverse and travel sites instead. | Fetched the live homepage |
| **Every address answered "OK"**, also the spam ones, so Google could not see that they are gone. | Tested |
| Google Maps shows **Temporarily closed**. | Google Maps |

## 2. What was changed in the website

- Every page is written to its own HTML file while building (`scripts/prerender.mjs`). If Sanity does not answer, the build stops and the online version stays.
- Unknown and spam addresses answer a true 404. Fifteen old WordPress addresses forward to the matching new page.
- `sitemap.xml` and `llms.txt` (facts for AI assistants) are written from Sanity at every build.
- Questions and answers on Home and on every course, built from Sanity prices and dates (`src/app/seo.ts`).
- Structured data: school, founder, courses with dates and prices, questions, articles. Reviews are deliberately not marked up.
- The sample retreat "Whispers of Stillness" was replaced by the real 7-day retreat and the next real course date.

## 3. Keywords and their page

Relative interest is from Google Trends (worldwide, last 12 months, average of 0–100). Exact monthly numbers need a Google Ads account and are not known.

| Keyword | Interest | Page | Difficulty (own estimate) |
|---|---|---|---|
| shiva yoga niketan | – | Home | Low |
| yoga teacher training in rishikesh (india) | about 59 | Home, Programs | Very high |
| yoga school rishikesh | about 41 | About | High |
| yoga retreat in rishikesh | about 40 | Retreats | High |
| yoga ashram in rishikesh | about 28 | About | High |
| meditation retreat rishikesh | about 1 | Retreats | Medium |
| 200 hour hatha yoga teacher training in rishikesh | in Google's suggestions | Hatha course | High |
| 200 hour kundalini yoga teacher training in rishikesh | in Google's suggestions | Kundalini course | Medium |
| vinyasa yoga teacher training rishikesh | in Google's suggestions | Vinyasa course | High |
| yoga course for beginners rishikesh | in Google's suggestions | Beginner course | Medium |
| 7 day / 15 days yoga retreat in rishikesh | in Google's suggestions | Retreat pages | 7 days high, 15 days medium |
| yoga teacher training rishikesh cost / fees / price | in Google's suggestions | Fees & Registration | Medium |

Schools looked at: Samadhi Yoga Ashram, Aatm Yogashala, Rishikul Yogshala, Yogkulam, Raj Yoga Rishikesh, Vinyasa Yogashala. They have what this
site still lacks: 10 or more years of links, 200 to 800 Google reviews, prices per room type, a page on visa and travel, and many articles.

## 4. What to expect

Nobody can promise a position or a date. As an estimate, counted from the day Search Console is set up and shows no penalty:

| Time | Likely |
|---|---|
| 1–4 weeks | Pages appear in Google; first place for "shiva yoga niketan" is realistic |
| 1–3 months | AI answers begin to use this website; first views for long searches (kundalini, beginners, 15 days, fees) |
| 3–6 months | Page 1–3 for some long searches, if reviews and articles are added every month |
| 6–12 months or more | A chance on "yoga retreat rishikesh", "yoga school rishikesh" |
| Not predictable | "yoga teacher training in rishikesh": strong schools with hundreds of reviews |

If Search Console shows a security problem or manual action, add several weeks for Google's review.

## 5. Your steps

**Done on 22 December 2026 with bhupesh.yoga@gmail.com:** domain verified in Search Console (TXT record in Cloudflare; never delete it), sitemap
accepted, no manual action, no security problem, only one user. Indexing requested for Home, Programs, the four courses, Fees, Retreats and the 7-day retreat.
**Why the home page was missing:** Google's last visit (16 December) found a `noindex` tag on it. The new website does not have that tag on normal pages.
Ask only once per page: asking again does not make it faster. The report "Pages" fills after a day or two.

1. **Search Console** (done, for reference): <https://search.google.com/search-console> → *Add a website* → **Domain** → `shivayoganiketan.com`. Google gives a TXT text;
   add it in Cloudflare → DNS → Records. Then:
   - *Security & Manual Actions*: read both pages. If something is listed, the reason is the old hacked site, which is gone. Ask for a review.
   - *Settings → Users*: remove anyone you do not know.
   - *Sitemaps*: add `sitemap.xml`.
   - *URL inspection*: enter the home page and each course page → **Request indexing**.
2. **Bing Webmaster Tools**: <https://www.bing.com/webmasters> → import from Search Console. ChatGPT search also uses Bing's results.
3. **Google Business Profile**: see part 6.
4. **Same facts everywhere**: Facebook, Tripadvisor, AyurUniverse, yoga.in, AddressGuru, IndiaMART: new e-mail, same address, same phone, same prices.
5. **Real reviews**: send past students your Google review link. Never offer a gift for one, never write one yourself.
6. **Yoga Alliance**: the website says "Yoga Alliance". The school was not found in a search of their directory. Send the link of your RYS page so it
   can be shown, or the wording must be changed.
7. **Rebuild when Sanity changes** (connected and tested 23 December 2026): publishing a program, retreat, teacher or post in Sanity starts a new build at Cloudflare.
   Cloudflare: Settings → Builds → Deploy Hooks → `sanity`. Sanity: manage → API → Webhooks → "Rebuild website on Cloudflare". Keep the address secret.
   To check it: publish a change, then see "Last triggered" beside the hook in Cloudflare. The older webhook "Sanity publish" belongs to Netlify.
   Visitors always see new Sanity content at once; this keeps Google's copy equal.
8. **One useful article a month** by Yogi Bhupesh, from his own experience. Good first ones: what 200-hour training costs in Rishikesh and why; Hatha, Vinyasa or
   Kundalini: which to choose; visa and travel to Rishikesh; a real day at the school.

## 6. Google Business Profile (Maps)

Managed with **bhupesh.yoga@gmail.com** at <https://business.google.com/locations>.

**Done on 23 December 2026:** "Temporarily closed" removed (owner confirmed the school is open); description rewritten; categories Yoga Retreat Center (main),
Yoga studio, Meditation Centre; six services; WhatsApp; website `https://www.shivayoganiketan.com/`. Google may check changes for about a day.

Hours: Monday to Saturday 8:00–18:00, as on the website. If they change, change both: `SITE.openingHours` and `ContactPage.tsx`, and Google.

**Open:** PIN code (needs the map pin placed by hand), facilities under *More*, own photos.

**Every month:** a few new photos of your own, one post (next course date, new article), an answer to every review, and the review link to students who finish:
<https://g.page/r/CVV0ErojlYPiEAE/review>. Do not put keywords into the business name; Google can suspend the profile for it.

## 7. Counting visitors

| Tool (all free) | Shows | Status |
|---|---|---|
| Google Search Console | Searches people used, position in Google, clicks | Set up first, see part 5 |
| Google Analytics 4 | Visitors, country, source, pages, forms sent, taps on phone / WhatsApp / e-mail | Added 22 December 2026: `G-4TK3KCW4TN` |
| Cloudflare Web Analytics | Page views without cookies, so also people who decline them | On since 22 December 2026: Cloudflare → Observability → Analytics → Web analytics |
| Microsoft Clarity | Heat maps and recordings of how people use a page | Website is ready; needs your ID |
| Bing Webmaster Tools | Searches in Bing | See part 5 |

**Google Analytics:** <https://analytics.google.com> → *Start measuring* → account and property "Shiva Yoga Niketan", India, Rupee or US Dollar → **Web** →
`https://www.shivayoganiketan.com` → leave *Enhanced measurement* on → copy the **Measurement ID** (`G-…`) into `gaMeasurementId` in
`src/app/components/SiteExtras.tsx`. Later, at *Admin → Events*, mark `generate_lead` and `contact` as **key events**.
**Clarity:** <https://clarity.microsoft.com> → new project → the Project ID goes into `clarityId`, same file.
Both count only visitors who press **Accept** on the cookie notice.

**Old codes** from the WordPress theme, not used here: `UA-148369140-1` and `UA-125111456-1` (Google switched this kind off in July 2023) and
`AW-997950013` (a Google Ads account; add it only if you own it and advertise again).

**Links you share:** add where it was shared, then Analytics can tell them apart, for example
`https://www.shivayoganiketan.com/?utm_source=instagram&utm_medium=bio`.

## 8. AI assistants and agents (checked 22 December 2026)

- Cloudflare → AI Crawl Control → Security: none of the 36 listed crawlers is blocked. Leave it that way, and leave **Bot fight mode** and **AI Labyrinth** off.
- Cloudflare → Agent Readiness → Diagnostics: 3 of 5 "Quick wins"; the fourth (Content Signals) is now in `robots.txt`. The fifth, *Markdown for Agents*, needs
  the paid Pro plan and is not needed: the pages are plain HTML and there is `llms.txt`.
- The higher levels (logins, tools, payments for agents) are for shops and software. WebMCP is still an experiment in Chrome. Nothing to do.
