import { jobs, projects, offers, EMAIL } from "@/lib/content";

/** Plain-text version of the site for search engines and screen readers that skip the OS. */
export default function SeoText() {
  return (
    <div className="vh">
      <h1>Aymen Ziouche, mobile and full-stack engineer in Annaba, Algeria</h1>
      <p>Senior Flutter engineer, available for remote roles and client projects. Contact: {EMAIL}.</p>
      <h2>Work</h2>
      {projects.map((p) => (
        <section key={p.id}>
          <h3>
            {p.name}: {p.subtitle}
          </h3>
          <p>{p.about}</p>
          <ul>
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ))}
      <h2>Experience</h2>
      <ul>
        {jobs.map((j) => (
          <li key={j.org + j.when}>
            {j.title}, {j.org}, {j.when}. {j.note}
          </li>
        ))}
      </ul>
      <h2>Services</h2>
      <ul>
        {offers.map((o) => (
          <li key={o.name}>
            {o.name}: {o.from ? "from " : ""}
            {o.price}. {o.what}
          </li>
        ))}
      </ul>
    </div>
  );
}
