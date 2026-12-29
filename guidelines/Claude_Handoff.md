# Handoff for an AI assistant or a new developer

Updated 23 December 2026. Read this first, then `FileStructure.md` and `Design_Rules.md`.

## The project

Website of Shiva Yoga Niketan, a yoga school in Rishikesh. Live at <https://www.shivayoganiketan.com>.

- React 18, TypeScript, Vite 6, Tailwind CSS 4, React Router 7, Lenis for scrolling.
- Content of programs, retreats, teachers and posts: Sanity project `ntvvkd3p`, dataset `production`, read in the visitor's browser.
- Every page is also written as HTML during the build, for Google and AI tools (`scripts/prerender.mjs`). The build stops if Sanity does not answer.
- Hosting: Cloudflare Workers with static files. Domain registered at GoDaddy, DNS at Cloudflare.

## How it is connected

```
VS Code → git push → GitHub (main) ─┐
                                    ├→ Cloudflare builds and publishes → visitors, Google
Sanity → Publish → webhook ─────────┘
Forms → Web3Forms → bhupesh.yoga@gmail.com, label "Website Forms"
info@ and support@ → Cloudflare Email Routing → bhupesh.yoga@gmail.com
GitHub Actions → opens the website every 30 minutes → e-mail to bhupesh.yoga@gmail.com if it is down
```

## Accounts (no passwords in this folder, ever)

| Service | Account |
|---|---|
| Search Console, Business Profile, Analytics (`G-4TK3KCW4TN`), e-mail, forms inbox | bhupesh.yoga@gmail.com |
| Cloudflare, Web3Forms | handlingforbhupesh@gmail.com |
| GitHub | Ayushkumarchauhan, repository `shivayoganiketan_sanity` |
| Domain | GoDaddy |

## Rules from the owner

- Do not change `SmoothScroll.tsx`.
- No visible breadcrumbs. No play or pause button under moving rows.
- Logo colours stay as in the original logo.
- Small tags are outlined and square, on photos see-through black, so nobody takes a tag for a button (chosen 29 December 2026; they were lilac before).
- Only honest SEO: no invented reviews, numbers, certificates or claims. No stock photo for a named person.
- Blog articles are original texts signed by Yogi Bhupesh.
- Programs, retreats, teachers, articles and prices only in Sanity, never typed in code. The lists in the page files are a backup.
- The founder's photo is the standing one with folded hands.

## Technical rules

- `public/_redirects`: only 301 and 302 lines, otherwise Cloudflare refuses to publish.
- Links inside the site use `<Link to="…">` from `react-router`.
- Do not wrap the menu in an element with `overflow-hidden`; it stops sticking to the top.
- A new box with its own scroll bar needs the attribute `data-lenis-prevent`, or the page scrolls instead.
- Do not install the packages of `studio/` in the main folder; it is a separate app.
- No `tailwind.config.js`. Sizes, colours and spacing come from the classes in `Design_Rules.md`.
- A new page needs: the component, a line in `routes.tsx`, a title in `SEO_MAP` (`SiteExtras.tsx`), and a place in the menu or footer.
- A new Sanity field needs: `studio/schemaTypes` → `src/app/cms/content.ts` → the page → publish the dashboard → `Editing_Content_in_Sanity.md`.
- The subject text "Shiva Yoga Niketan website" in `submitForm` must stay: the Gmail filter looks for it.
- Never delete the Google TXT record or the mail records (MX, SPF, DKIM) at Cloudflare.

## Before you finish a change

1. `npm run build` ends without an error.
2. Look at the page at 375, 768, 1024 and 1440 px.
3. Add an entry to `CHANGELOG.md`; add owner's tasks to `Manual_Launch_Tasks.md`.

## Still open

See `Manual_Launch_Tasks.md`.
