import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { Marquee } from "@/components/marquee";
import { PhotoStrip } from "@/components/photo-strip";
import { cases } from "@/content/cases";
import { disciplines } from "@/content/disciplines";
import { processSteps, quotes, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Calcita Studio — narrativas visuais com identidade",
  description: site.description,
  alternates: { canonical: "/" },
};

const marqueeWords = [
  "Direção de arte",
  "Cenografia",
  "Design gráfico",
  "Ilustração",
  "Branding",
  "Campanhas",
];

const featured = cases.slice(0, 4);

export default function HomePage() {
  return (
    <main id="main">
      {/* ---------------------------------------------------------------- Hero */}
      <section className="hero">
        <div className="shell hero__inner">
          <div className="hero__top">
            <p className="eyebrow">
              Estúdio criativo · {site.city}, {site.region}
            </p>
            <p className="hero__top-note">Direção de arte, design e narrativa visual</p>
          </div>

          <div className="hero__mark">
            <span className="hero__halo" aria-hidden="true" />
            <Art
              id="logo-full"
              alt="Calcita Studio"
              plain
              priority
              sizes="(max-width: 860px) 84vw, 620px"
              className="hero__logo"
            />
            <Art
              id="star"
              alt=""
              plain
              priority
              sizes="(max-width: 860px) 20vw, 132px"
              className="hero__star"
            />
          </div>

          <div className="hero__foot">
            <h1 className="hero__statement display display-md">
              Narrativas visuais que conectam marcas e pessoas.
            </h1>
            <div className="hero__actions">
              <Link className="btn" href="/servicos">
                Ver portfólio
              </Link>
              <a
                className="btn btn--ghost"
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Entrar em contato
              </a>
            </div>
            <p className="hero__meta">
              <span>Direção de arte</span>
              <span>Design</span>
              <span>Branding</span>
              <span>Campanhas</span>
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- Marquee */}
      <div className="band band--terra">
        <Marquee items={marqueeWords} duration={36} />
      </div>

      {/* ---------------------------------------------------------- Bastidores */}
      <PhotoStrip />

      {/* ----------------------------------------------------------- Manifesto */}
      <section className="section manifesto">
        <div className="shell manifesto__grid">
          <div className="manifesto__text" data-reveal>
            <p className="eyebrow">Manifesto</p>
            <blockquote className="manifesto__quote display display-sm">
              &ldquo;{quotes.manifesto}&rdquo;
            </blockquote>
            <Link className="link-arrow" href="/sobre-nos">
              Conhecer o estúdio <span aria-hidden="true">→</span>
            </Link>
          </div>

          <figure className="manifesto__figure" data-reveal>
            <Art
              id="beach-flowers"
              alt="Retrato de uma mulher segurando um buquê de flores do campo em frente ao rosto, na praia."
              sizes="(max-width: 900px) 92vw, 38vw"
              ratio="4 / 5"
              focus="50% 40%"
            />
            <figcaption>Ensaio Calcita — direção de arte e styling próprios.</figcaption>
          </figure>
        </div>
      </section>

      {/* --------------------------------------------------------- O que fazemos */}
      <section className="section what" aria-labelledby="what-title">
        <div className="shell">
          <div className="section-head" data-reveal>
            <p className="eyebrow">O que fazemos</p>
            <h2 id="what-title" className="display display-md section-head__title">
              Quatro frentes, uma mesma <em>gramática visual</em>.
            </h2>
            <p className="section-head__note">
              Concebemos narrativas visuais que conectam marcas e pessoas — do conceito à
              imagem final.
            </p>
          </div>

          <div className="disc-grid">
            {disciplines.map((discipline, i) => (
              <Link
                key={discipline.slug}
                href={`/servicos#${discipline.slug}`}
                className="disc-card"
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="disc-card__media">
                  <Art
                    id={discipline.image}
                    alt={discipline.imageAlt}
                    sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 30vw"
                    ratio="4 / 5"
                  />
                </div>
                <div className="disc-card__body">
                  <span className="disc-card__index accent">{discipline.index}</span>
                  <h3 className="disc-card__title display display-sm">{discipline.title}</h3>
                  <p className="disc-card__short">{discipline.short}</p>
                  <span className="disc-card__cta">
                    Ver serviços <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Selected work */}
      <section className="section work" aria-labelledby="work-title">
        <div className="shell">
          <div className="section-head section-head--row" data-reveal>
            <div>
              <p className="eyebrow">Portfólio</p>
              <h2 id="work-title" className="display display-md section-head__title">
                Trabalhos recentes
              </h2>
            </div>
            <Link className="link-arrow" href="/servicos">
              Ver todos os projetos <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="work-grid">
            {featured.map((item, i) => (
              <Link
                key={item.slug}
                href={`/servicos/${item.slug}`}
                className="work-card"
                data-reveal
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="work-card__media">
                  <Art
                    id={item.cover}
                    alt={item.coverAlt}
                    sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 34vw"
                    ratio="1 / 1"
                    focus={item.coverFocus}
                  />
                  <span className="work-card__view accent" aria-hidden="true">
                    Ver projeto
                  </span>
                </div>
                <div className="work-card__meta">
                  <h3 className="work-card__client display display-sm">{item.client}</h3>
                  <p className="work-card__format">{item.formatLabel}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- Processo */}
      <section className="section process-teaser" aria-labelledby="process-title">
        <div className="shell">
          <div className="process-teaser__head" data-reveal>
            <p className="eyebrow eyebrow--light">Processo criativo</p>
            <h2 id="process-title" className="display display-md">
              Não suavizamos para caber, <em>criamos para expandir</em>.
            </h2>
          </div>

          <ol className="process-list">
            {processSteps.map((step, i) => (
              <li
                key={step.index}
                className="process-step"
                data-reveal
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="process-step__index accent">{step.index}</span>
                <h3 className="process-step__title display display-sm">{step.title}</h3>
                <p className="process-step__note">{step.note}</p>
              </li>
            ))}
          </ol>

          <div className="process-teaser__foot" data-reveal>
            <Link className="btn btn--light" href="/processo-criativo">
              Ver o processo completo
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ CTA */}
      <section className="cta-band">
        <div className="shell cta-band__inner" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light">Trabalhe conosco</p>
            <h2 className="display display-lg cta-band__title">
              Acreditamos na conexão como base de todo processo.
            </h2>
            <p className="cta-band__note">
              Criamos narrativas visuais com identidade, profundidade e conexão.
            </p>
          </div>
          <div className="cta-band__actions">
            <a
              className="btn btn--light"
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar orçamento
            </a>
            <a className="cta-band__phone" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              {site.whatsappNumber}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
