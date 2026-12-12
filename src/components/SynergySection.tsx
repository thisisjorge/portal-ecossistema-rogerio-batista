"use client";

import { useState } from "react";
import { SYNERGY_CASES } from "@/data/ecosystem";

export function SynergySection() {
  const [selectedId, setSelectedId] = useState<string>(SYNERGY_CASES[0].id);
  const current =
    SYNERGY_CASES.find((c) => c.id === selectedId) ?? SYNERGY_CASES[0];

  return (
    <section
      id="integracao"
      className="bg-superficie py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Coluna esquerda (4/12): título e seletor de casos reais */}
          <div className="lg:col-span-5">
            <p className="rotulo text-marca">Obras que se conversam</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-tinta sm:text-4xl">
              Uma visita técnica resolve mais de uma frente<span className="text-marca">.</span>
            </h2>
            <p className="mt-3 text-base text-tinta-2">
              Como as equipes de elétrica, solar, TI e mobilidade trabalham
              juntas, o cliente não precisa contratar três fornecedores
              diferentes para o mesmo imóvel.
            </p>

            <div className="mt-8 divide-y divide-linha border-y border-linha">
              {SYNERGY_CASES.map((item) => {
                const active = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex min-h-[56px] w-full items-center justify-between gap-3 py-3.5 text-left text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                      active
                        ? "text-marca"
                        : "text-tinta-2 hover:text-tinta"
                    }`}
                  >
                    <span>{item.title}</span>
                    <span className="font-mono text-xs">
                      {active ? "Ativo" : "Ver"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Coluna direita (7/12): Extrato linear de obra (não 3 cards quadrados) */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="rounded-[var(--r-bloco)] border border-linha-forte bg-fundo p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-tinta sm:text-2xl">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-tinta-2">
                {current.context}
              </p>

              <ol className="mt-6 divide-y divide-linha border-y border-linha">
                {current.steps.map((step) => (
                  <li
                    key={step.phase}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="sm:col-span-4">
                      <span className="block font-mono text-xs font-semibold text-marca">
                        {step.phase}
                      </span>
                      <span className="mt-0.5 block font-display text-sm font-bold text-tinta">
                        {step.company}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-tinta-2 sm:col-span-8">
                      {step.work}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-5">
                <p className="rotulo text-tinta-3">Ganho prático</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-tinta">
                  {current.practicalGain}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
