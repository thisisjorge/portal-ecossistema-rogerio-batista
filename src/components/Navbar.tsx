"use client";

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
    <header className="sticky top-0 z-10 border-b border-linha bg-fundo">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#topo" className="min-w-0 leading-tight">
          <span className="block truncate font-display text-base font-bold tracking-tight text-tinta">
            Eng. Rogério Batista<span className="text-marca">.</span>
          </span>
          <span className="hidden truncate text-xs text-tinta-3 sm:block">
            Engenharia Elétrica, Perícias e Mobilidade
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-tinta-2 lg:flex">
          <a
            href="#atuacao"
            className="transition-colors duration-150 hover:text-tinta"
          >
            Atuação
          </a>
          <a
            href="#trajetoria"
            className="transition-colors duration-150 hover:text-tinta"
          >
            Trajetória
          </a>
          <a
            href="#empresas"
            className="transition-colors duration-150 hover:text-tinta"
          >
            Empresas
          </a>
          <a
            href="#triagem"
            className="transition-colors duration-150 hover:text-tinta"
          >
            {viewMode === "cliente" ? "Atendimento" : "Triagem"}
          </a>
          {viewMode === "equipe" && (
            <a
              href="#sinergia"
              className="transition-colors duration-150 hover:text-tinta"
            >
              Sinergia
            </a>
          )}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Alternar modo de visualização"
            className="inline-flex rounded-[var(--r-controle)] border border-linha-forte bg-superficie p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode("cliente")}
              className={`min-h-[36px] rounded-[6px] px-3 font-medium transition-colors duration-150 cursor-pointer ${
                viewMode === "cliente"
                  ? "bg-acao text-acao-texto"
                  : "text-tinta-2 hover:text-tinta"
              }`}
            >
              <span className="hidden sm:inline">Visão do Cliente</span>
              <span className="sm:hidden">Cliente</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode("equipe")}
              className={`min-h-[36px] rounded-[6px] px-3 font-medium transition-colors duration-150 cursor-pointer ${
                viewMode === "equipe"
                  ? "bg-marca text-acao-texto"
                  : "text-tinta-2 hover:text-tinta"
              }`}
            >
              <span className="hidden sm:inline">Visão da Equipe</span>
              <span className="sm:hidden">Equipe</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onStartTriage}
            className="hidden min-h-[40px] items-center rounded-[var(--r-controle)] bg-acao px-4 text-sm font-semibold text-acao-texto transition-colors duration-150 hover:bg-acao-forte sm:inline-flex cursor-pointer"
          >
            {viewMode === "cliente" ? "Falar agora" : "Triagem"}
          </button>
        </div>
      </div>
    </header>
  );
}
