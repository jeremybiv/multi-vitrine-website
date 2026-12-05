"use client";
import { useEffect, useRef, useState } from "react";

type Plan = { titre: string; texte: string; detail?: string; points?: string[]; photo?: string };

// Séquence cinématique : une scène fixe, un chapitre par produit, la caméra avance avec le scroll.
// Sans JavaScript ou avec « mouvement réduit », les chapitres restent empilés et lisibles.
export default function AltheaCine({ plans, libelle }: { plans: Plan[]; libelle: string }) {
  const ref = useRef<HTMLElement>(null);
  const [anime, setAnime] = useState(false);
  const [actif, setActif] = useState(0);
  const n = plans.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const maj = () => setAnime(!mq.matches);
    maj();
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !anime) return;
    let raf = 0, cur = 0, cible = 0;
    const image = () => {
      cur += (cible - cur) * 0.12;
      if (Math.abs(cible - cur) < 0.0005) cur = cible;
      el.style.setProperty("--p", cur.toFixed(4));
      raf = cur === cible ? 0 : requestAnimationFrame(image);
    };
    const lire = () => {
      const r = el.getBoundingClientRect();
      cible = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      setActif(Math.min(n - 1, Math.floor(cible * n)));
      if (!raf) raf = requestAnimationFrame(image);
    };
    window.addEventListener("scroll", lire, { passive: true });
    window.addEventListener("resize", lire, { passive: true });
    lire();
    return () => {
      window.removeEventListener("scroll", lire);
      window.removeEventListener("resize", lire);
      cancelAnimationFrame(raf);
    };
  }, [anime, n]);

  // Le numéro cliqué amène au milieu du chapitre.
  const aller = (i: number) => {
    const el = ref.current!;
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + ((i + 0.5) / n) * (el.offsetHeight - window.innerHeight) });
  };

  return (
    <section id="savoir-faire" className={anime ? "cine live" : "cine"} ref={ref} style={{ "--n": n } as React.CSSProperties} aria-label={`Nos ${libelle} en détail`}>
      <div className="scene">
        {plans.map((p, i) => {
          const etat = !anime ? "" : i === actif ? " on" : i < actif ? " passe" : "";
          return (
            <article className={`plan${etat}`} key={p.titre} inert={anime && i !== actif} style={{ "--i": i } as React.CSSProperties}>
              {p.photo && <div className="ambiance" aria-hidden="true" style={{ backgroundImage: `url(${JSON.stringify(p.photo)})` }} />}
              <div className="cadre">{p.photo && <img src={p.photo} alt={p.titre} loading="lazy" />}</div>
              <div className="recit">
                <span className="num">{String(i + 1).padStart(2, "0")} <i>/ {String(n).padStart(2, "0")}</i></span>
                <h2>{p.titre}</h2>
                <p>{p.detail ?? p.texte}</p>
                {!!p.points?.length && <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
                <a className="btn orange lg" href="#contact">Demander un devis</a>
              </div>
            </article>
          );
        })}
        {anime && (
          <div className="rail">
            {plans.map((p, i) => <button type="button" key={p.titre} className={i === actif ? "on" : ""} onClick={() => aller(i)} aria-label={p.titre} aria-current={i === actif} />)}
          </div>
        )}
      </div>
    </section>
  );
}
