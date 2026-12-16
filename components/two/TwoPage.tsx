"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Cable, { PULSE_MS, type CableHandle } from "./Cable";
import { demos, initial, reduce, travels, type Action, type Active, type DemoId, type State } from "./state";
import { fars, pads } from "./demos";
import { heroHits, more, sections, type Section } from "@/lib/two";
import { CV, EMAIL, GITHUB, LINKEDIN, WHATSAPP, jobs } from "@/lib/content";
import { sendContact, type SendResult } from "@/lib/sendContact";
import { track, trackOnce } from "@/lib/track";
import { connect, newRoom, relayUrl, type Wire } from "./peer";
import { Mark, Qr } from "./bits";
import "./two.css";

export default function TwoPage() {
  // "near" changes the instant you tap. "far" catches up when the pulse has crossed the cable.
  const [near, setNear] = useState<State>(initial);
  const [far, setFar] = useState<State>(initial);
  const [hit, setHit] = useState(-1);
  const [down, setDown] = useState(false);
  const [flood, setFlood] = useState(-1);
  const [active, setActive] = useState<Active>("hero");
  const [room, setRoom] = useState<string | null>(null);
  const [paired, setPaired] = useState(false);
  const [open, setOpen] = useState(false);
  const cables = useRef<Partial<Record<DemoId | "hero" | "contact", CableHandle | null>>>({});
  const nearRef = useRef(near);
  const peer = useRef<ReturnType<typeof connect>>(null);
  const presses = useRef(0);

  const act = useCallback((a: Action) => {
    const next = reduce(nearRef.current, a);
    if (next === nearRef.current) return;
    nearRef.current = next;
    setNear(next);
    trackOnce("demo-used", a.d);
    if (!travels(a)) return;
    if (a.d === "wergonic") return setFar((f) => ({ ...f, wergonic: next.wergonic })); // sensors stream, they don't send one tap
    cables.current[a.d]?.pulse();
    setTimeout(() => setFar((f) => ({ ...f, [a.d]: next[a.d] })), PULSE_MS - 40);
  }, []);

  const pressHere = useCallback(() => {
    const n = presses.current++;
    setDown(true);
    setTimeout(() => setDown(false), 140);
    cables.current.hero?.pulse();
    setTimeout(() => {
      setHit(n);
      setFlood(n);
    }, PULSE_MS - 40);
  }, []);

  // it presses itself once, so nobody has to guess that the headline works
  useEffect(() => {
    const t = setTimeout(() => presses.current === 0 && pressHere(), 1500);
    return () => clearTimeout(t);
  }, [pressHere]);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-active]");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.getAttribute("data-active") as Active)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  /* --- a visitor's own phone as the controller --- */
  const pair = useCallback(() => {
    trackOnce("phone-code-opened");
    setOpen((o) => !o);
    setRoom((r) => r ?? newRoom());
  }, []);
  useEffect(() => {
    if (!room) return;
    peer.current = connect(
      room,
      "screen",
      (m: Wire) => {
        if (m.t === "peer") {
          setPaired(m.on);
          if (m.on) {
            setOpen(false);
            trackOnce("phone-connected");
          }
        } else if (m.t === "key") pressHere();
        else if (m.t === "act" && m.a && (demos as readonly string[]).includes(m.a.d)) act(m.a);
      },
      (s) => s === "closed" && setPaired(false),
    );
    return () => peer.current?.close();
  }, [room, act, pressHere]);
  useEffect(() => {
    if (paired) peer.current?.send({ t: "state", near, active, hero: flood });
  }, [paired, near, active, flood]);

  const [canPair, setCanPair] = useState(false);
  useEffect(() => setCanPair(!!relayUrl() && matchMedia("(min-width: 900px) and (pointer: fine)").matches), []);

  const h = hit < 0 ? null : heroHits[hit % heroHits.length];
  return (
    <div className="two">
      <a className="skip" href="#lamma">
        Skip to the work
      </a>
      <header className="nav">
        <a href="#top" className="brand" aria-label="Aymen Ziouche, top of page">
          <Mark /> Aymen Ziouche
        </a>
        <nav aria-label="Sections">
          <a href="#lamma">Work</a>
          <a href="#teams">For teams</a>
          <a href="#contact" className="nav-cta">
            Contact
          </a>
        </nav>
      </header>

      <main>
        <section id="top" className={`hero ${h ? `is-${h.id}` : ""}`} data-active="hero" aria-labelledby="h1">
          <Flood n={flood} />
          <div className="stage">
            <p className="big">
              <span className="ln">
                Tap{" "}
                <button
                  className={`key${down ? " down" : ""}`}
                  data-plug="a"
                  onClick={() => {
                    trackOnce("headline-pressed");
                    pressHere();
                  }}
                >
                  here
                </button>
              </span>
              <span className="ln">
                It happens{" "}
                <span className="there" data-plug="b">
                  <span key={hit}>{h ? h.word : "there"}</span>
                </span>
              </span>
            </p>
            <Cable ref={(c) => { cables.current.hero = c; }} slack={1.05} />
          </div>
          <div className="hero-b">
            <div>
              <h1 id="h1" className="lead">
                I&apos;m Aymen Ziouche, a mobile and web developer in Annaba, Algeria. I build apps where one person taps a
                screen and somebody else&apos;s changes.
              </h1>
              <p className="cap" aria-live="polite">
                {h ? h.line : "Go on, press it."}
              </p>
            </div>
            <div className="hero-c">
              <a className="btn" href="#teams">
                Hire me
              </a>
              <a className="btn line" href="#contact">
                Start a project
              </a>
              {canPair && (
                <button className="btn line" onClick={pair} aria-expanded={open}>
                  {paired ? "Your phone is connected" : "Use your own phone"}
                </button>
              )}
            </div>
          </div>
        </section>

        {sections.map((s) => (
          <Demo key={s.id} s={s} near={near} far={far} act={act} paired={paired} cable={(c) => { cables.current[s.id] = c; }} />
        ))}

        <section className="more" data-active="none" aria-labelledby="more-h">
          <h2 id="more-h">Also by me.</h2>
          <More />
        </section>

        <section id="teams" className="teams" data-active="none" aria-labelledby="teams-h">
          <div className="teams-l">
            <h2 id="teams-h">Put me on your team.</h2>
            <p className="lead">
              Senior mobile engineer, Flutter first, at home on the web and the backend. I&apos;ve owned apps from the first
              commit to the store.
            </p>
            <dl>
              <div>
                <dt>Where</dt>
                <dd>Annaba, Algeria. Remote, UTC+1</dd>
              </div>
              <div>
                <dt>Looking for</dt>
                <dd>Full-time, contract or freelance</dd>
              </div>
              <div>
                <dt>I speak</dt>
                <dd>English, Arabic, French</dd>
              </div>
              <div>
                <dt>I use</dt>
                <dd>Flutter, Dart, Swift for widgets, Bluetooth LE, Firebase, TypeScript, Next.js, SvelteKit, Postgres</dd>
              </div>
            </dl>
            <div className="hero-c">
              <a className="btn" href={CV} target="_blank" rel="noopener">
                Read my CV
              </a>
              <a className="btn line" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a className="btn line" href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
          <ol className="jobs">
            {jobs.map((j) => (
              <li key={j.org}>
                <b>{j.org}</b>
                <span>{j.title}</span>
                <time>{j.when}</time>
                <p>{j.note}</p>
              </li>
            ))}
          </ol>
        </section>

        <Contact cable={(c) => { cables.current.contact = c; }} pulse={() => cables.current.contact?.pulse()} />
      </main>

      <footer className="foot">
        <span>© 2026 Aymen Ziouche, Annaba</span>
        <span>The demos on this page are small rebuilds with made-up data. The real products are one click away.</span>
        <nav aria-label="More pages">
          <a href="/blog">Blog</a>
          <a href="/freelance-developer-annaba">Freelance developer in Annaba</a>
          <a href="/hire-flutter-developer">Hire a Flutter developer</a>
          <a href="/fr" hrefLang="fr" lang="fr">
            Français
          </a>
          <a href="/ar" hrefLang="ar" lang="ar">
            العربية
          </a>
          <a href="/v2">This site as a phone</a>
        </nav>
      </footer>

      {open && !paired && room && <PairBox room={room} close={() => setOpen(false)} />}
    </div>
  );
}

/** A circle of the next colour opens from the word "there" until it fills the opening. */
function Flood({ n }: { n: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (n < 0) return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const t = document.querySelector(".there")!.getBoundingClientRect();
    const x = t.left - r.left + t.width / 2;
    const y = t.top - r.top + t.height / 2;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const drop = document.createElement("i");
    drop.className = `bg-${heroHits[n % heroHits.length].id}`;
    el.append(drop);
    const R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
    const a = drop.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], {
      duration: still ? 1 : 620,
      easing: "cubic-bezier(.3,.7,.2,1)",
      fill: "forwards",
    });
    a.onfinish = () => {
      while (el.firstChild && el.firstChild !== drop) el.firstChild.remove();
    };
  }, [n]);
  return <div ref={ref} className="flood" aria-hidden="true" />;
}

function Demo({ s, near, far, act, paired, cable }: { s: Section; near: State; far: State; act: (a: Action) => void; paired: boolean; cable: (c: CableHandle | null) => void }) {
  const Pad = pads[s.id];
  const Far = fars[s.id];
  const stage = useRef<HTMLDivElement>(null);
  // on a phone, a tap never changes something you can't see
  const showBoth = () => {
    const r = stage.current!.getBoundingClientRect();
    if (innerWidth < 900 && r.height <= innerHeight && (r.top < 0 || r.bottom > innerHeight)) {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      stage.current!.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
    }
  };
  return (
    <section id={s.id} className={`demo bg-${s.id}`} data-active={s.id} aria-labelledby={`${s.id}-h`}>
      <div className="d-head">
        <h2 id={`${s.id}-h`}>
          <span>{s.tap}</span> <span>{s.then}</span>
        </h2>
        <div className="d-copy">
          <h3>{s.name}</h3>
          <p className="d-role">{s.role}</p>
          <p>{s.about}</p>
          <a className="btn" href={s.link.href} target="_blank" rel="noopener noreferrer">
            {s.link.label}
          </a>
          {s.more && (
            <a className="d-more" href={s.more}>
              How I built it
            </a>
          )}
        </div>
      </div>
      <div ref={stage} className={`stage near-${s.near} far-${s.far}`}>
        <figure className="side-a" onClick={showBoth}>
          <div className={`dev ${s.near}`} data-plug={s.near === "bare" ? undefined : "a"}>
            <Pad s={near} act={act} />
          </div>
          <figcaption>{paired ? "On your phone, and here" : s.nearIs}</figcaption>
        </figure>
        <figure className="side-b">
          <div className={`dev ${s.far}`} data-plug="b">
            <Far s={far} />
          </div>
          <figcaption>{s.farIs}</figcaption>
        </figure>
        <Cable ref={cable} />
      </div>
    </section>
  );
}

function More() {
  const [on, setOn] = useState(0);
  return (
    <div className="m-wrap">
      <ul>
        {more.map((m, i) => (
          <li key={m.name} className={i === on ? "on" : ""} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <a href={m.href} target="_blank" rel="noopener noreferrer">
              <b>{m.name}</b>
              <span>{m.what}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/two/shots/${m.shot}.webp`} alt={`${m.name} home page`} width={1280} height={800} loading="lazy" />
            </a>
          </li>
        ))}
      </ul>
      <div className="m-view" aria-hidden="true">
        {more.map((m, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={m.name} className={i === on ? "on" : ""} src={`/two/shots/${m.shot}.webp`} alt="" width={1280} height={800} loading="lazy" />
        ))}
      </div>
    </div>
  );
}

function PairBox({ room, close }: { room: string; close: () => void }) {
  const url = useMemo(() => `${process.env.NEXT_PUBLIC_LAN_ORIGIN || window.location.origin}/p#${room}`, [room]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [close]);
  return (
    <div className="pair" role="dialog" aria-label="Use your own phone" tabIndex={-1} ref={ref}>
      <Qr text={url} />
      <div>
        <b>Scan it with your phone.</b>
        <p>Your phone becomes the left side of every demo on this page. Nothing to install.</p>
        <button className="btn line" onClick={close}>
          Close
        </button>
      </div>
    </div>
  );
}

function Contact({ cable, pulse }: { cable: (c: CableHandle | null) => void; pulse: () => void }) {
  const [kind, setKind] = useState<"role" | "project">("project");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [about, setAbout] = useState("");
  const [state, setState] = useState<"idle" | "sending" | SendResult>("idle");
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);
  const sent = state === "sent";
  const title = kind === "role" ? `Role for you from ${name || "…"}` : `New project from ${name || "…"}`;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = String(new FormData(e.currentTarget).get("website") ?? "");
    setState("sending");
    const base = { kind, name, email, website, startedAt: started.current };
    const r = await sendContact(kind === "role" ? { ...base, role: about } : { ...base, type: "From the portfolio", about });
    track("contact-" + r, kind);
    if (r === "unconfigured") window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${about}\n\n${name}, ${email}`)}`;
    if (r === "sent") {
      if (innerWidth < 900) document.querySelector(".contact .send")?.scrollIntoView({ block: "start", behavior: "smooth" });
      pulse();
      setTimeout(() => setState("sent"), PULSE_MS - 40);
    } else setState(r);
  };

  return (
    <section id="contact" className="contact" data-active="none" aria-labelledby="contact-h">
      <h2 id="contact-h">
        <span>You press send.</span> <span>My phone rings.</span>
      </h2>
      <div className="stage">
        <form className="side-a c-form" onSubmit={submit} onFocus={() => trackOnce("contact-started")}>
          <fieldset>
            <legend className="vh">What is it about?</legend>
            {(
              [
                ["project", "I need something built"],
                ["role", "I'm hiring"],
              ] as const
            ).map(([v, l]) => (
              <label key={v}>
                <input type="radio" name="kind" checked={kind === v} onChange={() => setKind(v)} />
                <span>{l}</span>
              </label>
            ))}
          </fieldset>
          <label>
            {kind === "role" ? "The role, and the company" : "What should it do, and for whom?"}
            <textarea required rows={4} maxLength={3000} value={about} onChange={(e) => setAbout(e.target.value)} />
          </label>
          <div className="c-two">
            <label>
              Your name
              <input required maxLength={120} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              Your email
              <input required type="email" maxLength={200} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
          </div>
          <label className="hp" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <button className="key send" data-plug="a" disabled={state === "sending" || sent}>
            {state === "sending" ? "Sending" : sent ? "Sent" : "Send"}
          </button>
          <p className="c-note" role="status">
            {sent && "It's on my phone and in my inbox. I reply within a working day."}
            {state === "failed" && `That didn't go through. Write to ${EMAIL} and I'll get it.`}
            {state === "busy" && "Too many messages from here. Try again in ten minutes, or use WhatsApp."}
            {state === "invalid" && "Check your name, your email and the message, then send again."}
            {state === "unconfigured" && "Your email app should be open with the message in it."}
          </p>
          <p className="c-alt">
            Or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, or <a href={WHATSAPP}>WhatsApp me</a>.
          </p>
        </form>
        <figure className="side-b">
          <div className={`dev phone mine${sent ? " ring" : ""}`} data-plug="b">
            <div className="f-mine">
              <Clock />
              <div className={`n-card${sent ? " on" : ""}`}>
                <small>
                  <Mark /> ziouche.dev <span>{sent ? "now" : "not sent yet"}</span>
                </small>
                <b>{title}</b>
                <p>{about || "Your message shows up here."}</p>
              </div>
            </div>
          </div>
          <figcaption>My phone</figcaption>
        </figure>
        <Cable ref={cable} />
      </div>
    </section>
  );
}

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Algiers", hour: "2-digit", minute: "2-digit" }).format(new Date()));
    f();
    const i = setInterval(f, 10000);
    return () => clearInterval(i);
  }, []);
  return (
    <p className="n-time">
      {t || " "}
      <small>in Annaba right now</small>
    </p>
  );
}
