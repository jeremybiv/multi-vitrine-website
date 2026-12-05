import { ChevronDown } from "lucide-react";

export default function AltheaHero({ titre, sousTitre, photo, libelle, cinema }: { titre: string; sousTitre: string; photo?: string; libelle: string; cinema?: boolean }) {
  return (
    <section id="accueil" className={cinema ? "hero cinema" : "hero"}>
      {photo && <div className="bg" style={{ backgroundImage: `url(${JSON.stringify(photo)})` }} />}
      <div className="veil" />
      {cinema && <div className="volets" aria-hidden="true"><i /><i /></div>}
      <div className="in">
        <h1>{titre}</h1>
        <p>{sousTitre}</p>
        <div className="actions">
          <a className="btn orange lg" href="#contact">Demander un devis</a>
          <a className="btn outline lg" href="#produits">Découvrir nos {libelle.toLowerCase()}</a>
        </div>
      </div>
      <a className="down" href={cinema ? "#savoir-faire" : "#produits"} aria-label="Voir la suite"><ChevronDown size={32} /></a>
    </section>
  );
}
