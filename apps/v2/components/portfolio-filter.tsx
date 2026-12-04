"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Option = { value: string; label: string };

/**
 * Filter bar for the portfolio grid.
 * Cards are rendered on the server and passed as children; this component only
 * toggles `data-hidden`, so no image data enters the client bundle.
 */
export function PortfolioFilter({
  options,
  children,
}: {
  options: readonly Option[];
  children: ReactNode;
}) {
  const [active, setActive] = useState("todos");
  const [visible, setVisible] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    let count = 0;
    for (const card of Array.from(grid.querySelectorAll<HTMLElement>("[data-format]"))) {
      const show = active === "todos" || card.dataset.format === active;
      card.dataset.hidden = show ? "false" : "true";
      if (show) count += 1;
    }
    setVisible(count);
  }, [active]);

  return (
    <>
      <div className="filters">
        <div className="shell filters__inner">
          <div role="group" aria-label="Filtrar projetos" className="filters__group">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                className="filter"
                aria-pressed={active === option.value}
                onClick={() => setActive(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="filters__count" aria-live="polite">
            {visible === null ? "" : `${visible} ${visible === 1 ? "projeto" : "projetos"}`}
          </p>
        </div>
      </div>
      <div className="portfolio-grid shell" ref={gridRef}>
        {children}
      </div>
    </>
  );
}
