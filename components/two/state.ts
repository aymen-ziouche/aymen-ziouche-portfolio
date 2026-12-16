// One small state for every demo on the page. The reducer is the only way to change it, and it
// checks every value, because actions can also arrive from a paired phone.

export const questions = [
  { q: "Which star is closest to Earth?", a: ["Sirius", "The Sun", "The North Star", "Proxima Centauri"], ok: 1, votes: [6, 17, 5, 11] },
  { q: "The Space Station circles the Earth in…", a: ["90 minutes", "One day", "One week", "One month"], ok: 0, votes: [14, 16, 6, 3] },
  { q: "Which planet would float in a giant bathtub?", a: ["Earth", "Mars", "Saturn", "Mercury"], ok: 2, votes: [2, 8, 19, 10] },
];
export const barbers = ["Yanis", "Samir", "Bilal"];
export const services = [
  { name: "Haircut", eur: 20 },
  { name: "Beard", eur: 12 },
  { name: "Cut + beard", eur: 28 },
  { name: "Kids", eur: 15 },
];
export const steps = ["Received", "Diagnosing", "Repairing", "Ready"];

export const demos = ["lamma", "rekut", "wajed", "wergonic", "easya"] as const;
export type DemoId = (typeof demos)[number];
export type Active = DemoId | "hero" | "none";

export type State = {
  lamma: { q: number; pick: number };
  rekut: { who: number; svc: number[]; log: { who: number; eur: number }[] };
  wajed: { step: number };
  wergonic: { deg: number };
  easya: { pick: number };
};

export const initial: State = {
  lamma: { q: 0, pick: -1 },
  rekut: { who: -1, svc: [], log: [] },
  wajed: { step: 0 },
  wergonic: { deg: 24 },
  easya: { pick: -1 },
};

export type Action =
  | { d: "lamma"; t: "pick"; i: number }
  | { d: "lamma"; t: "next" }
  | { d: "rekut"; t: "who"; i: number }
  | { d: "rekut"; t: "svc"; i: number }
  | { d: "rekut"; t: "ok" }
  | { d: "rekut"; t: "clear" }
  | { d: "wajed"; t: "step"; i: number }
  | { d: "wergonic"; t: "deg"; i: number }
  | { d: "easya"; t: "pick"; i: number }
  | { d: "easya"; t: "clear" };

const within = (i: unknown, n: number): i is number => Number.isInteger(i) && (i as number) >= 0 && (i as number) < n;

export function reduce(s: State, a: Action): State {
  switch (`${a.d}.${a.t}`) {
    case "lamma.pick": {
      const i = (a as { i: number }).i;
      return s.lamma.pick >= 0 || !within(i, 4) ? s : { ...s, lamma: { ...s.lamma, pick: i } };
    }
    case "lamma.next":
      return { ...s, lamma: { q: (s.lamma.q + 1) % questions.length, pick: -1 } };
    case "rekut.who": {
      const i = (a as { i: number }).i;
      return within(i, barbers.length) ? { ...s, rekut: { ...s.rekut, who: i, svc: [] } } : s;
    }
    case "rekut.svc": {
      const i = (a as { i: number }).i;
      if (!within(i, services.length) || s.rekut.who < 0) return s;
      const on = s.rekut.svc.includes(i);
      return { ...s, rekut: { ...s.rekut, svc: on ? s.rekut.svc.filter((x) => x !== i) : [...s.rekut.svc, i] } };
    }
    case "rekut.ok": {
      const { who, svc, log } = s.rekut;
      if (who < 0 || !svc.length) return s;
      const eur = svc.reduce((t, i) => t + services[i].eur, 0);
      return { ...s, rekut: { who: -1, svc: [], log: [...log, { who, eur }].slice(-40) } };
    }
    case "rekut.clear":
      return { ...s, rekut: { ...s.rekut, who: -1, svc: [] } };
    case "wajed.step": {
      const i = (a as { i: number }).i;
      return within(i, steps.length) ? { ...s, wajed: { step: i } } : s;
    }
    case "wergonic.deg": {
      const i = Number((a as { i: number }).i);
      return Number.isFinite(i) ? { ...s, wergonic: { deg: Math.round(Math.min(140, Math.max(0, i))) } } : s;
    }
    case "easya.pick": {
      const i = (a as { i: number }).i;
      return within(i, 3) ? { ...s, easya: { pick: i } } : s;
    }
    case "easya.clear":
      return { ...s, easya: { pick: -1 } };
    default:
      return s;
  }
}

/** Actions the far screen should react to. Choosing a barber only changes the tablet itself. */
export const travels = (a: Action) => !(a.d === "rekut" && a.t !== "ok");
