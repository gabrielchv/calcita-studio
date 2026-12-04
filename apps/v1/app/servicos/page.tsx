import type { Metadata } from "next";
import { Art } from "@/components/art";
import { Gallery } from "@/components/gallery";
import { cases, cta, disciplines, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Serviços e portfólio",
  description:
    "Projetos de identidade visual, ilustração, estamparia e campanhas da Calcita Studio, além das quatro frentes de trabalho do estúdio.",
  alternates: { canonical: "/servicos" },
};

export default function ServicesPage() {
  return (
    <main id="main" className="band band--sand">
      <header className="shell page-head">
        <h1 className="display display--lg page-head__title">Serviços / Portfólio</h1>
      </header>

      <div className="shell cases">
        {cases.map((item) => (
          <article className="case" key={item.slug} aria-labelledby={`case-${item.slug}`}>
            <div className="case__head">
              <h2 id={`case-${item.slug}`} className="case__title">
                {item.client}
              </h2>
              <Art id="star" alt="" plain sizes="26px" className="case__star" />
              <p className="case__format">{item.format}</p>
            </div>

            <Gallery
              items={item.gallery}
              label={`${item.client} — ${item.format}`}
              sizes="(max-width: 560px) 88vw, (max-width: 900px) 78vw, 30vw"
              caption={item.summary}
            />
          </article>
        ))}
      </div>

      <div className="shell">
        {disciplines.map((discipline, index) => (
          <section
            className={`discipline-row ${index % 2 === 1 ? "discipline-row--flip" : ""}`}
            key={discipline.slug}
            aria-labelledby={`disc-${discipline.slug}`}
            data-reveal
          >
            <div className="discipline-row__media">
              <Art
                id={discipline.image}
                alt={discipline.imageAlt}
                ratio={4 / 3}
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
      </div>

      <section className="band band--cream cta" aria-labelledby="work-title">
        <div className="shell cta__inner">
          <p className="eyebrow">Trabalhe conosco</p>
          <h2 id="work-title" className="display display--xl cta__title">
            {cta.process}
          </h2>
          <a
            className="btn"
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicite um orçamento exclusivo
          </a>
        </div>
      </section>
    </main>
  );
}
