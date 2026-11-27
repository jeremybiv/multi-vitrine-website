"use client";
import { useState } from "react";

export default function ContactForm({ siteId, couleur }: { siteId: string; couleur: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteId,
        nom: f.get("nom"),
        email: f.get("email"),
        telephone: f.get("telephone"),
        message: f.get("message"),
        website: f.get("website"), // piège anti-spam : doit rester vide
      }),
    });
    setState(res.ok ? "ok" : "error");
    if (res.ok) e.currentTarget.reset();
  }

  const field = { width: "100%", padding: 10, border: "1px solid #DADCE0", borderRadius: 6, fontSize: 16, boxSizing: "border-box" as const, fontFamily: "inherit" };
  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
      <input name="nom" placeholder="Votre nom" required maxLength={120} style={field} />
      <input name="email" type="email" placeholder="Email" maxLength={200} style={field} />
      <input name="telephone" type="tel" placeholder="Téléphone" maxLength={40} style={field} />
      <textarea name="message" placeholder="Votre demande" required rows={4} maxLength={2000} style={field} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <button type="submit" disabled={state === "sending"} style={{ background: couleur, color: "#FFFFFF", border: 0, padding: "12px 24px", borderRadius: 6, fontSize: 16, fontWeight: "bold", cursor: "pointer" }}>
        {state === "sending" ? "Envoi..." : "Demander un devis"}
      </button>
      {state === "ok" && <p style={{ margin: 0, color: "#0B8043" }}>Merci, votre demande a bien été envoyée.</p>}
      {state === "error" && <p style={{ margin: 0, color: "#B3261E" }}>Une erreur est survenue, merci d'appeler directement.</p>}
    </form>
  );
}
