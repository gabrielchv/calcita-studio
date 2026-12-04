import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/art";
import { CtaBand } from "@/components/cta-band";
import { Gallery } from "@/components/gallery";
import { caseBySlug, cases, nextCase } from "@/content/cases";
import { disciplineBySlug } from "@/content/disciplines";
import { imageSource } from "@/lib/media";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = caseBySlug[slug];
  if (!item) return {};
  return {
    title: `${item.client} — ${item.formatLabel}`,
    description: item.summary,
    alternates: { canonical: `/servicos/${item.slug}` },
    openGraph: {
      title: `${item.client} — Calcita Studio`,
      description: item.summary,
      url: `/servicos/${item.slug}`,
      images: [
        {
          url: imageSource(item.cover).fallback.replace(".webp", ".avif"),
          width: imageSource(item.cover).width,
          height: imageSource(item.cover).height,
          alt: item.coverAlt,
        },
      ],
    },
  };
}

export default async function CasePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = caseBySlug[slug];
  if (!item) notFound();

  const discipline = disciplineBySlug[item.discipline];
  const following = nextCase(item.slug);
  const gallery = item.gallery.slice(1).map((entry) => ({
    src: imageSource(entry.id),
    alt: entry.alt,
    wide: entry.wide,
  }));

  return (
    <main id="main">
      <article>
        <header className="case-hero">
          <div className="shell">
            <p className="page-hero__crumb">
              <Link href="/">Início</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/servicos">Serviços &amp; portfólio</Link>{" "}
              <span aria-hidden="true">/</span> {item.client}
            </p>

            <div className="case-hero__grid">
              <h1 className="display">{item.client}</h1>
              <p className="case-hero__summary">{item.summary}</p>
            </div>

            <dl className="case-meta">
              <div>
                <dt>Cliente</dt>
                <dd>{item.client}</dd>
              </div>
              <div>
                <dt>Formato</dt>
                <dd>{item.formatLabel}</dd>
              </div>
              <div>
                <dt>Disciplina</dt>
                <dd>
                  <Link href={`/servicos#${discipline.slug}`}>{discipline.title}</Link>
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="shell">
          <div className="case-cover">
            <Art
              id={item.cover}
              alt={item.coverAlt}
              priority
              plain
              sizes="92vw"
              focus={item.coverFocus}
              className="case-cover__img"
            />
          </div>

          {gallery.length > 0 ? (
            <section aria-label="Galeria do projeto">
              <Gallery items={gallery} />
            </section>
          ) : null}
        </div>

        <nav className="case-next shell" aria-label="Próximo projeto">
          <Link href={`/servicos/${following.slug}`}>
            <span className="case-next__label">Próximo projeto</span>
            <span className="case-next__name display">{following.client}</span>
            <span className="link-arrow" aria-hidden="true">
              Ver projeto <span aria-hidden="true">→</span>
            </span>
          </Link>
        </nav>
      </article>

      <CtaBand
        eyebrow="Gostou deste projeto?"
        title="Seu próximo projeto pode ter essa mesma presença."
        note="Conta pra gente o que você precisa comunicar — a gente desenha o caminho."
      />
    </main>
  );
}
