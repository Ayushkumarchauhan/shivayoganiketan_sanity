# File map

```
.github/workflows/     uptime.yml: checks every 30 minutes that the website opens
guidelines/            these documents
index.html             the frame of every page; loads the fonts
package.json           commands: dev, build
vite.config.ts         build settings
wrangler.jsonc         Cloudflare: serve "dist"; unknown addresses answer 404
netlify.toml           only for the old Netlify copy; delete together with it
public/                copied as they are: _headers, _redirects, robots.txt, favicons, fonts, og-cover.jpg, maintenance.html
scripts/pictures.ts    makes the smaller copies of all photos during the build
scripts/prerender.mjs  writes every page as HTML, sitemap.xml, llms.txt and 404.html during "npm run build"
studio/                the Sanity dashboard, a separate app
src/                   the website
```

`public/sitemap.xml`, `public/404.html` and `scripts/generate-sitemap.mjs` are older; the build writes its own newer versions over them.

## src/

| File or folder | What it does |
|---|---|
| `main.tsx` | Starts the site in the browser |
| `entry-server.tsx` | Makes the HTML for Google during the build |
| `app/App.tsx`, `app/routes.tsx` | All addresses, page frame, loading |
| `app/seo.ts` | Questions, dates and prices for search engines, taken from Sanity |
| `app/cms/` | Reads Sanity: `config.ts` (project), `client.ts`, `content.ts` (fields), `image.ts`, `RichText.tsx`, `useCms.ts`, `articles.json` (built-in articles) |
| `app/components/` | Pages and shared parts, see below |
| `assets/site/` | All pictures (`.webp`) and the logo (`logo-wide.svg`, `logo-mark.svg`) |
| `styles/` | `theme.css` (sizes, colours, classes), `tailwind.css`, `index.css` |

## Pages

| Address | File | Content comes from |
|---|---|---|
| `/` | `YogaLandingPage.tsx` | code, plus Sanity for retreats and teachers |
| `/programs`, `/programs/…` | `ProgramsPage.tsx`, `ProgramDetailPage.tsx` | Sanity |
| `/retreats`, `/retreats/…` | `RetreatsPage.tsx`, `RetreatDetailPage.tsx` | Sanity |
| `/teachers`, `/teachers/…` | `TeachersPage.tsx`, `TeacherProfilePage.tsx` | Sanity; the founder's part is in `TeachersPage.tsx` |
| `/blog`, `/blog/…` | `BlogPage.tsx`, `BlogPostPage.tsx` | Sanity |
| `/fees-and-registration` | `PricesPage.tsx` | Sanity prices |
| `/application-form` | `AppointmentPage.tsx` | code, plus Sanity for courses and dates |
| `/about` | `AboutPage.tsx` | code |
| `/contact` | `ContactPage.tsx` | code |
| `/privacy`, `/terms` | `PrivacyPolicyPage.tsx`, `TermsPage.tsx` | code |
| `/sitemap` | `SitemapPage.tsx` | automatic |
| `/thank-you` | `ThankYouPage.tsx` | code; hidden from Google |
| anything else | `NotFoundPage.tsx` | code |

`/prices` and `/appointment` are old addresses and forward to the new ones.

The lists `ALL_PROGRAMS`, `ALL_RETREATS`, `TEACHERS` and `BLOG_POSTS` in the page files are a **backup** for when Sanity does not answer. Do not edit
them to change the website.

## Shared parts

| File | Contains |
|---|---|
| `SiteExtras.tsx` | `SITE` (all contact data and keys), form delivery and field checks, cookie banner, visitor counting, titles for Google |
| `Shared.tsx` | Menu, search, footer, newsletter, buttons, stars, dropdown lists |
| `Kit.tsx` | Page header, cards, date and time pickers, booking box |
| `SmoothScroll.tsx` | Smooth scrolling. **Do not change**, owner's wish. |
| `ErrorPage.tsx` | Shown if a page breaks |
| `siteImages.ts` | Built-in photos by address name |
| `picture.ts` | Lets the browser choose the picture size that fits the screen |
| `iconPaths.ts` | Shapes of the review stars and the flower |
| `imagePlaceholder.ts` | Initials for people without a photo |

## Sanity dashboard (`studio/`)

`schemaTypes/` holds the forms (program, retreat, teacher, post). `seed/` holds one-time scripts and backups of the content; they have all been run.
Do not run them again: they would write over later edits.
