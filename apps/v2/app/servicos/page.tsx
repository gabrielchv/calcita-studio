import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { CtaBand } from "@/components/cta-band";
import { PortfolioFilter } from "@/components/portfolio-filter";
import { cases, formats } from "@/content/cases";
import { disciplines } from "@/content/disciplines";

export const metadata: Metadata = {
  title: "Serviços & portfólio",
  description:
    "Direção de arte e cenografia, design gráfico e ilustração, comunicação e branding, direção criativa e campanhas. Conheça os projetos da Calcita Studio.",
  alternates: { canonical: "/servicos" },
  openGraph: {
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
    title: "Serviços & portfólio — Calcita Studio",
    description:
      "Quatro frentes de trabalho e sete projetos publicados: identidade visual, ilustração, estamparia e campanhas.",
    url: "/servicos",
  },
};

export default function ServicosPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="shell">
          <p className="page-hero__crumb">
            <Link href="/">Início</Link> <span aria-hidden="true">/</span> Serviços &amp;
            portfólio
          </p>
          <div className="page-hero__grid">
            <h1 className="display">O que a gente faz, e para quem</h1>
            <p className="page-hero__lead">
              Quatro frentes que se atravessam o tempo todo: estratégia vira imagem, imagem vira
              experiência, experiência vira marca.
            </p>
          </div>
        </div>
      </section>

      <PortfolioFilter options={formats}>
        {cases.map((item) => (
          <Link
            key={item.slug}
            href={`/servicos/${item.slug}`}
            className="case-card"
            data-format={item.format}
            data-hidden="false"
          >
            <div className="case-card__media">
              <Art
                id={item.cover}
                alt={item.coverAlt}
                sizes="(max-width: 600px) 92vw, (max-width: 980px) 46vw, 31vw"
                ratio="1 / 1"
                focus={item.coverFocus}
              />
            </div>
            <div className="case-card__meta">
              <h2 className="case-card__client display">{item.client}</h2>
              <p className="case-card__format">{item.formatLabel}</p>
            </div>
          </Link>
        ))}
      </PortfolioFilter>

      <section className="section" aria-labelledby="services-title">
        <div className="shell">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Serviços</p>
            <h2 id="services-title" className="display display-md section-head__title">
              Como a gente trabalha cada frente
            </h2>
            <p className="section-head__note">
              Cada disciplina tem o seu tempo e o seu método. Todos partem da mesma pergunta:
              o que essa marca precisa fazer sentir?
            </p>
          </div>

          {disciplines.map((discipline) => (
            <article
              key={discipline.slug}
              id={discipline.slug}
              className="disc-block"
              data-reveal
            >
              <div className="disc-block__media">
                <Art
                  id={discipline.image}
                  alt={discipline.imageAlt}
                  sizes="(max-width: 860px) 92vw, 46vw"
                  ratio="4 / 3"
                />
              </div>
              <div className="disc-block__body">
                <span className="disc-block__index accent">{discipline.index} / 04</span>
                <h2 className="display">{discipline.title}</h2>
                <p className="disc-block__short">{discipline.lead}</p>
                <p>{discipline.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Próximo projeto"
        title="Descubra como podemos levar um toque de beleza autêntica ao seu próximo projeto."
        note="Conte o que você tem em mente. A gente responde com um caminho possível."
      />
    </main>
  );
}
