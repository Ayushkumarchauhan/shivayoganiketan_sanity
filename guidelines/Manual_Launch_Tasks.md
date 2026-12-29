# What is still to do

Updated 23 December 2026. The website is complete and live. Remove a line when it is done.

## Important

- [ ] **Domain:** check at GoDaddy that automatic renewal is on. If it expires, the website and info@ stop.
- [ ] **Yoga Alliance, now:** run `npx sanity exec seed/update-claims.mjs --with-user-token` in the `studio` folder. Until then the course pages still say "accredited".
- [ ] **Beginners course, now:** read `studio/seed/beginners.json`. Then, in the `studio` folder, run `npx sanity deploy` and `npx sanity exec seed/update-beginners.mjs --with-user-token`.
      Then push. Until the script has run, the course page keeps its old text and the old lunch time.
- [ ] **Yoga Alliance, after the approval:** application in process (owner, 23 Dec 2026). The website makes no claim now. Add the registration and the link
      to the public profile only once it is approved.
- [ ] **2-step verification** for Cloudflare, GoDaddy and Sanity. (GitHub and both Gmail accounts have it.)

## Open

- [ ] **Answer as info@:** `Gmail_Email_Setup.md`, Part 2.
- [ ] **PIN code 249192 on Google:** Location → Adjust → drag the pin onto the building → Done → Save.
- [ ] **Google profile:** facilities under *More* (only what is true) and real photos of rooms, hall and food.
- [ ] **Uptime alert:** on GitHub → Actions, look for a run marked "Scheduled". The alarm e-mail itself was tested. Real alarms have the subject "Run failed: Website uptime check".
- [ ] Yogi Bhupesh reads the nine articles that carry his name.
- [ ] **Bing Webmaster Tools:** sign in, import from Search Console.
- [ ] **Old Netlify:** delete the project, the webhook "Sanity publish" in Sanity, `netlify.toml`, and close the GitHub pull request "Fix Netlify deploy error" (do not merge it).

## If wanted

- [ ] Instagram and YouTube addresses (`SITE.social`); the icons appear then.
- [ ] Privacy and Terms read by a lawyer, if you take students from the EU.
- [ ] Online payment (Razorpay or Stripe).

## Regularly

- **"10% off your first retreat"** stands beside the newsletter form. No code is sent automatically: give the discount yourself.
- **Every month:** one article, new photos and one post on Google, an answer to every review.
- **After a course:** send students the review link <https://g.page/r/CVV0ErojlYPiEAE/review>. No gifts, no invented reviews.
- **First month:** Search Console → *Pages* once a week.
- **When dates have passed:** remove them in Sanity.
