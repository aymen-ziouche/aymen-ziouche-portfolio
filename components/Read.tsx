import { entry, entries, ogOf } from "@/content/registry";
import { SITE, crumbs, graph, person } from "@/lib/seo";
import { EMAIL, WHATSAPP } from "@/lib/content";
import { Ld } from "./Shell";
import { Mark } from "./two/bits";
import "./two/two.css";
import "./read.css";

const T = {
  en: { home: "Home", work: "Work", blog: "Blog", contact: "Contact", by: "By Aymen Ziouche", next: "Keep reading", ask: "Need someone to build it?", say: "I'm Aymen, a mobile and web developer in Annaba, Algeria. Tell me what you're making. I reply within a working day.", go: "Start a project", mail: "Email me" },
  fr: { home: "Accueil", work: "Projets", blog: "Blog", contact: "Contact", by: "Par Aymen Ziouche", next: "À lire aussi", ask: "Un projet ?", say: "Je suis Aymen, développeur web et mobile à Annaba. Dites-moi ce que vous voulez faire, je réponds sous un jour ouvré.", go: "M'écrire sur WhatsApp", mail: "M'écrire par e-mail" },
  ar: { home: "الرئيسية", work: "الأعمال", blog: "المدونة", contact: "اتصل بي", by: "أيمن زيوش", next: "اقرأ أيضا", ask: "عندك مشروع؟", say: "أنا أيمن، مطور مواقع وتطبيقات في عنابة. احكِ لي عن مشروعك وسأرد خلال يوم عمل.", go: "راسلني على واتساب", mail: "راسلني بالبريد" },
};
const homeOf = { en: "/", fr: "/fr", ar: "/ar" };
const blogOf = { en: "/blog", fr: "/fr/blog", ar: "/fr/blog" };
const dateIn = (d: string, l: string) => new Intl.DateTimeFormat(l === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d));

export function Bar({ lang }: { lang: "en" | "fr" | "ar" }) {
  const t = T[lang];
  return (
    <header className="rd-nav">
      <a href={homeOf[lang]} className="brand">
        <Mark /> {lang === "ar" ? "أيمن زيوش" : "Aymen Ziouche"}
      </a>
      <nav aria-label="Menu">
        <a href="/#lamma">{t.work}</a>
        <a href={blogOf[lang]}>{t.blog}</a>
        <a href="/#contact">{t.contact}</a>
      </nav>
    </header>
  );
}

export function Foot({ lang }: { lang: "en" | "fr" | "ar" }) {
  const t = T[lang];
  return (
    <footer className="rd-foot">
      <section id="ask" className="rd-ask">
        <h2>{t.ask}</h2>
        <p>{t.say}</p>
        <div className="hero-c">
          <a className="btn" href={lang === "en" ? "/#contact" : WHATSAPP}>
            {t.go}
          </a>
          <a className="btn line" href={`mailto:${EMAIL}`}>
            {t.mail}
          </a>
        </div>
      </section>
      <nav aria-label="Pages">
        <a href="/" hrefLang="en" lang="en">English</a>
        <a href="/fr" hrefLang="fr" lang="fr">Français</a>
        <a href="/ar" hrefLang="ar" lang="ar">العربية</a>
        <a href="/blog">Blog</a>
        <a href="/fr/blog" hrefLang="fr">Blog en français</a>
        <a href="/freelance-developer-annaba">Freelance developer in Annaba</a>
        <a href="/hire-flutter-developer">Hire a Flutter developer</a>
        <a href="/work/lamma">Lamma</a>
        <a href="/work/rekut">Rekut</a>
        <a href="/work/wajed">Wajed</a>
      </nav>
    </footer>
  );
}

/** Every article, case study and landing page. */
export default function Read({ path, children, ld = [], aside }: { path: string; children: React.ReactNode; ld?: object[]; aside?: React.ReactNode }) {
  const e = entry(path);
  const t = T[e.lang];
  const url = SITE + path;
  const post = e.kind === "post";
  const trail: [string, string][] = [[t.home, homeOf[e.lang]]];
  if (post) trail.push([t.blog, blogOf[e.lang]]);
  if (path !== homeOf[e.lang]) trail.push([e.h1.replace(/[.?]$/, ""), path]);
  const others = entries.filter((x) => x.kind === "post" && x.path !== path && x.lang === (e.lang === "ar" ? "fr" : e.lang)).slice(0, 3);
  return (
    <div className={`two read bg-${e.color}`}>
      <Ld
        data={graph(
          person,
          crumbs(trail),
          post
            ? { "@type": "BlogPosting", headline: e.h1, description: e.description, datePublished: e.date, dateModified: e.date, inLanguage: e.lang, url, mainEntityOfPage: url, image: SITE + ogOf(path), author: { "@id": person["@id"] }, publisher: { "@id": person["@id"] } }
            : { "@type": "WebPage", name: e.h1, description: e.description, url, inLanguage: e.lang, about: { "@id": person["@id"] }, primaryImageOfPage: SITE + ogOf(path) },
          ...ld,
        )}
      />
      <Bar lang={e.lang} />
      <main>
        <header className="rd-head">
          {trail.length > 1 && (
            <nav aria-label="Breadcrumb">
              {trail.slice(0, -1).map(([n, p]) => (
                <a key={p} href={p}>
                  {n}
                </a>
              ))}
            </nav>
          )}
          <h1>{e.h1}</h1>
          <p className="lead">{e.description}</p>
          {post && (
            <p className="rd-by">
              {t.by}, <time dateTime={e.date}>{dateIn(e.date, e.lang)}</time>
            </p>
          )}
          {aside}
        </header>
        <article className="rd-body">{children}</article>
        {others.length > 0 && (
          <section className="rd-next">
            <h2>{t.next}</h2>
            <List items={others} />
          </section>
        )}
      </main>
      <Foot lang={e.lang} />
    </div>
  );
}

export const Facts = ({ rows }: { rows: [string, string][] }) => (
  <dl className="rd-facts">
    {rows.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{k === "Email" ? <a href={`mailto:${v}`}>{v}</a> : k === "Phone" ? <a href={`tel:${v.replace(/ /g, "")}`}>{v}</a> : v}</dd>
      </div>
    ))}
  </dl>
);

export const List = ({ items }: { items: typeof entries }) => (
  <ul className="rd-list">
    {items.map((x) => (
      <li key={x.path}>
        <a href={x.path} lang={x.lang} hrefLang={x.lang}>
          <b>{x.h1}</b>
          <span>{x.description}</span>
        </a>
      </li>
    ))}
  </ul>
);

export const Code = ({ children }: { children: string }) => (
  <pre dir="ltr" tabIndex={0}>
    <code>{children.trim()}</code>
  </pre>
);
export const Shot = ({ src, alt, w = 1280, h = 800 }: { src: string; alt: string; w?: number; h?: number }) => (
  <figure className="rd-shot">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt={alt} width={w} height={h} loading="lazy" />
    <figcaption>{alt}</figcaption>
  </figure>
);
