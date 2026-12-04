"use client";
import { useEffect, useRef, useState } from "react";

// Décor du hero : calques en profondeur (ciel, photo ou film, brume), parallaxe à la souris et au scroll.
export default function HeroStage({ photo, film, variante }: { photo?: string; film?: string; variante: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const set = (k: string, v: number) => el.style.setProperty(k, v.toFixed(3));
    const move = (e: PointerEvent) => {
      set("--mx", e.clientX / window.innerWidth - 0.5);
      set("--my", e.clientY / window.innerHeight - 0.5);
    };
    const scroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => set("--sc", Math.min(1, window.scrollY / window.innerHeight)));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    const start = Date.now();
    const timer = setInterval(() => setT(((Date.now() - start) / 1000) % 5), 200);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      clearInterval(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="stage" ref={ref} aria-hidden="true" data-fond-immersif={film ? "film" : photo ? "photo" : "decor"}>
        <div className="layer sky" />
        <svg className="layer far" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice">
          <path d="M0 420 170 270 260 330 420 160 520 290 640 210 770 340 930 90 1010 230 1060 150 1190 320 1310 240 1440 350V600H0Z" />
        </svg>
        <svg className="layer near" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice">
          <path d="M0 470 220 390 400 460 610 380 820 480 1060 400 1260 470 1440 410V600H0Z" />
        </svg>
        {film ? (
          <video className="layer media" src={film} poster={photo} autoPlay muted loop playsInline />
        ) : (
          photo && <div className="layer media kenburns" style={{ backgroundImage: `url("${photo}")` }} />
        )}
        {!film && !photo && (
          // Sans image : scène en profondeur dessinée aux couleurs du métier.
          <div className="layer relief">
            <div className="halo" />
            <div className="sol" />
          </div>
        )}
        <div className="layer mist m1" />
        <div className="layer mist m2" />
        {variante === "crepuscule" && <div className="layer snow" />}
        <div className="layer veil" />
      </div>
      {film && variante !== "panorama" && (
        <div className="timecode" aria-hidden="true">
          Film 0:0{Math.floor(t)} / 0:05<i><b style={{ width: `${(t / 5) * 100}%` }} /></i>
        </div>
      )}
    </>
  );
}
