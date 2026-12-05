"use client";
import { Menu, User, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function AltheaHeader({ marque, sous, nav, espacePro }: { marque: string; sous: string; nav: [string, string][]; espacePro?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 50);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={scrolled ? "top scrolled" : "top"}>
      <div className="box">
        <nav>
          <a href="#accueil" className="logo"><b>{marque}</b><span>{sous}</span></a>
          <div className="desk">
            {nav.map(([l, h]) => <a key={h} className="link" href={h}>{l}</a>)}
            {espacePro && <a className="btn ghost sm" href={espacePro} target="_blank" rel="noopener noreferrer"><User size={16} />Espace Pro</a>}
            <a className="btn orange" href="#contact">Demander un devis</a>
          </div>
          <button type="button" className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={24} /> : <Menu size={24} />}</button>
        </nav>
        {open && (
          <div className="drawer">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
            <a className="btn orange" href="#contact" onClick={() => setOpen(false)}>Demander un devis</a>
          </div>
        )}
      </div>
    </header>
  );
}
