import { CV, EMAIL, GITHUB, LINKEDIN, jobs, skills } from "@/lib/content";

/** A contact card, iOS Contacts style: the recruiter's view. */
export default function ResumePage({ openApp }: { openApp: (id: string) => void }) {
  return (
    <article className="card">
      <header className="card-head">
        <span className="card-avatar" aria-hidden="true">
          AZ
        </span>
        <h2>Aymen Ziouche</h2>
        <p>Senior mobile and full-stack engineer</p>
        <p className="card-avail">
          <i aria-hidden="true" /> Available now for full-time or contract roles
        </p>
        <div className="card-actions">
          <button onClick={() => openApp("messages")}>
            <span className="ca-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5h16v11H9l-5 4z" />
              </svg>
            </span>
            message
          </button>
          <a href={`mailto:${EMAIL}?subject=A%20role%20for%20you`}>
            <span className="ca-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="6" width="18" height="13" rx="2.5" />
                <path d="m4 8 8 6 8-6" />
              </svg>
            </span>
            mail
          </a>
          <a href={CV} target="_blank" rel="noopener">
            <span className="ca-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6" />
              </svg>
            </span>
            CV
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            <span className="ca-ic">in</span>
            LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">
            <span className="ca-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />
              </svg>
            </span>
            GitHub
          </a>
        </div>
      </header>

      <div className="card-body">
        <section className="group">
          <h3>About</h3>
          <p>
            Flutter first, at home across the stack. I&apos;ve owned apps end to end for remote teams, from architecture
            to store release: a Web3 app with over a million downloads, a Bluetooth sensor app, and products of my own
            that run real businesses in Annaba.
          </p>
        </section>

        <section className="group">
          <h3>Details</h3>
          <dl className="rows">
            <div>
              <dt>Based in</dt>
              <dd>Annaba, Algeria, UTC+1</dd>
            </div>
            <div>
              <dt>Works</dt>
              <dd>Remote, full-time or contract</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>English, Arabic, French</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>BSc Computer Science, Badji Mokhtar University, 2023</dd>
            </div>
          </dl>
        </section>

        <section className="group">
          <h3>Experience</h3>
          <ol className="tl">
            {jobs.map((j) => (
              <li key={j.org + j.when}>
                <span className="tl-when">{j.when}</span>
                <b>
                  {j.title}, {j.org}
                </b>
                <span>{j.note}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="group">
          <h3>Skills</h3>
          <dl className="rows">
            {skills.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <a className="card-cv" href={CV} target="_blank" rel="noopener">
          Download my CV (PDF)
        </a>
      </div>
    </article>
  );
}
