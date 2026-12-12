"use client";

import {
  Zap,
  Sun,
  PlugZap,
  GraduationCap,
  Check,
  ExternalLink,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { VERTICALS, type TriageTrackId } from "@/data/ecosystem";

interface VerticalsSectionProps {
  activeVerticalId: string;
  onChangeVertical: (id: string) => void;
  onStartVerticalTriage: (track: TriageTrackId) => void;
}

const iconMap = {
  "rj-solucoes": Zap,
  "mea-solutions": Sun,
  tcharge: PlugZap,
  "eletroposto-padrao": GraduationCap,
} as const;

const accentStyles = {
  amber: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    icon: "bg-amber-500/12 text-[#B86A0E]",
    ring: "border-[#D98218] ring-1 ring-[#D98218]/25",
  },
  teal: {
    badge: "bg-cyan-50 text-cyan-800 border-cyan-200",
    icon: "bg-cyan-600/12 text-cyan-700",
    ring: "border-cyan-600 ring-1 ring-cyan-600/20",
  },
  green: {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    icon: "bg-emerald-600/12 text-[#0E9F6E]",
    ring: "border-[#0E9F6E] ring-1 ring-[#0E9F6E]/25",
  },
  navy: {
    badge: "bg-slate-100 text-[#0B1B2B] border-slate-300",
    icon: "bg-[#0B1B2B]/10 text-[#0B1B2B]",
    ring: "border-[#0B1B2B] ring-1 ring-[#0B1B2B]/20",
  },
} as const;

export function VerticalsSection({
  activeVerticalId,
  onChangeVertical,
  onStartVerticalTriage,
}: VerticalsSectionProps) {
  const activeVertical =
    VERTICALS.find((v) => v.id === activeVerticalId) ?? VERTICALS[0];

  return (
    <section id="verticais" className="border-b border-[#DCE3EB] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1B2B] sm:text-3xl">
            Quatro verticais especializadas, uma mesma assinatura técnica
          </h2>
          <p className="mt-3 text-base text-[#526273]">
            Cada empresa atende uma etapa clara da infraestrutura elétrica,
            geração solar e mobilidade veicular. Selecione uma frente para
            consultar o escopo ou iniciar a pré-qualificação.
          </p>
        </div>

        {/* 4 Interactive Vertical Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERTICALS.map((vertical) => {
            const Icon =
              iconMap[vertical.id as keyof typeof iconMap] ?? Zap;
            const styles = accentStyles[vertical.accent];
            const isActive = vertical.id === activeVertical.id;

            return (
              <button
                key={vertical.id}
                type="button"
                onClick={() => onChangeVertical(vertical.id)}
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all cursor-pointer ${
                  isActive
                    ? `bg-[#F7F9FB] ${styles.ring}`
                    : "border-[#DCE3EB] bg-white hover:border-[#9FB0C2]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${styles.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[#526273]">
                      {vertical.handle}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B2B]">
                    {vertical.name}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-[#526273]">
                    {vertical.tagline}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#DCE3EB]/80 pt-3 text-xs">
                  <span className="inline-flex items-center gap-1 text-[#526273]">
                    <MapPin className="h-3.5 w-3.5" />
                    {vertical.coverage.split("·")[0].trim()}
                  </span>
                  <span
                    className={`font-semibold ${
                      isActive ? "text-[#0B1B2B]" : "text-[#526273]"
                    }`}
                  >
                    {isActive ? "Selecionada" : "Ver detalhes"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Vertical Technical Detail Sheet */}
        <div className="mt-6 rounded-2xl border border-[#DCE3EB] bg-[#F7F9FB] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-2xl font-bold text-[#0B1B2B]">
                  {activeVertical.name}
                </h3>
                <span
                  className={`rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium ${
                    accentStyles[activeVertical.accent].badge
                  }`}
                >
                  {activeVertical.coverage}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#243447] sm:text-base">
                {activeVertical.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onStartVerticalTriage(activeVertical.defaultTrack)
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1B2B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16304B] cursor-pointer"
                >
                  Simular triagem para {activeVertical.name}
                  <ArrowRight className="h-4 w-4 text-[#D98218]" />
                </button>
                <a
                  href={activeVertical.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-medium text-[#243447] transition-colors hover:border-[#0B1B2B]"
                >
                  {activeVertical.officialLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {activeVertical.secondaryUrl && (
                  <a
                    href={activeVertical.secondaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-xs font-mono text-[#526273] transition-colors hover:border-[#0B1B2B] hover:text-[#0B1B2B]"
                  >
                    {activeVertical.secondaryLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-xl border border-[#DCE3EB] bg-white p-5">
                <h4 className="font-display text-sm font-bold text-[#0B1B2B]">
                  Escopo principal de atendimento
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {activeVertical.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2.5 text-sm text-[#243447]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9F6E]" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#DCE3EB] bg-white p-5">
                <h4 className="font-display text-sm font-bold text-[#0B1B2B]">
                  Diferenciais operacionais
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {activeVertical.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[#243447]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D98218]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
