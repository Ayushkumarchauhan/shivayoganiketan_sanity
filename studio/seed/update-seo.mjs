// ═══════════════════════════════════════════════════════════════════════════════
// Fills in the "SEO" box (Google title and Google description) in Sanity:
//   1. puts the original articles into the nine sample blog posts (update-blog.mjs),
//   2. adds a Google title and description to courses, Rishikesh retreats, teachers and posts.
// Anything you have already written in an SEO box is left alone. Safe to run again.
// Left out on purpose: retreats abroad (not confirmed yet) and hidden teachers.
//
// Run it in a terminal, from the "studio" folder:
//   npx sanity exec seed/update-seo.mjs --with-user-token
// ═══════════════════════════════════════════════════════════════════════════════
import fs from "node:fs";
import { getCliClient } from "sanity/cli";

console.log("Step 1: blog articles");
await import("./update-blog.mjs");

// No prices or dates here: those change, and they are on the page already.
const SEO = {
  // Courses
  "program-200-hrs-hatha-yoga-teacher-training": ["200 Hour Hatha Yoga Teacher Training in Rishikesh, India", "Residential 200-hour Hatha yoga teacher training in Rishikesh: asana, pranayama, philosophy, anatomy and teaching practice. See dates, fees and syllabus."],
  "program-200-hrs-vinyasa-yoga-teacher-training": ["200 Hour Vinyasa Yoga Teacher Training in Rishikesh, India", "Residential 200-hour Vinyasa yoga teacher training in Rishikesh, taught in the traditional Gurukul way. See the daily schedule, dates, fees and what is included."],
  "program-200-hrs-kundalini-yoga-teacher-training": ["200 Hour Kundalini Yoga Teacher Training in Rishikesh", "Residential 200-hour Kundalini yoga teacher training in Rishikesh, India, with practice, meditation and philosophy. See the syllabus, course dates and fees."],
  "program-yoga-course-for-beginners": ["Yoga Course for Beginners in Rishikesh, India | 4 Weeks", "A four-week yoga course for beginners in Rishikesh: asana, pranayama, meditation and philosophy from the very start. See dates, fees and what is included."],
  // Retreats in Rishikesh
  "retreat-7-days-meditation-and-yoga-retreat": ["7 Day Yoga and Meditation Retreat in Rishikesh, India", "A 7-day yoga and meditation retreat in Rishikesh, open all year, for beginners and experienced students. See prices for shared and private rooms and how to book."],
  "retreat-15-days-meditation-and-yoga-retreat": ["15 Days Yoga and Meditation Retreat in Rishikesh, India", "A 15-day yoga and meditation retreat in Rishikesh, at the foot of the Himalayas, open all year. See prices for shared and private rooms and how to book."],
  // Teachers
  "teacher-raj-singh": ["Raj Singh | Hatha & Ashtanga Yoga Teacher, Rishikesh", "Raj Singh teaches Hatha and Ashtanga yoga at Shiva Yoga Niketan in Rishikesh, India. Read about his teaching and the courses he is part of."],
  "teacher-gokul-bisht": ["Gokul Bisht | Yoga Anatomy Teacher, Rishikesh", "Gokul Bisht teaches yoga anatomy and physiology in the teacher training courses of Shiva Yoga Niketan in Rishikesh, India. Read about his teaching."],
  "teacher-shashank-badoni": ["Shashank Badoni | Yoga Philosophy Teacher, Rishikesh", "Shashank Badoni is guest faculty for yoga philosophy at Shiva Yoga Niketan in Rishikesh, India. Read about his background and his way of teaching."],
  "teacher-gopal": ["Gopal | Traditional Hatha Yoga Teacher, Rishikesh", "Gopal teaches traditional Hatha yoga at Shiva Yoga Niketan in Rishikesh, India. Read about his teaching and the courses he is part of."],
  // Articles
  "post-wound-care-rehab-recovery-1": ["Gentle Yoga for Older Beginners: How to Start Safely", "Starting yoga later in life? How older beginners can start gently with a chair, a little patience and a few safe first steps."],
  "post-three-years-post-injury-1": ["Returning to Yoga After a Break: A Four-Week Plan", "Weeks or years away from the mat? A calm four-week plan for returning to yoga that respects the body you have today."],
  "post-life-devoted-helping-others-1": ["The Gurukul Way: Learning Yoga With Your Teacher", "In a gurukul, students live and learn beside their teacher. What this traditional Indian way of learning yoga can teach us today."],
  "post-wound-care-rehab-recovery-2": ["A Simple 15-Minute Morning Yoga Routine", "A morning yoga routine you can keep: fifteen minutes, six steps and nothing but a mat. Made for people with real mornings."],
  "post-three-years-post-injury-2": ["Vinyasa Yoga: How to Move With the Breath", "Vinyasa becomes yoga when the breath leads and the body follows. What that means, and a simple way to practise it."],
  "post-life-devoted-helping-others-2": ["Hand Mudras in Meditation: Three for Beginners", "What should the hands do in meditation? Three simple hand mudras for beginners, and how each one helps you settle and return."],
  "post-wound-care-rehab-recovery-3": ["Practising Yoga Outdoors: What to Know First", "Grass, birdsong and open sky. How to choose the place, the time and the ground for yoga outdoors, and what to bring with you."],
  "post-three-years-post-injury-3": ["Silence in a Yoga Retreat: Why Mauna Matters", "Mauna, the practice of silence, sounds hard. Why it belongs in a yoga retreat, and how to try half a day of silence at home."],
  "post-life-devoted-helping-others-3": ["A Five-Minute Gratitude Practice for the Evening", "One notebook, three lines and five minutes: a small evening gratitude practice with an old yogic idea behind it."],
};

console.log("\nStep 2: Google titles and descriptions");
const client = getCliClient({ apiVersion: "2024-10-01" });
const docs = await client.fetch(`*[_type in ["program", "retreat", "teacher", "post"]]`);
fs.writeFileSync("seed/seo-backup.json", JSON.stringify(docs.map(({ _id, seo }) => ({ _id, seo })), null, 2));

const tx = client.transaction();
let count = 0;
for (const d of docs) {
  const [title, description] = SEO[d._id.replace(/^drafts\./, "")] ?? [];
  if (!title) continue;
  const add = {};
  if (!d.seo?.metaTitle?.trim()) add["seo.metaTitle"] = title;
  if (!d.seo?.metaDescription?.trim()) add["seo.metaDescription"] = description;
  if (!Object.keys(add).length) continue;
  tx.patch(d._id, (p) => p.setIfMissing({ seo: { _type: "seo" } }).set(add));
  console.log(`• ${d.title ?? d.name}  →  ${title}`);
  count++;
}
if (count) await tx.commit();
console.log(count ? `Done. SEO texts added to ${count} items and published.` : "Nothing to change: every SEO box is already filled in.");
