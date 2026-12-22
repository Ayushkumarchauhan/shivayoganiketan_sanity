# Changing Pictures

*Updated 2026-12-22: all placeholder boxes have been replaced with real pictures.*

## Programs, retreats, teachers and blog posts → Sanity
Upload the photo in Sanity (see `Editing_Content_in_Sanity.md`) and press **Publish**. No code needed.
You can upload JPG or PNG: Sanity sends visitors a small WebP version by itself.

## All other pictures → `src/assets/site/`
Every file is `.webp` and is named after the place where it is used:

| Files | Where |
|---|---|
| `home-…` | Homepage sections |
| `gallery-…` | Homepage photo gallery (your own photos) |
| `about-…`, `contact-…`, `prices-hero`, `programs-…`, `teachers-…`, `appointment-hero`, `retreats-hero`, `retreat-booking` | The page in the name |
| `program-…`, `retreat-…`, `teacher-…`, `post-…` | Used only when the item has no photo in Sanity (`siteImages.ts`) |
| `texture-…`, `icon-…` | Soft backgrounds and flower icons |

**To change one:** save your new picture as `.webp` with the **same file name**, replace the old file, commit and push.
Free tool to convert: https://squoosh.app

## People
Never use a stock photo for a named person. Without a real photo the site shows the person's initials
(`initialsAvatar()` in `imagePlaceholder.ts`).

## Icons and share picture → `public/`
`favicon.ico`, `favicon-48.png`, `favicon-192.png`, `apple-touch-icon.png`, `og-cover.jpg` (1200 × 630, keep as JPG).

---

## Performance rules when swapping images (added 2026-10-31)
- **Hero images** (top of each page) have `loading="eager"` and `{...LCP}` (`fetchpriority="high"`).
  **Keep both** when you replace the `src`. Every other image stays `loading="lazy"`.
- Add the real pixel `width` and `height` to each `<img>` to avoid layout shift.
- Hero ≤ 1920 px wide and < 200 KB; other images ≤ 1200 px and < 120 KB (WebP, quality ~75–80).
- See `Manual_Launch_Tasks.md` → task #14 for the full checklist.
