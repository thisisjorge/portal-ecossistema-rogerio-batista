"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PERSONAL_PILLARS, type TriageTrackId } from "@/data/ecosystem";

interface PersonalPillarsSectionProps {
  onSelectTrack: (track: TriageTrackId) => void;
}

const PILLAR_VISUALS: Record<
  string,
  { image: string; alt: string; spec: string; caption: string }
> = {
  pericias: {
    image: "/images/obra-qgb-qualidade.jpg",
    alt: "Quadro Geral de Baixa Tensão com analisador de qualidade de energia instalado em campo",
    spec: "NBR 5410 · SPDA · QGB · Laudos Judiciais",
    caption:
      "Medição de qualidade de energia em barramento trifásico para apuração técnica de falhas e conformidade.",
  },
  projetos: {
    image: "/images/eletroposto-120kw-pe.jpg",
    alt: "Eng. Rogério Batista ao lado de estação de recarga rápida DC 120 kW em campo",
    spec: "BT / MT · Solar · Automação · DC 60 a 240 kW",
    caption:
      "Projeto, adequação elétrica e comissionamento de carregador rápido 120 kW em operação comercial.",
  },
  formacao: {
    image: "/images/imersao-comissionamento.jpg",
    alt: "Turma de capacitação prática em comissionamento de baixa tensão, fotovoltaico e eletromobilidade",
    spec: "Extensão UniFuturo · Comissionamento BT / FV / BESS",
    caption:
      "Imersão prática de comissionamento em Aracaju/SE com instrumentos de medição e certificação técnica.",
  },
};

export function PersonalPillarsSection({
  onSelectTrack,
}: PersonalPillarsSectionProps) {
  const [activeId, setActiveId] = useState<string>(PERSONAL_PILLARS[0].id);
  const current =
    PERSONAL_PILLARS.find((p) => p.id === activeId) ?? PERSONAL_PILLARS[0];
  const visual = PILLAR_VISUALS[current.id] ?? PILLAR_VISUALS.pericias;

  return (
    <section id="atuacao" className="bg-superficie py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="rotulo text-marca">Atuação pessoal</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-tinta sm:text-4xl">
            Onde o Eng. Rogério atua diretamente
            <span className="text-marca">.</span>
          </h2>
          <p className="mt-3 text-base text-tinta-2">
            Selecione uma frente para ver o escopo normativo, registro real em
            campo e o canal direto de atendimento.
          </p>
        </div>

        {/* Padrão SPAN / Kempower: seletor interativo limpo à esquerda + foto real e specs à direita */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Esquerda (6/12): acordeão/seletor com linha divisória fina e seta circular */}
          <div
            role="tablist"
            aria-label="Pilares de atuação pessoal"
            className="divide-y divide-linha border-y border-linha lg:col-span-6"
          >
            {PERSONAL_PILLARS.map((pillar) => {
              const isSelected = pillar.id === current.id;
              return (
                <div key={pillar.id} className="py-5">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(pillar.id)}
                    className="group flex min-h-[48px] w-full items-center justify-between gap-4 text-left touch-manipulation cursor-pointer"
                  >
                    <h3
                      className={`font-display text-xl font-bold transition-colors duration-150 sm:text-2xl ${
                        isSelected
                          ? "text-tinta"
                          : "text-tinta-2 group-hover:text-tinta"
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
                        isSelected
                          ? "border-acao bg-acao text-marca-clara"
                          : "border-linha-forte bg-fundo text-tinta-3 group-hover:border-tinta group-hover:text-tinta"
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>

                  {isSelected && (
                    <div className="mt-4 pr-2">
                      <p className="text-sm leading-relaxed text-tinta-2">
                        {pillar.description}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm text-tinta">
                        {pillar.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marca"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5">
                        {pillar.externalUrl ? (
                          <a
                            href={pillar.externalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--r-controle)] bg-acao px-4 text-sm font-semibold text-acao-texto touch-manipulation transition-[background-color,transform] duration-150 hover:bg-acao-forte active:scale-[0.97]"
                          >
                            {pillar.actionLabel}
                            <ArrowUpRight className="h-4 w-4 text-marca-clara" />
                          </a>
                        ) : (
                          pillar.actionTrack && (
                            <button
                              type="button"
                              onClick={() => onSelectTrack(pillar.actionTrack!)}
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--r-controle)] bg-acao px-4 text-sm font-semibold text-acao-texto touch-manipulation transition-[background-color,transform] duration-150 hover:bg-acao-forte active:scale-[0.97] cursor-pointer"
                            >
                              {pillar.actionLabel}
                              <ArrowRight className="h-4 w-4 text-marca-clara" />
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direita (6/12): Foto real de campo da frente selecionada + especificação normativa */}
          <div className="lg:col-span-6">
            <figure className="rounded-[var(--r-outer)] border border-linha-forte bg-fundo p-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--r-inner)] bg-rebaixo">
                <Image
                  src={visual.image}
                  alt={visual.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-3 pt-4 pb-2">
                <p className="font-mono text-xs font-medium text-marca">
                  {visual.spec}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-tinta-2">
                  {visual.caption}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
