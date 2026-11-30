"use client";

import { useEffect, useRef, useState } from "react";
import { CV, EMAIL, WHATSAPP } from "@/lib/content";
import { sendContact } from "@/lib/sendContact";

type Msg = { from: "me" | "you"; text: string };
type Step =
  | { ask: string; kind: "chips"; key: string; options: string[] }
  | { ask: string; kind: "text"; key: string; placeholder: string; type?: string; long?: boolean };

const start: Step = {
  ask: "Are you hiring, or do you have something to build?",
  kind: "chips",
  key: "path",
  options: ["I'm hiring", "I have a project"],
};

const flows: Record<string, Step[]> = {
  "I'm hiring": [
    { ask: "Nice. What's the role, and the company?", kind: "text", key: "role", placeholder: "Senior Flutter engineer at …", long: true },
    { ask: "What's your name?", kind: "text", key: "name", placeholder: "Your name" },
    { ask: "And an email I can reply to?", kind: "text", key: "email", placeholder: "you@company.com", type: "email" },
  ],
  "I have a project": [
    { ask: "What do you want to build?", kind: "chips", key: "type", options: ["A website", "A mobile app", "A web app", "Not sure yet"] },
    { ask: "Tell me about it. Who will use it, and what should it help them do?", kind: "text", key: "about", placeholder: "Our customers book a table in a minute…", long: true },
    { ask: "Rough budget?", kind: "chips", key: "budget", options: ["Under $1,500", "$1,500 to $5,000", "$5,000 to $15,000", "$15,000+", "Monthly plan", "Not sure"] },
    { ask: "What's your name?", kind: "text", key: "name", placeholder: "Your name" },
    { ask: "And an email I can reply to?", kind: "text", key: "email", placeholder: "you@business.com", type: "email" },
  ],
};

export default function MessagesPage() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [step, setStep] = useState<Step | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [queue, setQueue] = useState<Step[]>([]);
  const [done, setDone] = useState(false);
  const [draft, setDraft] = useState("");
  const list = useRef<HTMLOListElement>(null);
  const input = useRef<HTMLTextAreaElement & HTMLInputElement>(null);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));

  // Aymen "types" each line, then hands control back to the visitor
  const say = (texts: string[], then: () => void) => {
    let i = 0;
    const next = () => {
      if (i >= texts.length) return then();
      const text = texts[i++];
      setTyping(true);
      later(() => {
        setTyping(false);
        setMsgs((m) => [...m, { from: "me", text }]);
        later(next, 250);
      }, 650);
    };
    next();
  };

  useEffect(() => {
    say(["Hey, I'm Aymen 👋", start.ask], () => setStep(start));
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.length = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    list.current?.lastElementChild?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing, step]);

  useEffect(() => {
    if (step?.kind === "text") input.current?.focus({ preventScroll: true });
  }, [step]);

  const answer = (value: string) => {
    if (!step) return;
    const v = value.trim();
    if (!v) return;
    if (step.kind === "text" && step.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) {
      setMsgs((m) => [...m, { from: "you", text: v }]);
      setStep(null);
      say(["That email doesn't look right. Could you check it?"], () => setStep(step));
      setDraft("");
      return;
    }
    const nextAnswers = { ...answers, [step.key]: v };
    setAnswers(nextAnswers);
    setMsgs((m) => [...m, { from: "you", text: v }]);
    setDraft("");
    const rest = step.key === "path" ? flows[v] : queue;
    const [nxt, ...later] = rest;
    setStep(null);
    setQueue(later);
    if (nxt) {
      say([nxt.ask], () => setStep(nxt));
    } else {
      say([`Thanks ${nextAnswers.name?.split(" ")[0] ?? ""}! Tap send and it goes straight to my inbox. I reply within one working day.`], () =>
        setDone(true),
      );
    }
  };

  const [sending, setSending] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const opened = useRef(Date.now());

  const send = async () => {
    setSending("sending");
    const hiring = answers.path === "I'm hiring";
    const result = await sendContact({
      kind: hiring ? "role" : "project",
      name: answers.name ?? "",
      email: answers.email ?? "",
      role: answers.role,
      type: answers.type,
      about: answers.about,
      budget: answers.budget,
      startedAt: opened.current,
    });
    if (result === "sent") {
      setSending("sent");
      setMsgs((m) => [...m, { from: "you", text: "Sent ✓" }]);
      say(["Got it, it's in my inbox. Talk soon!"], () => {});
    } else {
      setSending("failed");
    }
  };

  return (
    <div className="chat">
      <header className="chat-head">
        <span className="chat-avatar" aria-hidden="true">
          AZ
        </span>
        <b>Aymen</b>
        <small>Replies within a day</small>
      </header>

      <ol className="chat-list" ref={list} aria-live="polite">
        {msgs.map((m, i) => (
          <li key={i} className={`bubble ${m.from}${msgs[i + 1]?.from === m.from ? " cont" : ""}`}>
            {m.text}
          </li>
        ))}
        {typing && (
          <li className="bubble me typing" aria-label="Aymen is typing">
            <i />
            <i />
            <i />
          </li>
        )}
        {step?.kind === "chips" && (
          <li className="chips">
            {step.options.map((o) => (
              <button key={o} onClick={() => answer(o)}>
                {o}
              </button>
            ))}
          </li>
        )}
        {done && (
          <li className="chat-done">
            {sending !== "sent" && (
              <button className="send" onClick={send} disabled={sending === "sending"}>
                {sending === "sending" ? "Sending…" : "Send to my inbox"}
              </button>
            )}
            {sending === "failed" && (
              <p className="chat-err">
                It didn&apos;t go through. Email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> instead.
              </p>
            )}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Or message me on WhatsApp
            </a>
            {answers.path === "I'm hiring" && (
              <a href={CV} target="_blank" rel="noopener">
                Download my CV
              </a>
            )}
          </li>
        )}
      </ol>

      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          answer(draft);
        }}
      >
        {step?.kind === "text" && step.long ? (
          <textarea
            ref={input}
            rows={2}
            value={draft}
            placeholder={step.placeholder}
            aria-label={step.ask}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                answer(draft);
              }
            }}
          />
        ) : (
          <input
            ref={input}
            type={step?.kind === "text" ? step.type ?? "text" : "text"}
            value={draft}
            disabled={step?.kind !== "text"}
            placeholder={step?.kind === "text" ? step.placeholder : done ? "All set" : "Pick an answer above"}
            aria-label={step?.ask ?? "Message"}
            autoComplete={step?.kind === "text" && step.key === "email" ? "email" : step?.kind === "text" && step.key === "name" ? "name" : "off"}
            onChange={(e) => setDraft(e.target.value)}
          />
        )}
        <button type="submit" disabled={step?.kind !== "text" || !draft.trim()} aria-label="Send">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </form>
    </div>
  );
}
