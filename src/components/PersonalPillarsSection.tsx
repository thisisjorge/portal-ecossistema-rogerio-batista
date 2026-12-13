"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PERSONAL_PILLARS, type TriageTrackId } from "@/data/ecosystem";

interface PersonalPillarsSectionProps {
  onSelectTrack: (track: TriageTrackId) => void;
}

export function PersonalPillarsSection({
  onSelectTrack,
}: PersonalPillarsSectionProps) {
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
            Além de coordenar as equipes das empresas, atua pessoalmente em
            perícias, projetos complexos e na formação técnica de novos
            profissionais.
          </p>
        </div>

        {/* Estrutura dominante: Livro técnico de 3 linhas horizontais (sem 3 cards iguais) */}
        <ol className="mt-10 divide-y divide-linha border-y border-linha">
          {PERSONAL_PILLARS.map((pillar) => (
            <li
              key={pillar.id}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-5">
                <span className="font-mono text-xs font-semibold text-marca">
                  {pillar.code}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-tinta">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-tinta-2">
                  {pillar.description}
                </p>

                <div className="mt-5">
                  {pillar.externalUrl ? (
                    <a
                      href={pillar.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--r-controle)] bg-acao px-4 text-sm font-semibold text-acao-texto transition-colors duration-150 hover:bg-acao-forte"
                    >
                      {pillar.actionLabel}
                      <ArrowUpRight className="h-4 w-4 text-marca-clara" />
                    </a>
                  ) : (
                    pillar.actionTrack && (
                      <button
                        type="button"
                        onClick={() => onSelectTrack(pillar.actionTrack!)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--r-controle)] border border-linha-forte bg-fundo px-4 text-sm font-semibold text-tinta transition-colors duration-150 hover:border-tinta cursor-pointer"
                      >
                        {pillar.actionLabel}
                        <ArrowRight className="h-4 w-4 text-marca" />
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-4">
                <p className="rotulo text-tinta-3">Escopo técnico</p>
                <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {pillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-[var(--r-controle)] border border-linha bg-fundo px-4 py-3 text-sm leading-snug text-tinta"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
