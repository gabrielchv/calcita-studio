import Link from "next/link";
import { Art } from "@/components/art";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div className="shell not-found__inner">
        <Art
          id="star"
          alt=""
          plain
          sizes="120px"
          className="not-found__star"
        />
        <p className="eyebrow">Erro 404</p>
        <h1 className="display">Essa página saiu do enquadramento</h1>
        <p className="muted">
          O endereço que você tentou abrir não existe — ou mudou de lugar. O portfólio continua
          aqui.
        </p>
        <div className="cta-band__actions">
          <Link className="btn" href="/servicos">
            Ver portfólio
          </Link>
          <Link className="btn btn--ghost" href="/">
            Voltar para o início
          </Link>
        </div>
      </div>
    </main>
  );
}
