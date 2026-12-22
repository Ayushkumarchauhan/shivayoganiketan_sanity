# Changing pictures

**Programs, retreats, teachers, articles:** upload the photo in Sanity and press **Publish**. JPG or PNG is fine.

**All other pictures** are in `src/assets/site/`, as `.webp`, named after the place where they are used:

| Files | Where |
|---|---|
| `home-…`, `gallery-…` | Homepage, photo gallery |
| `about-…`, `contact-…`, `prices-hero`, `programs-…`, `teachers-…`, `appointment-hero`, `retreats-hero`, `retreat-booking` | The page in the name |
| `program-…`, `retreat-…`, `teacher-…`, `post-…` | Only when the item has no photo in Sanity (`siteImages.ts`) |
| `texture-…`, `icon-…` | Soft backgrounds and icons |

To change one: save the new picture as `.webp` with the **same file name** (free tool: <https://squoosh.app>), replace the old file, commit and push.
Smaller copies for phones and tablets are made by themselves during the build.

- Picture at the top of a page: at most 1920 px wide and 200 KB. Others: at most 1200 px and 120 KB.
- **People:** never a stock photo for a named person. Without a photo the website shows the initials.
- Use only photos you own or have a licence for.
- **Icons and share picture** are in `public/`: `favicon.ico`, `favicon-48.png`, `favicon-192.png`, `apple-touch-icon.png`, `og-cover.jpg` (1200 × 630, stays JPG).

For developers: show photos with `fit()` or `fitCrop()` from `picture.ts`, so phones get a small copy. The top picture of a page keeps `loading="eager"` and `{...LCP}`; all others `loading="lazy"`. Give every `<img>` its real `width` and `height`.
