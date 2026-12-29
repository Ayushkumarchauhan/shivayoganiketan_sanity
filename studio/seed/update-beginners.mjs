// ═══════════════════════════════════════════════════════════════════════════════
// Puts the new text of the Beginners course into Sanity, and corrects lunch to
// 1:00 – 2:00 pm in all four courses. The text itself is in seed/beginners.json:
// read it first. Not touched: prices, dates, photo, teachers, web address,
// and anything already in the SEO box.
// A copy of everything it touches is saved first in seed/beginners-backup.json.
//
// Run it in a terminal, from the "studio" folder:
//   npx sanity deploy                                            (once: shows the new boxes in Sanity)
//   npx sanity exec seed/update-beginners.mjs --with-user-token
// ═══════════════════════════════════════════════════════════════════════════════
import fs from "node:fs";
import { getCliClient } from "sanity/cli";

const text = JSON.parse(fs.readFileSync("seed/beginners.json", "utf8"));
const rows = (name, type) => text[name].map((r, i) => ({ _key: `${name}-${i}`, _type: type, ...r }));
const set = { ...text, topics: rows("topics", "titledText"), schedule: rows("schedule", "scheduleRow"), faqs: rows("faqs", "titledText") };
const flat = (v) => JSON.stringify(v, (_, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort()) : x));
const OLD_LUNCH = "01:00pm – 02:30pm", LUNCH = "01:00pm – 02:00pm";

const client = getCliClient({ apiVersion: "2024-10-01" });
const docs = await client.fetch(`*[_type == "program"]`);
const tx = client.transaction();
const touched = [];
for (const d of docs) {
  const isBeginners = d._id.replace(/^drafts\./, "") === "program-yoga-course-for-beginners";
  if (isBeginners) {
    // Text you typed into the SEO box yourself stays as it is.
    set.seo = { _type: "seo", ...text.seo, ...d.seo };
    if (Object.keys(set).every((k) => flat(d[k]) === flat(set[k]))) continue;
    // The old points and the separate accommodation text are now part of the new sections.
    tx.patch(d._id, (p) => p.set(set).unset(["learnTitle", "learnPoints", "accommodationTitle", "accommodation"]));
    console.log(`• ${d.title}: new text`);
  } else {
    if (!d.schedule?.some((r) => r.time === OLD_LUNCH)) continue;
    tx.patch(d._id, (p) => p.set({ schedule: d.schedule.map((r) => (r.time === OLD_LUNCH ? { ...r, time: LUNCH } : r)) }));
    console.log(`• ${d.title}: lunch 1:00 – 2:00 pm`);
  }
  touched.push(d);
}
if (touched.length) {
  if (!fs.existsSync("seed/beginners-backup.json")) fs.writeFileSync("seed/beginners-backup.json", JSON.stringify(touched, null, 2));
  await tx.commit();
}
console.log(touched.length ? `Done: ${touched.length} courses changed and published.` : "Nothing to change: everything is already up to date.");
