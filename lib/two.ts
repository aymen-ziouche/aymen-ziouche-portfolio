import type { DemoId } from "@/components/two/state";

export type Section = {
  id: DemoId;
  name: string;
  tap: string;
  then: string;
  role: string;
  about: string;
  link: { label: string; href: string };
  more?: string;
  near: "phone" | "tablet" | "bare";
  far: "tv" | "laptop" | "phone";
  nearIs: string;
  farIs: string;
};

export const sections: Section[] = [
  {
    id: "lamma",
    name: "Lamma",
    tap: "You answer.",
    then: "The whole room sees it.",
    role: "My product: design, code, servers",
    about: "Live games for parties and events. Phones are the controllers, one big screen is the show. Load-tested with 300 simulated players. In French, English and Algerian Arabic.",
    link: { label: "Play Lamma", href: "https://lamma.ziouche.dev" },
    more: "/work/lamma",
    near: "phone",
    far: "tv",
    nearIs: "A player's phone",
    farIs: "The big screen",
  },
  {
    id: "rekut",
    name: "Rekut",
    tap: "The barber taps.",
    then: "The owner's day adds up.",
    role: "My product: design and code",
    about: "A counter tablet for barbershops. Every cut goes into the owner's book, with each barber's share already worked out, ready for the accountant as a PDF.",
    link: { label: "Open the Rekut demo", href: "https://rekut-app.vercel.app/demo" },
    more: "/work/rekut",
    near: "tablet",
    far: "laptop",
    nearIs: "The tablet at the counter",
    farIs: "The owner's book",
  },
  {
    id: "wajed",
    name: "Wajed",
    tap: "The shop moves a ticket.",
    then: "The customer just knows.",
    role: "My product: design and code",
    about: "Repair shops in Algeria still run on paper tickets. With Wajed the customer follows their phone from a WhatsApp link, and stops calling to ask.",
    link: { label: "Open the Wajed demo", href: "https://wajed-dz.vercel.app/demo" },
    more: "/work/wajed",
    near: "tablet",
    far: "phone",
    nearIs: "The repair shop",
    farIs: "The customer's phone",
  },
  {
    id: "wergonic",
    name: "Wergonic",
    tap: "An arm goes too high.",
    then: "The phone says so.",
    role: "Senior Flutter developer at Attraxia",
    about: "Workers wear small sensors, the app reads them live over Bluetooth and turns a shift into a risk report. I also built the part that updates the sensors from the phone.",
    link: { label: "Wergonic on Google Play", href: "https://play.google.com/store/apps/details?id=com.wergonic.wergo" },
    near: "bare",
    far: "phone",
    nearIs: "Drag the arm",
    farIs: "The safety team's phone",
  },
  {
    id: "easya",
    name: "EasyA",
    tap: "You finish a lesson.",
    then: "Your home screen counts.",
    role: "Senior software engineer at EasyA",
    about: "A learning app with over a million downloads. I owned the Flutter app and built its streaks, with native home screen widgets on iOS and Android.",
    link: { label: "EasyA on the App Store", href: "https://apps.apple.com/app/id1478549100" },
    near: "phone",
    far: "phone",
    nearIs: "In the app",
    farIs: "On the home screen",
  },
];

/** What "there" shows each time "here" is pressed in the opening. */
export const heroHits = [
  { id: "lamma", word: "+1000", line: "Lamma. A phone answers, the big screen counts the points." },
  { id: "rekut", word: "+28 €", line: "Rekut. A barber taps, the owner's day goes up." },
  { id: "wajed", word: "Ready", line: "Wajed. The shop taps, the customer's phone knows." },
  { id: "wergonic", word: "63°", line: "Wergonic. An arm moves, the safety phone warns." },
  { id: "easya", word: "7 days", line: "EasyA. A lesson ends, the home screen counts it." },
] as const;

export const more = [
  { name: "Partance", what: "Software for travel agencies: visas, groups, payments. My product.", href: "https://partance-dz.vercel.app", shot: "partance" },
  { name: "Riwaya Coffee", what: "A café's site in Annaba, with bookings and a menu by QR code.", href: "https://riwaya-coffee.vercel.app", shot: "riwaya" },
  { name: "Orion Concepts", what: "An events crew's site, drawn by hand, with a telescope you can move.", href: "https://orion-annaba.vercel.app/en", shot: "orion" },
];
