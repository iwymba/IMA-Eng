/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit everything about the website from here.
 * ─────────────────────────────────────────────────────────────
 *
 *  Batches, fees and testimonials can ALSO come from a Google Sheet, so they can
 *  be updated without touching code. See docs/UPDATING-THE-SITE.md. When the
 *  sheet is connected, its values replace the ones in this file.
 */

import type { Batch, Faq, Fees, Result, Testimonial } from "./types";

export const site = {
  name: "IMA English",
  fullName: "IMA English with Ruwan Wickramasinghe",
  tutor: "Ruwan Wickramasinghe",
  roles: ["Actor", "English Educator", "Content Creator"],
  description:
    "Spoken & practical English with Sri Lankan actor and educator Ruwan Wickramasinghe. Explained in Sinhala, practised live in English — online on Zoom and in person at IMA Academy, Malabe.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: {
    display: "070 790 9030",
    tel: "+94707909030",
    whatsapp: "94707909030",
  },
  location: {
    name: "IMA Academy (IMA Campus)",
    city: "Malabe",
    country: "Sri Lanka",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=IMA+Campus+Malabe",
  },
  websites: [
    { label: "imaonline.lk", href: "https://imaonline.lk" },
    { label: "imacampus.lk", href: "https://imacampus.lk" },
  ],
} as const;

export type SocialKey = "facebook" | "instagram" | "tiktok" | "youtube";

export const socials: { key: SocialKey; label: string; handle: string; href: string }[] = [
  {
    key: "facebook",
    label: "Facebook",
    handle: "Ruwan Wickramasinghe",
    href: "https://www.facebook.com/ruwan.wickramasinghe.155854",
  },
  {
    key: "instagram",
    label: "Instagram",
    handle: "@ruwan__wickramasinghe",
    href: "https://www.instagram.com/ruwan__wickramasinghe",
  },
  {
    key: "tiktok",
    label: "TikTok",
    handle: "@ruwan_wickramainghe",
    href: "https://www.tiktok.com/@ruwan_wickramainghe",
  },
  {
    // TODO: replace with the exact YouTube channel URL
    key: "youtube",
    label: "YouTube",
    handle: "Ruwan Wickramasinghe",
    href: "https://www.youtube.com/results?search_query=Ruwan+Wickramasinghe+English",
  },
];

export function whatsappLink(message = "Hi Ruwan sir, I'd like to know about the next IMA English batch.") {
  return `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * PHOTOS
 * Drop images into /public/images using these names (jpg, jpeg, png, webp or avif).
 * Until a file exists, a styled placeholder is shown in its place.
 */
/**
 * Photos live in /public/images. Give the file name without the extension
 * (.jpg, .jpeg, .png, .webp and .avif all work). Missing optional photos are
 * simply skipped, so the page never shows an empty box.
 */
export const photos = {
  hero: "ruwan-hero", // tall studio portrait — main hero image
  about: "ruwan-portrait", // square portrait — "Meet your teacher"
  banner: "ruwan-banner", // wide banner with his name
  poster: "seminar-poster", // latest free-seminar poster
  onSet: "ruwan-on-set", // optional: a still from a drama / film
  seminar: "seminar", // optional: seminar or workshop photo
  gallery: [
    { file: "ruwan-hero", caption: "In the studio", span: "tall" },
    { file: "ruwan-banner", caption: "IMA English with Ruwan Wickramasinghe", span: "wide", position: "80% 40%" },
    { file: "ruwan-portrait", caption: "Your English coach" },
    { file: "seminar-poster", caption: "Free introductory seminar", position: "50% 50%" },
    // Optional extras: drop these files into /public/images and they appear automatically.
    { file: "gallery-1", caption: "On set" },
    { file: "gallery-2", caption: "Class in Malabe" },
    { file: "gallery-3", caption: "Live on Zoom" },
    { file: "gallery-4", caption: "A Mind seminar series" },
    { file: "gallery-5", caption: "Behind the scenes" },
    { file: "gallery-6", caption: "With our students" },
  ],
} as const satisfies {
  gallery: readonly { file: string; caption: string; span?: "tall" | "wide"; position?: string }[];
  [key: string]: unknown;
};

/**
 * VIDEOS (Gallery → Videos tab)
 * Paste links to Ruwan's videos here. Supported:
 *   YouTube : https://www.youtube.com/watch?v=XXXX · https://youtu.be/XXXX · https://www.youtube.com/shorts/XXXX
 *   Facebook: https://www.facebook.com/<page>/videos/123456789  (or a /reel/ or fb.watch link)
 *   TikTok  : https://www.tiktok.com/@ruwan_wickramainghe/video/1234567890
 * The video must be PUBLIC on Facebook / TikTok to play on the site.
 * Set vertical: true for reels, shorts and TikToks (9:16).
 * While this list is empty, the gallery shows his channels instead.
 */
export type Video = {
  url: string;
  title: string;
  vertical?: boolean;
};

export const videos: Video[] = [
  // { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX", title: "Spoken English tips" },
  // { url: "https://www.facebook.com/ruwan.wickramasinghe.155854/videos/1234567890", title: "Free seminar highlights" },
  // { url: "https://www.tiktok.com/@ruwan_wickramainghe/video/1234567890", title: "Word of the day", vertical: true },
];

/**
 * POPUP AD — the closable seminar poster.
 * enabled: false        → switch it off completely.
 * rememberClose: true   → once a visitor closes it, it stays closed until they
 *                         close the browser tab. false → shows on every page load.
 * Change `id` when you upload a new poster so everyone sees the new one.
 * Tip: open the site with ?popup at the end (e.g. localhost:3000/?popup) to always see it.
 */
export const seminarPopup = {
  enabled: true,
  rememberClose: true,
  id: "free-seminar-2",
  delayMs: 2000,
  title: "Free introductory seminar",
  body: "Join Ruwan live on Zoom, see how the classes work and ask your questions. No charge, no commitment.",
};

export const freeSeminar = {
  title: "Start with a free introductory seminar",
  body: "Every new batch opens with a free live seminar. Meet Ruwan, see how the classes work and ask your questions before you decide. Parents are welcome to join too.",
  points: [
    "Free of charge, no commitment",
    "Live on Zoom, usually around 8:00 PM",
    "For both the online and the Malabe batches",
    "Fees and start dates explained clearly",
  ],
  message: "Hi Ruwan sir, please reserve a seat for me at the next FREE introductory seminar.",
};

/** Links start with "/" so they also work from the course pages. */
export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#courses", label: "Courses" },
  { href: "/#batches", label: "Batches" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#try", label: "Try a lesson" },
  { href: "/#faq", label: "FAQ" },
];

/**
 * COURSES
 * Each course also gets its own page at /courses/<slug>.
 * `intro` is the longer description shown on that page.
 * `scheduleKey` links a course to its class times in `schedule` below.
 */
export const programs = [
  {
    id: "online",
    slug: "online-spoken-english",
    scheduleKey: "online",
    featured: true,
    tag: "Zoom · 3 months",
    title: "Online Spoken English",
    summary:
      "The flagship certificate-track course. Learn from anywhere in Sri Lanka — or the world — with live classes twice a week.",
    intro:
      "A three-month live course on Zoom for anyone who understands some English but freezes when it is time to speak. Every pattern is explained in Sinhala, shown in real English and then practised out loud in class. You can join from anywhere in Sri Lanka or abroad, and every class is recorded so nothing is missed.",
    points: [
      "2 live sessions a week · 2 hours each",
      "Unlimited class recordings to rewatch",
      "Speaking practice in every class",
      "Explanations in Sinhala, practice in English",
    ],
    cta: "Ask about the next online batch",
    message: "Hi Ruwan sir, I'd like to join the next ONLINE spoken English batch. Please share the dates and fees.",
  },
  {
    id: "physical",
    slug: "physical-class-malabe",
    scheduleKey: "physical",
    tag: "Malabe · 3 months",
    title: "Physical Class",
    summary:
      "Face-to-face learning at IMA Academy, Malabe — a three-hour Sunday session built around speaking out loud.",
    intro:
      "A three-month, in-person course at IMA Academy (IMA Campus), Malabe. One long Sunday session a week gives time to learn a pattern, hear it in real English and then use it in group speaking drills, interview practice and short presentations, with Ruwan correcting you face to face.",
    points: [
      "Sundays · 2:00 PM – 5:00 PM",
      "IMA Academy (IMA Campus), Malabe",
      "Live group speaking practice",
      "Interviews & presentation drills",
    ],
    cta: "Ask about the Malabe class",
    message: "Hi Ruwan sir, I'd like to join the PHYSICAL class in Malabe. Please share the next batch dates and fees.",
  },
  {
    id: "seminar",
    slug: "free-introductory-seminar",
    tag: "Free · Zoom",
    title: "Free Introductory Seminar",
    summary:
      "New batches open with a free live seminar on Zoom — usually around 8:00 PM. Meet Ruwan, see how classes work, then decide.",
    intro:
      "Not sure yet? Every new batch opens with a free live seminar on Zoom. It is a real lesson: you will learn something useful, see how the classes are run, hear the fees and start dates explained, and ask your questions. Parents are welcome too.",
    points: [
      "No cost, no commitment",
      "Held live in the evening",
      "Real lesson, real practice",
      "Zoom link shared on WhatsApp & Facebook",
    ],
    cta: "Reserve a seat",
    message: "Hi Ruwan sir, please add me to the next FREE introductory seminar on Zoom.",
  },
  {
    id: "schools",
    slug: "ol-seminars-school-workshops",
    tag: "Schools · O/L",
    title: "O/L Seminars & School Workshops",
    summary:
      "G.C.E. O/L English seminars and school workshops — including the A Mind seminar series with Swarnavahini and IMA Campus.",
    intro:
      "Exam-focused G.C.E. O/L English seminars and spoken-English workshops held at schools, including the A Mind seminar series with Swarnavahini and IMA Campus. Schools, teachers and student groups can contact us to arrange a session.",
    points: [
      "Exam-focused O/L English seminars",
      "Workshops held at schools",
      "Speaking & confidence sessions",
      "Bookings for schools and groups",
    ],
    cta: "Invite Ruwan to your school",
    message: "Hi Ruwan sir, I'd like to ask about an O/L seminar / school workshop.",
  },
] as const;

export type Program = (typeof programs)[number];

export function programById(id: string) {
  return programs.find((p) => p.id === id);
}

/**
 * FEES
 * Write each fee exactly as it should appear, e.g. "LKR 15,000" or "LKR 5,000 / month".
 * Leave a course as null and the site shows "Ask for fees" instead.
 */
export const fees: Fees = {
  online: null, // e.g. { amount: "LKR 15,000", note: "full 3-month course" }
  physical: null,
  seminar: { amount: "Free" },
  schools: null,
};

/**
 * UPCOMING BATCHES
 * Add one line per intake. Dates are YYYY-MM-DD. Batches disappear from the
 * site by themselves once their start date has passed.
 *   status: "open"   → visitors can register
 *           "full"   → visitors can join the waiting list
 *           "closed" → hidden from the site
 * While this list is empty, the site shows "dates coming soon" with a waiting-list button.
 */
export const batches: Batch[] = [
  // {
  //   id: "online-2027-02",
  //   course: "online",
  //   startDate: "2027-02-02",
  //   days: "Tuesday & Thursday",
  //   time: "6:00 PM – 8:00 PM",
  //   status: "open",
  //   seatsLeft: 12,
  //   earlyBirdFee: "LKR 12,000",
  //   earlyBirdUntil: "2027-01-20",
  // },
  // {
  //   id: "physical-2027-02",
  //   course: "physical",
  //   startDate: "2027-02-07",
  //   days: "Sunday",
  //   time: "2:00 PM – 5:00 PM",
  //   status: "full",
  // },
];

/**
 * STUDENT STORIES
 * Only real words from real students or parents, used with their permission.
 * The section stays hidden until at least one testimonial or result is added.
 */
export const testimonials: Testimonial[] = [
  // { name: "First name + initial", role: "University student, Kandy", course: "Online Spoken English", quote: "Their own words…" },
];

/** Headline numbers, e.g. { value: "2,000+", label: "students taught" }. Only use figures you can stand behind. */
export const results: Result[] = [];

export const highlights = [
  {
    title: "Explained in Sinhala",
    body: "Every lesson is explained in Sinhala, so even beginners follow comfortably.",
  },
  {
    title: "Speaking in every class",
    body: "Dedicated live speaking practice, tied to that day's lesson.",
  },
  {
    title: "Unlimited recordings",
    body: "Online students can rewatch every class as many times as they need.",
  },
  {
    title: "A clear 3-month program",
    body: "A structured course with fixed class times, online or in Malabe.",
  },
];

export const methodSteps = [
  {
    scene: "Step 1",
    title: "Understand it — in Sinhala",
    body: "Every new idea is explained in Sinhala first, so beginners and hesitant speakers truly understand the pattern instead of memorising it.",
  },
  {
    scene: "Step 2",
    title: "See it — in real English",
    body: "Patterns come alive through everyday English examples: the sentences you actually need at work, at university and in daily life.",
  },
  {
    scene: "Step 3",
    title: "Say it — live, every class",
    body: "Each class reserves dedicated time for live speaking practice tied to that day's lesson. You don't just learn English — you use it.",
  },
  {
    scene: "Step 4",
    title: "Replay it — as often as you need",
    body: "Online students get unlimited access to class recordings, so every lesson can be rewatched until it feels natural.",
  },
];

export const curriculum = [
  { title: "Everyday spoken fluency", body: "Speak naturally in daily situations — without translating in your head." },
  { title: "Vocabulary nuance", body: "Know exactly when to say stare, glare, frown or gasp — and sound precise." },
  { title: "Grammar pitfalls", body: "Fix the classic mistakes, like it's vs its, for good." },
  { title: "Sentence patterns", body: "Build any sentence you need from a small set of powerful patterns." },
  { title: "Pronunciation", body: "Clear sounds, natural stress and rhythm — trained with an actor's ear." },
  { title: "Interviews & presentations", body: "Practise the answers and the presence that get you noticed." },
];

export const audiences = [
  { title: "School leavers", body: "Start your next chapter speaking English confidently." },
  { title: "University students", body: "Present, discuss and write with clarity." },
  { title: "Working adults", body: "Handle meetings, interviews and clients with ease." },
  { title: "O/L students", body: "Exam-focused seminars to lift your English grade." },
];

export const schedule = {
  online: {
    title: "Online batch · Zoom",
    detail: "Twice a week · 2 hours per session · 3 months",
    options: [
      { days: "Monday & Friday", time: "8:00 PM – 10:00 PM" },
      { days: "Tuesday & Thursday", time: "6:00 PM – 8:00 PM" },
    ],
    note: "Recent intakes have used one of these two time slots. Class days are confirmed for each new batch.",
    perks: ["Unlimited recordings", "Join from anywhere", "Live speaking practice"],
  },
  physical: {
    title: "Physical batch · Malabe",
    detail: "Once a week · 3 hours per session · 3 months",
    options: [{ days: "Sunday", time: "2:00 PM – 5:00 PM" }],
    note: "Held in person at IMA Academy (IMA Campus), Malabe.",
    perks: ["Face-to-face coaching", "Group speaking drills", "Interview practice"],
  },
};

export const vocab = [
  {
    word: "stare",
    ipa: "/steə(r)/",
    meaning: "to look at someone or something for a long time, with your eyes wide open.",
    example: "She stared at the screen, waiting for her results.",
    actorNote: "Eyes wide, held still. No blinking.",
    face: "stare",
  },
  {
    word: "glare",
    ipa: "/ɡleə(r)/",
    meaning: "to look at someone in an angry way.",
    example: "He glared at the driver who cut in front of him.",
    actorNote: "Brows down, jaw tight. The anger is in the eyes.",
    face: "glare",
  },
  {
    word: "frown",
    ipa: "/fraʊn/",
    meaning: "to bring your eyebrows together because you are worried, unhappy or thinking hard.",
    example: "She frowned at the long queue at the bank.",
    actorNote: "Pull the eyebrows together — it's a face, not a look.",
    face: "frown",
  },
  {
    word: "gasp",
    ipa: "/ɡɑːsp/",
    meaning: "to breathe in quickly and loudly because you are surprised, shocked or in pain.",
    example: "The audience gasped when the hero fell.",
    actorNote: "It's a breath, not a look! Mouth opens, air rushes in.",
    face: "gasp",
  },
] as const;

export const quiz = [
  {
    q: "The company changed ___ logo last month.",
    options: ["it's", "its"],
    answer: 1,
    why: "Its = belonging to it (possessive). No apostrophe.",
  },
  {
    q: "___ raining again in Colombo.",
    options: ["It's", "Its"],
    answer: 0,
    why: "It's = it is. \"It is raining again.\"",
  },
  {
    q: "___ been a long day at work.",
    options: ["It's", "Its"],
    answer: 0,
    why: "It's can also mean it has. \"It has been a long day.\"",
  },
  {
    q: "The teacher ___ at the noisy students until they went quiet.",
    options: ["glared", "gasped"],
    answer: 0,
    why: "Glare = look angrily. Gasp is a sudden breath, not a look.",
  },
  {
    q: "We all ___ when the lights suddenly went out.",
    options: ["frowned", "gasped"],
    answer: 1,
    why: "A sudden shock makes you gasp — a quick, loud breath in.",
  },
] as const;

/** Partner logos live in /public/images/partners (downloaded from each partner's official website). */
export const partners = [
  {
    name: "Swarnavahini",
    role: "TV channel partner",
    href: "https://www.swarnavahini.lk",
    logo: { src: "/images/partners/swarnavahini.png", width: 100, height: 100 },
  },
  {
    name: "IMA Campus",
    role: "Academic partner",
    href: "https://imacampus.lk",
    logo: { src: "/images/partners/ima-campus.png", width: 1101, height: 655 },
  },
] as const;

export const seminars = [
  {
    title: "A Mind seminar series",
    body: "English seminars in collaboration with Swarnavahini and IMA Campus, reaching students across the country.",
  },
  {
    title: "G.C.E. O/L English seminars",
    body: "Focused sessions on the patterns, vocabulary and answer techniques that matter for the O/L English paper.",
  },
  {
    title: "School workshops",
    body: "Interactive workshops on spoken English and confidence, brought directly to schools.",
  },
];

/** The question with id "fees" is rewritten automatically once fees are published above. */
export const faqs: Faq[] = [
  {
    q: "My English is very weak. Can I still join?",
    a: "Yes. Lessons are explained in Sinhala alongside English examples, so beginners and hesitant speakers can follow every pattern without feeling intimidated.",
  },
  {
    q: "How long is the course?",
    a: "The core program runs for 3 months — for both the online (Zoom) and the physical (Malabe) batches.",
  },
  {
    q: "What happens if I miss an online class?",
    a: "Online students get unlimited access to class recordings, so you can catch up and rewatch any lesson as many times as you need.",
  },
  {
    id: "fees",
    q: "How much are the course fees?",
    a: "Fees aren't published online. Call or WhatsApp 070 790 9030 for the current fee structure and batch start dates.",
  },
  {
    q: "How do I register for a batch?",
    a: "Pick a batch under Upcoming batches and press Register, or fill in the enquiry form. If a batch is full, or the next dates aren't announced yet, join the waiting list and you'll be contacted first when places open.",
  },
  {
    q: "Is there a free class before I pay?",
    a: "New batches usually open with a free live introductory seminar on Zoom, held in the evening around 8:00 PM. Message us on WhatsApp to get the link.",
  },
  {
    q: "Where are the physical classes held?",
    a: "At IMA Academy (IMA Campus), Malabe — on Sundays from 2:00 PM to 5:00 PM.",
  },
  {
    q: "I'm a parent. Who do I contact about enrolment?",
    a: "Parents can call or WhatsApp 070 790 9030 directly for enrolment, fees, batch dates and any questions about the course.",
  },
  {
    q: "Do you conduct O/L seminars and school workshops?",
    a: "Yes. Ruwan conducts G.C.E. O/L English seminars and school workshops, including the A Mind seminar series with Swarnavahini and IMA Campus. Contact us to arrange one.",
  },
];
