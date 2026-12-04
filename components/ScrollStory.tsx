"use client";
import { useEffect, useRef, useState } from "react";

export type Etape = { titre: string; texte: string; photo?: string };

// Récit au scroll : le visuel reste fixe et change avec l'étape lue.
export default function ScrollStory({ etapes }: { etapes: Etape[] }) {
  const [actif, setActif] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActif(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, [etapes.length]);

  return (
    <div className="story">
      <div className="screen">
        {etapes.map((e, i) => (
          <div key={e.titre} className={`shot${i === actif ? " on" : ""}`}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {e.photo && <i style={{ backgroundImage: `url("${e.photo}")` }} />}
          </div>
        ))}
      </div>
      <ol>
        {etapes.map((e, i) => (
          <li key={e.titre} data-i={i} ref={(el) => { refs.current[i] = el; }} className={i === actif ? "on" : ""}>
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
