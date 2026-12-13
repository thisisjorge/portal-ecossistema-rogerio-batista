"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  PERSONAL_CREDENTIALS,
  LINKEDIN_URL,
} from "@/data/ecosystem";
import type { ViewMode } from "@/components/Navbar";

interface HeroSectionProps {
  viewMode: ViewMode;
  onStartTriage: () => void;
}

export function HeroSection({
  viewMode,
  onStartTriage,
}: HeroSectionProps) {
  return (
    <section id="topo" className="bg-fundo pt-10 sm:pt-14 lg:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna esquerda (7/12): Autoridade técnica pessoal */}
          <div className="lg:col-span-7">
            <p className="rotulo text-marca">
              Aracaju, Sergipe · Atuação em SE, BA, AL, PE, PB e Brasil
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold text-tinta sm:text-5xl lg:text-[3.35rem]">
              Eng. Rogério Batista de Jesus
              <span className="text-marca">.</span>
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-tinta-2 sm:text-lg">
              Mais de 15 anos em engenharia elétrica, automação de redes de
              distribuição, manutenção industrial, energia solar e recarga
              veicular. Fundador da R&amp;J Engenharia e Automação, com sete
              anos de campo na Energisa e cinco anos na indústria pela Santista
              S.A.
            </p>

            {/* Formação e títulos confirmados no LinkedIn */}
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 border-y border-linha py-4 text-sm text-tinta sm:grid-cols-2">
              {PERSONAL_CREDENTIALS.map((cred) => (
                <li key={cred} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marca"
                  />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartTriage}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[var(--r-controle)] bg-acao px-6 text-base font-semibold text-acao-texto touch-manipulation transition-[background-color,transform] duration-150 hover:bg-acao-forte active:scale-[0.97] cursor-pointer"
              >
                {viewMode === "cliente"
                  ? "Solicitar atendimento técnico"
                  : "Abrir simulador de triagem"}
                <ArrowUpRight className="h-4 w-4 text-marca-clara" />
              </button>

              <a
                href="#trajetoria"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-tinta underline decoration-linha-forte underline-offset-4 touch-manipulation transition-colors duration-150 hover:decoration-marca"
              >
                Ver obras e trajetória
              </a>
            </div>
          </div>

          {/* Coluna direita (5/12): Retrato oficial com raio concêntrico (20px outer / 8px pad / 12px inner) */}
          <div className="lg:col-span-5">
            <figure className="rounded-[var(--r-outer)] border border-linha-forte bg-superficie p-2">
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-[var(--r-inner)] bg-rebaixo">
                <Image
                  src="/images/rogerio-perfil.jpg"
                  alt="Retrato oficial do Eng. Rogério Batista de Jesus"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-2.5 pt-3 pb-1.5 text-xs">
                <div className="min-w-0">
                  <span className="block truncate font-display text-sm font-bold text-tinta">
                    Rogério Batista de Jesus
                  </span>
                  <span className="block truncate text-tinta-3">
                    Engenheiro Eletricista · Perito · @eng.rogeriobatista
                  </span>
                </div>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1 font-mono font-medium text-marca underline-offset-4 hover:underline"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Costura escura com fatos reais da operação */}
      <div className="mt-14 bg-escuro text-tinta-inversa lg:mt-16">
        <dl className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-7 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="border-b border-linha-inversa pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
            <dt className="text-xs text-tinta-inversa-2">
              Experiência em campo e projetos
            </dt>
            <dd className="num mt-1 font-display text-2xl font-bold text-tinta-inversa">
              +15 anos
            </dd>
          </div>
          <div className="border-b border-linha-inversa pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
            <dt className="text-xs text-tinta-inversa-2">
              Atuação direta no Nordeste
            </dt>
            <dd className="mt-1 font-mono text-base font-medium text-marca-clara">
              SE · BA · AL · PE · PB
            </dd>
          </div>
          <div>
            <dt className="text-xs text-tinta-inversa-2">
              Frentes empresariais coordenadas
            </dt>
            <dd className="mt-1 text-sm font-medium text-tinta-inversa">
              RJ Soluções, m&amp;a solutions, TCharge e Eletroposto Padrão
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
