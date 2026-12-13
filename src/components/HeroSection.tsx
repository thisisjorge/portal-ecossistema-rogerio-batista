"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_CREDENTIALS, LINKEDIN_URL } from "@/data/ecosystem";
import type { ViewMode } from "@/components/Navbar";

interface HeroSectionProps {
  viewMode: ViewMode;
  onStartTriage: () => void;
}

const TECHNICAL_METRICS = [
  { value: "15+", label: "Anos em campo e projetos" },
  { value: "60 a 240 kW", label: "Recarga DC implantada" },
  { value: "7 anos", label: "Automação de rede Energisa" },
  { value: "5 estados", label: "SE · BA · AL · PE · PB" },
];

export function HeroSection({ viewMode, onStartTriage }: HeroSectionProps) {
  return (
    <section id="topo" className="relative bg-escuro text-tinta-inversa">
      {/* Fotografia real de campo (Eletroposto 60 kW) com scrim editorial escuro (ref: NEI / Kempower) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/images/eletroposto-el-viso.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-18"
        />
        <div className="absolute inset-0 bg-escuro/82" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna esquerda (7/12): Autoridade técnica pessoal */}
          <div className="lg:col-span-7">
            <p className="rotulo text-marca-clara">
              Aracaju, Sergipe · SE, BA, AL, PE, PB e Brasil
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold text-tinta-inversa sm:text-5xl lg:text-[3.4rem]">
              Eng. Rogério Batista de Jesus
              <span className="text-marca-clara">.</span>
            </h1>

            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-tinta-inversa-2 sm:text-lg">
              Mais de 15 anos em engenharia elétrica, automação de redes de
              distribuição, manutenção industrial, energia solar e recarga
              veicular. Fundador da R&amp;J Engenharia e Automação, com sete
              anos de campo na Energisa e cinco anos na indústria pela Santista
              S.A.
            </p>

            {/* Formação confirmada no LinkedIn */}
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 border-y border-linha-inversa py-4 text-sm text-tinta-inversa sm:grid-cols-2">
              {PERSONAL_CREDENTIALS.map((cred) => (
                <li key={cred} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marca-clara"
                  />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>

            {/* 2 CTAs objetivos: sólido + ghost (ref: NEI / SPAN) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartTriage}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[var(--r-controle)] bg-marca px-6 text-base font-semibold text-acao-texto touch-manipulation transition-[background-color,transform] duration-150 hover:bg-marca-clara hover:text-tinta active:scale-[0.97] cursor-pointer"
              >
                {viewMode === "cliente"
                  ? "Solicitar atendimento técnico"
                  : "Abrir simulador de triagem"}
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href="#trajetoria"
                className="inline-flex min-h-[48px] items-center rounded-[var(--r-controle)] border border-linha-inversa bg-escuro-elevado px-5 text-sm font-semibold text-tinta-inversa touch-manipulation transition-[border-color,transform] duration-150 hover:border-marca-clara active:scale-[0.97]"
              >
                Ver obras e trajetória
              </a>
            </div>
          </div>

          {/* Coluna direita (5/12): Retrato oficial com bloco off-white de alto contraste (ref: Kempower) */}
          <div className="lg:col-span-5">
            <figure className="rounded-[var(--r-outer)] border border-linha-inversa bg-superficie p-2 text-tinta">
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

      {/* Faixa de KPIs técnicos crus em grid limpo (ref: Kempower / NEI) */}
      <div className="relative border-t border-linha-inversa bg-escuro-elevado">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-linha-inversa px-4 sm:px-6 lg:grid-cols-4 lg:divide-y-0 lg:divide-x lg:px-8">
          {TECHNICAL_METRICS.map((metric) => (
            <div key={metric.label} className="py-5 pr-4 lg:px-6 lg:first:pl-0">
              <dd className="num font-display text-2xl font-bold text-tinta-inversa sm:text-3xl">
                {metric.value}
              </dd>
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-wider text-tinta-inversa-2">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
