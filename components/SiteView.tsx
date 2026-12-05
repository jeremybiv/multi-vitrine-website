import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif";
import AltheaSite from "./althea/AltheaSite";
import CineStory from "./CineStory";
import ContactForm from "./ContactForm";
import HeroStage from "./HeroStage";
import MobileNav from "./MobileNav";
import QuoteBar from "./QuoteBar";
import ScrollStory, { type Etape } from "./ScrollStory";
import { css } from "./site-css";
import type { SiteRecord } from "@/lib/db";
import { resolveTheme, resolveVariante, pexels } from "@/lib/themes";

export default function SiteView({ site }: { site: SiteRecord }) {
  if (site.content.modele === "althea") return <AltheaSite site={site} />;
  const c = site.content;
  const im = c.immersif;
  const t = resolveTheme(c.metier, c.theme.preset, c.theme.couleur);
  const v = resolveVariante(t.id, im.variante);
  const tel = c.telephone?.replace(/\s/g, "");
  // Cinéma : aucune image tierce ; sans photo du dossier, la scène est dessinée.
  const cinema = v === "cinema";
  const imgs = c.photos.length || cinema ? c.photos : t.photos.map((id, i) => pexels(id, i === 0 ? 1920 : 900));
  const autres = imgs.slice(1);
  const photo = (i: number) => (autres.length ? autres[i % autres.length] : undefined);
  const services = c.services.map((s) => s.titre);
  const etapes: Etape[] = (im.histoire.length ? im.histoire : c.services.slice(0, 3)).map((e: Etape, i) => ({ ...e, photo: e.photo ?? photo(i) }));
  const chapo = im.chapo ?? (c.description.length > 160 ? c.description.slice(0, c.description.lastIndexOf(" ", 160)) + "…" : c.description);

  const nav: [string, string][] = [[cinema ? "Étapes" : "Savoir-faire", "#histoire"], ["Prestations", "#services"]];
  if (c.equipe.length) nav.push(["Équipe", "#equipe"]);
  nav.push(["Contact", "#contact"]);

  const vars = { "--primary": t.primary, "--accent": t.accent } as React.CSSProperties;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: c.nom,
    description: c.accroche,
    areaServed: c.zone,
    telephone: c.telephone,
    email: c.email,
    openingHours: c.horaires,
    address: { "@type": "PostalAddress", streetAddress: c.adresse, addressLocality: c.ville, addressCountry: "FR" },
  };

  const entete = (
    <header className="nav">
      <a className="brand" href="#accueil"><b>{c.nom}</b> <small>{v === "crepuscule" ? c.ville : `${c.metier}, ${c.ville}`}</small></a>
      <nav className="links">{nav.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
      <div className="acts">
        {tel && <a className="tel" href={`tel:${tel}`}>{c.telephone}</a>}
        <a className="cta" href="#contact">Devis</a>
      </div>
      <MobileNav links={nav} />
    </header>
  );

  return (
    <div className={`sv v-${v}`} style={vars}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {site.demo && <div className="demo"><b>Démo non officielle</b>Aperçu de travail, non publié par {c.nom}.</div>}

      {cinema ? (
        <CineStory
          header={entete} titre={im.titre ?? c.accroche} chapo={chapo} surtitre={im.surtitre ?? c.metier}
          nom={c.nom} ville={c.ville} services={services} etapes={etapes} photos={c.photos}
          geste={c.theme?.preset === "maconnerie" ? "mur" : undefined}
          film={im.film ? { src: im.film, image: im.filmImage, mention: im.filmMention } : undefined}
        />
      ) : (
        <>
          <div className="hero" id="accueil">
            <HeroStage photo={imgs[0]} film={im.film} variante={v} />
            {!c.photos.length && imgs.length > 0 && <small className="illus">Photos d'illustration</small>}
            {entete}
            <div className="lead">
              <div className="breath"><i />{im.surtitre ?? c.metier}</div>
              <h1>{im.titre ?? c.accroche}</h1>
              <div className="under">
                <div className="note">
                  <p className="chapo">{chapo}</p>
                  <span className="adr">{c.adresse ?? `${c.metier} · ${c.ville}`}</span>
                </div>
                {v !== "crepuscule" && im.chiffres.length > 0 && (
                  <dl className="stats">{im.chiffres.map((x) => <div key={x.label}><dt>{x.valeur}</dt><dd>{x.label}</dd></div>)}</dl>
                )}
              </div>
            </div>
            <QuoteBar services={services} ville={c.ville} />
          </div>

          <section className="sec" id="histoire">
            <div className="wrap">
              <div className="head"><h2>{c.accroche}</h2><p>{c.description}</p></div>
              <ScrollStory etapes={etapes} />
              {v === "crepuscule" && im.chiffres.length > 0 && (
                <dl className="stats">{im.chiffres.map((x) => <div key={x.label}><dt>{x.valeur}</dt><dd>{x.label}</dd></div>)}</dl>
              )}
            </div>
          </section>
        </>
      )}

      <section className="sec alt" id="services">
        <div className="wrap">
          <div className="head"><h2>Nos prestations</h2>{cinema && <p>{c.description}</p>}</div>
          <div className="prods">
            {c.services.map((s, i) => (
              <article className="prod" key={s.titre}>
                {photo(i) && <img src={photo(i)} alt="" loading="lazy" />}
                <div><h3>{s.titre}</h3><p>{s.texte}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {c.equipe.length > 0 && (
        <section className="sec" id="equipe">
          <div className="wrap">
            <div className="head"><h2>L'équipe</h2></div>
            <div className="cards">
              {c.equipe.map((m) => <div className="card" key={m.nom}><h3>{m.nom}</h3><p>{m.role}</p>{m.texte && <p>{m.texte}</p>}</div>)}
            </div>
          </div>
        </section>
      )}

      {c.zone.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="head"><h2>Zone d'intervention</h2></div>
            <div className="chips">{c.zone.map((z) => <span key={z}>{z}</span>)}</div>
          </div>
        </section>
      )}

      {c.faq.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="head"><h2>Questions fréquentes</h2></div>
            {c.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.r}</p></details>)}
          </div>
        </section>
      )}

      <section className="sec alt" id="contact">
        <div className="wrap">
          <div className="head"><h2>Parlons de votre projet</h2></div>
          <div className="contact">
            <div className="infos">
              {c.adresse && <p><b>Adresse</b>{c.adresse}</p>}
              {c.telephone && <p><b>Téléphone</b><a href={`tel:${tel}`}>{c.telephone}</a></p>}
              {c.email && <p><b>Email</b><a href={`mailto:${c.email}`}>{c.email}</a></p>}
              {c.horaires && <p><b>Horaires</b>{c.horaires}</p>}
            </div>
            <ContactForm siteId={site.id} services={services} nom={c.nom} />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <p className="giant">{c.nom}</p>
          <div className="end">
            <span>© {new Date().getFullYear()} {c.nom} · {c.metier} à {c.ville}</span>
            <span>Mentions légales</span>
          </div>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
