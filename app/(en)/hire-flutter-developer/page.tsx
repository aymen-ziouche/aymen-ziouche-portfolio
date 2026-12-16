import Read from "@/components/Read";
import { metaOf } from "@/content/registry";
import { CV } from "@/lib/content";
import { SITE, person } from "@/lib/seo";

const path = "/hire-flutter-developer";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read
      path={path}
      ld={[{ "@type": "Service", name: "Flutter app development", serviceType: "Mobile app development", url: SITE + path, provider: { "@id": person["@id"] }, areaServed: "Worldwide", availableLanguage: ["en", "fr", "ar"] }]}
      aside={<div className="hero-c"><a className="btn" href="/#contact">Tell me about the role</a><a className="btn line" href={CV}>Read my CV</a></div>}
    >
      <p>I&apos;m Aymen Ziouche. I have been building Flutter apps since 2021, most recently as a senior software engineer at EasyA, where I owned the iOS and Android app. It has over a million downloads. I work remotely from Annaba, Algeria, on UTC+1, so a European working day is my working day.</p>
      <h2>What I can take off your hands</h2>
      <h3>The whole app</h3>
      <p>Architecture, screens, state, tests, store listings, releases. I set up fastlane so that shipping is a command and not an afternoon.</p>
      <h3>The parts Flutter doesn&apos;t cover</h3>
      <p>Home screen widgets in Swift and on Android, push notifications, deep links, background work. At EasyA I built the daily streak with a native widget on both systems. There is a <a href="/blog/flutter-home-screen-widgets">guide to Flutter home screen widgets</a> on this site.</p>
      <h3>Hardware over Bluetooth</h3>
      <p>At Attraxia I worked on Wergonic, an app that reads wearable motion sensors live and updates their firmware from the phone.</p>
      <h3>The server behind it</h3>
      <p>Firebase and Cloud Functions, or TypeScript with Postgres. My own products run on servers I wrote: <a href="/work/lamma">Lamma</a>, <a href="/work/rekut">Rekut</a> and <a href="/work/wajed">Wajed</a>.</p>
      <h2>How we could work</h2>
      <ul>
        <li>Full-time or contract, remote.</li>
        <li>On your team, with your process, or alone on one project.</li>
        <li>In English, French or Arabic.</li>
      </ul>
      <h2>Questions people ask first</h2>
      <h3>Will an app made with Flutter feel native?</h3>
      <p>It can, if somebody cares. Scrolling, back gestures, haptics and text sizes need attention on each system. That is most of the difference between a good Flutter app and an obvious one.</p>
      <h3>Can you join an app that already exists?</h3>
      <p>Yes. I start by getting a release out with one small change. That shows me the code, the pipeline and the store accounts at once, and tells you quickly whether we work well together.</p>
      <h3>Can I see your work?</h3>
      <p>The <a href="/">home page</a> has five products you can use right there, including what I did at EasyA and Attraxia.</p>
    </Read>
  );
}
