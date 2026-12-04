"use client";
import { useEffect, useRef, useState } from "react";

export default function ContactForm({ siteId, services, nom }: { siteId: string; services: string[]; nom: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const ref = useRef<HTMLFormElement>(null);

  // Reprend les choix faits dans la barre du hero.
  useEffect(() => {
    const fill = (e: Event) => {
      const d = (e as CustomEvent<{ prestation: string; commune: string; date: string }>).detail;
      const f = ref.current;
      if (!f) return;
      (f.elements.namedItem("prestation") as HTMLSelectElement).value = d.prestation;
      const m = f.elements.namedItem("message") as HTMLTextAreaElement;
      if (!m.value) m.value = `Projet à ${d.commune}${d.date ? `, souhaité pour le ${d.date.split("-").reverse().join("/")}` : ""}. `;
    };
    window.addEventListener("devis", fill);
    return () => window.removeEventListener("devis", fill);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const f = new FormData(form);
    const prestation = String(f.get("prestation") || "");
    const message = String(f.get("message") || "");
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteId,
        nom: f.get("nom"),
        email: f.get("email"),
        telephone: f.get("telephone"),
        message: (prestation ? `[${prestation}] ` : "") + message,
        website: f.get("website"), // piège anti-spam : doit rester vide
      }),
    });
    setState(res.ok ? "ok" : "error");
    if (res.ok) form.reset();
  }

  return (
    <form ref={ref} onSubmit={onSubmit} className="form">
      <h3>Demande de devis</h3>
      <label>Nom complet *<input name="nom" placeholder="Votre nom" required maxLength={120} /></label>
      <div className="row2">
        <label>Email<input name="email" type="email" placeholder="votre@email.fr" maxLength={200} /></label>
        <label>Téléphone<input name="telephone" type="tel" placeholder="06 00 00 00 00" maxLength={40} /></label>
      </div>
      <label>Type de prestation
        <select name="prestation" defaultValue="">
          <option value="">Sélectionnez</option>
          {services.map((s) => <option key={s} value={s}>{s}</option>)}
          <option value="Autre">Autre</option>
        </select>
      </label>
      <label>Votre projet *<textarea name="message" placeholder="Décrivez votre besoin" required rows={4} maxLength={1800} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <p className="rgpd">En envoyant ce formulaire, vous acceptez que vos données soient utilisées par {nom} pour répondre à votre demande.</p>
      <button type="submit" disabled={state === "sending"} className="btn primary">
        {state === "sending" ? "Envoi..." : "Envoyer la demande"}
      </button>
      {state === "ok" && <p className="ok">Merci, votre demande a bien été envoyée.</p>}
      {state === "error" && <p className="ko">Une erreur est survenue, merci d'appeler directement.</p>}
    </form>
  );
}
