import type { ProjectApp } from "@/lib/content";
import { projects } from "@/lib/content";

/** Each project reads like its own App Store page. */
export default function ProjectPage({ app, openApp }: { app: ProjectApp; openApp: (id: string) => void }) {
  const others = projects.filter((p) => p.id !== app.id);
  return (
    <article className="store">
      <header className="store-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="store-icon" src={app.icon} alt="" />
        <div className="store-id">
          <h2>{app.name}</h2>
          <p>{app.subtitle}</p>
          <div className="store-actions">
            {app.links.map((l) => (
              <a key={l.href} className="store-get" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <dl className="store-facts">
        {app.facts.map((f) => (
          <div key={f.small}>
            <dt>{f.small}</dt>
            <dd>{f.big}</dd>
          </div>
        ))}
      </dl>

      <div className="store-shots" tabIndex={0} aria-label={`${app.name} screenshots`}>
        {Array.from({ length: app.shots }, (_, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={`/os/shots/${app.id}-${i}.webp`} alt={`${app.name} screen ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} />
        ))}
      </div>

      <section className="store-sec">
        <h3>What I built</h3>
        <ul className="store-built">
          {app.built.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </section>

      <section className="store-sec">
        <h3>About</h3>
        <p className="store-about">{app.about}</p>
      </section>

      <section className="store-sec">
        <h3>Information</h3>
        <dl className="store-info">
          {app.info.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="store-sec">
        <h3>More by Aymen</h3>
        <ul className="store-more">
          {others.map((o) => (
            <li key={o.id}>
              <button onClick={() => openApp(o.id)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.icon} alt="" />
                <span>
                  <b>{o.name}</b>
                  <small>{o.subtitle}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
