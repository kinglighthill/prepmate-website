// Content for the GPT JAMB Online Preparatory Class page (/online-tutorial).
export const GPT = {
  /** Short name shown on the page. */
  name: "GPT",
  /** Full name of GPT (the acronym). Shown in the label and page title; falls back to `name`. */
  fullName: "Germane Primus Tutors",
  /** Class WhatsApp community: the page's main call to action. Payment
   *  details, class links and updates are shared there. */
  whatsappGroupUrl: "https://chat.whatsapp.com/LEVRXTg8Vb98zpvVJnCa4Y",
  /** Sign-up page on Gettyversity (GPT's platform, with Prepmate's affiliate ID). */
  registerUrl: "https://www.gettyversity.com/signUp?institution=2&affiliateId=1274",
  /** GPT logo, cropped from GPT's 2025 flyer. */
  logo: "/images/partners/gpt/gpt-logo.png",
  /** Page hero illustration (4:3, no title: the page heading sits beside it). */
  heroImage: "/images/partners/gpt/gpt-hero.jpg",
  /** Titled 16:9 banner for the app's featured banner_url. */
  banner: "/images/partners/gpt/gpt-banner.jpg",
  /** 1200 × 630 link-preview card (WhatsApp, social). */
  shareImage: "/images/og/gpt-share.jpg",
} as const;

/** What students get in the WhatsApp group (shown beside the join buttons). */
export const GROUP_PERKS = [
  "Class timetable and Google Meet links",
  "Free classes, announced only in the group",
  "How to pay and start your 30 days",
  "Updates and answers from the tutors",
];

export const PRICE = "₦12,000";

export const SUBJECT_GROUPS = [
  {
    title: "Arts & Humanities",
    subjects: [
      "Use of English",
      "Government",
      "Literature in English",
      "Christian Religious Studies (CRS)",
      "Economics",
    ],
  },
  {
    title: "Commercial",
    subjects: ["Use of English", "Mathematics", "Government", "Economics", "Accounting", "Commerce"],
  },
  {
    title: "Biological Sciences",
    subjects: ["Use of English", "Chemistry", "Biology", "Physics"],
  },
  {
    title: "Physical Sciences & Engineering",
    subjects: ["Use of English", "Mathematics", "Physics", "Chemistry", "Biology"],
  },
] as const;

export const EXPECTATIONS = [
  "Experienced JAMB/UTME tutors",
  "Live, interactive online classes",
  "Past-question practice and exam techniques",
  "Regular tests and assessments",
  "Learning materials and recorded lessons",
] as const;

export const PLATFORMS = [
  { name: "Google Meet", text: "for live classes with your tutors" },
  { name: "Gettyversity LMS", text: "for class materials and resources" },
  { name: "Recordings", text: "to rewatch lessons, where available" },
] as const;

export const FAQS = [
  {
    q: "Are there weekend classes?",
    a: "Regular classes run Monday to Friday. Special Saturday classes may be organised when needed and may attract an additional fee, depending on the class and its length.",
  },
  {
    q: "Can I watch classes I missed?",
    a: "Recorded classes are available where applicable. Access to recordings of previously held classes may attract an additional charge, depending on the content and period requested.",
  },
] as const;

// High scorers by year. 2026: photos and scores from GPT ("our high scorers
// this year"). 2025: from GPT's "Our top 2025 JAMB performers" flyer.
// `result` is optional; `focus` keeps the face inside the 4:5 crop.
export const HIGH_SCORERS_2026 = [
  {
    name: "Marvelous Kalu",
    utme: 341,
    result: "UNILAG Post-UTME: 28/30",
    photo: "/images/partners/gpt/marvelous-kalu.jpg",
    focus: "50% 50%",
  },
  {
    name: "Rayford Washington",
    utme: 318,
    result: "UNILAG Post-UTME: 26/30",
    photo: "/images/partners/gpt/rayford-washington.jpg",
    focus: "50% 35%",
  },
  {
    name: "Godspurity Alesinloye",
    utme: 315,
    result: "UNILAG Post-UTME: 26/30",
    photo: "/images/partners/gpt/godspurity-alesinloye.jpg",
    focus: "56% 40%",
  },
  {
    name: "Ifunanya Moka",
    utme: 309,
    result: "UNILAG Post-UTME: 27.75/30",
    photo: "/images/partners/gpt/ifunanya-moka.jpg",
    focus: "45% 30%",
  },
  {
    name: "Michael Ebuzoeme",
    utme: 299,
    result: "Yaba Tech",
    photo: "/images/partners/gpt/michael-ebuzoeme.jpg",
    focus: "50% 50%",
  },
] as const;

export const HIGH_SCORERS_2025 = [
  {
    name: "Isaac Adegboye",
    utme: 363,
    result: "Admitted: Systems Engineering, UNILAG",
    photo: "/images/partners/gpt/isaac-adegboye.jpg",
    focus: "50% 50%",
  },
  {
    name: "Rayne Aribisala",
    utme: 327,
    result: "",
    photo: "/images/partners/gpt/rayne-aribisala.jpg",
    focus: "50% 50%",
  },
  {
    name: "Philip Olayiwola",
    utme: 311,
    result: "",
    photo: "/images/partners/gpt/philip-olayiwola.jpg",
    focus: "50% 50%",
  },
  {
    name: "Blessing Eyiwumi",
    utme: 300,
    result: "",
    photo: "/images/partners/gpt/blessing-eyiwumi.jpg",
    focus: "50% 50%",
  },
] as const;

type Scorer = { name: string; utme: number; result: string; photo: string; focus: string };

export const HIGH_SCORER_YEARS: readonly { year: number; scorers: readonly Scorer[] }[] = [
  { year: 2026, scorers: HIGH_SCORERS_2026 },
  { year: 2025, scorers: HIGH_SCORERS_2025 },
];

// Headline numbers. Post-UTME counts are from the UNILAG result pages GPT
// shared (duplicates removed), so they are a floor, not a total.
export const RESULT_STATS = [
  { value: "341", label: "Top UTME score · 2026" },
  { value: "363", label: "Top UTME score · 2025" },
  { value: "26", label: "Students scored 26+ in UNILAG Post-UTME · 2024" },
  { value: "29.25", label: "Top UNILAG Post-UTME score · 2024" },
] as const;



// Admissions by year, newest first. Taken from GPT's admission-offer
// screenshots; names are first name + surname initial, no photos or reg numbers.
export const ADMISSIONS: readonly {
  year: number;
  items: readonly { name: string; course: string; school: string }[];
}[] = [
  {
    year: 2026,
    items: [
      { name: "Abdulroqeeb O.", course: "Education & Biology", school: "University of Lagos" },
      { name: "Akorede K.", course: "Estate Management", school: "University of Lagos" },
      { name: "Alaba A.", course: "History & Strategic Studies", school: "University of Lagos" },
      { name: "Bill M.", course: "Nursing Science", school: "University of Lagos" },
      { name: "Charles O.", course: "Business Administration", school: "Obafemi Awolowo University, Ile-Ife" },
      { name: "Chiamaka N.", course: "Prosthetics & Orthotics", school: "Nnamdi Azikiwe University, Awka" },
      { name: "Chidimma C.", course: "Microbiology", school: "Michael Okpara University of Agriculture, Umudike" },
      { name: "Chimdimma U.", course: "Public Relations", school: "University of Lagos" },
      { name: "Daniel U.", course: "Doctor of Optometry", school: "Nnamdi Azikiwe University, Awka" },
      { name: "Desire N.", course: "History & International Studies", school: "Chukwuemeka Odumegwu Ojukwu University" },
      { name: "Emmanuel I.", course: "Electrical Engineering", school: "Nnamdi Azikiwe University, Awka" },
      { name: "Eseoghene E.", course: "Law", school: "University of Lagos" },
      { name: "Ethanael D.", course: "Microbiology", school: "University of Lagos" },
      { name: "Husseina A.", course: "Law", school: "University of Lagos" },
      { name: "Ikenna N.", course: "Psychology", school: "Redeemer's University, Ede" },
      { name: "Kingsley U.", course: "Electrical Engineering", school: "University of Nigeria, Nsukka" },
      { name: "Kosisochukwu E.", course: "Quantity Surveying", school: "University of Lagos" },
      { name: "Kosisochukwu E.", course: "Prosthetics & Orthotics", school: "Nnamdi Azikiwe University, Awka" },
      { name: "Lucky O.", course: "Film Production", school: "University of Lagos" },
      { name: "Marvelous K.", course: "Medicine & Surgery", school: "University of Lagos" },
      { name: "Nnaemeka N.", course: "Biochemistry", school: "University of Lagos" },
      { name: "Olatundun S.", course: "Cell Biology & Genetics", school: "University of Lagos" },
      { name: "Oluwakemisola E.", course: "Adult Education", school: "University of Lagos" },
      { name: "Peace A.", course: "Accounting", school: "Michael Okpara University of Agriculture, Umudike" },
      { name: "Sylvia U.", course: "Biochemistry", school: "Imo State University, Owerri" },
      { name: "Uzochukwu E.", course: "Physics", school: "University of Lagos" },
      { name: "Victory O.", course: "Finance", school: "University of Lagos" },
      { name: "Virginia N.", course: "Mass Communication", school: "Chukwuemeka Odumegwu Ojukwu University" },
      { name: "Wisdom N.", course: "Education & Biology", school: "University of Lagos" },
    ],
  },
  {
    year: 2025,
    items: [
      { name: "Habiba J.", course: "Medical Laboratory Science", school: "University of Lagos" },
      { name: "Isaac A.", course: "Systems Engineering", school: "University of Lagos" },
      { name: "Joy O.", course: "Cell Biology & Genetics", school: "University of Lagos" },
      { name: "Opeyemi A.", course: "Employment Relations & Human Resource Management", school: "University of Lagos" },
    ],
  },
  {
    year: 2024,
    items: [
      { name: "Alliyah M.", course: "Law", school: "University of Lagos" },
      { name: "Amirah E.", course: "Cell Biology & Genetics", school: "University of Lagos" },
      { name: "Feranmi A.", course: "Mathematics", school: "University of Lagos" },
      { name: "Olarinsade O.", course: "Dentistry", school: "University of Lagos" },
      { name: "Oluwadarasimi A.", course: "Political Science", school: "University of Lagos" },
      { name: "Oluwadarasimi A.", course: "Quantity Surveying", school: "University of Lagos" },
      { name: "Oluwamayowa A.", course: "Law", school: "University of Lagos" },
      { name: "Rafiu O.", course: "Law", school: "University of Lagos" },
      { name: "Sarah E.", course: "Doctor of Pharmacy", school: "University of Lagos" },
      { name: "Udeme S.", course: "Psychology", school: "University of Lagos" },
    ],
  },
];
