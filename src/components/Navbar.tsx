"use client";

import { Zap, Compass, Layers, ArrowDownRight, User, Wrench } from "lucide-react";

export type ViewMode = "cliente" | "equipe";

interface NavbarProps {
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  onStartTriage: () => void;
}

export function Navbar({
  viewMode,
  onChangeViewMode,
  onStartTriage,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE3EB]/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#topo" className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1B2B] text-[#D98218]">
            <Zap className="h-4.5 w-4.5 stroke-[2.2]" />
          </div>
          <div className="leading-tight truncate">
            <span className="block truncate font-display text-sm font-bold tracking-tight text-[#0B1B2B]">
              Eng. Rogério Batista
            </span>
            <span className="hidden truncate text-xs text-[#526273] sm:block">
              Ecossistema de Engenharia &amp; Mobilidade
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#243447] lg:flex">
          <a
            href="#verticais"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0B1B2B]"
          >
            <Compass className="h-3.5 w-3.5 text-[#526273]" />
            Verticais
          </a>
          <a
            href="#triagem"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0B1B2B]"
          >
            <Zap className="h-3.5 w-3.5 text-[#D98218]" />
            {viewMode === "cliente" ? "Solicitar Orçamento" : "Triagem Inteligente"}
          </a>
          <a
            href="#sinergia"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0B1B2B]"
          >
            <Layers className="h-3.5 w-3.5 text-[#0E9F6E]" />
            Sinergia
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Discrete Client vs Team Mode Toggle */}
          <div
            role="group"
            aria-label="Modo de visualização"
            className="inline-flex items-center rounded-lg border border-[#DCE3EB] bg-[#F7F9FB] p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode("cliente")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors cursor-pointer ${
                viewMode === "cliente"
                  ? "bg-[#0B1B2B] text-white shadow-xs"
                  : "text-[#526273] hover:text-[#0B1B2B]"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Visão do Cliente</span>
              <span className="sm:hidden">Cliente</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode("equipe")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors cursor-pointer ${
                viewMode === "equipe"
                  ? "bg-[#D98218] text-[#0B1B2B] font-semibold shadow-xs"
                  : "text-[#526273] hover:text-[#0B1B2B]"
              }`}
            >
              <Wrench className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Visão da Equipe</span>
              <span className="sm:hidden">Equipe</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onStartTriage}
            className="hidden items-center gap-1.5 rounded-lg bg-[#0B1B2B] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#16304B] sm:inline-flex cursor-pointer"
          >
            {viewMode === "cliente" ? "Orçamento" : "Simular"}
            <ArrowDownRight className="h-4 w-4 text-[#D98218]" />
          </button>
        </div>
      </div>
    </header>
  );
}
