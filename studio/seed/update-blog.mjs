// ═══════════════════════════════════════════════════════════════════════════════
// Replaces the nine sample blog posts in Sanity with the original articles in
// src/app/cms/articles.json and sets the author to Yogi Bhupesh.
// Cover photos stay as they are. Posts you have already rewritten are left alone.
//
// Run it once, in a terminal, from the "studio" folder:
//   npx sanity login                                          (only the first time)
//   npx sanity exec seed/update-blog.mjs --with-user-token
// ═══════════════════════════════════════════════════════════════════════════════
import fs from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";

const OLD = ["wound-care-rehab-recovery-1", "three-years-post-injury-1", "life-devoted-helping-others-1", "wound-care-rehab-recovery-2", "three-years-post-injury-2", "life-devoted-helping-others-2", "wound-care-rehab-recovery-3", "three-years-post-injury-3", "life-devoted-helping-others-3"];
const articles = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "../src/app/cms/articles.json"), "utf8"));
const client = getCliClient({ apiVersion: "2024-10-01" });

const posts = await client.fetch(`*[_type == "post"]{ _id, title, author, "slug": slug.current, "text": pt::text(body) }`);
fs.writeFileSync("seed/blog-backup.json", JSON.stringify(await client.fetch(`*[_type == "post"]`), null, 2)); // the old posts, just in case

const tx = client.transaction();
let count = 0;
for (const post of posts) {
  const id = post._id.replace(/^drafts\./, "");
  const a = articles[OLD.findIndex((slug) => id === `post-${slug}`)];
  if (a && (post.text ?? "").includes("SARS-CoV-2 was declared a pandemic")) {
    tx.patch(post._id, (p) => p.set({
      title: a.title, slug: { _type: "slug", current: a.slug }, category: a.category, excerpt: a.excerpt,
      body: a.body, author: "Yogi Bhupesh", publishedAt: "2026-12-22",
    }).unset(["authorBio", "seo"]));
    console.log(`• ${post.title}  →  ${a.title}`);
    count++;
  } else if (post.author !== "Yogi Bhupesh") {
    tx.patch(post._id, (p) => p.set({ author: "Yogi Bhupesh" }).unset(["authorBio"]));
    console.log(`• ${post.title}: author changed`);
    count++;
  }
}
if (count) await tx.commit();
console.log(count ? `Done. ${count} posts updated and published.` : "Nothing to change — the posts are already up to date.");
