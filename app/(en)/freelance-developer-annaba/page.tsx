import Read, { Facts } from "@/components/Read";
import { metaOf } from "@/content/registry";
import { EMAIL, GITHUB, LINKEDIN, WHATSAPP } from "@/lib/content";
import { SITE, person, service } from "@/lib/seo";

const path = "/freelance-developer-annaba";
export const metadata = metaOf(path);

const faq: [string, string][] = [
  ["Are you available for freelance work?", "Yes. I take on websites, mobile apps and business software, for clients in Annaba, the rest of Algeria and abroad. I am also open to full-time and contract roles."],
  ["Can we meet in person?", "Yes, in Annaba. Everywhere else we work by phone, WhatsApp or video call."],
  ["How much does a website or an app cost?", "It depends on what it has to do. After a first conversation you get a written price in dinars or euros, with what is included and what isn't."],
  ["Who owns the code?", "You do. The domain, the accounts and the code are in your name, so you can change developer whenever you like."],
  ["Which languages do you work in?", "French, Arabic and English, and the website or app can be in all three."],
];

export default function Page() {
  return (
    <Read
      path={path}
      ld={[service, { "@type": "FAQPage", "@id": `${SITE}${path}#faq`, mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }]}
      aside={<div className="hero-c"><a className="btn" href={WHATSAPP}>Message me on WhatsApp</a><a className="btn line" href={`mailto:${EMAIL}`}>Email me</a></div>}
    >
      <p>Aymen Ziouche is a freelance web and mobile app developer based in Annaba, Algeria. That&apos;s me. I design and build websites, iOS and Android apps, and software for small businesses, and you deal with me from the first call to the launch.</p>
      <Facts
        rows={[
          ["Location", "Annaba, Algeria. Remote everywhere else (UTC+1)"],
          ["Experience", "Building apps since 2021. Former senior software engineer at EasyA and senior Flutter developer at Attraxia"],
          ["Best for", "Mobile apps, web apps with a login, business software, websites in several languages"],
          ["Skills", "Flutter, Dart, TypeScript, Next.js, SvelteKit, Firebase, Postgres"],
          ["Languages", "French, Arabic, English"],
          ["Phone", "+213 699 95 63 23"],
          ["Email", EMAIL],
        ]}
      />
      <h2>Work you can open right now</h2>
      <p>Anyone can write a list of skills. These are live, so try them on your phone.</p>
      <ul>
        <li><a href="https://wajed-dz.vercel.app">Wajed</a>: repair shop software. The customer follows the repair from a WhatsApp link. <a href="/work/wajed">How I built Wajed</a></li>
        <li><a href="https://lamma.ziouche.dev">Lamma</a>: live games for events, with phones as controllers. <a href="/work/lamma">How I built Lamma</a></li>
        <li><a href="https://rekut-app.vercel.app">Rekut</a>: the counter tablet and pay book for barbershops. <a href="/work/rekut">How I built Rekut</a></li>
        <li><a href="https://partance-dz.vercel.app">Partance</a>: visas, groups and payments for travel agencies.</li>
        <li><a href="https://orion-annaba.vercel.app">Orion Concepts</a>: the website of an events company in Annaba.</li>
      </ul>
      <h2>Mobile apps</h2>
      <p>One Flutter app for iPhone and Android, published on both stores. At EasyA I owned the app, which has over a million downloads. At Attraxia I worked on an app that reads motion sensors over Bluetooth.</p>
      <h2>Websites</h2>
      <p>Fast on an ordinary phone and an ordinary connection, in French, Arabic or English. They are built so that people find them on Google, and so that you can change a price or a photo yourself.</p>
      <h2>Business software</h2>
      <p>For the notebook, the spreadsheet and the lost messages. If something in your day is written twice, that is usually where to start.</p>
      <h2>Questions</h2>
      {faq.map(([q, a]) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
      <h2>Elsewhere</h2>
      <p><a href={LINKEDIN} rel="me">LinkedIn</a>, <a href={GITHUB} rel="me">GitHub</a>, <a href="/fr" hrefLang="fr">this page in French</a>, <a href="/ar" hrefLang="ar">in Arabic</a>.</p>
    </Read>
  );
}
