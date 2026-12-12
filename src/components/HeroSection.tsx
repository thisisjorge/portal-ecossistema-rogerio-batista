"use client";

import { ArrowUpRight } from "lucide-react";
import { VERTICALS, type TriageTrackId } from "@/data/ecosystem";
import type { ViewMode } from "@/components/Navbar";

interface HeroSectionProps {
  viewMode: ViewMode;
  onSelectVertical: (verticalId: string, track: TriageTrackId) => void;
  onStartTriage: () => void;
}

export function HeroSection({
  viewMode,
  onSelectVertical,
  onStartTriage,
}: HeroSectionProps) {
  return (
    <section id="topo" className="bg-fundo pt-12 sm:pt-16 lg:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Coluna principal (8/12): manchete forte, uma linha de apoio, um CTA dominante */}
          <div className="lg:col-span-8">
            <p className="rotulo text-marca">
              Aracaju, Sergipe e Nordeste
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold text-tinta sm:text-5xl lg:text-[3.5rem]">
              Engenharia elétrica, energia solar e recarga veicular com a mesma
              equipe em campo<span className="text-marca">.</span>
            </h1>

            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-tinta-2 sm:text-lg">
              O Eng. Rogério Batista coordena quatro frentes especializadas em
              projetos elétricos, geração solar, infraestrutura de TI, perícias
              e eletropostos. Escolha o que você precisa e envie os dados
              iniciais direto para quem executa a obra.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartTriage}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[var(--r-controle)] bg-acao px-6 text-base font-semibold text-acao-texto transition-colors duration-150 hover:bg-acao-forte cursor-pointer"
              >
                {viewMode === "cliente"
                  ? "Solicitar orçamento agora"
                  : "Abrir simulador de triagem"}
                <ArrowUpRight className="h-4 w-4 text-marca-clara" />
              </button>

              <a
                href="#empresas"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-tinta underline decoration-linha-forte underline-offset-4 transition-colors duration-150 hover:decoration-marca"
              >
                Ver as 4 frentes de atuação
              </a>
            </div>
          </div>

          {/* Coluna lateral (4/12): ficha factual direta e índice simples */}
          <aside className="border-t border-linha pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div className="flex items-baseline gap-3">
              <span className="num font-display text-5xl font-bold text-tinta">
                15+
              </span>
              <span className="text-sm leading-snug text-tinta-2">
                anos em engenharia elétrica, subestações e perícias
              </span>
            </div>

            <div className="mt-5 border-t border-linha pt-4">
              <p className="rotulo text-tinta-3">Área atendida</p>
              <p className="mt-1 font-mono text-sm font-medium text-tinta">
                SE · BA · AL · PE · PB · Brasil
              </p>
            </div>

            <div className="mt-6 border-t border-linha pt-4">
              <p className="rotulo text-tinta-3">Acesso por frente</p>
              <ul className="mt-2 divide-y divide-linha">
                {VERTICALS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectVertical(item.id, item.defaultTrack)
                      }
                      className="group flex min-h-[44px] w-full items-center justify-between gap-2 py-2.5 text-left transition-colors duration-150 hover:text-marca cursor-pointer"
                    >
                      <span className="font-display text-sm font-semibold text-tinta group-hover:text-marca">
                        {item.name}
                      </span>
                      <span className="font-mono text-xs text-tinta-3">
                        {item.handle}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* Costura escura entre o Hero e o prontuário das empresas */}
      <div className="mt-14 bg-escuro text-tinta-inversa lg:mt-20">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-sm text-tinta-inversa-2">
            Sede operacional em Aracaju/SE. Atendimento técnico direto para
            empresas, condomínios, residências e escritórios jurídicos.
          </p>
          <a
            href="https://www.linkedin.com/in/rogeriobatistadejesus"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-marca-clara underline-offset-4 hover:underline"
          >
            linkedin.com/in/rogeriobatistadejesus
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
