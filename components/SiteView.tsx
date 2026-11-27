import ContactForm from "./ContactForm";
import type { SiteRecord } from "@/lib/db";
import MobileNav from "./MobileNav";
import { resolveTheme, pexels } from "@/lib/themes";

const initiales = (s: string) =>
  s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

const css = `
.sv{color:#212022;line-height:1.6;font-family:var(--body)}
.sv *{box-sizing:border-box}
.sv h1,.sv h2,.sv h3{font-family:var(--heading);margin:0}
.sv .wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.sv .demo{background:#FEF7E0;color:#8A5A00;text-align:center;padding:8px 12px;font-size:13px}
.sv .btn{display:inline-flex;align-items:center;justify-content:center;padding:14px 28px;border-radius:6px;text-decoration:none;font-family:var(--heading);font-weight:600;font-size:17px;border:2px solid transparent;cursor:pointer;transition:all .2s}
.sv .btn.light{background:#F7F7F7;color:var(--primary)}
.sv .btn.light:hover{background:#fff}
.sv .btn.ghost{border-color:#FBFBFB;color:#FBFBFB;background:transparent}
.sv .btn.ghost:hover{background:rgba(255,255,255,.12)}
.sv .btn.primary{background:var(--primary);color:#fff;width:100%}
.sv .btn.primary:hover{background:var(--accent)}
.sv .btn.small{padding:9px 16px;font-size:14px;background:var(--accent);color:#fff}
/* header transparent par-dessus le hero */
.sv header.top{position:absolute;top:0;left:0;right:0;z-index:5}
.sv header.top .wrap{display:flex;align-items:center;justify-content:space-between;height:80px}
.sv .logo{color:#FBFBFB;text-decoration:none;display:flex;flex-direction:column;line-height:1.1}
.sv .logo b{font-family:var(--heading);font-size:22px;letter-spacing:1px;text-transform:uppercase}
.sv .logo span{font-size:12px;opacity:.85;letter-spacing:2px;text-transform:uppercase}
.sv nav.menu{display:flex;gap:28px;align-items:center}
.sv nav.menu a.l{color:#FBFBFB;text-decoration:none;font-weight:500}
.sv nav.menu a.l:hover{color:var(--accentSoft)}
/* hero plein écran avec voile de couleur */
.sv .hero{position:relative;min-height:88vh;display:flex;align-items:center;justify-content:center;text-align:center;color:#FBFBFB;overflow:hidden;
 background:linear-gradient(180deg,color-mix(in srgb,var(--primary) 78%,#000) 0%,var(--primary) 55%,color-mix(in srgb,var(--primary) 70%,#000) 100%)}
.sv .hero:before{content:"";position:absolute;inset:0;opacity:.14;
 background-image:repeating-linear-gradient(45deg,#fff 0 2px,transparent 2px 26px)}
.sv .hero .bg{position:absolute;inset:0;background-size:cover;background-position:center}
.sv .hero .veil{position:absolute;inset:0;background:linear-gradient(180deg,color-mix(in srgb,var(--primary) 72%,transparent),color-mix(in srgb,var(--primary) 62%,transparent) 50%,color-mix(in srgb,var(--primary) 82%,transparent))}
.sv .hero.photo:before{display:none}
.sv .hero .in{position:relative;max-width:880px;padding:110px 20px 70px}
.sv .hero .kicker{display:inline-block;font-size:13px;letter-spacing:3px;text-transform:uppercase;opacity:.9;margin-bottom:18px;border-bottom:2px solid var(--accent);padding-bottom:6px}
.sv .hero h1{font-size:clamp(32px,5.5vw,60px);font-weight:700;line-height:1.12;letter-spacing:-1px;margin-bottom:22px}
.sv .hero p{font-size:clamp(18px,2.2vw,24px);opacity:.92;max-width:680px;margin:0 auto 32px}
.sv .hero .cta{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.sv section.sec{padding:84px 0}
.sv section.alt{background:var(--soft)}
.sv .head{text-align:center;margin-bottom:48px}
.sv .head h2{font-size:clamp(26px,3.5vw,36px);color:var(--primary);margin-bottom:12px;font-weight:700;letter-spacing:-.5px}
.sv .head p{font-size:18px;color:#6b6a6d;max-width:680px;margin:0 auto}
.sv .grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:28px}
.sv .grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:28px;max-width:1000px;margin:0 auto}
.sv .card{background:#fff;border-radius:8px;box-shadow:0 2px 15px rgba(0,0,0,.07);overflow:hidden;transition:transform .25s,box-shadow .25s}
.sv .card:hover{transform:translateY(-4px);box-shadow:0 10px 30px rgba(0,0,0,.12)}
.sv .card .vis{position:relative;overflow:hidden;aspect-ratio:4/3;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.95);font-family:var(--heading);font-weight:700;font-size:64px;
 background:linear-gradient(135deg,var(--primary),var(--accent))}
.sv .card .vis img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}
.sv .card:hover .vis img{transform:scale(1.08)}
.sv .card .tx{padding:24px}
.sv .burger{display:none}
.sv .card h3{font-size:20px;color:var(--primary);margin-bottom:8px;font-weight:700}
.sv .card p{margin:0;color:#6b6a6d;font-size:15px}
.sv .team .card{text-align:center;padding:32px;box-shadow:0 2px 15px rgba(0,0,0,.07)}
.sv .avatar{width:96px;height:96px;border-radius:50%;margin:0 auto 20px;display:flex;align-items:center;justify-content:center;color:#fff;font-family:var(--heading);font-weight:700;font-size:26px;background:linear-gradient(135deg,var(--primary),var(--accent))}
.sv .team .role{color:var(--accent);font-weight:600;margin:0 0 12px}
.sv .chips{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.sv .chips span{background:#fff;padding:8px 16px;border-radius:999px;box-shadow:0 1px 6px rgba(0,0,0,.08)}
.sv details{border-bottom:1px solid #E5E5E7;padding:14px 0;max-width:780px;margin:0 auto}
.sv summary{cursor:pointer;font-weight:600;font-family:var(--heading)}
.sv .contact{display:grid;grid-template-columns:1fr 1.2fr;gap:40px;align-items:start}
.sv .infos .it{display:flex;gap:14px;margin-bottom:22px}
.sv .infos .ic{flex:none;width:42px;height:42px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px}
.sv .infos b{display:block;font-family:var(--heading)}
.sv .infos a{color:var(--accent);text-decoration:none}
.sv .form{background:#fff;border-radius:8px;box-shadow:0 2px 15px rgba(0,0,0,.07);padding:28px;display:grid;gap:16px}
.sv .form h3{font-size:22px;color:var(--primary)}
.sv .form label{display:grid;gap:6px;font-size:14px;font-weight:500}
.sv .form input,.sv .form select,.sv .form textarea{width:100%;padding:10px 12px;border:1px solid #E5E5E7;border-radius:6px;font-size:16px;font-family:inherit;background:#fff}
.sv .form input:focus,.sv .form select:focus,.sv .form textarea:focus{outline:2px solid var(--accent);outline-offset:1px}
.sv .row2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sv .rgpd{margin:0;font-size:12px;color:#6b6a6d}
.sv .ok{color:#0B8043;margin:0}.sv .ko{color:#B3261E;margin:0}
.sv footer{background:var(--primary);color:#FBFBFB;padding:56px 0 24px}
.sv footer .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:32px;margin-bottom:32px}
.sv footer h4{font-family:var(--heading);margin:0 0 14px;font-size:16px}
.sv footer p,.sv footer li{font-size:14px;opacity:.85;margin:0 0 8px}
.sv footer ul{list-style:none;padding:0;margin:0}
.sv footer a{color:inherit;text-decoration:none}
.sv footer a:hover{color:var(--accentSoft)}
.sv footer .bar{border-top:1px solid rgba(255,255,255,.18);padding-top:20px;font-size:13px;opacity:.75;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
@media (max-width:820px){
 .sv nav.menu{display:none}
 .sv .burger{display:block}
 .sv .contact{grid-template-columns:1fr}
 .sv .row2{grid-template-columns:1fr}
 .sv section.sec{padding:56px 0}
}
`;

export default function SiteView({ site }: { site: SiteRecord }) {
  const c = site.content;
  const t = resolveTheme(c.metier, c.theme.preset, c.theme.couleur);
  const tel = c.telephone?.replace(/\s/g, "");
  const vars = {
    "--primary": t.primary,
    "--accent": t.accent,
    "--accentSoft": `color-mix(in srgb, ${t.accent} 55%, #fff)`,
    "--soft": t.soft,
    "--heading": t.heading,
    "--body": t.body,
  } as React.CSSProperties;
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
  const imgs = c.photos.length ? c.photos : t.photos.map((id, i) => pexels(id, i === 0 ? 1600 : 800));
  const nav: [string, string][] = [["Accueil", "#accueil"], ["Services", "#services"]];
  if (c.equipe.length) nav.push(["Équipe", "#equipe"]);
  nav.push(["Contact", "#contact"]);

  return (
    <div className="sv" style={vars}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {site.demo && <div className="demo">Aperçu de démonstration : ce site n'est pas public.</div>}

      <div className={`hero${imgs[0] ? " photo" : ""}`} id="accueil">
        {imgs[0] && <><div className="bg" style={{ backgroundImage: `url(${imgs[0]})` }} /><div className="veil" /></>}
        <header className="top">
          <div className="wrap">
            <a className="logo" href="#accueil"><b>{c.nom}</b><span>{c.metier}</span></a>
            <nav className="menu">
              {nav.map(([l, h]) => <a key={h} className="l" href={h}>{l}</a>)}
              <a className="btn small" href="#contact">Demander un devis</a>
            </nav>
            <MobileNav links={nav} />
          </div>
        </header>
        <div className="in">
          <span className="kicker">{c.metier} · {c.ville}{c.anciennete ? ` · ${c.anciennete}` : ""}</span>
          <h1>{c.accroche}</h1>
          <p>{c.description.length > 160 ? c.description.slice(0, c.description.lastIndexOf(" ", 160)) + "…" : c.description}</p>
          <div className="cta">
            <a className="btn light" href="#contact">Demander un devis</a>
            {tel ? <a className="btn ghost" href={`tel:${tel}`}>Appeler {c.telephone}</a> : <a className="btn ghost" href="#services">Découvrir nos services</a>}
          </div>
        </div>
      </div>

      <section className="sec alt" id="services">
        <div className="wrap">
          <div className="head">
            <h2>Nos services</h2>
            <p>{c.description}</p>
          </div>
          <div className="grid4">
            {c.services.map((s, i) => {
              const cardImgs = imgs.length > 1 ? imgs.slice(1) : [];
              const img = cardImgs.length ? cardImgs[i % cardImgs.length] : undefined;
              return (
              <div className="card" key={s.titre}>
                <div className="vis">{img ? <img src={img} alt={s.titre} loading="lazy" /> : initiales(s.titre)}</div>
                <div className="tx"><h3>{s.titre}</h3><p>{s.texte}</p></div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {c.equipe.length > 0 && (
        <section className="sec team" id="equipe">
          <div className="wrap">
            <div className="head">
              <h2>Notre équipe</h2>
              <p>Des artisans qualifiés, à votre écoute{c.anciennete ? ` ${c.anciennete}` : ""}.</p>
            </div>
            <div className="grid3">
              {c.equipe.map((m) => (
                <div className="card" key={m.nom}>
                  <div className="avatar">{initiales(m.nom)}</div>
                  <h3>{m.nom}</h3>
                  <p className="role">{m.role}</p>
                  {m.texte && <p>{m.texte}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.zone.length > 0 && (
        <section className={`sec ${c.equipe.length ? "alt" : ""}`}>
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
            {c.faq.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p style={{ margin: "10px 0 0" }}>{f.r}</p></details>
            ))}
          </div>
        </section>
      )}

      <section className="sec alt" id="contact">
        <div className="wrap">
          <div className="head">
            <h2>Contactez-nous</h2>
            <p>Demandez votre devis gratuit.</p>
          </div>
          <div className="contact">
            <div className="infos">
              {c.adresse && <div className="it"><span className="ic">⌖</span><div><b>Adresse</b>{c.adresse}</div></div>}
              {c.email && <div className="it"><span className="ic">✉</span><div><b>Email</b><a href={`mailto:${c.email}`}>{c.email}</a></div></div>}
              {c.telephone && <div className="it"><span className="ic">☎</span><div><b>Téléphone</b><a href={`tel:${tel}`}>{c.telephone}</a></div></div>}
              {c.horaires && <div className="it"><span className="ic">◷</span><div><b>Horaires</b>{c.horaires}</div></div>}
            </div>
            <ContactForm siteId={site.id} services={c.services.map((s) => s.titre)} nom={c.nom} />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="cols">
            <div>
              <h4>{c.nom}</h4>
              <p>{c.metier} à {c.ville}{c.anciennete ? `, ${c.anciennete}` : ""}.</p>
            </div>
            <div>
              <h4>Navigation</h4>
              <ul>{nav.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
            </div>
            <div>
              <h4>Nos services</h4>
              <ul>{c.services.slice(0, 5).map((s) => <li key={s.titre}>{s.titre}</li>)}</ul>
            </div>
            <div>
              <h4>Contact</h4>
              {c.adresse && <p>{c.adresse}</p>}
              {c.email && <p>{c.email}</p>}
              {c.telephone && <p>{c.telephone}</p>}
            </div>
          </div>
          <div className="bar">
            <span>© {new Date().getFullYear()} {c.nom}. Tous droits réservés.</span>
            <span>Mentions légales</span>
          </div>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
