"use client";

import { useEffect, useRef, useState } from "react";
import { sendContact, type SendResult } from "@/lib/sendContact";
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

/** Short project brief, sent to /api/contact. Falls back to email and WhatsApp if sending fails. */
export function BriefForm({ email, whatsapp }: { email: string; whatsapp: string }) {
  const [state, setState] = useState<"idle" | "sending" | SendResult>("idle");
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setState("sending");
    const result = await sendContact({
      kind: "project",
      type: String(f.get("type") ?? ""),
      about: String(f.get("about") ?? ""),
      budget: String(f.get("budget") ?? ""),
      name: String(f.get("name") ?? ""),
      email: String(f.get("email") ?? ""),
      website: String(f.get("website") ?? ""),
      startedAt: startedAt.current,
    });
    if (result === "unconfigured") {
      // email sending isn't set up on this deployment: hand the brief to the visitor's email app instead
      const body = [`What: ${f.get("type")}`, `About it: ${f.get("about")}`, `Budget: ${f.get("budget") || "Not given"}`, "", `${f.get("name")}, ${f.get("email")}`].join("\n");
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`New project from ${f.get("name")}`)}&body=${encodeURIComponent(body)}`;
    }
    setState(result);
    if (result === "sent") form.reset();
  };

  if (state === "sent") {
    return (
      <div className="d-sent" role="status">
        <span className="d-sent-mark" aria-hidden="true" />
        <b>Brief sent.</b>
        <p>Thanks! It&apos;s in my inbox, and I&apos;ll reply within one working day.</p>
        <button className="d-link" onClick={() => setState("idle")}>
          Send another
        </button>
      </div>
    );
  }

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
        <textarea name="about" rows={3} required maxLength={5000} placeholder="Who will use it, and what should it help them do?" />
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
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
      </div>
      {/* honeypot: hidden from people, bots fill it in */}
      <label className="d-hp" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="d-form-foot">
        <button type="submit" className="d-btn sun" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send my brief"}
        </button>
        <a className="d-link" href={whatsapp} target="_blank" rel="noopener noreferrer">
          or message me on WhatsApp
        </a>
      </div>
      <p className={`d-form-note${state === "failed" || state === "busy" || state === "invalid" ? " err" : ""}`} aria-live="polite">
        {state === "unconfigured" && "Your email app should now be open with the brief filled in. Press send there and I'll reply within one working day."}
        {state === "failed" && (
          <>
            Your brief didn&apos;t go through. Email it to <a href={`mailto:${email}`}>{email}</a> or send it on WhatsApp.
          </>
        )}
        {state === "busy" && "Too many messages from this connection. Try again in a few minutes, or use WhatsApp."}
        {state === "invalid" && "Check your name, email and the description, then send again."}
        {(state === "idle" || state === "sending") && "Goes straight to my inbox. I reply within one working day."}
      </p>
    </form>
  );
}
