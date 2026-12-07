"use client";
import { useRef, useState } from "react";

export default function ApercuForm() {
  const started = useRef(Date.now());
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "barber",
          name: f.get("name"),
          salon: f.get("salon"),
          city: f.get("city"),
          contact: f.get("contact"),
          email: f.get("email"),
          website: f.get("website"),
          startedAt: started.current,
        }),
      });
      setState(res.ok ? "ok" : "err");
    } catch {
      setState("err");
    }
  }

  if (state === "ok")
    return <p className="bb-ok">Merci ! Je prépare votre aperçu et je vous l&apos;envoie sous 48 h.</p>;

  return (
    <form className="bb-f" onSubmit={submit}>
      <label>Votre prénom<input name="name" required autoComplete="given-name" /></label>
      <label>Nom du salon<input name="salon" required /></label>
      <label>Ville ou quartier<input name="city" required placeholder="Montreuil, Paris 18e…" /></label>
      <label>WhatsApp ou Instagram<input name="contact" required placeholder="06… ou @votresalon" /></label>
      <label>E-mail (facultatif)<input name="email" type="email" autoComplete="email" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="bb-hp" aria-hidden="true" />
      <button className="bb-btn" disabled={state === "sending"}>
        {state === "sending" ? "Envoi…" : "Recevoir mon aperçu"}
      </button>
      {state === "err" && (
        <p className="bb-errm">
          Ça n&apos;est pas passé. Écrivez-moi directement : <a href="mailto:aymen@ziouche.dev">aymen@ziouche.dev</a>
        </p>
      )}
    </form>
  );
}
