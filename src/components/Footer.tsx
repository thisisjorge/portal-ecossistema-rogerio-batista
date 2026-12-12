import { Zap, ExternalLink } from "lucide-react";
import type { ViewMode } from "@/components/Navbar";

interface FooterProps {
  viewMode: ViewMode;
}

export function Footer({ viewMode }: FooterProps) {
  return (
    <footer className="bg-[#0B1B2B] py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#D98218]">
              <Zap className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                Ecossistema Eng. Rogério Batista
              </p>
              <p className="text-xs text-slate-400">
                Aracaju/SE · Atuação em SE, BA, AL, PE, PB e Brasil
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            <a
              href="https://linktr.ee/rjsolucoes_"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              RJ Soluções
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://www.measolutions.com.br/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              m&amp;a solutions
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://tcharge.com.br/links/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              TCharge
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://unifuturo.edu.br/curso-extensao-programa-de-montadores-e-carregadores-veiculares-eletricos"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              Eletroposto Padrão / Extensão
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>
            {viewMode === "equipe"
              ? "Camada de integração comercial e pré-atendimento técnico — visão operacional de demonstração."
              : "Engenharia Elétrica, Energia Solar, Infraestrutura e Mobilidade Elétrica sob o mesmo padrão técnico."}
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            @eng.rogeriobatista
          </p>
        </div>
      </div>
    </footer>
  );
}
