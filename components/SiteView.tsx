import ContactForm from "./ContactForm";
import type { SiteRecord } from "@/lib/db";

const css = `
.sv *{box-sizing:border-box}
.sv .wrap{max-width:960px;margin:0 auto;padding:0 20px}
.sv .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.sv .card{border:1px solid #E8EAED;border-radius:10px;padding:18px;background:#fff}
.sv h2{font-size:26px;margin:0 0 16px}
.sv section{padding:36px 0}
.sv a.btn{display:inline-block;padding:14px 26px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:17px}
.sv details{border-bottom:1px solid #E8EAED;padding:12px 0}
.sv summary{cursor:pointer;font-weight:bold}
@media (max-width:600px){.sv h1{font-size:28px!important}}
`;

export default function SiteView({ site }: { site: SiteRecord }) {
  const c = site.content;
  const couleur = c.theme.couleur;
  const tel = c.telephone?.replace(/\s/g, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: c.nom,
    description: c.accroche,
    areaServed: c.zone,
    telephone: c.telephone,
    email: c.email,
    openingHours: c.horaires,
    address: { "@type": "PostalAddress", addressLocality: c.ville, addressCountry: "FR" },
  };
  return (
    <div className="sv" style={{ color: "#14211C", lineHeight: 1.6 }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {!site.demo ? null : (
        <div style={{ background: "#FEF7E0", color: "#8A5A00", textAlign: "center", padding: "8px 12px", fontSize: 13 }}>
          Aperçu de démonstration : ce site n'est pas public.
        </div>
      )}
      <header style={{ background: couleur, color: "#FFFFFF" }}>
        <div className="wrap" style={{ padding: "56px 20px" }}>
          <p style={{ margin: 0, opacity: 0.85, fontWeight: "bold" }}>{c.metier} · {c.ville}</p>
          <h1 style={{ margin: "8px 0 12px", fontSize: 40, lineHeight: 1.15 }}>{c.nom}</h1>
          <p style={{ margin: "0 0 24px", fontSize: 20, maxWidth: 640 }}>{c.accroche}</p>
          {tel && <a className="btn" href={`tel:${tel}`} style={{ background: "#FFFFFF", color: couleur }}>Appeler {c.telephone}</a>}
          {" "}
          <a className="btn" href="#contact" style={{ border: "2px solid #FFFFFF", color: "#FFFFFF" }}>Demander un devis</a>
        </div>
      </header>

      <main className="wrap">
        <section>
          <h2>Qui sommes-nous</h2>
          <p style={{ fontSize: 18, maxWidth: 720 }}>{c.description}</p>
        </section>

        <section>
          <h2>Nos services</h2>
          <div className="grid">
            {c.services.map((s) => (
              <div className="card" key={s.titre}>
                <h3 style={{ margin: "0 0 8px", color: couleur }}>{s.titre}</h3>
                <p style={{ margin: 0 }}>{s.texte}</p>
              </div>
            ))}
          </div>
        </section>

        {c.zone.length > 0 && (
          <section>
            <h2>Zone d'intervention</h2>
            <p style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: 0 }}>
              {c.zone.map((z) => (
                <span key={z} style={{ background: "#F1F3F4", padding: "6px 12px", borderRadius: 16 }}>{z}</span>
              ))}
            </p>
          </section>
        )}

        {c.faq.length > 0 && (
          <section>
            <h2>Questions fréquentes</h2>
            {c.faq.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p style={{ margin: "8px 0 0" }}>{f.r}</p></details>
            ))}
          </section>
        )}

        <section id="contact">
          <h2>Contact</h2>
          <div className="grid" style={{ alignItems: "start" }}>
            <div>
              {c.telephone && <p style={{ margin: "0 0 8px" }}>Téléphone : <a href={`tel:${tel}`} style={{ color: couleur }}>{c.telephone}</a></p>}
              {c.email && <p style={{ margin: "0 0 8px" }}>Email : <a href={`mailto:${c.email}`} style={{ color: couleur }}>{c.email}</a></p>}
              {c.horaires && <p style={{ margin: 0 }}>Horaires : {c.horaires}</p>}
            </div>
            <ContactForm siteId={site.id} couleur={couleur} />
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid #E8EAED", padding: "20px 0", fontSize: 13, color: "#5F6368" }}>
        <div className="wrap">{c.nom} · {c.ville}</div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
