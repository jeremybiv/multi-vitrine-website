"use client";
import { useEffect, useRef, useState } from "react";
import QuoteBar from "./QuoteBar";
import type { Etape } from "./ScrollStory";

type Props = {
  header: React.ReactNode;
  titre: string;
  chapo: string;
  surtitre: string;
  nom: string;
  ville: string;
  services: string[];
  etapes: Etape[];
  photos: string[]; // photos du dossier uniquement ; vide = décor dessiné
  geste?: "mur"; // intro de 4 s sur la première photo, propre au métier
  film?: { src: string; image?: string; mention?: string }; // boucle vidéo du premier écran
};

const RANGS = 9, BRIQUES = 5;

// Le mur se monte de bas en haut : chaque brique découvre un morceau de la photo (CSS seul, 4 s, une fois).
function Mur({ cache }: { cache: boolean }) {
  return (
    <div className={`mur${cache ? " cache" : ""}`}>
      {Array.from({ length: RANGS }, (_, r) => (
        <div key={r} className="rang">
          {Array.from({ length: BRIQUES }, (_, c) => (
            <i key={c} style={{ animationDelay: `${((RANGS - 1 - r) * 0.34 + c * 0.07).toFixed(2)}s` }} />
          ))}
        </div>
      ))}
      <b />
    </div>
  );
}

// Variante « cinéma » : une scène fixe, la caméra avance avec le scroll, 5 chapitres en HTML réel par-dessus.
export default function CineStory({ header, titre, chapo, surtitre, nom, ville, services, etapes, photos, geste, film }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [actif, setActif] = useState(0);
  const [joue, setJoue] = useState(false);
  // La vidéo n'est demandée que si le visiteur accepte les animations et n'économise pas ses données.
  useEffect(() => {
    const eco = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (film && !eco && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setJoue(true);
  }, [film]);
  const corps = etapes.slice(0, 3);
  const n = corps.length + 2;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, cur = 0, cible = 0;
    const lire = () => {
      const r = el.getBoundingClientRect();
      cible = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      setActif(Math.round(cible * (n - 1)));
    };
    // La boucle s'arrête dès que la caméra est posée.
    const image = () => {
      cur += (cible - cur) * 0.08;
      if (Math.abs(cible - cur) < 0.0005) cur = cible;
      el.style.setProperty("--p", cur.toFixed(4));
      raf = cur === cible ? 0 : requestAnimationFrame(image);
    };
    const reveil = () => {
      lire();
      if (!raf && !document.hidden) raf = requestAnimationFrame(image);
    };
    const visibilite = () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else reveil();
    };
    window.addEventListener("scroll", reveil, { passive: true });
    window.addEventListener("resize", reveil, { passive: true });
    document.addEventListener("visibilitychange", visibilite);
    reveil();
    return () => {
      window.removeEventListener("scroll", reveil);
      window.removeEventListener("resize", reveil);
      document.removeEventListener("visibilitychange", visibilite);
      cancelAnimationFrame(raf);
    };
  }, [n]);

  const plan = (i: number) => {
    const src = i === 0 && film?.image ? film.image : photos[i % photos.length];
    return photos.length ? { backgroundImage: `url("${src}")` } : undefined;
  };
  const fixe = (i: number) => (
    <div className={`still g${i}`} style={plan(i)} aria-hidden="true">
      {!photos.length && (
        <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice">
          <path fill="#38466a" d="M0 360 140 250 250 300 390 170 520 300 660 220 790 320 960 130 1090 270 1210 210 1320 300 1440 240V600H0Z" />
          <path fill="#1d2942" d="M0 430 200 340 330 410 520 300 700 430 900 350 1080 440 1270 360 1440 420V600H0Z" />
          <path fill="#0b101c" d="M0 520 240 440 470 520 720 600 980 490 1200 440 1440 500V600H0Z" />
        </svg>
      )}
    </div>
  );

  return (
    <section className={photos.length ? "cine avec" : "cine"} id="accueil" ref={ref}>
      <div className="cstage" aria-hidden="true" data-fond-immersif={photos.length ? (film ? "film" : "photo") : "decor"}>
        {Array.from({ length: n }, (_, i) => <div key={i} className={`ciel g${i}${i <= actif ? " on" : ""}`} />)}
        {photos.length ? (
          <div className="film">
            {Array.from({ length: n }, (_, i) => <div key={i} className={`vue${i <= actif ? " on" : ""}`} style={plan(i)} />)}
            {film && joue && <video className={`boucle${actif ? " cache" : ""}`} src={film.src} poster={film.image} autoPlay muted loop playsInline preload="auto" />}
            {geste === "mur" && !film && <Mur cache={actif > 0} />}
          </div>
        ) : (
          <>
            <div className="astre" />
            <svg className="crete c1" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice"><path d="M0 360 140 250 250 300 390 170 520 300 660 220 790 320 960 130 1090 270 1210 210 1320 300 1440 240V600H0Z" /></svg>
            <svg className="crete c2" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice"><path d="M0 430 200 340 330 410 520 300 700 430 900 350 1080 440 1270 360 1440 420V600H0Z" /></svg>
            <svg className="crete c3" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice"><path d="M0 520 240 440 470 520 720 600 980 490 1200 440 1440 500V600H0Z" /></svg>
          </>
        )}
        <div className="voile" />
        <ol className="marques">{Array.from({ length: n }, (_, i) => <li key={i} className={i === actif ? "on" : ""} />)}</ol>
      </div>

      <div className="chapitres">
        <div className="chap ouverture">
          {header}
          {fixe(0)}
          <div className="texte">
            <span className="kicker">{surtitre}</span>
            <h1>{titre}</h1>
            <p>{chapo}</p>
            <a className="btn" href="#contact">Demander un devis</a>
            <span className="suite" aria-hidden="true">Faites défiler</span>
            {film?.mention && <small className="mentionfilm">{film.mention}</small>}
          </div>
        </div>
        {corps.map((e, i) => (
          <div className="chap" key={e.titre} id={i === 0 ? "histoire" : undefined}>
            {fixe(i + 1)}
            <div className="texte">
              <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
              <h2>{e.titre}</h2>
              <p>{e.texte}</p>
            </div>
          </div>
        ))}
        <div className="chap final">
          {fixe(n - 1)}
          <div className="texte">
            <span className="kicker">{ville}</span>
            <h2>Parlons de votre projet</h2>
            <p>Votre demande pour {nom} commence ici.</p>
          </div>
          <QuoteBar services={services} ville={ville} />
        </div>
      </div>
    </section>
  );
}
