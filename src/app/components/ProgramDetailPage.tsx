import { ArrowRight, ArrowUpRight, Award, CalendarDays, Check, ChevronDown, Clock, MapPin } from "lucide-react";
import { ArrowText, BookingBox, PageHero, TeacherCard } from "./Kit";
import { AccPanel, FaqSection, submitForm, Honeypot, FormError, CheckedField, usePageMeta, useJsonLd, absUrl, SITE } from "./SiteExtras";
import { isoDay, openDates, programFaqs, searchName, upcoming } from "../seo";
import NotFoundPage from "./NotFoundPage";
import { useMemo, useState } from "react";
import { useCms } from "../cms/useCms";
import { useParams, Link } from "react-router";
import { initialsAvatar } from "./imagePlaceholder";
import { PROGRAM_IMAGES, TEACHER_IMAGES } from "./siteImages";
import { SelectMenu } from "./Shared";
import { TEACHERS } from "./TeachersPage";

// Program hero images
const imgP2044 = PROGRAM_IMAGES["yoga-course-for-beginners"];
const imgP2045 = PROGRAM_IMAGES["200-hrs-hatha-yoga-teacher-training"];
const imgP2046 = PROGRAM_IMAGES["200-hrs-vinyasa-yoga-teacher-training"];
const imgP2047 = PROGRAM_IMAGES["200-hrs-kundalini-yoga-teacher-training"];

// Teacher photos

// ─────────────────────────────────────────────────────────────────────────────
// Program data
//
// ▸ To edit COURSE DATES, FEES or the DAILY SCHEDULE for any program, simply
//   change the arrays (`schedule`, `fees`, `dates`, `registrationFee`, …) inside
//   that program's object below. Each is a plain list of { … } rows.
// ─────────────────────────────────────────────────────────────────────────────

interface ProgramTeacher {
  name: string;
  title: string;
  photo: string;
  slug: string;
}

interface AccordionItem {
  title: string;
  body: string;
}

interface ScheduleRow {
  time: string;
  activity: string;
}

interface FeeRow {
  label: string;
  price: string;
}

interface CourseDate {
  period: string;
  price: string;
}

interface ProgramData {
  accreditation?: string;
  slug:          string;
  title:         string;
  badge:         string;
  tagline:       string;
  heroImg:       string;
  introTitle:    string;
  introParas:    string[];
  cardSummary?:  string;
  duration?:     string;
  heroAlt?:      string;

  // "Is this course for you?" — two cards under the intro
  goodFor?:      string[];
  otherIf?:      string[];
  certificate?:  string;
  faqs?:         AccordionItem[];

  // "What you will learn" / syllabus — rendered as bulleted paragraphs
  learnTitle?:   string;
  learnPoints?:  string[];

  // Ethics & behaviour — rendered as a bulleted list
  ethicsTitle?:  string;
  ethicsPoints?: string[];

  // Optional accordion (used by programs without full brochure content yet)
  topicsHeading?: string;
  topics?:        AccordionItem[];

  // Daily schedule table
  scheduleTitle?: string;
  scheduleNote?:  string;
  schedule?:      ScheduleRow[];

  // Fees & registration
  feesTitle?:        string;
  registrationFee?:  string;
  fees?:             FeeRow[];
  feesNotes?:        string[];

  // Upcoming course dates
  datesTitle?: string;
  dates?:      CourseDate[];

  // Course fee includes
  includesTitle?: string;
  includes?:      string[];

  // Accommodation
  accommodationTitle?: string;
  accommodation?:      string;

  // Assistance / contact
  assistanceTitle?:    string;
  assistanceNote?:     string;
  assistanceEmail?:    string;
  assistanceWhatsapp?: string;

  showCallbackForm?: boolean;

  teachers: ProgramTeacher[];

  // Optional Google title/description overrides (from Sanity).
  seo?: { metaTitle?: string; metaDescription?: string };
}

// Shared brochure blocks reused across the teacher-training programs ────────────
const STANDARD_SCHEDULE: ScheduleRow[] = [
  { time: "06:00am – 07:00am", activity: "Pranayama, Kriyas & Meditation" },
  { time: "07:30am – 09:00am", activity: "Hatha Yoga Asana Practice" },
  { time: "09:00am – 09:30am", activity: "Tea Break & Breakfast Lectures" },
  { time: "09:30am – 10:30am", activity: "Yoga Principles & Philosophy" },
  { time: "10:30am – 11:30am", activity: "Anatomy Class" },
  { time: "11:30am – 12:30pm", activity: "Rest & Self Study" },
  { time: "01:00pm – 02:00pm", activity: "Lunch" },
  { time: "02:00pm – 03:30pm", activity: "Chanting, Meditation & Yoga Nidra" },
  { time: "04:00pm – 04:30pm", activity: "Refreshing Time, Tea Break With Snacks" },
  { time: "05:00pm – 06:30pm", activity: "Hatha Yoga Asana Practice Including Teaching Practicums" },
  { time: "06:30pm – 07:30pm", activity: "Rest Time or Sharing Knowledge" },
  { time: "07:30pm – 08:30pm", activity: "Dinner Time" },
  { time: "08:30pm – 09:30pm", activity: "Kirtan or Deep Meditation" },
  { time: "10:00pm",           activity: "Lights Off" },
];

const STANDARD_FEES: FeeRow[] = [
  { label: "Regular Course Price",        price: "USD 1450" },
  { label: "Booking Before One Month",    price: "USD 1200" },
  { label: "Course Price For Pair (Two)", price: "USD 2700" },
];

const STANDARD_FEE_NOTES = [
  "Special discount available for groups.",
  "Remaining fees needs to be paid on arrival.",
];

const STANDARD_DATES: CourseDate[] = [
  { period: "7th January 2027 – 3rd February 2027",  price: "USD 1450" },
  { period: "7th February 2027 – 3rd March 2027",    price: "USD 1450" },
  { period: "7th March 2027 – 3rd April 2027",       price: "USD 1450" },
  { period: "7th April 2027 – 3rd May 2027",         price: "USD 1450" },
  { period: "7th May 2027 – 3rd June 2027",          price: "USD 1450" },
  { period: "7th June 2027 – 3rd July 2027",         price: "USD 1450" },
  { period: "7th July 2027 – 3rd August 2027",       price: "USD 1450" },
  { period: "7th August 2027 – 3rd September 2027",  price: "USD 1450" },
  { period: "7th September 2027 – 3rd October 2027", price: "USD 1450" },
];

const STANDARD_INCLUDES = [
  "Private room with attached bathroom",
  "Vegetarian meals (3 times a day)",
  "Yoga course material, two yoga books, one notebook",
  "Two outdoor tours on weekends",
  "Comfortable accommodation",
  "Ganges river rafting",
  "Free Wi-Fi facility",
];

// Built-in content — shown when Sanity has no published programs (and used to seed Sanity).
export const ALL_PROGRAMS: ProgramData[] = [
  {
    slug: "yoga-course-for-beginners",
    seo: { metaTitle: "Yoga Course for Beginners in Rishikesh, India | 4 Weeks", metaDescription: "A four-week yoga course for beginners in Rishikesh: asana, pranayama, meditation and philosophy from the very start. See dates, fees and what is included." },
    heroImg: imgP2044,
    title: "Yoga Course for Beginners",
    badge: "4 weeks",
    duration: "4 weeks, 6 days a week",
    tagline: "Learn yoga from the very start. Four weeks of postures, breathing, meditation and philosophy, with your room and vegetarian meals included. No experience needed.",
    cardSummary: "For your own practice, from the very start: four weeks of postures, breathing, meditation and philosophy in Rishikesh.",
    introTitle: "Is this course for you?",
    introParas: [
      "This four-week yoga course in Rishikesh, India, is for people who are new to yoga, or who have tried a few classes and want a proper foundation. You live at the school and practise with our teachers in a small group, six days a week.",
    ],
    goodFor: [
      "want to learn yoga from the basics",
      "want a practice you can continue at home",
      "want breathing, meditation and philosophy as well as postures",
    ],
    otherIf: [
      "want to teach yoga to others",
      "already practise and want to go further",
    ],
    topicsHeading: "What you will learn",
    topics: [
      { title: "Yoga postures (asana)", body: "The basic Hatha postures, step by step, with corrections and variations for your body." },
      { title: "Breathing (pranayama)", body: "Simple breathing practices, taught every morning before the posture class." },
      { title: "Meditation and yoga nidra", body: "How to sit, settle the mind and rest deeply, with guided sessions every afternoon." },
      { title: "Yoga philosophy", body: "Where yoga comes from and what the Yoga Sutras, Hatha Yoga Pradipika and Bhagavad Gita teach." },
      { title: "How your body works", body: "Basic anatomy, so you understand what each posture does and how to practise with care." },
      { title: "Mantra and kirtan", body: "Chanting and singing together, part of traditional yoga life in Rishikesh." },
    ],
    scheduleTitle: "A day on the course",
    scheduleNote: "Seven to eight hours a day, six days a week. The timetable may change if needed.",
    schedule: [
      { time: "06:00am – 07:00am", activity: "Breathing, cleansing practices and meditation" },
      { time: "07:30am – 09:00am", activity: "Hatha yoga postures" },
      { time: "09:00am – 09:30am", activity: "Tea and breakfast" },
      { time: "09:30am – 10:30am", activity: "Yoga principles and philosophy" },
      { time: "10:30am – 11:30am", activity: "Anatomy class" },
      { time: "11:30am – 12:30pm", activity: "Rest and self-study" },
      { time: "01:00pm – 02:00pm", activity: "Lunch" },
      { time: "02:00pm – 03:30pm", activity: "Chanting, meditation and yoga nidra" },
      { time: "04:00pm – 04:30pm", activity: "Tea and snacks" },
      { time: "05:00pm – 06:30pm", activity: "Hatha yoga postures" },
      { time: "06:30pm – 07:30pm", activity: "Rest or sharing with the group" },
      { time: "07:30pm – 08:30pm", activity: "Dinner" },
      { time: "08:30pm – 09:30pm", activity: "Kirtan or meditation" },
      { time: "10:00pm", activity: "Lights off" },
    ],
    feesNotes: [
      "The registration fee is part of the course fee and is not refundable. You pay the rest when you arrive.",
    ],
    includesTitle: "What is included",
    includes: [
      "Private room with its own bathroom",
      "Three vegetarian meals a day, cooked in our kitchen",
      "Herbal tea and filtered water",
      "Free Wi-Fi",
      "Course material, two yoga books and a notebook",
      "Two weekend tours",
      "Rafting on the Ganges",
      "Your Beginner certificate",
    ],
    certificate: "Beginner certificate",
    ethicsTitle: "Good to know before you book",
    ethicsPoints: [
      "Food at the school is vegetarian only.",
      "Please come to class on time, so the group can start together.",
      "You should be in good general health. If you have a medical condition or an injury, ask your doctor first and tell us before you book.",
      "The practice can be adapted to you, so tell your teacher what you need.",
    ],
    assistanceNote: "Questions about the beginner course, payment or your visa?",
    faqs: [
      { title: "Do I need any yoga experience?", body: "No. The course is made for newcomers and starts with the basics." },
      { title: "Can I teach yoga after this course?", body: "This course is for your own practice, and you receive a Beginner certificate. To become a teacher, choose one of our 200-hour teacher trainings." },
    ],
    registrationFee: "USD 200 (non-refundable)",
    fees: STANDARD_FEES,
    dates: STANDARD_DATES,
    assistanceEmail: "info@shivayoganiketan.com",
    assistanceWhatsapp: "+91-7455855666",
    showCallbackForm: true,
    teachers: [],
  },
  {
    slug:    "200-hrs-hatha-yoga-teacher-training",
    cardSummary: "A comprehensive certification rooted in classical Hatha yoga — asana, alignment, philosophy, and the art of teaching.",
    title:   "200 Hrs Hatha Yoga Teacher Training",
    badge:   "Teacher Training · Certification",
    tagline: "A residential 200-hour teacher training rooted in classical Hatha yoga — asana, pranayama, philosophy, anatomy and the art of teaching.",
    heroImg: imgP2045,
    introTitle: "200 Hour Hatha Yoga Teacher Training",
    introParas: [
      "Shiva Yoga Niketan runs a residential 200-hour Hatha Yoga Teacher Training course in Rishikesh. The purpose of running this course is that students can acquire academic knowledge along with primary yoga practice and can choose yoga as a profession. Students are encouraged by the traditional ideas of the progressive patterns of Hatha Yoga so that they can gain a deeper experience of yoga science.",
      "There is a misconception about Hatha Yoga (Hatha Yoga Pradipika) that it has no spiritual goal, which is wrong — spiritual experiences can be achieved through the physiological yoga process of Hatha Yoga. All of us are caught in emotions like anger, greed and attachment; Hatha Yoga makes everyone free from these emotions. Hatha Yoga teaches us to stay steadfast with stability. Yoga means to unite — in Hatha Yoga we fully concentrate the mind at one point and keep the body firm through meditation and postures.",
    ],
    learnTitle: "What the 200 Hours of Hatha Yoga Provides",
    learnPoints: [
      "Asana: In the morning, regular 4 hours of yoga exercises from Monday to Sunday, practising therapeutic postures and awakening the important points of the body. All information related to vinyasa will be given so that everyone can learn how to create their own vinyasa sequence.",
      "Pranayama: Through regular pranayama practice you will feel the source of energy within yourself and be able to use that inner energy positively in your life.",
      "Yoga nidra and meditation will also be taught to all students so they can understand the importance of relaxation and meditation with intensity and use it in their life with confidence.",
      "You will learn the principles of Hatha Yoga through yoga postures so you can share your experience with your students and make them aware of the rules, methodology, practices and science of yoga in their class.",
      "Mantras and bhajans will be included with daily yoga exercises so everyone can experience mental peace during the course.",
      "Yoga philosophy includes the study of the Yoga Sutras of Patanjali, so that yoga can be used for the prevention of physical and mental disorders. Hatha Yoga Pradipika will be studied to understand the curative aspects of classical Hatha Yoga.",
    ],
    topicsHeading: "200 Hour Hatha Yoga Teacher Training Syllabus",
    topics: [
      { title: "Asanas",           body: "Practice of the yogasanas consists of 4 hours each day from Monday to Saturday. Morning practice focuses on asanas with a therapeutic approach and opening the vital centers of the body. Students also practise the modified vinyasa flow and learn to create their own vinyasa sequences. In the evening practice they are trained in teaching methodology, and from the third week onwards they teach classes for 200-hour level students." },
      { title: "Pranayama",        body: "Practice of yogic pranayama (breath work) every day provides a solid foundation for increasing the pranic reserves within, using it positively to gain vitality at various levels and to be able to teach it skillfully in their classes." },
      { title: "Yoga Nidra & Meditation", body: "Yoga nidra and meditation are practised regularly to allow students to understand relaxation and meditation more deeply and to use them with confidence in their own teaching classes." },
      { title: "Yoga Anatomy",     body: "Students study the various anatomical and physiological concepts in correlation with the yogic practices, in order to have a deeper experience of in-class explanations, methodology, alignment in positions, demonstration, cues, correction and feedback techniques of teaching." },
      { title: "Yoga Philosophy",  body: "The in-depth study of the Yoga Sutras of Patanjali gives insights into yoga as a preventive medicine for various physical and mental disorders, forming a firm foundation for learning the therapeutic applications of yogic techniques. Hatha Yoga Pradipika is studied to learn the curative aspects of yoga and the correct classical techniques." },
      { title: "Mantra & Bhajans", body: "Mantra chanting and bhajans add a holistic experience to the course and make students able to use them in their class teachings more effectively." },
      { title: "Yoga Therapy & Diet", body: "Yoga therapy sessions provide detailed knowledge about pathological conditions related to several common disorders and how yoga can be used to restore health and well-being, along with the importance of a yogic diet suitable from physiological, mental and spiritual perspectives." },
    ],
    scheduleTitle: "Daily Schedule",
    scheduleNote:  "Program runs 7 to 8 hours a day (6 days per week). Class schedule may change according to the situation.",
    schedule: [
      { time: "06:00am – 07:00am", activity: "Pranayama, Kriyas & Meditation" },
      { time: "07:30am – 09:00am", activity: "Hatha Yoga Asana Practice" },
      { time: "09:00am – 09:30am", activity: "Tea Break & Breakfast Lectures" },
      { time: "09:30am – 10:30am", activity: "Yoga Principles & Philosophy" },
      { time: "10:30am – 11:30am", activity: "Anatomy Class" },
      { time: "11:30am – 12:30pm", activity: "Rest & Self Study" },
      { time: "01:00pm – 02:00pm", activity: "Lunch" },
      { time: "02:00pm – 03:30pm", activity: "Chanting, Meditation & Yoga Nidra" },
      { time: "04:00pm – 04:30pm", activity: "Refreshing Time, Tea Break With Snacks" },
      { time: "05:00pm – 06:30pm", activity: "Multi Style Yoga Practice (Vinyasa, Hatha, Iyengar Yoga)" },
      { time: "06:30pm – 07:30pm", activity: "Rest Time or Sharing Knowledge" },
      { time: "07:30pm – 08:30pm", activity: "Dinner Time" },
      { time: "08:30pm – 09:30pm", activity: "Kirtan or Deep Meditation" },
      { time: "10:00pm",           activity: "Lights Off" },
    ],
    feesTitle:       "Fees & Registration",
    registrationFee: "USD 200 (non-refundable)",
    fees:            STANDARD_FEES,
    feesNotes: [
      "Special discount available for groups.",
      "The booking amount due with the application is USD 200 (a non-refundable advance towards the course fee); the remaining fee needs to be paid on arrival.",
    ],
    datesTitle: "Upcoming Course Dates — Rishikesh, India",
    dates:      STANDARD_DATES,
    includesTitle: "Course Fee Includes",
    includes:      STANDARD_INCLUDES,
    accommodationTitle: "Our Accommodation",
    accommodation:      "In our 200 Hrs Hatha Yoga Teacher Training we promote a yogic lifestyle — vegetarian meals and herbal teas are served three times daily (breakfast / lunch / dinner), prepared in our own equipped kitchen using filtered water.",
    assistanceTitle:    "Assistance",
    assistanceNote:     "If you have any questions related to Registration, Payment, Visa or any other inquiry about our Yoga teacher training course, please contact us at:",
    assistanceEmail:    "info@shivayoganiketan.com",
    assistanceWhatsapp: "+91-7455855666",
    showCallbackForm:   true,
    teachers: [],
  },
  {
    slug:    "200-hrs-vinyasa-yoga-teacher-training",
    cardSummary: "Master the flowing, breath-linked sequences of Vinyasa and learn to guide dynamic, creative classes with confidence.",
    title:   "200 Hrs Vinyasa Yoga Teacher Training",
    badge:   "Teacher Training · Certification",
    tagline: "A residential 200-hour teacher training in the flowing, breath-linked art of Vinyasa — taught through the ancient Gurukul method in Rishikesh, India.",
    heroImg: imgP2046,
    introTitle: "200 Hour Vinyasa Yoga Teacher Training, Rishikesh India",
    introParas: [
      "Shiva Yoga Niketan's 200-hour Vinyasa Yoga Teacher Training is a residential course in Rishikesh. Whether you are a beginner trainee or an experienced practitioner, you can enroll for this training program. Through the ancient Gurukul teaching method you will practise the vinyasa flow on a daily basis and make changes in your thought process by gaining spiritual experiences.",
      "Vinyasa is one of the most prominent contemporary styles of yoga, encompassing many sorts of practice — whether it is Ashtanga or Power Yoga. Vinyasa — also called 'flow' — means to organise something in a special way; for example, to improve the performance of the asanas through practice.",
      "The beginner's version of the vinyasa is Plank → Knees, Chest, Chin → Cobra → Downward-Facing Dog. The advanced version is Plank → Chaturanga Dandasana → Upward-Facing Dog → Downward-Facing Dog. When the instructor says 'go through the vinyasa at your own pace', they mean to do a plank, chaturanga, and upward-facing dog, using your breath to measure when to move on to the next pose.",
    ],
    learnTitle: "What the 200 Hours of Vinyasa Yoga Provides",
    learnPoints: [
      "Asana: In the morning, regular 4 hours of yoga exercises from Monday to Sunday, practising therapeutic postures and awakening the important points of the body. All information related to vinyasa will be given so that everyone can learn how to create their own vinyasa sequence.",
      "Pranayama: Through regular pranayama practice you will feel the source of energy within yourself and be able to use that inner energy positively in your life.",
      "Yoga nidra and meditation will also be taught to all students so they can understand the importance of relaxation and meditation with intensity and use it in their life with confidence.",
      "You will learn the principles of Vinyasa Yoga through yoga postures so you can share your experience with your students and make them aware of the rules, methodology, practices and science of yoga in their class.",
      "Mantras and bhajans will be included with daily yoga exercises so everyone can experience mental peace during the course.",
      "Yoga philosophy includes the study of the Yoga Sutras of Patanjali, so that yoga can be used for the prevention of physical and mental disorders. Hatha Yoga Pradipika will be studied to understand the curative aspects of classical Hatha Yoga.",
    ],
    topicsHeading: "200 Hour Vinyasa Yoga Teacher Training Syllabus",
    topics: [
      { title: "Asanas",           body: "Practice of the yogasanas consists of 4 hours each day from Monday to Saturday. Morning practice focuses on asanas with a therapeutic approach and opening the vital centers of the body. Students also practise the modified vinyasa flow and learn to create their own vinyasa sequences. In the evening practice they are trained in teaching methodology, and from the third week onwards they teach classes for 200-hour level students." },
      { title: "Pranayama",        body: "Practice of yogic pranayama (breath work) every day provides a solid foundation for increasing the pranic reserves within, using it positively to gain vitality at various levels and to be able to teach it skillfully in their classes." },
      { title: "Yoga Nidra & Meditation", body: "Yoga nidra and meditation are practised regularly to allow students to understand relaxation and meditation more deeply and to use them with confidence in their own teaching classes." },
      { title: "Yoga Anatomy",     body: "Students study the various anatomical and physiological concepts in correlation with the yogic practices, in order to have a deeper experience of in-class explanations, methodology, alignment in positions, demonstration, cues, correction and feedback techniques of teaching." },
      { title: "Yoga Philosophy",  body: "The in-depth study of the Yoga Sutras of Patanjali gives insights into yoga as a preventive medicine for various physical and mental disorders, forming a firm foundation for learning the therapeutic applications of yogic techniques. Hatha Yoga Pradipika is studied to learn the curative aspects of yoga and the correct classical techniques." },
      { title: "Mantra & Bhajans", body: "Mantra chanting and bhajans add a holistic experience to the course and make students able to use them in their class teachings more effectively." },
      { title: "Yoga Therapy & Diet", body: "Yoga therapy sessions provide detailed knowledge about pathological conditions related to several common disorders and how yoga can be used to restore health and well-being, along with the importance of a yogic diet suitable from physiological, mental and spiritual perspectives." },
    ],
    scheduleTitle: "Daily Schedule",
    scheduleNote:  "Program runs 7 to 8 hours a day (6 days per week). Class schedule may change according to the situation.",
    schedule: [
      { time: "06:00am – 07:00am", activity: "Pranayama, Kriyas & Meditation" },
      { time: "07:30am – 09:00am", activity: "Vinyasa Yoga / Fusion Yoga" },
      { time: "09:00am – 09:30am", activity: "Tea Break & Breakfast Lectures" },
      { time: "09:30am – 10:30am", activity: "Yoga Principles & Philosophy" },
      { time: "10:30am – 11:30am", activity: "Anatomy Class" },
      { time: "11:30am – 12:30pm", activity: "Rest & Self Study" },
      { time: "01:00pm – 02:00pm", activity: "Lunch" },
      { time: "02:00pm – 03:30pm", activity: "Chanting, Meditation & Yoga Nidra" },
      { time: "04:00pm – 04:30pm", activity: "Refreshing Time, Tea Break With Snacks" },
      { time: "05:00pm – 06:30pm", activity: "Multi Style Yoga Practice (Vinyasa, Hatha, Iyengar Yoga)" },
      { time: "06:30pm – 07:30pm", activity: "Rest Time or Sharing Knowledge" },
      { time: "07:30pm – 08:30pm", activity: "Dinner Time" },
      { time: "08:30pm – 09:30pm", activity: "Kirtan or Deep Meditation" },
      { time: "10:00pm",           activity: "Lights Off" },
    ],
    feesTitle:       "Fees & Registration",
    registrationFee: "USD 200 (non-refundable)",
    fees:            STANDARD_FEES,
    feesNotes: [
      "Special discount available for groups.",
      "The booking amount due with the application is USD 200 (a non-refundable advance towards the course fee); the remaining fee needs to be paid on arrival.",
    ],
    datesTitle: "Upcoming Course Dates — Rishikesh, India",
    dates:      STANDARD_DATES,
    includesTitle: "Course Fee Includes",
    includes:      STANDARD_INCLUDES,
    accommodationTitle: "Our Accommodation",
    accommodation:      "In our attempt to promote a yogic lifestyle, vegetarian meals and herbal teas are served three times daily (breakfast / lunch / dinner), prepared in our own equipped kitchen using filtered water.",
    assistanceTitle:    "Assistance",
    assistanceNote:     "If you have any questions related to Registration, Payment, Visa or any other inquiry about our Yoga teacher training course, please contact us at:",
    assistanceEmail:    "info@shivayoganiketan.com",
    assistanceWhatsapp: "+91-7455855666",
    showCallbackForm:   true,
    teachers: [],
  },
  {
    slug:    "200-hrs-kundalini-yoga-teacher-training",
    cardSummary: "Awaken your energy through kriyas, mantra, and meditation — a transformative training in the yoga of awareness.",
    title:   "200 Hrs Kundalini Yoga Teacher Training",
    badge:   "Teacher Training · Certification",
    tagline: "A residential 200-hour immersion into the science of Kundalini — awakening the divine energy within through practice, meditation and restraint.",
    heroImg: imgP2047,
    introTitle: "200 Hour Kundalini Yoga Teacher Training, Rishikesh India",
    introParas: [
      "This 200-hour teacher training is a residential course in Rishikesh. The purpose of running this course is that students can acquire academic knowledge along with primary yoga practice and choose yoga as their profession. Yoga is a process of continuous learning and experience — we want you to walk on the path of Yoga and experience peace and fulfilment in your life. We encourage our students to know the progressive nature of traditional yoga and the science of Kundalini; the aim is not only physical practice, but to improve life by learning the principles of yoga science.",
      "About Kundalini — The Kundalini is a divine power, located like a serpent at the lower point of the body. As long as it stays there, the person continues to run towards worldly subjects; but when it awakens, a spiral wave seems to rise upward — a very divine experience. There are seven chakras in our body: besides the Muladhara, the six Kundalini chakras are Swadhisthana, Manipura, Anahata, Vishuddha, Ajna and Sahasrara.",
      "One end of the Kundalini rests on the Muladhara chakra, while the other is wrapped around the spinal cord; as it moves upward, its purpose is to reach the seventh chakra, Sahasrara. If the person abandons restraint and meditation, this cycle can stop at any chakra. Continuous yoga practice, meditation and restraint can be utilised to awaken the Kundalini, and in our program all the important rules and principles for awakening it will be explained. Kundalini Yoga has had a great influence on the systems of Tantra and the Shakta community.",
    ],
    learnTitle: "What the 200 Hours of Kundalini Yoga Provides",
    learnPoints: [
      "Asana: In the morning, regular 4 hours of yoga exercises from Monday to Sunday, practising therapeutic postures and awakening the important points of the body. All information related to vinyasa will be given so that everyone can learn how to create their own sequence.",
      "Pranayama: Through regular pranayama practice you will feel the source of energy within yourself and be able to use that inner energy positively in your life.",
      "Yoga nidra and meditation will also be taught to all students so they can understand the importance of relaxation and meditation with intensity and use it in their life with confidence.",
      "You will learn the principles of Kundalini Yoga through yoga postures so you can share your experience with your students and make them aware of the rules, methodology, practices and science of yoga in their class.",
      "Mantras and bhajans will be included with daily yoga exercises so everyone can experience mental peace during the course.",
      "Yoga philosophy includes the study of the Yoga Sutras of Patanjali, so that yoga can be used for the prevention of physical and mental disorders. Hatha Yoga Pradipika will be studied to understand the curative aspects of classical Hatha Yoga.",
    ],
    topicsHeading: "200 Hour Kundalini Yoga Teacher Training Syllabus",
    topics: [
      { title: "Asanas",           body: "Practice of the yogasanas consists of 4 hours each day from Monday to Saturday. Morning practice focuses on asanas with a therapeutic approach and opening the vital centers of the body. Students also practise the modified vinyasa flow and learn to create their own sequences. In the evening practice they are trained in teaching methodology, and from the third week onwards they teach classes for 200-hour level students." },
      { title: "Pranayama",        body: "Practice of yogic pranayama (breath work) every day provides a solid foundation for increasing the pranic reserves within, using it positively to gain vitality at various levels and to be able to teach it skillfully in their classes." },
      { title: "Yoga Nidra & Meditation", body: "Yoga nidra and meditation are practised regularly to allow students to understand relaxation and meditation more deeply and to use them with confidence in their own teaching classes." },
      { title: "Yoga Anatomy",     body: "Students study the various anatomical and physiological concepts in correlation with the yogic practices, in order to have a deeper experience of in-class explanations, methodology, alignment in positions, demonstration, cues, correction and feedback techniques of teaching." },
      { title: "Yoga Philosophy",  body: "The in-depth study of the Yoga Sutras of Patanjali gives insights into yoga as a preventive medicine for various physical and mental disorders, forming a firm foundation for learning the therapeutic applications of yogic techniques. Hatha Yoga Pradipika is studied to learn the curative aspects of yoga and the correct classical techniques." },
      { title: "Mantra & Bhajans", body: "Mantra chanting and bhajans add a holistic experience to the course and make students able to use them in their class teachings more effectively." },
      { title: "Yoga Therapy & Diet", body: "Yoga therapy sessions provide detailed knowledge about pathological conditions related to several common disorders and how yoga can be used to restore health and well-being, along with the importance of a yogic diet suitable from physiological, mental and spiritual perspectives." },
    ],
    scheduleTitle: "Daily Schedule",
    scheduleNote:  "Program runs 7 to 8 hours a day (6 days per week). Class schedule may change according to the situation.",
    schedule: [
      { time: "06:00am – 07:00am", activity: "Pranayama, Kriyas & Meditation" },
      { time: "07:30am – 09:00am", activity: "Vinyasa Yoga / Fusion Yoga" },
      { time: "09:00am – 09:30am", activity: "Tea Break & Breakfast Lectures" },
      { time: "09:30am – 10:30am", activity: "Yoga Principles & Philosophy" },
      { time: "10:30am – 11:30am", activity: "Anatomy Class" },
      { time: "11:30am – 12:30pm", activity: "Rest & Self Study" },
      { time: "01:00pm – 02:00pm", activity: "Lunch" },
      { time: "02:00pm – 03:30pm", activity: "Chanting, Meditation & Yoga Nidra" },
      { time: "04:00pm – 04:30pm", activity: "Refreshing Time, Tea Break With Snacks" },
      { time: "05:00pm – 06:30pm", activity: "Multi Style Yoga Practice (Vinyasa, Hatha, Iyengar Yoga)" },
      { time: "06:30pm – 07:30pm", activity: "Rest Time or Sharing Knowledge" },
      { time: "07:30pm – 08:30pm", activity: "Dinner Time" },
      { time: "08:30pm – 09:30pm", activity: "Kirtan or Deep Meditation" },
      { time: "10:00pm",           activity: "Lights Off" },
    ],
    feesTitle:       "Fees & Registration",
    registrationFee: "USD 200 (non-refundable)",
    fees:            STANDARD_FEES,
    feesNotes: [
      "Special discount available for groups.",
      "The booking amount due with the application is USD 200 (a non-refundable advance towards the course fee); the remaining fee needs to be paid on arrival.",
    ],
    datesTitle: "Upcoming Course Dates — Rishikesh, India",
    dates:      STANDARD_DATES,
    includesTitle: "Course Fee Includes",
    includes:      STANDARD_INCLUDES,
    accommodationTitle: "Our Accommodation",
    accommodation:      "In our attempt to promote a yogic lifestyle, vegetarian meals and herbal teas are served three times daily (breakfast / lunch / dinner), prepared in our own equipped kitchen using filtered water.",
    assistanceTitle:    "Assistance",
    assistanceNote:     "If you have any questions related to Registration, Payment, Visa or any other inquiry about our Yoga teacher training course, please contact us at:",
    assistanceEmail:    "info@shivayoganiketan.com",
    assistanceWhatsapp: "+91-7455855666",
    showCallbackForm:   true,
    teachers: [],
  },
];


// Section heading
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="t-h2 text-[#151515]">
      {children}
    </h2>
  );
}

// Bullet marker
function Bullet() {
  return <span aria-hidden="true" className="mt-[0.68em] w-[7px] h-[7px] rounded-full bg-[#074240] shrink-0" />;
}

// Accordion item
function AccordionRow({ item, isOpen, onToggle }: { item: AccordionItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-[#8b8a82]/40 py-2">
      <h3>
        <button type="button" onClick={onToggle} aria-expanded={isOpen} className="acc-btn">
          <span className={`t-h4 ${isOpen ? "text-[#074240]" : "text-[#151515]"}`}>{item.title}</span>
          <ChevronDown size={20} aria-hidden="true" />
        </button>
      </h3>
      <AccPanel open={isOpen}><p className="t-body text-[#434a4a] pb-3">{item.body}</p></AccPanel>
    </div>
  );
}

// Line with a tick
function Tick({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <Check size={18} aria-hidden="true" className="mt-[0.35em] shrink-0 text-[#074240]" />
      <span className="t-body text-[#434a4a]">{children}</span>
    </li>
  );
}

/** "06:00am – 07:00am" → "6:00 – 7:00 am" */
function niceTime(time: string) {
  const [from, to] = time.split(/\s*[–-]\s*/).map((t) => t.trim().replace(/^0/, "").replace(/\s*([ap]m)$/i, " $1"));
  if (!to) return from;
  return `${from.slice(-2) === to.slice(-2) ? from.replace(/ [ap]m$/i, "") : from} – ${to}`;
}
/** "USD 1450" → "USD 1,450" */
const nicePrice = (price: string) => price.replace(/\b(\d{1,3})(\d{3})\b/g, "$1,$2");
const FEE_LABELS: Record<string, string> = { "Regular Course Price": "Regular price", "Booking Before One Month": "Booked a month ahead", "Course Price For Pair (Two)": "Two people" };
/** Name on the comparison cards: "Hatha", "Beginners". */
const styleName = (title: string) => searchName(title).replace(/^\d+ Hour\s+/, "").replace(/\s*Yoga Teacher Training$/i, "").replace(/^Yoga Course for\s+/i, "");

type OpenDate = ReturnType<typeof openDates<CourseDate>>[number];
const DATES_SHOWN = 10; // more dates open with a button

/** Course dates in two columns, one heading per year when there is more than one. */
function DateList({ dates, course, years, children }: { dates: OpenDate[]; course: string; years: boolean; children?: React.ReactNode }) {
  const groups = [...new Set(dates.map((d) => d.start?.getFullYear() ?? 0))].map((y) => ({ year: y, rows: dates.filter((d) => (d.start?.getFullYear() ?? 0) === y) }));
  return (
    <>
      {groups.map(({ year, rows }, g) => {
        const cells = rows.map((d) => (
          <div key={d.period} className="flex min-h-[61px] items-center justify-between gap-3 border-b border-[#e8e0d8] py-2 last:border-b-0">
            <span className="t-small text-[#151515]">{d.label}</span>
            <Link to={`/application-form?course=${encodeURIComponent(course)}&date=${encodeURIComponent(d.period)}`} aria-label={`Book ${d.label}`} className="btn btn-sage !min-h-11 !px-4 !py-2">Book</Link>
          </div>
        ));
        if (g === groups.length - 1 && children) cells.push(<div key="ask" className="flex min-h-[61px] items-center">{children}</div>);
        const half = Math.ceil(cells.length / 2);
        return (
          <div key={year}>
            {years && year > 0 && <h4 className="t-label pt-3 text-[#434a4a]">{year}</h4>}
            <div className="flex flex-wrap gap-x-7">
              <div className="flex-[1_1_250px]">{cells.slice(0, half)}</div>
              <div className="flex-[1_1_250px]">{cells.slice(half)}</div>
            </div>
          </div>
        );
      })}
    </>
  );
}

// Request-a-callback form
function CallbackForm({ courses, course, children }: { courses: string[]; course: string; children?: React.ReactNode }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", course, mobile: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    setSending(true); setSendError(null);
    const res = await submitForm("Callback request", { ...form, botcheck: bot });
    setSending(false);
    if (res.ok) setSent(true); else setSendError(res.error);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));


  if (sent) {
    return (
      <div className="bg-[#c3dbc5] rounded-[20px] p-6 lg:p-10 flex flex-col gap-3 items-center text-center">
        <p className="t-h3 text-[#074240]">Thank you!</p>
        <p className="t-small text-[#434a4a] max-w-[420px]">
          Your callback request has been received. Our team will get in touch with you shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#c3dbc5] rounded-[20px] p-6 lg:p-10 flex flex-col gap-5">
      <SectionHeading>Request a Callback</SectionHeading>
      <form
        className="form-grid"
        onSubmit={onSubmit}
      >
        <div className="form-grid form-2">
        <CheckedField required value={form.name} onChange={set("name")} type="text" placeholder="Your Name *" aria-label="Your Name" className="field" />
        <CheckedField required value={form.email} onChange={set("email")} type="email" placeholder="Your Email *" aria-label="Your Email" className="field" />
        <SelectMenu
          required
          value={form.course}
          onChange={(v) => setForm((f) => ({ ...f, course: v }))}
          placeholder="Choose a course"
          options={courses.map((c) => ({ label: c, value: c }))}
        />
        <CheckedField required value={form.mobile} onChange={set("mobile")} type="tel" placeholder="Your Mobile *" aria-label="Your Mobile" className="field" />
        </div>
        <textarea value={form.message} onChange={set("message")} placeholder="Your Message" aria-label="Your Message" rows={4} className="field" />
        <Honeypot />
        <FormError message={sendError} />
        <button type="submit" disabled={sending} className="btn btn-teal w-full">
          {sending ? "Sending…" : "Send Request"}
        </button>
      </form>
      {children}
    </div>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────
// ── Content source: Sanity when published, otherwise the built-in ALL_PROGRAMS ──
const HERO_FALLBACKS = [imgP2044, imgP2045, imgP2046, imgP2047];

export function useProgramList(): ProgramData[] {
  const { programs } = useCms();
  return useMemo(
    () =>
      programs
        ? programs.map((p, i) => ({
            ...p,
            heroImg: p.heroImg ?? PROGRAM_IMAGES[p.slug] ?? HERO_FALLBACKS[i % HERO_FALLBACKS.length],
            teachers: p.teachers.map((t) => ({ ...t, photo: t.photo ?? TEACHER_IMAGES[t.slug] ?? initialsAvatar(t.name) })),
          }))
        : ALL_PROGRAMS,
    [programs],
  );
}

export default function ProgramDetailPage() {
  const params = useParams();
  const programs = useProgramList();
  // Unknown slug → real 404 (prevents "soft 404" duplicate pages in Google).
  if (!programs.some((p) => p.slug === params.slug)) return <NotFoundPage />;
  return <ProgramDetail key={params.slug} slugParam={params.slug!} programs={programs} />;
}

function ProgramDetail({ slugParam, programs }: { slugParam: string; programs: ProgramData[] }) {

  const idx  = programs.findIndex((p) => p.slug === slugParam);
  const prog = programs[idx >= 0 ? idx : 0];
  const prev = idx > 0 ? programs[idx - 1] : null;
  const next = idx < programs.length - 1 ? programs[idx + 1] : null;

  const [openIdx, setOpenIdx] = useState<number>(0);

  // Real per-course title/description + Course rich-result schema.
  const desc = prog.tagline.length > 158 ? prog.tagline.slice(0, 155).replace(/\s+\S*$/, "") + "…" : prog.tagline;
  usePageMeta({ title: prog.seo?.metaTitle || `${searchName(prog.title)} in Rishikesh, India`, description: prog.seo?.metaDescription || desc });
  const money = (text = "") => text.match(/([A-Z]{3})\s*([\d,]+)/);
  const offer = (text?: string) => {
    const m = money(text);
    return m ? { offers: { "@type": "Offer", category: "Paid", priceCurrency: m[1], price: m[2].replace(/,/g, ""), url: absUrl("/application-form") } } : {};
  };
  const place = { "@type": "Place", name: SITE.name, address: `${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}, India` };
  useJsonLd("syn-course-schema", {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${searchName(prog.title)} in Rishikesh`,
    description: prog.tagline,
    url: absUrl(`/programs/${prog.slug}`),
    provider: { "@id": SITE.url + "/#business" },
    inLanguage: "en",
    ...offer(prog.fees?.[0]?.price ?? prog.dates?.[0]?.price),
    hasCourseInstance: upcoming(prog.dates).map((d) => ({
      "@type": "CourseInstance", courseMode: "Onsite", location: place,
      startDate: isoDay(d.start), ...(d.end ? { endDate: isoDay(d.end) } : {}), ...offer(d.price),
    })),
  });

  const courseNames = programs.map((p) => p.title);
  const heading = searchName(prog.title) + (/rishikesh/i.test(prog.title) ? "" : " in Rishikesh");
  const [allDates, setAllDates] = useState(false);
  const dates = openDates(prog.dates), first = dates.find((d) => d.start);
  const years = [...new Set(dates.map((d) => d.start?.getFullYear()).filter(Boolean))];
  const lastDay = first && upcoming([first])[0]?.end;
  const weeks = first?.start && lastDay ? Math.round((lastDay.getTime() - first.start.getTime()) / 604_800_000) : 0;
  const facts = [
    { Icon: Clock, text: prog.duration ?? (weeks ? `${weeks} weeks` : "") },
    { Icon: MapPin, text: "Rishikesh, India" },
    { Icon: CalendarDays, text: first?.start ? `Next start: ${first.start.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}` : "" },
    { Icon: Award, text: prog.certificate ?? "" },
  ].filter((f) => f.text);
  const shortTopics = (prog.topics ?? []).every((t) => t.body.length <= 170);
  const whatsapp = (text: string) => `https://wa.me/${(prog.assistanceWhatsapp || SITE.phoneDisplay).replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  const helpNote = prog.assistanceNote ?? "Do you have a question?", asks = /\s*please contact us at:?\s*$/i;
  const help = (prog.assistanceEmail || prog.assistanceWhatsapp) && (
    <p className="t-small text-[#2f3a38]">
      {helpNote.replace(asks, "")}{" "}
      {prog.assistanceEmail && <>{asks.test(helpNote) ? "write to" : "Write to"} <a href={`mailto:${prog.assistanceEmail}`} className="link">{prog.assistanceEmail}</a></>}
      {prog.assistanceEmail && prog.assistanceWhatsapp && " or "}
      {prog.assistanceWhatsapp && <><a href={whatsapp(`Hello, I have a question about the ${searchName(prog.title)}.`)} target="_blank" rel="noreferrer" className="link">WhatsApp {SITE.phoneDisplay}</a></>}.
    </p>
  );
  const refundNote = prog.feesNotes?.some((n) => /refund/i.test(n));

  // Teachers chosen for this course in Sanity; if none are chosen, the school's own teachers.
  const { teachers: cmsTeachers } = useCms();
  const chosen = prog.teachers.length > 0;
  const faculty = chosen ? prog.teachers
    : (cmsTeachers?.filter((t) => t.listed).map((t) => ({ name: t.name, title: t.title, slug: t.slug, photo: t.photo ?? TEACHER_IMAGES[t.slug] ?? initialsAvatar(t.name) })) ?? TEACHERS).slice(0, 3);

  return (
    <div className="bg-[#f8f3ed]">

      <PageHero long tone="white" title={heading} image={prog.heroImg} imageAlt={prog.heroAlt ?? heading} imagePosition="object-top">
        <p className="t-lead text-[#434a4a] max-w-[520px]">{prog.tagline}</p>
        <ul className="grid w-full max-w-[520px] gap-x-5 gap-y-2.5 sm:grid-cols-2">
          {facts.map(({ Icon, text }) => (
            <li key={text} className="t-small flex items-center gap-2.5 text-[#151515]"><Icon size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-[#074240]" />{text}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Link to={`/application-form?course=${encodeURIComponent(prog.title)}`} className="btn btn-teal">Register Now</Link>
          <Link to="#dates" className="btn btn-outline">See dates and fees</Link>
        </div>
      </PageHero>

      {/* ── Main 2-col layout ── */}
      <section className="sec">
        <div className="wrap flex flex-col lg:flex-row gap-10 lg:gap-14 xl:gap-20 items-start">

          {/* ── Side cards: beside the text on computers, two in a row on tablets, one below the other on phones ── */}
          <div className="order-last grid w-full shrink-0 gap-5 sm:grid-cols-2 lg:order-none lg:flex lg:w-[300px] lg:flex-col lg:self-stretch xl:w-[340px]">
            <nav aria-label="Our Programs" className="flex flex-col gap-2 rounded-[20px] bg-[#c3dbc5] p-6 lg:p-7">
              <p className="t-eyebrow text-[#151515]">Our Programs</p>
              <div className="flex flex-1 flex-col">
                {programs.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/programs/${p.slug}`}
                    aria-current={p.slug === prog.slug ? "page" : undefined}
                    className="group flex min-h-12 flex-1 items-center justify-between gap-3 border-b border-[#074240]/15 py-2.5 last:border-0 lg:min-h-11"
                  >
                    <span className={`t-small transition-colors ${p.slug === prog.slug ? "text-[#074240]" : "text-[#151515] group-hover:text-[#074240]"}`}>
                      {searchName(p.title)}
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" className="shrink-0" />
                  </Link>
                ))}
              </div>
            </nav>

            {/* Stays in view while the text scrolls */}
            <div className="card flex flex-col gap-4 lg:sticky lg:top-24">
              <h2 className="t-eyebrow text-[#151515]">Book a Consultation</h2>
              <BookingBox />
            </div>
          </div>

          {/* ── Right main content ── */}
          <div className="flex-1 min-w-0 flex flex-col gap-12 lg:gap-16">

            {/* Intro section */}
            <div className="flex flex-col gap-4 lg:gap-6">
              <h2 className="t-h2 text-[#151515]">
                {prog.introTitle}
              </h2>
              {prog.introParas.map((para, i) => (
                <p key={i} className="t-body text-[#434a4a]">
                  {para}
                </p>
              ))}
              {prog.goodFor && (
                <div className="flex flex-wrap gap-5">
                  <div className="flex flex-[1_1_280px] flex-col gap-3.5 rounded-[20px] bg-[#e3ecdf] p-6 lg:p-7">
                    <h3 className="t-h4 text-[#151515]">Choose this course if you</h3>
                    <ul className="flex flex-col gap-2.5">{prog.goodFor.map((x) => <Tick key={x}>{x}</Tick>)}</ul>
                  </div>
                  {prog.otherIf && (
                    <div className="flex flex-[1_1_280px] flex-col gap-3.5 rounded-[20px] bg-[#f3ebe0] p-6 lg:p-7">
                      <h3 className="t-h4 text-[#151515]">{prog.slug.startsWith("200") ? "Choose another course if you" : "Choose a teacher training if you"}</h3>
                      <ul className="flex flex-col gap-2.5">{prog.otherIf.map((x) => <Tick key={x}>{x}</Tick>)}</ul>
                      <Link to="#compare" className="tap t-body mt-auto gap-1.5 self-start text-[#074240]"><span className="link">{prog.slug.startsWith("200") ? "Compare all courses" : "Compare the 200-hour trainings"}</span><ArrowRight size={16} aria-hidden="true" /></Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* What You Will Learn (bulleted paragraphs) */}
            {prog.learnPoints && prog.learnPoints.length > 0 && (
              <div className="flex flex-col gap-4 lg:gap-6">
                <SectionHeading>{prog.learnTitle ?? "What You Will Learn"}</SectionHeading>
                <ul className="flex flex-col gap-4">
                  {prog.learnPoints.map((pt, i) => (
                    <li key={i} className="flex gap-3">
                      <Bullet />
                      <p className="t-body text-[#434a4a]">{pt}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Syllabus / topics accordion */}
            {prog.topics && prog.topics.length > 0 && (
              <div className="flex flex-col gap-4 lg:gap-6">
                <SectionHeading>{prog.topicsHeading ?? "Course Curriculum"}</SectionHeading>
                {shortTopics ? (
                  <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
                    {prog.topics.map((t) => (
                      <div key={t.title} className="flex flex-col gap-1.5 border-t border-[#cfc6bb] pt-4">
                        <h3 className="t-h4 text-[#151515]">{t.title}</h3>
                        <p className="t-small text-[#434a4a]">{t.body}</p>
                      </div>
                    ))}
                  </div>
                ) : <div className="flex flex-col gap-4">
                  {prog.topics.map((item, i) => (
                    <AccordionRow
                      key={item.title}
                      item={item}
                      isOpen={openIdx === i}
                      onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
                    />
                  ))}
                </div>}
              </div>
            )}

            {/* Daily schedule in two halves */}
            {prog.schedule && prog.schedule.length > 0 && (
              <div className="flex flex-col gap-4 lg:gap-6">
                <SectionHeading>{prog.scheduleTitle ?? "Daily Schedule"}</SectionHeading>
                {prog.scheduleNote && <p className="t-body text-[#434a4a]">{prog.scheduleNote}</p>}
                <div className="flex flex-wrap gap-x-10 rounded-[20px] bg-white px-5 py-3 lg:px-7 lg:py-4">
                  {[prog.schedule.slice(0, Math.ceil(prog.schedule.length / 2)), prog.schedule.slice(Math.ceil(prog.schedule.length / 2))].map((half, h) => (
                    <dl key={h} className="flex-[1_1_300px]">
                      {half.map((row) => (
                        <div key={row.time} className="t-small flex gap-4 border-b border-[#ece5dc] py-3">
                          <dt className="w-[128px] shrink-0 text-[#074240] sm:w-[156px]">{niceTime(row.time)}</dt>
                          <dd className="text-[#151515]">{row.activity}</dd>
                        </div>
                      ))}
                    </dl>
                  ))}
                </div>
              </div>
            )}

            {/* Dates beside the course fee */}
            {(dates.length > 0 || !!prog.fees?.length) && (
              <div id="dates" className="flex flex-col gap-4 lg:gap-6">
                <SectionHeading>Dates and fees</SectionHeading>
                <div className="flex flex-wrap gap-5">
                  <div className="flex flex-[1.9_1_min(100%,540px)] flex-col gap-3 rounded-[20px] bg-white p-5 lg:p-7">
                    <h3 className="t-h4 text-[#151515]">Course dates{years.length === 1 ? ` ${years[0]}` : ""}</h3>
                    <div>
                      <DateList dates={dates.slice(0, DATES_SHOWN)} course={prog.title} years={years.length > 1}>
                        {dates.length < DATES_SHOWN && (
                          <a href={whatsapp(`Hello, I am interested in the ${searchName(prog.title)}. Do you have other dates?`)} target="_blank" rel="noreferrer" className="tap t-small gap-1.5 text-[#074240]"><span className="link">Need other dates? Ask us</span><ArrowRight size={16} aria-hidden="true" /></a>
                        )}
                      </DateList>
                      {dates.length > DATES_SHOWN && (
                        <>
                          <AccPanel id="more-dates" open={allDates}><DateList dates={dates.slice(DATES_SHOWN)} course={prog.title} years={years.length > 1} /></AccPanel>
                          <button type="button" aria-expanded={allDates} aria-controls="more-dates" onClick={() => setAllDates(!allDates)} className="btn btn-outline mt-3 w-full">
                            {allDates ? "Show fewer dates" : `Show all ${dates.length} dates`} <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-300 ${allDates ? "rotate-180" : ""}`} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  {prog.fees && prog.fees.length > 0 && (
                    <div className="flex flex-[1_1_min(100%,290px)] flex-col gap-3 rounded-[20px] bg-white p-5 lg:p-7">
                      <h3 className="t-h4 text-[#151515]">Course fee</h3>
                      <dl>
                        {[...prog.fees.map((f) => ({ label: FEE_LABELS[f.label] ?? f.label, price: f.price })), ...(prog.registrationFee ? [{ label: "Registration fee", price: prog.registrationFee.replace(/\s*\(.*\)/, "") }] : [])].map((f) => (
                          <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-[#e8e0d8] py-3 last:border-b-0">
                            <dt className="t-small text-[#151515]">{f.label}</dt>
                            <dd className="t-h4 whitespace-nowrap text-[#074240]">{nicePrice(f.price)}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-auto flex flex-col gap-1">
                        {[...(prog.registrationFee && !refundNote ? ["The registration fee is not refundable."] : []), ...(prog.feesNotes ?? [])].map((n) => <p key={n} className="t-small text-[#434a4a]">{n}</p>)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* What is included */}
            {prog.includes && prog.includes.length > 0 && (
              <div className="flex flex-col gap-4 lg:gap-6">
                <SectionHeading>{prog.includesTitle ?? "Course Fee Includes"}</SectionHeading>
                <ul className="grid gap-x-10 gap-y-2.5 sm:grid-flow-col sm:grid-cols-2 sm:[grid-template-rows:repeat(var(--rows),auto)]" style={{ "--rows": Math.ceil(prog.includes.length / 2) } as React.CSSProperties}>
                  {prog.includes.map((item) => <Tick key={item}>{item}</Tick>)}
                </ul>
                <p className="t-small text-[#434a4a]">Flights, visa, travel insurance and personal expenses are not included.</p>
              </div>
            )}

            {/* Accommodation */}
            {prog.accommodation && (
              <div className="flex flex-col gap-4 lg:gap-[20px]">
                <SectionHeading>{prog.accommodationTitle ?? "Our Accommodation"}</SectionHeading>
                <p className="t-body text-[#434a4a]">{prog.accommodation}</p>
              </div>
            )}

            {/* Good to know / rules */}
            {prog.ethicsPoints && prog.ethicsPoints.length > 0 && (
              <div className="flex flex-col gap-4 lg:gap-6">
                <SectionHeading>{prog.ethicsTitle ?? "Good to know before you book"}</SectionHeading>
                <ul className="flex flex-col gap-2.5">{prog.ethicsPoints.map((pt) => <Tick key={pt}>{pt}</Tick>)}</ul>
              </div>
            )}

            {/* Teachers */}
            <div className="flex flex-col gap-4 lg:gap-6">
              <SectionHeading>Your teachers</SectionHeading>
              <div className="grid gap-5 sm:grid-cols-3">
                {faculty.map((t) => <TeacherCard key={t.slug} name={t.name} title={t.title} photo={t.photo} slug={t.slug} compact />)}
              </div>
              <Link to="/teachers" className="group tap self-start"><ArrowText>View More</ArrowText></Link>
            </div>

            {/* Callback form with the contact line */}
            {prog.showCallbackForm ? <CallbackForm courses={courseNames} course={prog.title}>{help}</CallbackForm> : help && <div className="rounded-[20px] bg-[#c3dbc5] p-6 lg:p-10">{help}</div>}

            {/* All courses side by side */}
            <div id="compare" className="flex flex-col gap-4 lg:gap-6">
              <SectionHeading>Which course suits you?</SectionHeading>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {programs.map((p) => {
                  const here = p.slug === prog.slug;
                  return (
                    <div key={p.slug} className={`flex flex-col gap-2.5 rounded-[20px] p-6 ${here ? "bg-[#c3dbc5]" : "bg-white"}`}>
                      <h3 className="t-h4 text-[#151515]">{styleName(p.title)}</h3>
                      <p className="t-small text-[#434a4a]">{p.cardSummary || p.tagline}</p>
                      {here ? <p className="t-small mt-auto flex min-h-11 items-center text-[#074240]">You are here</p>
                        : <Link to={`/programs/${p.slug}`} className="tap t-small mt-auto gap-1.5 text-[#074240]"><span className="link">{searchName(p.title).replace(/ Yoga Teacher Training$/i, "").replace(/^Yoga Course for Beginners$/i, "Beginners course")}</span><ArrowRight size={16} aria-hidden="true" /></Link>}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      <FaqSection title={`Questions about the ${searchName(prog.title)}`} items={programFaqs(prog)} />

    </div>
  );
}
