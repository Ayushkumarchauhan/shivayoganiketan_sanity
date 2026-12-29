# Change courses, retreats, teachers, articles and prices

No coding. Everything here is done in **Sanity**: <https://shivayoganiketan.sanity.studio>

## The five steps

1. Log in and choose **Programs**, **Retreats**, **Teachers** or **Blog posts** on the left.
2. Click an item to change it, or **+** to add a new one.
3. Make your change. It is saved as a draft; visitors do not see drafts.
4. Press **Publish** (bottom right).
5. Wait about a minute, then refresh the website and look.

Do one item at a time.

## What do you want to do?

| I want to… | Do this |
|---|---|
| change a course price or date | Programs → the course → **Fees & dates** |
| change a retreat price | Retreats → the retreat → **Basics** → Price, or **Price list** for several (single room, shared room) |
| remove a date that has passed | Programs → **Fees & dates** → delete the line. Past dates of courses also hide by themselves. |
| hide something | Open it → **⋯** → **Unpublish**. You can publish it again later. |
| undo a mistake | Open it → **⋯** → **History** → choose the older version → **Restore** |
| change the order | **Display order**: lower numbers come first. Use 10, 20, 30, so there is room in between. |
| show or hide on the homepage | Tick or untick **Show on homepage** |
| hide a teacher from the list | Untick **Show on the Teachers page** |
| choose the teachers of a course | Programs → **Page content** → **Teachers** |
| change who a course is for | Programs → **Page content** → **Choose this course if you …** |
| change the certificate or add a question to a course | Programs → **Practical info** → **Certificate** or **Extra questions and answers** |
| change the text Google may show under a course | Programs → **SEO** → description, up to about 155 characters, with the place |

The Fees & Registration page has no form of its own. It follows the prices of the courses and retreats.

## Four things to be careful with

1. **Never change the web address (slug)** of something already published. Old links and Google results stop working.
2. **Unpublish, don't delete.**
3. **Never empty a whole list.** Without any published item, old built-in content comes back.
4. **Only true facts**: prices, dates, certificates, reviews.

## Filling in a new item

- **Web address (slug):** type the title first, then click **Generate**.
- **Photo:** any size. Wait until you can see it before you publish. Then click it and drag the circle onto the face or the main part, so it is cut well on phones.
- **Alternative text:** describe the photo in one sentence.
- **SEO title** (50–60 characters): what and where, for example "200 Hour Hatha Yoga Teacher Training in Rishikesh, India". No "best" or "No. 1".
- **SEO description** (120–160 characters): one or two true sentences, without prices or dates. Both SEO fields may stay empty.
- **Retreats:** fill in **Start date** and **End date**. Google can then show it as an event, and it leaves the Fees page by itself when it is over.
- **Price "On request":** visitors get an "Ask the Price" button that opens WhatsApp.
- **Teachers:** without phone and e-mail, the school's own are shown. The first three ticked teachers also appear on the homepage and About page.
- **Articles:** type normally. **Insert** adds a photo, quote, green box, accordion or photo card. The newest **Publish date** comes first. Write your own text; never copy one.

## If something looks wrong

| Problem | Do this |
|---|---|
| My change is not on the website | Did you press **Publish**? Wait a minute and refresh. |
| Old content came back in one section | That list is empty in Sanity. Publish at least one item. |
| Old content everywhere | Sanity may be down: <https://www.sanity-status.com>. The website repairs itself afterwards. |

Homepage texts, About, Contact and the legal pages are not in Sanity: see `VS_Code_Guide.md`.

## Let someone else edit

<https://www.sanity.io/manage> → *Shiva Yoga Niketan* → **Members** → **Invite members** → role **Editor**. An editor can change content, but not the project settings.

## For developers

- Forms: `studio/schemaTypes/`. Website side: `src/app/cms/` (`content.ts` holds the query; pages use `useCms()`).
- New field: form → `content.ts` → page → publish the dashboard (`cd studio && npx sanity deploy`) → this guide.
- The browser keeps the last good content for up to 24 hours. Raise the number in `STORE_KEY` (`content.ts`) if the shape of the data changes.
- Switch Sanity off for a while: `enabled: false` in `src/app/cms/config.ts`.
