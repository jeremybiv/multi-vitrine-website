"use client";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Produit = { titre: string; texte: string; detail?: string; points?: string[]; photo?: string };

export function AltheaProducts({ produits }: { produits: Produit[] }) {
  const [choix, setChoix] = useState<Produit | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (choix && !ref.current?.open) ref.current?.showModal();
  }, [choix]);
  const fermer = () => ref.current?.close();
  return (
    <>
      <div className="products">
        {produits.map((p) => (
          <button type="button" className="card product lift" key={p.titre} onClick={() => setChoix(p)}>
            <span className="vis">{p.photo && <img src={p.photo} alt={p.titre} loading="lazy" />}</span>
            <span className="tx">
              <span className="titre">{p.titre}</span>
              <span className="desc">{p.texte}</span>
              <span className="more">En savoir plus →</span>
            </span>
          </button>
        ))}
      </div>
      <dialog ref={ref} className="modal" onClose={() => setChoix(null)} onClick={(e) => e.target === e.currentTarget && fermer()} aria-labelledby="al-modal-titre">
        {choix && (
          <div className="inner">
            <button type="button" className="close" onClick={fermer} aria-label="Fermer"><X size={16} /></button>
            <h3 id="al-modal-titre">{choix.titre}</h3>
            {choix.photo && <img src={choix.photo} alt={choix.titre} />}
            <p>{choix.detail ?? choix.texte}</p>
            {!!choix.points?.length && (
              <div className="points"><h4>Caractéristiques</h4><ul>{choix.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
            )}
            <a className="btn orange full" href="#contact" onClick={fermer}>Demander un devis</a>
          </div>
        )}
      </dialog>
    </>
  );
}
