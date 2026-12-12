"use client";

import {
  ShieldCheck,
  MapPin,
  Briefcase,
  ArrowUpRight,
  Zap,
  Sun,
  PlugZap,
  GraduationCap,
} from "lucide-react";
import { VERTICALS, type TriageTrackId } from "@/data/ecosystem";
import type { ViewMode } from "@/components/Navbar";

interface HeroSectionProps {
  viewMode: ViewMode;
  onSelectVertical: (verticalId: string, track: TriageTrackId) => void;
  onStartTriage: () => void;
}

const verticalIcons = {
  "rj-solucoes": Zap,
  "mea-solutions": Sun,
  tcharge: PlugZap,
  "eletroposto-padrao": GraduationCap,
} as const;

export function HeroSection({
  viewMode,
  onSelectVertical,
  onStartTriage,
}: HeroSectionProps) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-[#1E3349] bg-[#0B1B2B] bg-engineering-grid text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Authority & Institutional positioning */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0E9F6E]" />
                Engenheiro Eletricista e Perito
              </span>
              <span className="text-white/30">|</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D98218]" />
                Aracaju/SE · SE, BA, AL, PE, PB e Brasil
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              Engenharia elétrica, energia solar e mobilidade limpa sob um único
              ponto de entrada.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              O portal unifica as quatro frentes conduzidas pelo Eng. Rogério
              Batista — com mais de 15 anos de experiência técnica — para
              direcionar cada demanda à equipe certa já com os dados essenciais
              para orçamento, laudo ou implantação.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartTriage}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D98218] px-5 py-3 text-sm font-semibold text-[#0B1B2B] transition-colors hover:bg-[#E5922B] cursor-pointer"
              >
                {viewMode === "cliente"
                  ? "Solicitar orçamento agora"
                  : "Testar triagem inteligente ao vivo"}
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href="#verticais"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Conhecer as 4 verticais
              </a>
            </div>

            {/* Grounded factual strip */}
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-7 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-slate-400">Experiência técnica</dt>
                <dd className="mt-1 font-display text-xl font-bold text-white">
                  +15 anos
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Atuação regional</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-[#F5B971]">
                  SE · BA · AL · PE · PB
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs text-slate-400">Operação integrada</dt>
                <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300">
                  <Briefcase className="h-3.5 w-3.5" />4 frentes conectadas
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: Interactive Ecosystem Switchboard */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#12263A]/95 p-5 shadow-2xl shadow-black/25">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3.5">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Acesso rápido por vertical
                  </p>
                  <p className="text-xs text-slate-400">
                    Selecione uma frente para ver o escopo ou iniciar a triagem
                  </p>
                </div>
                <span className="rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                  4 pilares
                </span>
              </div>

              <div className="space-y-2.5">
                {VERTICALS.map((item) => {
                  const Icon =
                    verticalIcons[item.id as keyof typeof verticalIcons] ?? Zap;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onSelectVertical(item.id, item.defaultTrack)
                      }
                      className="group flex w-full items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#0B1B2B]/70 p-3.5 text-left transition-colors hover:border-[#D98218]/60 hover:bg-[#0B1B2B] cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-[#D98218]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display text-sm font-semibold text-white">
                              {item.name}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">
                              {item.handle}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-300">
                            {item.tagline}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#D98218]" />
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-lg bg-white/5 px-3.5 py-2.5 text-xs text-slate-300">
                <span>@eng.rogeriobatista</span>
                <a
                  href="https://www.linkedin.com/in/rogeriobatistadejesus"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-emerald-300 underline-offset-4 hover:underline"
                >
                  LinkedIn oficial
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
