# SEO Guide — Google, Maps and AI search

Updated 23 December 2026. Honest methods only: no fake reviews, no bought links, no hidden text, no claims that are not true.
All tools below use **bhupesh.yoga@gmail.com**.

## 1. Where it stands

- **Search Console:** domain verified, sitemap accepted, no penalty, no security problem. Indexing requested on 22 December for Home, Programs, the four courses, Fees, Retreats
  and the 7-day retreat. Ask only once per page. Never delete the Google TXT record in Cloudflare.
- **Why the site was missing in Google:** the old WordPress site had been hacked (casino and loan pages), and Google's visit on 16 December still found a `noindex` tag on the
  home page. Both are gone.
- **By itself at every build:** each page as HTML, `sitemap.xml`, `llms.txt` for AI assistants, questions, dates and prices from Sanity. A Publish in Sanity starts a build.
- Reviews are deliberately not marked up for Google.

## 2. Keywords and their page

Interest is from Google Trends (worldwide, 12 months, average of 0–100). Difficulty is an own estimate.

| Keyword | Interest | Page | Difficulty |
|---|---|---|---|
| shiva yoga niketan | – | Home | Low |
| yoga teacher training in rishikesh (india) | about 59 | Home, Programs | Very high |
| yoga school rishikesh | about 41 | About | High |
| yoga retreat in rishikesh | about 40 | Retreats | High |
| yoga ashram in rishikesh | about 28 | About | High |
| meditation retreat rishikesh | about 1 | Retreats | Medium |
| 200 hour hatha yoga teacher training in rishikesh | suggested by Google | Hatha course | High |
| 200 hour kundalini yoga teacher training in rishikesh | suggested by Google | Kundalini course | Medium |
| vinyasa yoga teacher training rishikesh | suggested by Google | Vinyasa course | High |
| yoga course for beginners rishikesh | suggested by Google | Beginner course | Medium |
| 7 day / 15 days yoga retreat in rishikesh | suggested by Google | Retreat pages | High / medium |
| yoga teacher training rishikesh cost / fees / price | suggested by Google | Fees & Registration | Medium |

Comparable schools have 200 to 800 Google reviews, years of links, a page on visa and travel, and many articles.

## 3. What to expect (estimate, no promise)

| Time | Likely |
|---|---|
| 1–4 weeks | Pages appear in Google; first place for "shiva yoga niketan" is realistic |
| 1–3 months | AI answers begin to use the website; first views for long searches |
| 3–6 months | Page 1–3 for some long searches, with reviews and articles every month |
| 6–12 months or more | A chance on "yoga retreat rishikesh", "yoga school rishikesh" |
| Not predictable | "yoga teacher training in rishikesh" |

## 4. What you do

1. **Reviews:** send past students <https://g.page/r/CVV0ErojlYPiEAE/review>. No gifts, none written by yourself. Answer every one.
2. **One article a month** by Yogi Bhupesh, from his own experience. Good first ones: what 200-hour training costs and why; Hatha, Vinyasa or Kundalini: which to choose;
   visa and travel to Rishikesh; a real day at the school.
3. **Same facts everywhere:** Facebook, Tripadvisor, AyurUniverse, yoga.in, AddressGuru, IndiaMART: new e-mail, same address, phone and prices.
4. **Bing Webmaster Tools:** <https://www.bing.com/webmasters> → import from Search Console.
5. **Yoga Alliance:** see `Manual_Launch_Tasks.md`.

## 5. Google Business Profile (Maps)

<https://business.google.com/locations>. Open and filled in: description, three categories, six services, WhatsApp, hours.

- **Hours:** Monday to Saturday 8:00–18:00. If they change, change Google, `SITE.openingHours` (`SiteExtras.tsx`) and `ContactPage.tsx`.
- **Every month:** a few own photos and one post (next course date, new article).
- Do not put keywords into the business name; Google can suspend the profile for it.

## 6. Counting visitors

| Tool | Shows |
|---|---|
| [Search Console](https://search.google.com/search-console) | Searches people used, position, clicks |
| [Google Analytics](https://analytics.google.com) (`G-4TK3KCW4TN`) | Visitors, country, source, forms sent, taps on phone, WhatsApp and e-mail. Only people who press **Accept**. |
| Cloudflare → Observability → Analytics → Web analytics | Page views without cookies |

- In Analytics, *Admin → Events*: mark `generate_lead` and `contact` as **key events**.
- Links you share: add where, for example `https://www.shivayoganiketan.com/?utm_source=instagram&utm_medium=bio`.
- Microsoft Clarity (heat maps) is prepared: its Project ID goes into `clarityId` in `SiteExtras.tsx`.

## 7. For developers

- **Webhook:** Cloudflare → Settings → Builds → Deploy Hooks → `sanity`; Sanity → manage → API → Webhooks → "Rebuild website on Cloudflare". Keep the address secret.
  To check it: publish a change, then see "Last triggered" in Cloudflare.
- **AI crawlers:** leave them allowed in Cloudflare → AI Crawl Control, and leave **Bot fight mode** and **AI Labyrinth** off.
