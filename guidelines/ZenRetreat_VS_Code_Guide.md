# Shiva Yoga Niketan — VS Code and publishing guide

Rewritten 23 December 2026 for the present setup (Cloudflare, Sanity, `.webp` pictures). The older Netlify and Figma version is in the Git history.

**Do you need this guide?** Courses, retreats, teachers, blog posts and prices are changed in Sanity, without code: see
`Editing_Content_in_Sanity.md`. Use this guide for everything else: page texts, pictures, design.

---

## 1. How a change goes live

| You change | Where | What happens |
|---|---|---|
| Program, retreat, teacher, post, price | Sanity → **Publish** | Visitors see it at once. Cloudflare builds the site again by itself, so Google's copy follows after a minute or two. |
| Text, picture, design, setting | VS Code → Git push | GitHub receives it, Cloudflare builds and publishes it by itself. |

Nothing has to be uploaded by hand. Netlify is no longer used.

## 2. First time on a new computer

1. Install **Node.js** (LTS) from <https://nodejs.org>, **Git** from <https://git-scm.com> and **VS Code** from <https://code.visualstudio.com>.
2. In VS Code: **Terminal → New Terminal**, then:

```bash
git clone https://github.com/Ayushkumarchauhan/shivayoganiketan_sanity.git
cd shivayoganiketan_sanity
npm install
```

3. **File → Open Folder** → choose that folder.

On the present PC all this is done. Open the folder `Yoga Website Landing Page 1.1 Sanity added`.

## 3. Work on the website

```bash
npm run dev
```

Open <http://localhost:5173>. The page changes when you save a file. Stop with Ctrl + C.

If the pictures or texts from Sanity do not appear there, `http://localhost:5173` must be allowed in sanity.io/manage → project → API → CORS origins.

## 4. Check before you publish

```bash
npm run build
```

It must end with a line like `✓ 38 pages written as HTML, 37 in the sitemap`. It needs the internet, because it reads Sanity. If it stops with an error,
do not push.

## 5. Publish

```bash
git add .
git commit -m "say what you changed"
git push origin main
```

Then look at Cloudflare → **Workers & Pages** → **shivayoganiketan** → **Deployments**. The newest line must say **Ready**. It takes about a minute.
If it says **Failed**, the old version stays online; open **Build** to read why.

**Something went wrong on the live site?** In the same list: **⋯** beside the last good version → **Rollback**.

## 6. Common changes

| Task | File |
|---|---|
| Phone, WhatsApp, e-mail, address, opening hours, social links | `src/app/components/SiteExtras.tsx` → `SITE` (all pages follow) |
| Menu | `src/app/components/ZenShared.tsx` → `NAV_LINKS`, `PAGES_DROPDOWN` |
| Homepage texts, numbers, reviews | `src/app/components/YogaLandingPage.tsx` → `STATS`, `REVIEWS` and the section with that text |
| About, Contact, Privacy, Terms | `AboutPage.tsx`, `ContactPage.tsx`, `PrivacyPolicyPage.tsx`, `TermsPage.tsx` |
| Google title and description of a page | Sanity → SEO tab for the four content types; other pages: `SiteExtras.tsx` → `SEO_MAP` |
| Pictures | `Replacing_Images.md` |
| Text sizes, spacing, colours, buttons | `Design_Rules.md` |
| An old address that must lead to a new one | `public/_redirects`, only lines ending in 301 or 302 |

To find a text: **Ctrl + Shift + F**, type a few words of it.

## 7. If something fails

| What you see | What to do |
|---|---|
| `npm` is not recognised | Install Node.js, then close and open VS Code. |
| "Cannot find module" | Run `npm install`. If it names a picture, check its path and spelling. |
| Red lines in VS Code, but `npm run build` works | **Ctrl + Shift + P** → *TypeScript: Restart TS Server*. |
| The build says Sanity does not answer | Check the internet and try again. The build stops on purpose, so no empty site goes online. |
| Cloudflare refuses `_redirects` | A line is not 301 or 302. |
| `git push` is rejected | Run `git pull origin main` first, then push again. |
| Git asks for a password | Use the browser sign-in it offers. GitHub does not accept the account password there. |
