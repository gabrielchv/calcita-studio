import type { Metadata } from "next";
import { PageSkin } from "@/components/page-skin";
import { PhotoRow } from "@/components/photo-row";
import { ZoomablePhoto } from "@/components/zoomable-photo";
import { aboutPhotos, cta, founders, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Juliana Rosa e Thais Ileck, artistas visuais e diretoras da Calcita Studio, em Santos. Conheça o estúdio e quem dá vida a esse movimento.",
  alternates: { canonical: "/sobre-nos/" },
  // Without this each page inherits the home page's og:* values, so a
  // shared /servicos/ link showed the homepage title and og:url.
  openGraph: {
    url: "/sobre-nos/",
    title: "Sobre nós — Calcita Studio",
    description:
      "Juliana Rosa e Thais Ileck, artistas visuais e diretoras da Calcita Studio, em Santos. Conheça o estúdio e quem dá vida a esse movimento.",
    siteName: "Calcita Studio",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
    title: "Sobre nós — Calcita Studio",
    description:
      "Juliana Rosa e Thais Ileck, artistas visuais e diretoras da Calcita Studio, em Santos. Conheça o estúdio e quem dá vida a esse movimento.",
  },
};

export default function AboutPage() {
  const [hero, ...rest] = aboutPhotos;
  const row = rest.slice(0, 3);
  const pair = rest.slice(3, 5);

  return (
    <main id="main" tabIndex={-1}>
      <PageSkin texture="paper" />
      <section className="band about-top">
        <header className="shell about-title">
          <h1 className="display">Sobre nós</h1>
        </header>

        <div className="shell about-hero">
          <div className="about-hero__media">
            {/* The live site leaves this first photo out of its lightbox; here
                it opens on its own, so every photo on the page is viewable. */}
            <ZoomablePhoto
              photo={hero}
              label="Sobre nós — foto de abertura"
              priority
              ratio={1360 / 902}
              sizes="(max-width: 1440px) 92vw, 1360px"
              focus="50% 40%"
            />
          </div>
        </div>

        <div className="shell about-who">
          <h2 className="display">Quem dá vida a esse movimento</h2>
        </div>

        {/* Pink ends part-way through this row on the live page. */}
        <PhotoRow
          photos={row}
          className="shell about-grid about-grid--split"
          ratio={440 / 663}
          sizes="(max-width: 720px) 92vw, 30vw"
          label="Sobre nós — retratos do estúdio"
        />
      </section>

      <section className="band about-rest">
        <div className="shell founders">
          {founders.map((founder) => (
            <section className="founder" key={founder.name}>
              <p>
                <strong>{founder.name}</strong>, {founder.intro}
              </p>
              <p>{founder.body}</p>
            </section>
          ))}
        </div>

        <PhotoRow
          photos={pair}
          className="shell about-grid about-grid--two"
          ratio={670 / 447}
          sizes="(max-width: 720px) 92vw, 46vw"
          label="Sobre nós — ensaio no estúdio"
        />

        <div className="cta about-cta">
          <div className="cta__inner">
            <h2 className="cta__title">{cta.about}</h2>
            <a
              className="btn cta__btn"
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicite um orçamento exclusivo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
