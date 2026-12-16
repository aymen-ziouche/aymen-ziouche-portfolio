"use client";
import { useEffect, useRef, useState } from "react";
import { barbers, questions, reduce, services, steps, type Action, type DemoId, type State } from "./state";

type Near = { s: State; act: (a: Action) => void };
type Far = { s: State };

/* ------------------------------------------------------------------ Lamma */
function LammaPad({ s, act }: Near) {
  const { q, pick } = s.lamma;
  return (
    <div className="p-lamma">
      {pick < 0 ? (
        <>
          <p className="p-ask">{questions[q].q}</p>
          <div className="l-grid">
            {questions[q].a.map((a, i) => (
              <button key={a} className={`l-a c${i}`} onClick={() => act({ d: "lamma", t: "pick", i })}>
                {a}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="p-ask big">Locked in. Look up at the big screen.</p>
          <button className="p-btn" onClick={() => act({ d: "lamma", t: "next" })}>
            Next question
          </button>
        </>
      )}
    </div>
  );
}
function LammaScreen({ s }: Far) {
  const { q, pick } = s.lamma;
  const Q = questions[q];
  const votes = Q.votes.map((v, i) => v + (i === pick ? 1 : 0));
  const total = votes.reduce((a, b) => a + b, 0);
  const done = pick >= 0;
  return (
    <div className="f-lamma">
      <p className="l-q">{Q.q}</p>
      <div className={`l-bars${done ? " done" : ""}`}>
        {Q.a.map((a, i) => (
          <div key={a} className={`l-row c${i}${done && i !== Q.ok ? " dim" : ""}`}>
            <i style={{ width: done ? `${Math.max(9, (votes[i] / Math.max(...votes)) * 100)}%` : "100%" }} />
            <span>{a}</span>
            <b>{done ? `${Math.round((votes[i] / total) * 100)}%` : ""}</b>
          </div>
        ))}
      </div>
      <p className="l-foot" role="status">
        {!done ? "39 of 40 answered. Waiting for one phone…" : pick === Q.ok ? "You got it. +1000, and you take first place." : `It was ${Q.a[Q.ok]}. No points this time.`}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ Rekut */
const seed = [96, 72, 40];
function RekutPad({ s, act }: Near) {
  const { who, svc } = s.rekut;
  const sum = svc.reduce((t, i) => t + services[i].eur, 0);
  return (
    <div className="p-rekut">
      {who < 0 ? (
        <>
          <p className="r-h">Who cut?</p>
          <div className="r-who">
            {barbers.map((b, i) => (
              <button key={b} onClick={() => act({ d: "rekut", t: "who", i })}>
                <span className="r-face">{b[0]}</span>
                {b}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="r-h">
            {barbers[who]}, what did you do?
            <button className="r-back" onClick={() => act({ d: "rekut", t: "clear" })}>
              Back
            </button>
          </p>
          <div className="r-svc">
            {services.map((v, i) => (
              <button key={v.name} aria-pressed={svc.includes(i)} onClick={() => act({ d: "rekut", t: "svc", i })}>
                {v.name}
                <b>{v.eur} €</b>
              </button>
            ))}
          </div>
          <button className="r-ok" disabled={!sum} onClick={() => act({ d: "rekut", t: "ok" })}>
            {sum ? `Confirm ${sum} €` : "Pick a service"}
          </button>
        </>
      )}
    </div>
  );
}
function Count({ n }: { n: number }) {
  const [v, setV] = useState(n);
  const cur = useRef(n);
  useEffect(() => {
    if (cur.current === n) return;
    const from = cur.current;
    cur.current = n;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(n);
    const t0 = performance.now();
    let raf = requestAnimationFrame(function f(t) {
      const k = Math.min(1, (t - t0) / 600);
      setV(Math.round(from + (n - from) * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(f);
    });
    return () => cancelAnimationFrame(raf);
  }, [n]);
  return <>{v}</>;
}
function RekutBook({ s }: Far) {
  const tot = seed.map((b, i) => b + s.rekut.log.filter((l) => l.who === i).reduce((t, l) => t + l.eur, 0));
  const day = tot.reduce((a, b) => a + b, 0);
  const last = s.rekut.log[s.rekut.log.length - 1];
  return (
    <div className="f-rekut">
      <p className="r-h">Today</p>
      <div className="r-top">
        <div className="r-total">
          <small>Takings</small>
          <b>
            <Count n={day} /> €
          </b>
        </div>
        <div>
          <small>Cuts</small>
          <b>
            <Count n={11 + s.rekut.log.length} />
          </b>
        </div>
      </div>
      <ul>
        {barbers.map((b, i) => (
          <li key={b} className={last?.who === i ? "hit" : ""}>
            <span>{b}</span>
            <i>
              <em style={{ width: `${Math.min(100, (tot[i] / Math.max(160, ...tot)) * 100)}%` }} />
            </i>
            <b>
              <Count n={tot[i]} /> €
            </b>
            <small>
              keeps <Count n={Math.round(tot[i] / 2)} /> €
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ Wajed */
const track = [
  ["We have your phone", "You'll get a message as soon as we know what's wrong."],
  ["We're looking at it", "The technician is checking the screen and the battery."],
  ["Repair in progress", "The new screen is going on now."],
  ["Your phone is ready", "You can come and collect it. Bring your code."],
];
function WajedPad({ s, act }: Near) {
  return (
    <div className="p-wajed">
      <div className="w-tk">
        <b className="w-tag">1071</b>
        <span>
          <strong>Karim B.</strong>
          Samsung A54, cracked screen
        </span>
      </div>
      <div className="w-steps">
        {steps.map((x, i) => (
          <button key={x} aria-pressed={s.wajed.step === i} onClick={() => act({ d: "wajed", t: "step", i })}>
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
function WajedTrack({ s }: Far) {
  const n = s.wajed.step;
  return (
    <div className="f-wajed">
      <p className="w-shop">Phone Fix Annaba</p>
      <div className={`w-card${n === 3 ? " ready" : ""}`} role="status" key={n}>
        <small>Hello Karim</small>
        <b>{track[n][0]}</b>
        <p>{track[n][1]}</p>
        <div className="w-bar">
          {steps.map((x, i) => (
            <i key={x} className={i <= n ? "on" : ""} />
          ))}
        </div>
      </div>
      <dl>
        <div>
          <dt>Total</dt>
          <dd>8,500 DA</dd>
        </div>
        <div>
          <dt>Already paid</dt>
          <dd>2,000 DA</dd>
        </div>
        <div>
          <dt>Left to pay</dt>
          <dd>6,500 DA</dd>
        </div>
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ Wergonic */
function ArmPad({ s, act, tilt }: Near & { tilt?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef(false);
  const [live, setLive] = useState<"off" | "on" | "no">("off");
  const deg = s.wergonic.deg;
  const point = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    const k = 320 / r.width;
    const x = (e.clientX - r.left) * k - 138;
    const y = (e.clientY - r.top) * k - 118;
    act({ d: "wergonic", t: "deg", i: (Math.atan2(x, y) * 180) / Math.PI });
  };
  const startTilt = async () => {
    const D = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
    try {
      if (!D || (D.requestPermission && (await D.requestPermission()) !== "granted")) return setLive("no");
    } catch {
      return setLive("no");
    }
    setLive("on");
  };
  const actRef = useRef(act);
  actRef.current = act;
  useEffect(() => {
    if (live !== "on") return;
    let last = 0;
    let got = false;
    const on = (e: DeviceOrientationEvent) => {
      if (e.beta === null || Date.now() - last < 60) return;
      got = true;
      last = Date.now();
      // phone hanging by the leg = 0°, flat = 90°, pointing up = higher
      actRef.current({ d: "wergonic", t: "deg", i: Math.max(0, 90 + e.beta) });
    };
    addEventListener("deviceorientation", on);
    const t = setTimeout(() => !got && setLive("no"), 1500);
    return () => {
      clearTimeout(t);
      removeEventListener("deviceorientation", on);
    };
  }, [live]);
  return (
    <div className="p-arm">
      <svg
        ref={svg}
        viewBox="0 0 320 330"
        onPointerDown={(e) => {
          drag.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          point(e);
        }}
        onPointerMove={(e) => drag.current && point(e)}
        onPointerUp={() => (drag.current = false)}
        onPointerCancel={() => (drag.current = false)}
        aria-hidden="true"
      >
        <circle cx="130" cy="48" r="32" className="a-body" />
        <path d="M98 108q0-18 20-18h24q20 0 20 18v132q0 10-10 10h-44q-10 0-10-10z" className="a-body" />
        <path d="M114 240v90M146 240v90" className="a-leg" />
        <path d={`M138 118L${138 + 150 * Math.sin((60 * Math.PI) / 180)} ${118 + 150 * Math.cos((60 * Math.PI) / 180)}`} className="a-limit" />
        <g transform={`rotate(${-deg} 138 118)`}>
          <path d="M138 118v128" className="a-arm" />
          <rect x="119" y="160" width="38" height="26" rx="6" className="a-sensor" data-plug="a" />
          <circle cx="138" cy="262" r="17" className="a-hand" />
        </g>
      </svg>
      <label className="a-range">
        <span className="vh">Arm angle</span>
        <input type="range" min={0} max={140} value={deg} onChange={(e) => act({ d: "wergonic", t: "deg", i: +e.target.value })} />
      </label>
      {tilt && live !== "on" && (
        <button className="p-btn" onClick={startTilt}>
          {live === "no" ? "No motion sensor here. Drag the arm." : "Use this phone as the sensor"}
        </button>
      )}
      {live === "on" && <p className="p-note">Hold the phone along your arm and raise it.</p>}
    </div>
  );
}
function ArmScreen({ s }: Far) {
  const deg = s.wergonic.deg;
  const level = deg > 60 ? 2 : deg > 30 ? 1 : 0;
  const [bars, setBars] = useState<number[]>(() => Array(22).fill(24));
  const [over, setOver] = useState(0);
  const d = useRef(deg);
  d.current = deg;
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let t: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting)
        t = setInterval(() => {
          setBars((b) => [...b.slice(1), d.current]);
          if (d.current > 60) setOver((o) => o + 0.2);
        }, 200);
    });
    io.observe(box.current!);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);
  return (
    <div className="f-arm" ref={box}>
      <p className="a-title">Work session</p>
      <div className={`a-tile l${level}`}>
        <b>{deg}°</b>
        <span>Left arm</span>
      </div>
      <div className="a-hist" aria-hidden="true">
        {bars.map((v, i) => (
          <i key={i} className={v > 60 ? "l2" : v > 30 ? "l1" : "l0"} style={{ height: `${8 + (v / 140) * 92}%` }} />
        ))}
      </div>
      <p className="a-over">
        Above 60° for <b>{over.toFixed(1)} s</b>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ EasyA */
const quiz = ["Code that runs on a blockchain", "A PDF you sign online", "A type of wallet"];
function EasyPad({ s, act }: Near) {
  const { pick } = s.easya;
  return (
    <div className="p-easy">
      <i className="e-prog" aria-hidden="true">
        <em style={{ width: pick === 0 ? "100%" : "80%" }} />
      </i>
      <p className="p-ask">{pick === 0 ? "Lesson finished." : "A smart contract is…"}</p>
      {pick === 0 ? (
        <button className="p-btn" onClick={() => act({ d: "easya", t: "clear" })}>
          Do it again
        </button>
      ) : (
        quiz.map((a, i) => (
          <button key={a} className={`e-a${pick === i ? " bad" : ""}`} onClick={() => act({ d: "easya", t: "pick", i })}>
            {a}
          </button>
        ))
      )}
      {pick > 0 && <p className="p-note">Not quite. Try another.</p>}
    </div>
  );
}
function EasyHome({ s }: Far) {
  const done = s.easya.pick === 0;
  return (
    <div className="f-easy">
      <p className="e-time">9:41</p>
      <div className={`e-w${done ? " on" : ""}`} role="status">
        <b>{done ? 7 : 6}</b>
        <span>day streak</span>
        <div>
          {["M", "T", "W", "T", "F", "S", "S"].map((x, i) => (
            <i key={i} className={i < 6 || done ? "on" : ""}>
              {x}
            </i>
          ))}
        </div>
      </div>
      <div className="e-apps" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ registry */
export const pads: Record<DemoId, (p: Near & { tilt?: boolean }) => JSX.Element> = {
  lamma: LammaPad,
  rekut: RekutPad,
  wajed: WajedPad,
  wergonic: ArmPad,
  easya: EasyPad,
};
export const fars: Record<DemoId, (p: Far) => JSX.Element> = {
  lamma: LammaScreen,
  rekut: RekutBook,
  wajed: WajedTrack,
  wergonic: ArmScreen,
  easya: EasyHome,
};
export { reduce };
