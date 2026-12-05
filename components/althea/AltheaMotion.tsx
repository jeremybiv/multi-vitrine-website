"use client";
import { useEffect } from "react";

const CIBLES = ".al .head, .al .product, .al .member, .al .info, .al .map, .al .form";

// Animations au scroll : barre de progression, parallaxe du hero, apparition des blocs.
export default function AltheaMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const racine = document.querySelector<HTMLElement>(".al");
    if (!racine) return;
    let raf = 0;
    let blocs: HTMLElement[] = [];
    const lire = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        racine.style.setProperty("--lu", (total > 0 ? window.scrollY / total : 0).toFixed(4));
        racine.style.setProperty("--sc", Math.min(1, window.scrollY / window.innerHeight).toFixed(4));
        // Un défilement rapide peut sauter un bloc sans que l'observateur le voie : il ne doit pas rester masqué.
        blocs.forEach((b) => { if (b.style.opacity && b.getBoundingClientRect().bottom < 0) b.style.opacity = ""; });
      });
    };
    window.addEventListener("scroll", lire, { passive: true });
    lire();

    // Seuls les blocs encore sous l'écran sont masqués : rien ne clignote à l'arrivée.
    blocs = [...document.querySelectorAll<HTMLElement>(CIBLES)].filter((b) => b.getBoundingClientRect().top > window.innerHeight);
    const io = new IntersectionObserver((es) => {
      es.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0).forEach((e, rang) => {
        const b = e.target as HTMLElement;
        io.unobserve(b);
        b.style.opacity = "";
        b.animate([{ opacity: 0, transform: "translateY(36px)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: rang * 110, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" });
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    blocs.forEach((b) => { b.style.opacity = "0"; io.observe(b); });

    return () => {
      window.removeEventListener("scroll", lire);
      cancelAnimationFrame(raf);
      io.disconnect();
      blocs.forEach((b) => { b.style.opacity = ""; });
    };
  }, []);
  return <div className="progres" aria-hidden="true" />;
}
