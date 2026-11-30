"use client";

import { useEffect, useState } from "react";
import { fmtHour, pageHour } from "./hour";

/** Top bar: name, sections, and a clock that runs from 07:00 to 23:00 as you scroll. */
export function Nav() {
  const [time, setTime] = useState("07:00");
  const [night, setNight] = useState(false);
  useEffect(() => {
    const on = () => {
      const h = pageHour();
      setTime(fmtHour(h));
      setNight(h >= 19.2);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="d-nav">
      <a className="d-brand" href="#top">
        Aymen Ziouche
      </a>
      <nav aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#teams">For teams</a>
        <a href="#businesses">For businesses</a>
      </nav>
      <span className={`d-clock${night ? " moon" : ""}`} title="A day in Annaba, as you scroll">
        <i aria-hidden="true" />
        {time}
      </span>
      <a className="d-nav-cta" href="#contact">
        Contact
      </a>
    </header>
  );
}

const types = ["A website", "A mobile app", "A web app", "Not sure yet"];
const budgets = ["Under $1,500", "$1,500 to $5,000", "$5,000 to $15,000", "$15,000+", "Monthly plan"];

/** Short project brief that opens the visitor's email app, filled in. */
export function BriefForm({ email, whatsapp }: { email: string; whatsapp: string }) {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `What: ${f.get("type")}`,
      `About it: ${f.get("about")}`,
      `Budget: ${f.get("budget") ?? "Not sure"}`,
      "",
      `${f.get("name")}, ${f.get("email")}`,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`New project from ${f.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="d-form" onSubmit={submit}>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="d-chips">
          {types.map((t, i) => (
            <label key={t}>
              <input type="radio" name="type" value={t} defaultChecked={i === 1} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Tell me about it
        <textarea name="about" rows={3} required placeholder="Who will use it, and what should it help them do?" />
      </label>
      <fieldset>
        <legend>Budget</legend>
        <div className="d-chips">
          {budgets.map((b) => (
            <label key={b}>
              <input type="radio" name="budget" value={b} />
              <span>{b}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="d-two">
        <label>
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="d-form-foot">
        <button type="submit" className="d-btn sun">
          Send my brief
        </button>
        <a className="d-link" href={whatsapp} target="_blank" rel="noopener noreferrer">
          or message me on WhatsApp
        </a>
      </div>
      <p className="d-form-note" aria-live="polite">
        {sent
          ? "Your email app should now be open with the brief filled in. Press send there and I'll reply within one working day."
          : "Opens your email app with everything filled in. I reply within one working day."}
      </p>
    </form>
  );
}
