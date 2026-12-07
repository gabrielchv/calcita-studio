import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="band band--pink">
      <div className="shell not-found">
        <p className="eyebrow">Erro 404</p>
        <h1 className="display display--lg">Essa página não existe.</h1>
        <p>
          O endereço pode ter mudado. Veja o portfólio ou volte para o início.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link className="btn" href="/">
            Voltar ao início
          </Link>
          <Link className="btn btn--outline" href="/servicos/">
            Ver portfólio
          </Link>
        </div>
      </div>
    </main>
  );
}
