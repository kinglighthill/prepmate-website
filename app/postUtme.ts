import { IMG } from "./data";

// Post UTME exams available on Prepmate. Each gets a page under /exams (see postUtmePath).
// `logo` is set where we have the institution's crest; the rest show a
// monogram of `abbr`.
export interface PostUtmeExam {
  slug: string;
  abbr: string;
  fullName: string;
  location: string;
  /** Present name, when the institution has been renamed since `fullName`. */
  currentName?: string;
  logo?: string;
}

// Crests sourced from Wikipedia / Wikimedia Commons or the university's own
// website, saved as small WebPs
const crest = (slug: string) => `/images/exams/crests/${slug}.webp`;

export const POST_UTME_EXAMS: PostUtmeExam[] = [
  { slug: "oau", abbr: "OAU", fullName: "Obafemi Awolowo University", location: "Ile-Ife", logo: crest("oau") },
  { slug: "unilag", abbr: "UNILAG", fullName: "University of Lagos", location: "Lagos", logo: IMG.ticker2 },
  { slug: "ui", abbr: "UI", fullName: "University of Ibadan", location: "Ibadan", logo: IMG.ticker3 },
  { slug: "nda", abbr: "NDA", fullName: "Nigerian Defence Academy", location: "Kaduna", logo: IMG.ticker6 },
  { slug: "uniben", abbr: "UNIBEN", fullName: "University of Benin", location: "Benin City", logo: IMG.ticker5 },
  { slug: "unilorin", abbr: "UNILORIN", fullName: "University of Ilorin", location: "Ilorin", logo: crest("unilorin") },
  { slug: "uniport", abbr: "UNIPORT", fullName: "University of Port Harcourt", location: "Port Harcourt", logo: IMG.ticker4 },
  {
    slug: "rsust",
    abbr: "RSUST",
    fullName: "Rivers State University of Science and Technology",
    currentName: "Rivers State University",
    location: "Port Harcourt",
    logo: crest("rsust"),
  },
  { slug: "delsu", abbr: "DELSU", fullName: "Delta State University", location: "Abraka", logo: crest("delsu") },
  { slug: "imsu", abbr: "IMSU", fullName: "Imo State University", location: "Owerri", logo: crest("imsu") },
  { slug: "unical", abbr: "UNICAL", fullName: "University of Calabar", location: "Calabar", logo: crest("unical") },
  { slug: "absu", abbr: "ABSU", fullName: "Abia State University", location: "Uturu", logo: crest("absu") },
  { slug: "uniabuja", abbr: "UniAbuja", fullName: "University of Abuja", location: "Abuja", logo: crest("uniabuja") },
  { slug: "esut", abbr: "ESUT", fullName: "Enugu State University of Science and Technology", location: "Enugu", logo: crest("esut") },
  { slug: "unn", abbr: "UNN", fullName: "University of Nigeria, Nsukka", location: "Nsukka", logo: crest("unn") },
  { slug: "unizik", abbr: "UNIZIK", fullName: "Nnamdi Azikiwe University", location: "Awka", logo: crest("unizik") },
  { slug: "abu", abbr: "ABU", fullName: "Ahmadu Bello University", location: "Zaria", logo: crest("abu") },
  { slug: "buk", abbr: "BUK", fullName: "Bayero University Kano", location: "Kano", logo: crest("buk") },
  { slug: "futa", abbr: "FUTA", fullName: "Federal University of Technology, Akure", location: "Akure", logo: crest("futa") },
  { slug: "futo", abbr: "FUTO", fullName: "Federal University of Technology, Owerri", location: "Owerri", logo: crest("futo") },
  { slug: "futminna", abbr: "FUTMinna", fullName: "Federal University of Technology, Minna", location: "Minna", logo: crest("futminna") },
  { slug: "funaab", abbr: "FUNAAB", fullName: "Federal University of Agriculture, Abeokuta", location: "Abeokuta", logo: crest("funaab") },
  { slug: "unijos", abbr: "UNIJOS", fullName: "University of Jos", location: "Jos", logo: crest("unijos") },
];

// Pages live at /exams/<slug>-post-utme-past-questions, e.g.
// /exams/oau-post-utme-past-questions
const PAGE_SUFFIX = "-post-utme-past-questions";

export const postUtmePageSlug = (slug: string) => `${slug}${PAGE_SUFFIX}`;
export const postUtmePath = (slug: string) => `/exams/${postUtmePageSlug(slug)}`;

export function getPostUtme(slug: string) {
  return POST_UTME_EXAMS.find((e) => e.slug === slug);
}

/** Looks up an exam from its page slug ("oau-post-utme-past-questions"). */
export function getPostUtmeByPageSlug(pageSlug: string) {
  if (!pageSlug.endsWith(PAGE_SUFFIX)) return undefined;
  return getPostUtme(pageSlug.slice(0, -PAGE_SUFFIX.length));
}

/** FAQs for one Post UTME exam page. */
export function postUtmeFaqs(exam: PostUtmeExam) {
  const name = `${exam.abbr} Post UTME`;
  const renamed = exam.currentName
    ? ` The school is now known as ${exam.currentName}.`
    : "";
  return [
    {
      q: `What does ${name} stand for?`,
      a: `${name} stands for ${exam.fullName} Post UTME. It is the screening exam ${exam.fullName} (${exam.abbr}), ${exam.location}, holds for candidates who chose the school in their JAMB UTME.${renamed}`,
    },
    {
      q: `Will ${exam.abbr} write Post UTME this year?`,
      a: `Some schools write Post UTME every year, while others may decide not to write it in a given year. Our advice is to prepare regardless, so you won't be caught by surprise. Whenever ${exam.abbr} releases an update, you'll know whether or not they will write it.`,
    },
    {
      q: `Does Prepmate have ${name} past questions?`,
      a: `Yes. The Prepmate app has ${name} past questions and answers, so you can practise the kind of questions ${exam.abbr} sets and get familiar with the exam before the day.`,
    },
    {
      q: `How should I prepare for ${name}?`,
      a: `Practise ${name} past questions under timed conditions, revise the subjects you wrote in JAMB, and review the answers to every question you get wrong. Keep an eye on official ${exam.abbr} announcements for the exam date and format.`,
    },
    {
      q: `Can I practise ${name} offline?`,
      a: `Yes. Once your content is downloaded in the Prepmate app, you can practise past questions and take timed mock exams offline, with no internet connection needed.`,
    },
    {
      q: `How do I unlock ${name} on Prepmate?`,
      a: `Download the free Prepmate app, select ${name}, then activate it with an activation PIN for your device (Android, iOS or PC). Activation lasts for one academic year.`,
    },
  ];
}
