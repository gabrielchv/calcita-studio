import { Art } from "@/components/art";
import type { MediaId } from "@/lib/media";

type StripItem = { id: MediaId; alt: string; ratio: string };

const items: StripItem[] = [
  {
    id: "beach-flowers",
    alt: "Retrato com buquê de flores do campo em frente ao rosto, na praia.",
    ratio: "4 / 5",
  },
  { id: "duo-room", alt: "As duas diretoras sentadas em poltronas vermelhas em uma sala de estar.", ratio: "4 / 3" },
  { id: "team-scan-03", alt: "Juliana e Thais no chão do estúdio, entre plantas e objetos de arte.", ratio: "4 / 5" },
  {
    id: "d-art",
    alt: "Cenografia montada em um pátio: poltrona rosa, tapete persa, louças e flores.",
    ratio: "4 / 3",
  },
  { id: "team-scan-04", alt: "Cadeira de lona branca ao ar livre, com uma flor seca sobre o assento.", ratio: "4 / 5" },
  {
    id: "d-brand",
    alt: "Mesa coberta de referências, amostras de cor e recortes durante uma sessão de criação.",
    ratio: "1 / 1",
  },
  { id: "team-scan-02", alt: "Equipe trabalhando em uma mesa cheia de esboços e tintas.", ratio: "4 / 3" },
  {
    id: "d-camp",
    alt: "Duas pessoas de vestido branco entre flores secas em uma praia de mar calmo.",
    ratio: "4 / 3",
  },
  { id: "duo-window", alt: "Sócias em uma sala iluminada com quadros e plantas.", ratio: "4 / 5" },
];

/**
 * Horizontal, scroll-snapped strip of studio photography.
 * Deliberately user-driven (no autoplay carousel): it is keyboard scrollable,
 * readable by screen readers, and costs no JavaScript.
 */
export function PhotoStrip() {
  return (
    <section className="strip" aria-labelledby="strip-title">
      <div className="shell strip__head">
        <p className="eyebrow" id="strip-title">
          Bastidores
        </p>
        <p className="strip__hint" aria-hidden="true">
          arraste para o lado <span>→</span>
        </p>
      </div>

      <div
        className="strip__scroller"
        role="region"
        aria-label="Fotografias de bastidores do estúdio"
        tabIndex={0}
      >
        <ul className="strip__track">
          {items.map((item) => (
            <li key={item.id} className="strip__item">
              <figure>
                <Art
                  id={item.id}
                  alt={item.alt}
                  sizes="(max-width: 640px) 74vw, (max-width: 1100px) 42vw, 27vw"
                  ratio={item.ratio}
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
