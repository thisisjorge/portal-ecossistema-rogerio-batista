"use client";

import { ArrowUpRight, ArrowRight } from "lucide-react";
import { VERTICALS, type TriageTrackId } from "@/data/ecosystem";

interface VerticalsSectionProps {
  activeVerticalId: string;
  onChangeVertical: (id: string) => void;
  onStartVerticalTriage: (track: TriageTrackId) => void;
}

export function VerticalsSection({
  activeVerticalId,
  onChangeVertical,
  onStartVerticalTriage,
}: VerticalsSectionProps) {
  const active =
    VERTICALS.find((v) => v.id === activeVerticalId) ?? VERTICALS[0];

  return (
    <section
      id="empresas"
      className="bg-superficie py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="rotulo text-marca">Diretório oficial</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-tinta sm:text-4xl">
            As quatro empresas ligadas à operação
            <span className="text-marca">.</span>
          </h2>
          <p className="mt-3 text-base text-tinta-2">
            Escolha uma empresa para consultar o escopo, acessar o site oficial
            ou iniciar o atendimento direto para essa frente.
          </p>
        </div>

        {/* Estrutura dominante: Índice lateral + Ficha técnica aberta (4/8) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            role="tablist"
            aria-label="Empresas do grupo"
            className="divide-y divide-linha border-y border-linha lg:col-span-4"
          >
            {VERTICALS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeVertical(item.id)}
                  className={`flex min-h-[72px] w-full flex-col justify-center px-4 py-4 text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-escuro text-tinta-inversa"
                      : "bg-superficie text-tinta hover:bg-fundo"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-bold">
                      {item.name}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-marca-clara" : "text-tinta-3"
                      }`}
                    >
                      {item.handle}
                    </span>
                  </div>
                  <span
                    className={`mt-1 text-sm ${
                      isSelected ? "text-tinta-inversa-2" : "text-tinta-2"
                    }`}
                  >
                    {item.role}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-[var(--r-bloco)] border border-linha-forte bg-fundo p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-linha pb-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-tinta sm:text-3xl">
                  {active.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-tinta-2">
                  {active.role}
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-tinta-3">
                {active.coverage}
              </span>
            </div>

            <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-tinta">
              {active.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-linha pt-6 sm:grid-cols-2">
              <div>
                <h4 className="rotulo text-tinta-3">Serviços principais</h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-tinta-2">
                  {active.services.map((service) => (
                    <li key={service} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marca"
                      />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="rotulo text-tinta-3">Dados de operação</h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-tinta-2">
                  {active.facts.map((fact) => (
                    <li key={fact} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tinta"
                      />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-linha pt-6">
              <a
                href={active.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--r-controle)] bg-acao px-5 text-sm font-semibold text-acao-texto transition-colors duration-150 hover:bg-acao-forte"
              >
                {active.officialLabel}
                <ArrowUpRight className="h-4 w-4 text-marca-clara" />
              </a>

              {active.secondaryUrl && (
                <a
                  href={active.secondaryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--r-controle)] border border-linha-forte bg-superficie px-4 text-sm font-medium text-tinta transition-colors duration-150 hover:border-tinta"
                >
                  {active.secondaryLabel}
                  <ArrowUpRight className="h-4 w-4 text-tinta-3" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onStartVerticalTriage(active.defaultTrack)}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold text-marca underline-offset-4 hover:underline cursor-pointer"
              >
                Pedir orçamento
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
