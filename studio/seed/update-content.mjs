// ═══════════════════════════════════════════════════════════════════════════════
// Two small jobs in Sanity:
//   1. Removes the six sample teachers that came with the template (they do not exist)
//      from every course, then deletes their pages.
//   2. Adds the shared / private room price list to the two Rishikesh retreats,
//      unless a price list is already there.
// A copy of everything it touches is saved first in seed/content-backup.json.
//
// Run it once, in a terminal, from the "studio" folder:
//   npx sanity login                                             (only the first time)
//   npx sanity exec seed/update-content.mjs --with-user-token
// ═══════════════════════════════════════════════════════════════════════════════
import fs from "node:fs";
import { getCliClient } from "sanity/cli";

const TEACHERS = ["angela-carbone", "meghan-conner", "sofia-renner", "lena-hart", "maya-tran", "priya-sharma"].map((s) => `teacher-${s}`);
const PRICES = {
  "retreat-7-days-meditation-and-yoga-retreat": ["USD 400", "USD 500"],
  "retreat-15-days-meditation-and-yoga-retreat": ["USD 650", "USD 850"],
};
const client = getCliClient({ apiVersion: "2024-10-01" });
const plain = (id) => id.replace(/^drafts\./, "");

const docs = await client.fetch(`*[_type in ["program", "teacher", "retreat"]]`);
if (!fs.existsSync("seed/content-backup.json")) fs.writeFileSync("seed/content-backup.json", JSON.stringify(docs, null, 2));

// 1a. Courses: take the sample teachers off the list. 2. Retreats: add the price list.
const edit = client.transaction();
let edits = 0;
for (const d of docs) {
  if (d._type === "program" && d.teachers?.some((t) => TEACHERS.includes(t._ref))) {
    edit.patch(d._id, (p) => p.set({ teachers: d.teachers.filter((t) => !TEACHERS.includes(t._ref)) }));
    console.log(`• ${d.title}: sample teachers removed`); edits++;
  }
  const price = PRICES[plain(d._id)];
  if (price && !d.prices?.length) {
    edit.patch(d._id, (p) => p.set({ prices: ["Shared room", "Private room"].map((label, i) => ({ _key: i ? "private" : "shared", _type: "priceRow", label, price: price[i] })) }));
    console.log(`• ${d.name}: price list added`); edits++;
  }
}
if (edits) await edit.commit();

// 1b. Now nothing uses the sample teachers any more, so their pages can be deleted.
const gone = docs.filter((d) => d._type === "teacher" && TEACHERS.includes(plain(d._id)));
if (gone.length) {
  const del = client.transaction();
  for (const d of gone) { del.delete(d._id); console.log(`• ${d.name}: deleted`); }
  await del.commit();
}
console.log(edits + gone.length ? "Done." : "Nothing to change — everything is already up to date.");
