// Copy and media for the /partner page. Facts here come from the Prepmate
// Partner app documentation; keep them in sync with the app.

// Prepmate Partner app store links. While a link is empty its button renders
// as "Coming soon" instead of linking anywhere.
export const PARTNER_APP_LINKS = {
  googlePlay: "https://play.google.com/store/apps/details?id=com.veracone.prepmate.partner",
  appStore: "https://apps.apple.com/ng/app/prepmate-partners/id6830908864",
};

// Example used throughout the page: a PIN that sells for NGN 4,000
export const PIN_PRICE = 4000;
export const PPD_MIN = 20;
export const PPD_MAX = 50;
// Calculator: PINs sold per day, and days counted as a month
export const PINS_PER_DAY_DEFAULT = 10;
export const PINS_PER_DAY_MAX = 100;
export const DAYS_PER_MONTH = 30;

export const STEPS = [
  { title: "Download the app", text: "Get the Prepmate Partner app free on Android or iOS." },
  { title: "Create an account", text: "Sign up in a few minutes." },
  { title: "Top up your wallet", text: "Add cash to your credits wallet (from ₦9,600)." },
  { title: "Get your discount (PPD)", text: "Your Pin Purchase Discount is set by how much you top up." },
  { title: "Find customers", text: "Students, parents and schools who need a PIN for an exam." },
  { title: "Buy a PIN at a discount", text: "At 50% PPD you pay ₦2,000 for a ₦4,000 PIN." },
  { title: "Sell at the normal price", text: "Sell the PIN to your customer for ₦4,000." },
  { title: "Keep the profit", text: "You've just earned ₦2,000 for one sale." },
];

export const EXAMS = ["UTME (JAMB)", "WASSCE (WAEC)", "NECO", "BECE", "Post UTME"];

export const FEATURES = [
  {
    title: "Wallets",
    text: "Credits, Top-up, Referral and Bonus wallets keep your money and earnings organised.",
    icon: "wallet",
  },
  {
    title: "Buy & manage PINs",
    text: "Buy PINs in seconds and see which are new, used or assigned to another reseller.",
    icon: "pin",
  },
  {
    title: "Referrals",
    text: "Share your link or code and earn when students activate or partners you refer make sales.",
    icon: "share",
  },
  {
    title: "Easy withdrawals",
    text: "Withdraw your earnings to your bank account easily and securely.",
    icon: "bank",
  },
  {
    title: "Exams & prices",
    text: "See every exam you can sell, its PIN price on Android, iOS, Windows and macOS, and what it covers.",
    icon: "book",
  },
  {
    title: "Rewards",
    text: "Hit sales milestones to unlock souvenirs, certificates and bonus credits, claimed right in the app.",
    icon: "gift",
  },
  {
    title: "Secure by design",
    text: "All payments and funds are handled by our trusted payment provider, Paystack.",
    icon: "shield",
  },
  {
    title: "Earn while you sleep",
    text: "Do the work once and watch the sale alerts come in.",
    icon: "bell",
  },
] as const;

export const TIPS = [
  {
    title: "Go where students are",
    text: "Visit schools, tutorial centres and CBT centres. Show students how Prepmate helps them ace their exams.",
    icon: "school",
  },
  {
    title: "Share your link everywhere",
    text: "Post your referral link on WhatsApp, Facebook, TikTok and more, and tell parents and guardians about the app.",
    icon: "share",
  },
  {
    title: "Install the app for them",
    text: "Help students download and install the free Prepmate app on their phones or computers, and make sure they sign up with your referral link or code.",
    icon: "download",
  },
  {
    title: "Close the sale",
    text: "Sell them an activation PIN yourself, or show them how to buy one and activate their app.",
    icon: "cart",
  },
  {
    title: "Earn when they buy on their own",
    text: "Even if a student buys their PIN directly in the Prepmate app instead of from you, you still earn 20%, as long as they signed up with your link or code.",
    icon: "coins",
  },
  {
    title: "Refer other resellers",
    text: "Invite teachers, tutors or students to become partners. You earn 10% of the PIN price every time they sell a PIN.",
    icon: "users",
  },
  {
    title: "Get paid automatically",
    text: "Referral earnings go straight to your Referral wallet, ready to withdraw to your bank (full access after your first 10 sales).",
    icon: "wallet",
  },
] as const;

export const REWARD_LEVELS = [
  { level: "Level 1", sales: "10 sales", reward: "Full access to your Referral and Bonus wallets" },
  { level: "Level 2", sales: "50 sales", reward: "Souvenirs: T-shirts, face caps, stickers and more" },
  { level: "Level 3", sales: "200 sales", reward: "Certificate + ₦30,000 bonus credit" },
  { level: "Level 4", sales: "500 sales", reward: "Sales Leader certificate + ₦100,000 bonus credit" },
  { level: "Level 5", sales: "1,000 sales", reward: "Sales Champion certificate + ₦200,000 bonus credit" },
];

export const FAQS = [
  {
    q: "What is an activation PIN?",
    a: "A 16-digit PIN that unlocks the Notes, Past Questions, Novels and Syllabus for one exam in the Prepmate app. Each PIN is for a specific exam and platform (Android, iOS, Windows or macOS) and works on one device and one account.",
  },
  {
    q: "How much can I earn?",
    a: "You keep the difference between what you pay and the selling price. Your Pin Purchase Discount (PPD) is usually between 20% and 50%, so on a ₦4,000 PIN you earn ₦800 to ₦2,000 per sale. Referrals and rewards add more on top.",
  },
  {
    q: "How is my PPD (discount) decided?",
    a: "By how much you top up your credits wallet: the bigger the top-up, the higher your PPD. Top-ups start from ₦9,600 and go up to ₦100,000. If you top up more than once, your PPD is the average across your top-ups.",
  },
  {
    q: "How long does an activation last?",
    a: "One academic year, about 7 to 8 months. After that your customer renews with a new PIN, which is another sale for you.",
  },
  {
    q: "Can I sell above or below the stated price?",
    a: "No. PINs must be sold at the stated selling price for the exam and platform. Partners found overcharging or reselling the same PIN may have their account restricted.",
  },
  {
    q: "How do I get paid?",
    a: "Your customer pays you directly when you sell a PIN. Earnings from referrals go to your Referral wallet and can be withdrawn to your bank account; full access unlocks once you've made your first 10 sales.",
  },
  {
    q: "Is my money safe?",
    a: "Yes. All top-ups and payments are processed end to end by Paystack, our payment provider. Your top-up account is generated by Paystack, and Prepmate has no direct access to it or its balance.",
  },
];

// Screenshots for the app. Leave `src` empty to show a
// placeholder; drop files in /public/images/partner and point `src` at them.
// Screenshots already include an iPhone frame (480 x 991), so the page shows
// them as they are.
export const SCREENSHOTS: { title: string; src?: string }[] = [
  { title: "Home & earnings", src: "/images/partner/partner-app-home.webp" },
  { title: "Wallets", src: "/images/partner/partner-app-wallet.webp" },
  { title: "Buy activation PINs", src: "/images/partner/partner-app-pins.webp" },
  { title: "Referrals", src: "/images/partner/partner-app-referral.webp" },
];

// YouTube videos (Prepmate channel). `id` is the part after youtu.be/ or ?v=.
export const VIDEO_OVERVIEW = {
  id: "lfkST7hJ-xE",
  title: "Prepmate Partner quick overview",
  duration: "4:45",
};

// "Prepmate Partner Tutorials" playlist, in playlist order.
export const VIDEO_PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLTO8R3gTSTRA";
export const VIDEOS: { id: string; title: string; duration?: string }[] = [
  { id: "PdMjkLb7E2o", title: "Download and sign up", duration: "3:25" },
  { id: "RxqHUQiEPlw", title: "App overview", duration: "5:35" },
  { id: "vbgnvRLgknE", title: "Wallets", duration: "10:51" },
  { id: "oLuZepekwEY", title: "Buy and use activation PINs", duration: "13:04" },
  { id: "Kb8lyT6hUtU", title: "Referrals", duration: "12:13" },
  { id: "rnWtOxXSHxA", title: "Earnings", duration: "4:04" },
  { id: "ODxSCldtFnk", title: "Rewards", duration: "6:27" },
  { id: "bKvSF3x7Kps", title: "Profile, settings and security", duration: "1:32" },
];
