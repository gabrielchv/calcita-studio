import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { Gallery } from "@/components/gallery";
import { PageSkin } from "@/components/page-skin";
import { cases, cta, disciplines } from "@/content/site";

export const metadata: Metadata = {
  title: "Serviços e portfólio",
  description:
    "Projetos de identidade visual, ilustração, estamparia e campanhas da Calcita Studio, além das quatro frentes de trabalho do estúdio.",
  alternates: { canonical: "/servicos/" },
  // Without this each page inherits the home page's og:* values, so a
  // shared /servicos/ link showed the homepage title and og:url.
  openGraph: {
    url: "/servicos/",
    title: "Serviços e portfólio — Calcita Studio",
    description:
      "Projetos de identidade visual, ilustração, estamparia e campanhas da Calcita Studio, além das quatro frentes de trabalho do estúdio.",
    siteName: "Calcita Studio",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
    title: "Serviços e portfólio — Calcita Studio",
    description:
      "Projetos de identidade visual, ilustração, estamparia e campanhas da Calcita Studio, além das quatro frentes de trabalho do estúdio.",
  },
};

/**
 * The live page has the sand background on the heading plus the first two case
 * blocks, then cream for the rest. Kept for visual parity.
 */
const SAND_CASES = 2;

function CaseBlock({ item }: { item: (typeof cases)[number] }) {
  return (
    <article className="case" aria-labelledby={`case-${item.slug}`}>
      <div className="case__head">
        <h2 id={`case-${item.slug}`} className="case__title">
          {item.client}
        </h2>
        <Art id="star" alt="" plain sizes="28px" className="case__star" />
        <p className="case__format">{item.format}</p>
      </div>

      <Gallery
        items={item.gallery}
        label={`${item.client} — ${item.format}`}
        variant="case"
        arrows={false}
        dots="slides"
        lightbox
        autoplay={3000}
        speed={700}
        caption={item.summary}
        sizes="(max-width: 720px) 82vw, 30vw"
      />
    </article>
  );
}

export default function ServicesPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageSkin texture="sand" />
      <section className="band" aria-labelledby="services-title">
        <header className="shell page-head">
          <h1 id="services-title" className="display page-head__title">
            Serviços / Portfolio
          </h1>
        </header>
        <div className="shell cases">
          {cases.slice(0, SAND_CASES).map((item) => (
            <CaseBlock key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="band">
        <div className="shell cases">
          {cases.slice(SAND_CASES).map((item) => (
            <CaseBlock key={item.slug} item={item} />
          ))}
        </div>

        {disciplines.map((discipline, index) => (
          <section
            className={`shell discipline-row ${index % 2 === 0 ? "discipline-row--flip" : ""}`}
            key={discipline.slug}
            id={discipline.slug}
            aria-labelledby={`disc-${discipline.slug}`}
            data-reveal
          >
            <div className="discipline-row__media">
              <Art
                id={discipline.image}
                alt={discipline.imageAlt}
                ratio={1.5}
                sizes="(max-width: 820px) 92vw, 46vw"
              />
            </div>
            <div className="discipline-row__body">
              <h2 id={`disc-${discipline.slug}`} className="discipline-row__title">
                {discipline.title}
              </h2>
              <p className="discipline-row__lead">{discipline.lead}</p>
              <p className="discipline-row__text">{discipline.body}</p>
            </div>
          </section>
        ))}

        <div className="cta" aria-labelledby="work-title">
          <div className="cta__inner">
            <p className="cta__eyebrow">Trabalhe conosco</p>
            <h2 id="work-title" className="cta__title">
              {cta.process}
            </h2>
            <Link className="btn cta__btn" href="/processo-criativo/">
              Processo criativo
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
