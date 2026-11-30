import Sky from "./Sky";
import { BriefForm, Nav } from "./Chrome";
import { CV, EMAIL, GITHUB, LINKEDIN, WHATSAPP, jobs, offers, projects, skills, steps } from "@/lib/content";
import "./day.css";

const order = ["easya", "wergonic", "wajed", "riwaya"];
const work = order.map((id) => projects.find((p) => p.id === id)!);
const shots: Record<string, number[]> = { easya: [0, 1, 3], wergonic: [1, 2, 3], wajed: [0, 1, 2], riwaya: [0, 1, 3] };

const proof = [
  { icon: "easya", big: "1M+ downloads", small: "the EasyA app I owned, iOS and Android" },
  { icon: "wergonic", big: "4 live sensors", small: "Bluetooth wearables app at Attraxia" },
  { icon: "wajed", big: "Live SaaS", small: "my own software for repair shops" },
  { icon: "riwaya", big: "Live in Annaba", small: "a café's site, bookings and menu" },
];

function When({ time, label }: { time: string; label: string }) {
  return (
    <p className="d-when">
      <span>{time}</span> {label}
    </p>
  );
}

export default function DayPage() {
  return (
    <div className="day" id="top">
      <Sky />
      <Nav />

      <main>
        {/* ------------------------------------------------ hero */}
        <section className="d-hero" aria-labelledby="hero-title">
          <h1 id="hero-title" className="vh">
            Aymen Ziouche, mobile and full-stack engineer in Annaba, Algeria
          </h1>
          <div className="d-hero-bar">
            <div>
              <p className="d-avail">
                <i aria-hidden="true" /> Available now, remote, UTC+1
              </p>
              <p className="d-hero-text">
                I design and build iOS, Android and web apps. For product teams that need a senior engineer, and
                for businesses that need an app or a site that works.
              </p>
            </div>
            <div className="d-ctas">
              <a className="d-btn" href="#teams">
                Hire me for your team
              </a>
              <a className="d-btn sun" href="#businesses">
                Start a project
              </a>
            </div>
          </div>
          <p className="d-hint">Scroll through a day in Annaba</p>
        </section>

        {/* ------------------------------------------------ proof */}
        <section className="d-proof" aria-label="Highlights">
          <ul>
            {proof.map((p) => (
              <li key={p.icon}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/os/icons/${p.icon}.webp`} alt="" />
                <span>
                  <b>{p.big}</b>
                  <small>{p.small}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ------------------------------------------------ work */}
        <section id="work" className="d-sec d-work" aria-labelledby="work-title">
          <When time="13:00" label="Afternoon" />
          <h2 id="work-title">Selected work</h2>
          <div className="d-cases">
            {work.map((p, i) => (
              <article key={p.id} className={`d-case${i % 2 ? " flip" : ""}`} style={{ ["--tint" as string]: p.tint }}>
                <div className="d-shots" aria-hidden="true">
                  {shots[p.id].map((n, k) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={n} src={`/os/shots/${p.id}-${n}.webp`} alt="" loading="lazy" style={{ ["--k" as string]: k }} />
                  ))}
                </div>
                <div className="d-case-text">
                  <header>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.icon} alt="" />
                    <div>
                      <h3>{p.name}</h3>
                      <p>{p.info[0][1]}</p>
                    </div>
                  </header>
                  <p className="d-about">{p.about}</p>
                  <ul className="d-built">
                    {p.built.slice(0, 3).map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <ul className="d-facts">
                    {p.facts.slice(0, 3).map((f) => (
                      <li key={f.small}>
                        <b>{f.big}</b> {f.small}
                      </li>
                    ))}
                  </ul>
                  <p className="d-stack">{p.info.find(([k]) => k === "Stack")?.[1]}</p>
                  {p.links.map((l) => (
                    <a key={l.href} className="d-btn tint" href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="d-more">
            Earlier: Adoptini, a pet adoption app with live chat and maps, and Mersisse, a marketplace on Google Play.
          </p>
        </section>

        {/* ------------------------------------------------ teams */}
        <section id="teams" className="d-sec d-teams" aria-labelledby="teams-title">
          <When time="18:00" label="Sunset" />
          <h2 id="teams-title">For product teams</h2>
          <div className="d-cols">
            <div className="d-panel">
              <p className="d-lead">
                Senior mobile engineer, Flutter first, at home across the stack. I&apos;ve owned apps end to end for
                remote teams, from architecture to store release, and I write the backend when it&apos;s needed.
              </p>
              <dl className="d-dl">
                <div>
                  <dt>Based in</dt>
                  <dd>Annaba, Algeria, UTC+1</dd>
                </div>
                <div>
                  <dt>Open to</dt>
                  <dd>Full-time or contract, remote</dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>English, Arabic, French</dd>
                </div>
              </dl>
              <div className="d-ctas">
                <a className="d-btn sun" href={CV} target="_blank" rel="noopener">
                  Download my CV
                </a>
                <a className="d-btn ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a className="d-btn ghost" href={GITHUB} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
              <h3 className="d-h3">Tools I use most</h3>
              <dl className="d-dl">
                {skills.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="d-panel">
              <h3 className="d-h3 first">Experience</h3>
              <ol className="d-tl">
                {jobs.map((j) => (
                  <li key={j.org + j.when}>
                    <span className="d-tl-when">{j.when}</span>
                    <b>
                      {j.title}, {j.org}
                    </b>
                    <span>{j.note}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ businesses */}
        <section id="businesses" className="d-sec d-biz" aria-labelledby="biz-title">
          <When time="20:00" label="Evening" />
          <h2 id="biz-title">For businesses</h2>
          <p className="d-lead wide">
            You work with one engineer from the first call to launch. I design it, build it and ship it myself, and you
            talk to me the whole way. Wajed and Riwaya above are two things I built for businesses here in Annaba.
          </p>
          <ul className="d-offers">
            {offers.map((o) => (
              <li key={o.name}>
                <span className="d-of-name">{o.name}</span>
                <span className="d-of-price">
                  {o.from && <small>from </small>}
                  {o.price}
                </span>
                <span className="d-of-what">{o.what}</span>
                <span className="d-of-time">{o.time}</span>
              </li>
            ))}
          </ul>
          <h3 className="d-h3">How a project runs</h3>
          <ol className="d-steps">
            {steps.map((s) => (
              <li key={s.name}>
                <b>{s.name}</b>
                <span>{s.what}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------------------------ contact */}
        <section id="contact" className="d-sec d-contact" aria-labelledby="contact-title">
          <When time="23:00" label="Night" />
          <h2 id="contact-title">Let&apos;s talk.</h2>
          <div className="d-cols">
            <div className="d-panel d-hiring">
              <h3 className="d-h3 first">Hiring?</h3>
              <p>Send me the role. I reply within a day.</p>
              <a className="d-mail" href={`mailto:${EMAIL}?subject=A%20role%20for%20you`}>
                {EMAIL}
              </a>
              <div className="d-ctas">
                <a className="d-btn sun" href={CV} target="_blank" rel="noopener">
                  Download my CV
                </a>
                <a className="d-btn ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="d-panel">
              <h3 className="d-h3 first">Have a project?</h3>
              <BriefForm email={EMAIL} whatsapp={WHATSAPP} />
            </div>
          </div>
        </section>
      </main>

      <footer className="d-foot">
        <a className="d-os" href="/v2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/os/icons/messages.webp" alt="" />
          <span>
            <b>Play with Aymen OS</b>
            <small>This portfolio as a phone you can use</small>
          </span>
        </a>
        <p>
          © 2026 Aymen Ziouche, Annaba. <a href={GITHUB}>GitHub</a> <a href={LINKEDIN}>LinkedIn</a>{" "}
          <a href={`mailto:${EMAIL}`}>Email</a>
        </p>
      </footer>
    </div>
  );
}
