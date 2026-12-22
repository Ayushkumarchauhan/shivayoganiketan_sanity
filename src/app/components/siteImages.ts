// ─────────────────────────────────────────────────────────────────────────────
// Built-in photos, looked up by page address (slug).
// Used ONLY when an item has no photo in Sanity — a Sanity photo always wins.
// Files live in src/assets/site/ and are all .webp.
// Teachers without a real photo are left out on purpose: never put a stock
// photo next to a real person's name.
// ─────────────────────────────────────────────────────────────────────────────
import beginners from "../../assets/site/program-beginners.webp";
import hatha from "../../assets/site/program-hatha.webp";
import vinyasa from "../../assets/site/program-vinyasa.webp";
import kundalini from "../../assets/site/program-kundalini.webp";
import days15 from "../../assets/site/retreat-15-days.webp";
import days7 from "../../assets/site/retreat-7-days.webp";
import roots from "../../assets/site/retreat-roots-of-stillness.webp";
import flow from "../../assets/site/retreat-sacred-flow.webp";
import wild from "../../assets/site/retreat-awaken-in-the-wild.webp";
import paths from "../../assets/site/retreat-paths-of-awakening.webp";
import winter from "../../assets/site/retreat-winter-of-presence.webp";
import horizon from "../../assets/site/retreat-the-inner-horizon.webp";
import raj from "../../assets/site/teacher-raj-singh.webp";
import gokul from "../../assets/site/teacher-gokul-bisht.webp";
import gopal from "../../assets/site/teacher-gopal.webp";
import shashank from "../../assets/site/teacher-shashank-badoni.webp";
import movement from "../../assets/site/post-mindful-movement.webp";
import ancient from "../../assets/site/post-ancient-practice.webp";
import silence from "../../assets/site/post-silence.webp";
import gratitude from "../../assets/site/post-gratitude.webp";
import environment from "../../assets/site/post-environment.webp";
import care from "../../assets/site/post-care.webp";
import community from "../../assets/site/post-community.webp";
import recovery from "../../assets/site/post-recovery.webp";

export const PROGRAM_IMAGES: Record<string, string> = {
  "yoga-course-for-beginners": beginners,
  "200-hrs-hatha-yoga-teacher-training": hatha,
  "200-hrs-vinyasa-yoga-teacher-training": vinyasa,
  "200-hrs-kundalini-yoga-teacher-training": kundalini,
};

export const RETREAT_IMAGES: Record<string, string> = {
  "15-days-meditation-and-yoga-retreat": days15,
  "7-days-meditation-and-yoga-retreat": days7,
  "roots-of-stillness": roots,
  "sacred-flow": flow,
  "awaken-in-the-wild": wild,
  "paths-of-awakening": paths,
  "winter-of-presence": winter,
  "the-inner-horizon": horizon,
};

export const TEACHER_IMAGES: Record<string, string> = {
  "raj-singh": raj,
  "gokul-bisht": gokul,
  "gopal": gopal,
  "shashank-badoni": shashank,
};

export const POST_IMAGES: Record<string, string> = {
  "moving-with-the-breath-vinyasa": movement,
  "hand-mudras-meditation-where-to-begin": ancient,
  "silence-in-a-yoga-retreat": silence,
  "five-minute-gratitude-practice": gratitude,
  "practising-yoga-outdoors": environment,
  "gentle-yoga-for-older-beginners": care,
  "gurukul-way-learning-yoga-together": community,
  "returning-to-yoga-after-a-break": recovery,
};
