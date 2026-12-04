"use client";
import { useState } from "react";

// Barre flottante du hero (équivalent "disponibilités") : pré-remplit la demande de devis.
export default function QuoteBar({ services, ville }: { services: string[]; ville: string }) {
  const [v, setV] = useState({ prestation: services[0] ?? "", commune: ville, date: "" });
  function submit(e: React.FormEvent) {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("devis", { detail: v }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <form className="bar" onSubmit={submit}>
      <label className="wide">Prestation
        <select value={v.prestation} onChange={(e) => setV({ ...v, prestation: e.target.value })}>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Commune<input value={v.commune} maxLength={60} onChange={(e) => setV({ ...v, commune: e.target.value })} /></label>
      <label>Pour quand<input type="date" value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} /></label>
      <button type="submit">Demander un devis</button>
    </form>
  );
}
