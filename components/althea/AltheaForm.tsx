"use client";
import { useState } from "react";

export default function AltheaForm({ siteId, produits, nom }: { siteId: string; produits: string[]; nom: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteId, nom: f.get("nom"), email: f.get("email"), telephone: f.get("telephone"),
          message: `[${f.get("produit")}] ${f.get("message")}`,
          website: f.get("website"), // piège anti-spam : doit rester vide
        }),
      });
      setState(res.ok ? "ok" : "error");
      if (res.ok) form.reset();
    } catch {
      setState("error");
    }
  }
  return (
    <form className="card form" onSubmit={onSubmit}>
      <h3>Demande de devis</h3>
      <label>Nom complet *<input name="nom" required maxLength={120} placeholder="Votre nom" /></label>
      <div className="two">
        <label>Email *<input name="email" type="email" required maxLength={200} placeholder="votre@email.fr" /></label>
        <label>Téléphone<input name="telephone" type="tel" maxLength={40} placeholder="06 12 34 56 78" /></label>
      </div>
      <label>Type de produit *
        <select name="produit" required defaultValue="">
          <option value="" disabled>Sélectionnez un produit</option>
          {produits.map((p) => <option key={p}>{p}</option>)}
          <option>Autre</option>
        </select>
      </label>
      <label>Votre projet *<textarea name="message" required rows={4} maxLength={1800} placeholder="Décrivez votre projet..." /></label>
      <label className="consent"><input type="checkbox" required /><span>J&apos;accepte que mes données soient traitées conformément à la politique de confidentialité de {nom}. *</span></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
      <button type="submit" className="btn orange full" disabled={state === "sending"}>{state === "sending" ? "Envoi en cours..." : "Envoyer la demande"}</button>
      <p role="status" className={state === "error" ? "status ko" : "status"}>
        {state === "ok" && "Demande envoyée ! Nous vous recontacterons dans les plus brefs délais."}
        {state === "error" && "L'envoi n'a pas abouti. Merci de nous appeler directement."}
      </p>
    </form>
  );
}
