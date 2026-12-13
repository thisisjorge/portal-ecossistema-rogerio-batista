"use client";

interface NavbarProps {
  onStartTriage: () => void;
}

export function Navbar({ onStartTriage }: NavbarProps) {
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

        <nav className="hidden items-center gap-7 text-sm font-medium text-tinta-2 md:flex">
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
            Atendimento
          </a>
        </nav>

        <button
          type="button"
          onClick={onStartTriage}
          className="inline-flex min-h-[40px] items-center rounded-[var(--r-controle)] bg-acao px-4 text-sm font-semibold text-acao-texto touch-manipulation transition-[background-color,transform] duration-150 hover:bg-acao-forte active:scale-[0.97] cursor-pointer"
        >
          Falar agora
        </button>
      </div>
    </header>
  );
}
