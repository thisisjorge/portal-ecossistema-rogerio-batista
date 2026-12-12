"use client";

import { useState } from "react";
import { ArrowRight, Layers, TrendingUp } from "lucide-react";
import { SYNERGY_CASES } from "@/data/ecosystem";

export function SynergySection() {
  const [selectedId, setSelectedId] = useState<string>(SYNERGY_CASES[0].id);
  const current =
    SYNERGY_CASES.find((c) => c.id === selectedId) ?? SYNERGY_CASES[0];

  return (
    <section
      id="sinergia"
      className="border-t border-linha bg-superficie py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="rotulo text-marca">
            Visão da equipe · Venda cruzada na base
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-tinta sm:text-4xl">
            Aumento de ticket médio aproveitando quem já é cliente
            <span className="text-marca">.</span>
          </h2>
          <p className="mt-3 text-base text-tinta-2">
            Quem entra por energia solar, adequação elétrica ou franquia de
            recarga já tem perfil técnico para contratar outra frente do grupo
            na mesma obra, sem novo custo de prospecção.
          </p>
        </div>

        {/* 3 abas interativas de jornada */}
        <div
          role="tablist"
          aria-label="Jornadas de venda cruzada"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {SYNERGY_CASES.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`min-h-[44px] rounded-[var(--r-controle)] border px-4 text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                  active
                    ? "border-acao bg-acao text-acao-texto"
                    : "border-linha-forte bg-fundo text-tinta-2 hover:border-tinta hover:text-tinta"
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Painel da jornada selecionada */}
        <div className="mt-6 rounded-[var(--r-bloco)] border border-linha-forte bg-fundo p-6 sm:p-8">
          {/* 3 etapas conectadas */}
          <ol className="grid grid-cols-1 gap-6 divide-y divide-linha lg:grid-cols-3 lg:divide-y-0 lg:divide-x">
            {current.steps.map((step, index) => (
              <li
                key={step.stage}
                className={`pt-4 first:pt-0 lg:pt-0 ${
                  index > 0 ? "lg:pl-6" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-marca">
                    {step.stage}
                  </span>
                  {index < current.steps.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-tinta-3 lg:block" />
                  )}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-tinta">
                  {step.company}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-tinta-2">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          {/* Bloco inferior dividido em 2 colunas */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-linha-forte pt-6 lg:grid-cols-12">
            <div className="flex items-start gap-3.5 lg:col-span-7">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--r-controle)] bg-acao text-marca-clara">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-tinta">
                  Como a oportunidade é capturada na prática
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-tinta-2">
                  {current.captureInPractice}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-linha pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
              <div>
                <p className="rotulo text-tinta-3">Resultado comercial</p>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-tinta">
                  {current.commercialResult}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
