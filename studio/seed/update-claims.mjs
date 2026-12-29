// ═══════════════════════════════════════════════════════════════════════════════
// Takes the Yoga Alliance claims out of Sanity, until the school is registered:
// in the three 200-hour courses the "Accreditation" box is emptied, and the tagline and
// the first paragraph say what is true (a residential 200-hour course in Rishikesh).
// Only these words change. A copy of everything it touches is saved first in
// seed/claims-backup.json. Safe to run again. At the end it lists what is left.
//
// Run it in a terminal, from the "studio" folder:
//   npx sanity login                                             (only the first time)
//   npx sanity exec seed/update-claims.mjs --with-user-token
// ═══════════════════════════════════════════════════════════════════════════════
import fs from "node:fs";
import { getCliClient } from "sanity/cli";

const WORDS = [
  ["A Yoga Alliance (USA) compliant certification rooted in", "A residential 200-hour teacher training rooted in"],
  ["A Yoga Alliance (USA) accredited training in", "A residential 200-hour teacher training in"],
  ["A Yoga Alliance (USA) accredited immersion into", "A residential 200-hour immersion into"],
  ["runs its 200-hour Hatha Yoga Teacher Training course in compliance with Yoga Alliance (USA) standards.", "runs a residential 200-hour Hatha Yoga Teacher Training course in Rishikesh."],
  ["200-hour Vinyasa Yoga Teacher Training program is accredited by Yoga Alliance (USA).", "200-hour Vinyasa Yoga Teacher Training is a residential course in Rishikesh."],
  ["The 200-hour teacher training program is accredited by Yoga Alliance (USA).", "This 200-hour teacher training is a residential course in Rishikesh."],
];
const fix = (text) => WORDS.reduce((t, [from, to]) => t.replace(from, to), text);

const client = getCliClient({ apiVersion: "2024-10-01" });
const docs = await client.fetch(`*[_type == "program"]`);

const tx = client.transaction();
const touched = [];
for (const d of docs) {
  const set = {}, unset = [];
  if (/yoga alliance/i.test(d.accreditation ?? "")) unset.push("accreditation");
  if (typeof d.tagline === "string" && fix(d.tagline) !== d.tagline) set.tagline = fix(d.tagline);
  if (Array.isArray(d.introParas)) {
    const paras = d.introParas.map((p) => (typeof p === "string" ? fix(p) : p));
    if (paras.some((p, i) => p !== d.introParas[i])) set.introParas = paras;
  }
  const names = [...Object.keys(set), ...unset];
  if (!names.length) continue;
  tx.patch(d._id, (p) => (unset.length ? p.set(set).unset(unset) : p.set(set)));
  touched.push(d);
  console.log(`• ${d.title}: ${names.join(", ")}`);
}
if (touched.length) {
  if (!fs.existsSync("seed/claims-backup.json")) fs.writeFileSync("seed/claims-backup.json", JSON.stringify(touched, null, 2));
  await tx.commit();
}
console.log(touched.length ? `Done: ${touched.length} items changed and published.` : "Nothing to change: no claim found.");

// Anything written differently is only listed, never changed. Teachers marked "to be confirmed" are hidden on the website.
const left = await client.fetch(`*[!(_type match "system.*") && !(_type match "sanity.*")]`);
const where = left.filter((d) => /yoga alliance|\bRY[ST]\b/i.test(JSON.stringify(d).replace(/Yoga Alliance \(to be confirmed\)/g, "")));
console.log(where.length ? `\nStill mentions Yoga Alliance, please read:\n${where.map((d) => `  - ${d._type}: ${d.title ?? d.name ?? d._id}`).join("\n")}` : "\nNo mention of Yoga Alliance is left in Sanity.");
