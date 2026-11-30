import { offers, steps } from "@/lib/content";

/** For businesses: what I make, what it costs, how it runs. */
export default function StudioPage({ openApp }: { openApp: (id: string) => void }) {
  return (
    <article className="studio">
      <header className="studio-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/os/icons/studio.webp" alt="" />
        <h2>Studio</h2>
        <p>Websites and apps for businesses. You work with me directly, from the first call to launch.</p>
        <button className="studio-cta" onClick={() => openApp("messages")}>
          Start a project
        </button>
      </header>

      <section className="studio-sec">
        <h3>What I make</h3>
        <ul className="offers">
          {offers.map((o) => (
            <li key={o.name}>
              <span className="of-text">
                <b>{o.name}</b>
                <span>{o.what}</span>
                <small>{o.time}</small>
              </span>
              <span className="of-price">
                {o.from && <small>from</small>}
                {o.price}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="studio-sec">
        <h3>How a project runs</h3>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.name}>
              <b>{s.name}</b>
              <span>{s.what}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="studio-sec">
        <h3>Recent work for businesses</h3>
        <div className="studio-work">
          {[
            ["wajed", "Wajed", "Software for repair shops"],
            ["riwaya", "Riwaya Coffee", "Bookings and menu for a café"],
          ].map(([id, name, what]) => (
            <button key={id} onClick={() => openApp(id)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/os/shots/${id}-0.webp`} alt="" />
              <span>
                <b>{name}</b>
                <small>{what}</small>
              </span>
            </button>
          ))}
        </div>
      </section>
    </article>
  );
}
