import { entries } from "@/content/registry";
import { SITE, crumbs, graph, person } from "@/lib/seo";
import { Bar, Foot, List } from "./Read";
import { Ld } from "./Shell";
import "./two/two.css";
import "./read.css";

export default function BlogIndex({ lang, title, say, path }: { lang: "en" | "fr"; title: string; say: string; path: string }) {
  const posts = entries.filter((e) => e.kind === "post" && e.lang === lang);
  return (
    <div className="two read bg-lamma">
      <Ld
        data={graph(
          person,
          crumbs([[lang === "fr" ? "Accueil" : "Home", lang === "fr" ? "/fr" : "/"], ["Blog", path]]),
          { "@type": "Blog", name: title, url: SITE + path, inLanguage: lang, author: { "@id": person["@id"] }, blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.h1, url: SITE + p.path, datePublished: p.date })) },
        )}
      />
      <Bar lang={lang} />
      <main>
        <header className="rd-head">
          <h1>{title}</h1>
          <p className="lead">{say}</p>
        </header>
        <section className="rd-index" id="posts">
          <List items={posts} />
          {lang === "en" && (
            <>
              <h2 style={{ margin: "48px 0 10px" }}>How I built my products</h2>
              <List items={entries.filter((e) => e.kind === "work")} />
            </>
          )}
        </section>
      </main>
      <Foot lang={lang} />
    </div>
  );
}
