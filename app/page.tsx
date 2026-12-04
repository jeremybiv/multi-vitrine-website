import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/manrope";
import HeroStage from "@/components/HeroStage";
import { css } from "@/components/site-css";
import { pexels } from "@/lib/themes";

export default function Home() {
  return (
    <div className="sv v-crepuscule" style={{ "--accent": "#E9B568" } as React.CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main className="hero" style={{ height: "100svh" }}>
        <HeroStage photo={pexels("313776", 1920)} variante="crepuscule" />
        <div className="lead" style={{ justifyContent: "center" }}>
          <h1>Votre savoir-faire, mis en scène.</h1>
          <p className="chapo" style={{ marginTop: 24 }}>Des sites vitrine immersifs pour les artisans de la région.</p>
          <p style={{ marginTop: 28 }}><a className="btn" href="/modeles/crepuscule">Voir un modèle</a></p>
        </div>
      </main>
    </div>
  );
}
