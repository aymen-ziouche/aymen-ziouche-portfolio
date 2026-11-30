export const EMAIL = "aymen@ziouche.dev";
export const WHATSAPP = "https://wa.me/213699956323";
export const GITHUB = "https://github.com/aymen-ziouche";
export const LINKEDIN = "https://www.linkedin.com/in/aymen-ziouche";
export const CV = "/aymen-ziouche-resume.pdf";

export type ProjectApp = {
  kind: "project";
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  tint: string; // the app's own accent, used for its buttons
  shots: number;
  facts: { big: string; small: string }[];
  about: string;
  built: string[];
  info: [string, string][];
  links: { label: string; href: string }[];
};

export type SystemApp = { kind: "resume" | "studio" | "messages"; id: string; name: string; icon: string; tint: string };
export type App = ProjectApp | SystemApp;

export const projects: ProjectApp[] = [
  {
    kind: "project",
    id: "wajed",
    name: "Wajed",
    subtitle: "Repair shop software, by me",
    icon: "/os/icons/wajed.webp",
    tint: "#E8601C",
    shots: 5,
    facts: [
      { big: "Live", small: "public demo" },
      { big: "3", small: "languages" },
      { big: "Solo", small: "design + code" },
      { big: "2026", small: "launched" },
    ],
    about:
      "Repair shops in Algeria still run on paper tickets. Wajed tracks every phone from drop-off to pickup, and customers follow their own repair from a link sent on WhatsApp. It's my own product: I designed it, built it and sell it to shops in Annaba.",
    built: [
      "A workshop board with every device in the shop, its status and its price in dinars",
      "A tracking page customers open from WhatsApp, updated live as the repair moves",
      "A cash book, sales and stock, in French, Arabic and English",
      "Installable on phones, with push notifications",
    ],
    info: [
      ["Role", "Founder, designer and engineer"],
      ["Stack", "SvelteKit, TypeScript, Drizzle, Postgres"],
      ["Platforms", "Web, installable on iOS and Android"],
      ["Status", "Live"],
    ],
    links: [{ label: "Try the demo", href: "https://wajed-dz.vercel.app/demo" }],
  },
  {
    kind: "project",
    id: "riwaya",
    name: "Riwaya Coffee",
    subtitle: "A café's site that opens like a book",
    icon: "/os/icons/riwaya.webp",
    tint: "#B8432C",
    shots: 5,
    facts: [
      { big: "Live", small: "in Annaba" },
      { big: "3", small: "languages" },
      { big: "QR", small: "menu at tables" },
      { big: "2026", small: "launched" },
    ],
    about:
      "Riwaya is a café in Annaba known for its Thursday music nights. The site opens like a book, with a recording of one of those evenings, and runs the café's day: table bookings, a menu the owner edits herself, and the events calendar.",
    built: [
      "Table bookings, confirmed over WhatsApp",
      "A menu the owner edits from an admin, opened by QR code at each table",
      "Events with posters, countdowns and videos of past nights",
      "French, Arabic and English, with illustrations drawn for the café",
    ],
    info: [
      ["Role", "Design and engineering"],
      ["Stack", "Next.js, Drizzle, Neon Postgres, Vercel Blob"],
      ["Platforms", "Web, phone first"],
      ["Status", "Live"],
    ],
    links: [{ label: "Open the site", href: "https://riwaya-coffee.vercel.app" }],
  },
  {
    kind: "project",
    id: "easya",
    name: "EasyA",
    subtitle: "Learn-and-earn Web3 app, at EasyA",
    icon: "/os/icons/easya.webp",
    tint: "#7B5CFF",
    shots: 5,
    facts: [
      { big: "1M+", small: "downloads" },
      { big: "iOS", small: "and Android" },
      { big: "30+", small: "blockchains" },
      { big: "2025", small: "to 2026" },
    ],
    about:
      "EasyA teaches people to build on blockchains. As a senior software engineer on the team, I owned the Flutter app on iOS and Android, from architecture decisions to releases and the CI/CD that shipped them. The app and its store images belong to EasyA.",
    built: [
      "Daily streaks, with native home screen widgets on iOS (WidgetKit) and Android that update in real time",
      "Deep links, and a referral system with rewards",
      "Smart contract deployment for Algorand and Flare, straight from the phone",
      "Cloud Functions in TypeScript behind the app: scheduled jobs, push notifications, integrations",
    ],
    info: [
      ["Role", "Senior Software Engineer, employee"],
      ["Company", "EasyA"],
      ["Stack", "Flutter, Dart, Firebase, WidgetKit, fastlane"],
      ["Platforms", "iOS and Android"],
    ],
    links: [{ label: "View on the App Store", href: "https://apps.apple.com/app/id1478549100" }],
  },
  {
    kind: "project",
    id: "wergonic",
    name: "Wergonic",
    subtitle: "Ergonomics with wearable sensors, at Attraxia",
    icon: "/os/icons/wergonic.webp",
    tint: "#1AB2E8",
    shots: 5,
    facts: [
      { big: "BLE", small: "4 live sensors" },
      { big: "OTA", small: "firmware" },
      { big: "Live", small: "on Google Play" },
      { big: "2023", small: "to 2025" },
    ],
    about:
      "Workers wear small motion sensors on a fitted shirt. The app pairs with them over Bluetooth, shows arm and trunk angles live during a work session, and turns each session into a movement risk report. Built at Attraxia as a senior Flutter developer.",
    built: [
      "Bluetooth Low Energy pairing and live data from four sensors at once",
      "Movement risk reports generated from each work session",
      "Sensor firmware updates sent from inside the app",
      "Shake-to-report feedback, ticket reporting and translations",
    ],
    info: [
      ["Role", "Senior Flutter Developer, employee"],
      ["Company", "Attraxia"],
      ["Stack", "Flutter, BLE, OTA updates, i18n"],
      ["Platforms", "Android and iOS"],
    ],
    links: [{ label: "View on Google Play", href: "https://play.google.com/store/apps/details?id=com.wergonic.wergo" }],
  },
  {
    kind: "project",
    id: "adoptini",
    name: "Adoptini",
    subtitle: "Pet adoption around you",
    icon: "/os/icons/adoptini.webp",
    tint: "#E0A100",
    shots: 1,
    facts: [
      { big: "Maps", small: "nearby pets" },
      { big: "Chat", small: "in real time" },
      { big: "3", small: "languages" },
      { big: "Side", small: "project" },
    ],
    about: "A Flutter app for finding pets to adopt nearby and posting your own, with in-app chat between owners.",
    built: ["Map-based search with location-aware listings", "Real-time chat", "Arabic, French and English"],
    info: [
      ["Role", "Personal project"],
      ["Stack", "Flutter, Firebase, Google Maps"],
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/aymen-ziouche/adoptini-app" }],
  },
  {
    kind: "project",
    id: "mersisse",
    name: "Mersisse",
    subtitle: "Algerian marketplace app",
    icon: "/os/icons/mersisse.webp",
    tint: "#7A2FB0",
    shots: 3,
    facts: [
      { big: "Live", small: "on Google Play" },
      { big: "AR", small: "and FR" },
      { big: "Flutter", small: "app" },
      { big: "Buyers", small: "and sellers" },
    ],
    about: "A marketplace connecting buyers and sellers, with categories, deals and seller pages.",
    built: ["Catalogue, categories and deals", "Seller pages and sign-in with Google or Facebook"],
    info: [
      ["Role", "Flutter developer"],
      ["Stack", "Flutter"],
    ],
    links: [{ label: "View on Google Play", href: "https://play.google.com/store/apps/details?id=com.zwaki.mersisse" }],
  },
];

export const systemApps: SystemApp[] = [
  { kind: "resume", id: "resume", name: "Résumé", icon: "/os/icons/resume.webp", tint: "#1F3A6B" },
  { kind: "studio", id: "studio", name: "Studio", icon: "/os/icons/studio.webp", tint: "#F26A1B" },
  { kind: "messages", id: "messages", name: "Messages", icon: "/os/icons/messages.webp", tint: "#2FBF4A" },
];

export const allApps: App[] = [...projects, ...systemApps];

export const jobs = [
  { title: "Senior Software Engineer", org: "EasyA", when: "May 2025 to Jul 2026", note: "Owned the Flutter app, 1M+ downloads. Widgets, deep links, referrals, on-chain flows, Cloud Functions." },
  { title: "Senior Flutter Developer", org: "Attraxia", when: "Jul 2023 to May 2025", note: "Bluetooth sensors, risk reports, firmware updates over the air, i18n." },
  { title: "Flutter Developer", org: "Mactabbi", when: "Jan to Apr 2023", note: "Coworking booking app and its host scanner app, built from scratch." },
  { title: "Flutter Developer", org: "Miit", when: "Feb to Jul 2022", note: "Offline-first caching, live location tracking, custom maps." },
  { title: "Flutter Developer Intern", org: "dztenders", when: "Jun to Sep 2021", note: "Translations, a shared component library, search filters." },
];

export const skills: [string, string][] = [
  ["Mobile", "Flutter and Dart, Swift for widgets, iOS and Android, Bluetooth LE, fastlane"],
  ["Web", "TypeScript, React, Next.js, SvelteKit, Tailwind"],
  ["Backend", "Firebase, Cloud Functions, Postgres, Drizzle, Supabase"],
  ["Also", "Web3 (Algorand, Flare, Stellar, XRP), CI/CD, Blender"],
];

export const offers = [
  { name: "Website", price: "$1,200", from: true, time: "1 to 3 weeks", what: "A fast custom site in up to three languages. Fixed price, agreed on our first call." },
  { name: "Mobile or web app", price: "$6,000", from: true, time: "6 to 12 weeks", what: "iOS, Android or web, from the first screen to the store. Paid per milestone, with a build you can try every week." },
  { name: "Website, monthly", price: "$249/mo", from: false, time: "12 months, then it's yours", what: "Nothing upfront. Hosting and changes included." },
  { name: "Care plan", price: "$99/mo", from: true, time: "cancel any month", what: "Hosting, updates, fixes and small changes for something already live." },
];

export const steps = [
  { name: "A 30-minute call", what: "You tell me what the business needs." },
  { name: "A written plan", what: "Screens, features and a fixed price per phase." },
  { name: "Weekly builds", what: "Something you can open and tap, every week." },
  { name: "Launch and handover", what: "Live, with the code and the keys. It's yours." },
];
