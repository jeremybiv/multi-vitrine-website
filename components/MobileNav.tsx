"use client";
import { useState } from "react";

// Menu mobile : bouton burger + panneau déroulant (affiché sous 820 px, voir CSS de SiteView).
export default function MobileNav({ links }: { links: [string, string][] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="burger">
      <button
        type="button"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{ background: "transparent", border: 0, color: "#FBFBFB", fontSize: 30, lineHeight: 1, padding: 8, cursor: "pointer" }}
      >
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 70, background: "var(--primary)", zIndex: 10, padding: "8px 20px 20px", boxShadow: "0 12px 30px rgba(0,0,0,.25)" }}>
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} style={{ display: "block", color: "#FBFBFB", textDecoration: "none", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,.15)", fontWeight: 500 }}>{l}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} style={{ display: "block", marginTop: 16, textAlign: "center", background: "var(--accent)", color: "#fff", textDecoration: "none", padding: "14px", borderRadius: 6, fontWeight: 600 }}>Demander un devis</a>
        </div>
      )}
    </div>
  );
}
