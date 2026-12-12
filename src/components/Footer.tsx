import { ArrowUpRight } from "lucide-react";
import type { ViewMode } from "@/components/Navbar";

interface FooterProps {
  viewMode: ViewMode;
}

export function Footer({ viewMode }: FooterProps) {
  return (
    <footer className="bg-escuro py-12 text-tinta-inversa">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-linha-inversa pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-lg font-bold text-tinta-inversa">
              Eng. Rogério Batista<span className="text-marca-clara">.</span>
            </p>
            <p className="mt-1 text-sm text-tinta-inversa-2">
              Aracaju/SE · Atuação em SE, BA, AL, PE, PB e projetos no Brasil
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-tinta-inversa-2">
            <a
              href="https://linktr.ee/rjsolucoes_"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-tinta-inversa"
            >
              RJ Soluções
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.measolutions.com.br/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-tinta-inversa"
            >
              m&amp;a solutions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://tcharge.com.br/links/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-tinta-inversa"
            >
              TCharge
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://unifuturo.edu.br/curso-extensao-programa-de-montadores-e-carregadores-veiculares-eletricos"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-tinta-inversa"
            >
              Eletroposto Padrão
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-tinta-inversa-2 sm:flex-row">
          <p>
            {viewMode === "equipe"
              ? "Visão operacional para demonstração de triagem comercial e integração das 4 frentes."
              : "Engenharia elétrica, energia solar, infraestrutura de TI e mobilidade elétrica."}
          </p>
          <p className="font-mono">@eng.rogeriobatista</p>
        </div>
      </div>
    </footer>
  );
}
