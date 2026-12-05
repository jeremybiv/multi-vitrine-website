import { ChevronDown } from "lucide-react";

export default function AltheaHero({ titre, sousTitre, photo, libelle }: { titre: string; sousTitre: string; photo?: string; libelle: string }) {
  return (
    <section id="accueil" className="hero">
      {photo && <div className="bg" style={{ backgroundImage: `url(${JSON.stringify(photo)})` }} />}
      <div className="veil" />
      <div className="in">
        <h1>{titre}</h1>
        <p>{sousTitre}</p>
        <div className="actions">
          <a className="btn orange lg" href="#contact">Demander un devis</a>
          <a className="btn outline lg" href="#produits">Découvrir nos {libelle.toLowerCase()}</a>
        </div>
      </div>
      <a className="down" href="#produits" aria-label="Voir la suite"><ChevronDown size={32} /></a>
    </section>
  );
}
