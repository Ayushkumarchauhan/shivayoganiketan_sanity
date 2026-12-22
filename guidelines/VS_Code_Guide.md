# Change the website in VS Code

For page texts, pictures and design. Courses, retreats, teachers, articles and prices are changed in Sanity: `Editing_Content_in_Sanity.md`.

## Every time

**1. Open** the folder `Yoga Website Landing Page 1.1 Sanity added` in VS Code, then **Terminal → New Terminal**.

**2. See your changes while you work:**

```bash
npm run dev
```

Open <http://localhost:5173>. It updates when you save. Stop it with **Ctrl + C**.

**3. Test:**

```bash
npm run build
```

It must end with a line like `✓ 38 pages written as HTML, 37 in the sitemap`. If you see an error, do not publish.

**4. Publish:**

```bash
git add .
git commit -m "say what you changed"
git push origin main
```

**5. Check** after about a minute: Cloudflare → **Workers & Pages** → **shivayoganiketan** → **Deployments**. The newest line must say **Ready**.
If it says **Failed**, the old version stays online.

**Something is wrong on the live website?** In the same list: **⋯** beside the last good version → **Rollback**.

## Where do I find it?

Quickest way: **Ctrl + Shift + F** and type a few words of the text. All files below are in `src/app/components/`.

| What | File |
|---|---|
| Phone, WhatsApp, e-mail, address, social links | `SiteExtras.tsx` → `SITE` |
| Opening hours | `SITE` **and** `ContactPage.tsx`, and Google |
| Homepage texts, numbers, reviews | `YogaLandingPage.tsx` |
| Menu | `Shared.tsx` → `NAV_LINKS`, `PAGES_DROPDOWN` |
| About, Contact, Privacy, Terms | `AboutPage.tsx`, `ContactPage.tsx`, `PrivacyPolicyPage.tsx`, `TermsPage.tsx` |
| Google title of a page | `SiteExtras.tsx` → `SEO_MAP` (items in Sanity: their SEO tab) |
| Pictures | `Replacing_Images.md` |
| Text sizes, colours, buttons | `Design_Rules.md` |
| Forward an old address to a new one | `public/_redirects`; every line ends in 301 or 302 |

## If something fails

| What you see | Do this |
|---|---|
| `npm` is not recognised | Install Node.js, then close and open VS Code. |
| "Cannot find module" | Run `npm install`. If it names a picture, check the spelling. |
| Red lines in VS Code, but the build works | **Ctrl + Shift + P** → *TypeScript: Restart TS Server* |
| The build says Sanity does not answer | Check the internet and try again. |
| Sanity content is missing at `localhost` | sanity.io/manage → project → **API** → **CORS origins**: allow `http://localhost:5173` |
| `git push` is rejected | `git pull origin main`, then push again |
| Git asks for a password | Use the browser sign-in it offers |

## New computer

Install [Node.js](https://nodejs.org) (LTS), [Git](https://git-scm.com) and [VS Code](https://code.visualstudio.com), then:

```bash
git clone https://github.com/Ayushkumarchauhan/shivayoganiketan_sanity.git
cd shivayoganiketan_sanity
npm install
```
