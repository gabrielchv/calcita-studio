"use client";

import { useMemo, useState } from "react";
import { disciplines } from "@/content/disciplines";
import { site } from "@/content/site";

const timelines = ["Ainda estou explorando", "Em 1–2 meses", "Em 3 meses", "Para o próximo semestre"];
const budgets = [
  "Prefiro conversar",
  "Até R$ 5 mil",
  "R$ 5–15 mil",
  "R$ 15–30 mil",
  "Acima de R$ 30 mil",
];

type Draft = {
  name: string;
  brand: string;
  service: string;
  timeline: string;
  budget: string;
  message: string;
};

const empty: Draft = {
  name: "",
  brand: "",
  service: disciplines[0].title,
  timeline: timelines[1],
  budget: budgets[0],
  message: "",
};

function buildBrief(draft: Draft) {
  return [
    `Olá! Vim pelo site da Calcita Studio.`,
    ``,
    `Nome: ${draft.name}`,
    draft.brand ? `Marca/empresa: ${draft.brand}` : null,
    `Projeto: ${draft.service}`,
    `Prazo: ${draft.timeline}`,
    `Investimento previsto: ${draft.budget}`,
    draft.message ? `\nSobre o projeto:\n${draft.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export function ContactForm() {
  const [draft, setDraft] = useState<Draft>(empty);
  const [copied, setCopied] = useState(false);

  const brief = useMemo(() => buildBrief(draft), [draft]);
  const waLink = useMemo(
    () => `https://wa.me/5513978044684?text=${encodeURIComponent(brief)}`,
    [brief],
  );

  const update = (key: keyof Draft) => (value: string) =>
    setDraft((current) => ({ ...current, [key]: value }));

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      className="brief"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(waLink, "_blank", "noopener,noreferrer");
      }}
    >
      <div className="brief__grid">
        <label className="field">
          <span className="field__label">Seu nome *</span>
          <input
            className="field__input"
            required
            autoComplete="name"
            value={draft.name}
            onChange={(e) => update("name")(e.target.value)}
            placeholder="Como podemos te chamar?"
          />
        </label>

        <label className="field">
          <span className="field__label">Marca ou empresa</span>
          <input
            className="field__input"
            autoComplete="organization"
            value={draft.brand}
            onChange={(e) => update("brand")(e.target.value)}
            placeholder="Opcional"
          />
        </label>

        <label className="field">
          <span className="field__label">O que você precisa</span>
          <select
            className="field__input"
            value={draft.service}
            onChange={(e) => update("service")(e.target.value)}
          >
            {disciplines.map((d) => (
              <option key={d.slug} value={d.title}>
                {d.title}
              </option>
            ))}
            <option value="Ainda não sei">Ainda não sei</option>
          </select>
        </label>

        <label className="field">
          <span className="field__label">Prazo</span>
          <select
            className="field__input"
            value={draft.timeline}
            onChange={(e) => update("timeline")(e.target.value)}
          >
            {timelines.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="field field--wide">
          <span className="field__label">Investimento previsto</span>
          <select
            className="field__input"
            value={draft.budget}
            onChange={(e) => update("budget")(e.target.value)}
          >
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>

        <label className="field field--wide">
          <span className="field__label">Conte um pouco do projeto</span>
          <textarea
            className="field__input field__input--area"
            rows={5}
            value={draft.message}
            onChange={(e) => update("message")(e.target.value)}
            placeholder="Contexto, referências, o que a marca precisa comunicar…"
          />
        </label>
      </div>

      <div className="brief__actions">
        <button type="submit" className="btn">
          Enviar pelo WhatsApp
        </button>
        <button type="button" className="btn btn--ghost" onClick={copy}>
          {copied ? "Briefing copiado" : "Copiar briefing"}
        </button>
        <p className="brief__note">
          O resumo é montado no seu navegador e abre uma conversa já preenchida em{" "}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            {site.whatsappNumber}
          </a>
          . Nada é enviado para servidores nossos.
        </p>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {copied ? "Briefing copiado para a área de transferência." : ""}
      </p>
    </form>
  );
}
