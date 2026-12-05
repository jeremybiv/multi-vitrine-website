import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/open-sans/400.css";
import "@fontsource/open-sans/500.css";
import "@fontsource/open-sans/600.css";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import AltheaCine from "./AltheaCine";
import AltheaForm from "./AltheaForm";
import AltheaHeader from "./AltheaHeader";
import { AltheaProducts } from "./AltheaProducts";
import AltheaHero from "./AltheaHero";
import AltheaMotion from "./AltheaMotion";
import { css } from "./althea-css";
import { Facebook, Instagram, Linkedin } from "./reseaux";
import type { SiteRecord } from "@/lib/db";

// Gabarit "althea" : copie de la maquette Lovable (projet "Althea Vision", version bleu et orange),
// alimentée par le JSON du site. Aucun texte ni photo d'entreprise n'est écrit ici.
const initiales = (s: string) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

export default function AltheaSite({ site }: { site: SiteRecord }) {
  const c = site.content;
  const v = c.vitrine;
  const marque = v.marque ?? c.nom;
  const sous = v.sousMarque ?? c.metier;
  const libelle = v.libelle ?? "Produits";
  const tel = c.telephone?.replace(/\s/g, "");
  // immersif.variante "cinema" ajoute au gabarit la séquence cinématique et les animations au scroll.
  const cinema = c.immersif.variante === "cinema";
  const produits = c.services.map((s, i) => ({ ...s, photo: c.photos[i + 1] }));
  const nav: [string, string][] = [["Accueil", "#accueil"], [libelle, "#produits"]];
  if (c.equipe.length) nav.push(["Équipe", "#equipe"]);
  nav.push(["Contact", "#contact"]);
  const infos = [
    { Icone: MapPin, titre: "Adresse", texte: c.adresse },
    { Icone: Mail, titre: "Email", texte: c.email, href: c.email && `mailto:${c.email}` },
    { Icone: Phone, titre: "Téléphone", texte: c.telephone, href: tel && `tel:${tel}` },
    { Icone: Clock, titre: "Horaires", texte: c.horaires },
  ].filter((i) => i.texte);
  const reseaux = ([["Facebook", Facebook, v.reseaux.facebook], ["Instagram", Instagram, v.reseaux.instagram], ["LinkedIn", Linkedin, v.reseaux.linkedin]] as const).filter((r) => r[2]);
  const q = c.adresse && encodeURIComponent(c.adresse);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "LocalBusiness", name: c.nom, description: c.accroche, areaServed: c.zone,
    telephone: c.telephone, email: c.email, openingHours: c.horaires,
    address: { "@type": "PostalAddress", streetAddress: c.adresse, addressLocality: c.ville, addressCountry: "FR" },
  };

  return (
    <div className="al">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <AltheaHeader marque={marque} sous={sous} nav={nav} espacePro={v.espacePro} />
      <main>
        <AltheaHero titre={c.accroche} sousTitre={v.sousTitre ?? c.metier} photo={c.photos[0]} libelle={libelle} cinema={cinema} />
        {cinema && <AltheaCine plans={produits} libelle={libelle} />}

        <section id="produits" className="pad muted">
          <div className="box">
            <div className="head"><h2>Nos {libelle}</h2><p>{v.introServices ?? "Nos solutions sur mesure, pour particuliers et professionnels."}</p></div>
            <AltheaProducts produits={produits} />
          </div>
        </section>

        {c.equipe.length > 0 && (
          <section id="equipe" className="pad white">
            <div className="box">
              <div className="head"><h2>Notre Équipe</h2><p>{v.introEquipe ?? "Une équipe d'artisans qualifiés, à votre écoute."}</p></div>
              <div className="team">
                {c.equipe.map((m) => (
                  <div className="card member lift" key={m.nom}>
                    <div className="avatar">{initiales(m.nom)}</div>
                    <h3>{m.nom}</h3>
                    <p className="role">{m.role}</p>
                    {m.texte && <p className="small">{m.texte}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="contact" className="pad muted">
          <div className="box">
            <div className="head"><h2>Contactez-nous</h2><p>{v.introContact ?? "Demandez votre devis gratuit."}</p></div>
            <div className="contact">
              <div className="left">
                <div className="infos">
                  {infos.map(({ Icone, titre, texte, href }) => (
                    <div className="card info" key={titre}>
                      <div className="ico"><Icone size={24} /></div>
                      <div><h4>{titre}</h4><p className="small">{href ? <a href={href}>{texte}</a> : texte}</p></div>
                    </div>
                  ))}
                </div>
                {q && (
                  <div className="card map">
                    <iframe src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`Localisation ${c.nom}`} />
                    <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer"><span>Voir sur Google Maps</span></a>
                  </div>
                )}
              </div>
              <AltheaForm siteId={site.id} produits={c.services.map((s) => s.titre)} nom={c.nom} />
            </div>
          </div>
        </section>
      </main>

      {cinema && <AltheaMotion />}

      <footer>
        <div className="box pad">
          <div className="cols">
            <div>
              <div className="flogo"><b>{marque}</b><span>{sous}</span></div>
              <p className="about">{v.pied ?? c.description}</p>
              {reseaux.length > 0 && <div className="social">{reseaux.map(([n, I, h]) => <a key={n} href={h} target="_blank" rel="noopener noreferrer" aria-label={n}><I size={18} /></a>)}</div>}
            </div>
            <div><h4>Navigation</h4><ul>{nav.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul></div>
            <div><h4>Nos {libelle}</h4><ul>{c.services.map((s) => <li key={s.titre}><a href="#produits">{s.titre}</a></li>)}</ul></div>
            <div>
              <h4>Contact</h4>
              <ul className="coord">
                {c.adresse && <li><MapPin size={18} /><span>{c.adresse}</span></li>}
                {c.email && <li><Mail size={18} /><a href={`mailto:${c.email}`}>{c.email}</a></li>}
                {c.telephone && <li><Phone size={18} /><a href={`tel:${tel}`}>{c.telephone}</a></li>}
              </ul>
            </div>
          </div>
          <div className="bar">
            <p>© {new Date().getFullYear()} {marque} {sous}. Tous droits réservés.</p>
            <div><span>Mentions légales</span><span>Politique de confidentialité</span></div>
          </div>
        </div>
      </footer>
      {site.demo && <div className="demo"><b>Démo non officielle</b> Aperçu de travail, non publié.</div>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
