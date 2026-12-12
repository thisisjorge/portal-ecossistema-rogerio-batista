"use client";

import { useState } from "react";
import { ArrowRight, Layers, TrendingUp } from "lucide-react";
import { SYNERGY_CASES } from "@/data/ecosystem";

export function SynergySection() {
  const [selectedId, setSelectedId] = useState<string>(SYNERGY_CASES[0].id);
  const current =
    SYNERGY_CASES.find((c) => c.id === selectedId) ?? SYNERGY_CASES[0];

  return (
    <section id="sinergia" className="border-b border-[#DCE3EB] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1B2B] sm:text-3xl">
            Sinergia entre empresas: aumento de ticket sem nova prospecção
          </h2>
          <p className="mt-3 text-base text-[#526273]">
            Um cliente que entra por energia solar ou adequação elétrica já
            possui perfil técnico para mobilidade elétrica, redes estruturadas
            ou segurança. O portal transforma esse cruzamento em processo.
          </p>
        </div>

        {/* Scenario Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {SYNERGY_CASES.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[#0B1B2B] bg-[#0B1B2B] text-white"
                    : "border-[#DCE3EB] bg-[#F7F9FB] text-[#243447] hover:border-[#9FB0C2]"
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Visual Flow Card */}
        <div className="mt-6 rounded-2xl border border-[#DCE3EB] bg-[#F7F9FB] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {current.flowSteps.map((step, index) => (
              <div
                key={step.stage}
                className="relative flex flex-col justify-between rounded-xl border border-[#DCE3EB] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#D98218]">
                      Etapa {index + 1} · {step.stage}
                    </span>
                    {index < current.flowSteps.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 text-[#9FB0C2] lg:block" />
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#0B1B2B]">
                    {step.brand}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526273]">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#DCE3EB] bg-white p-5 lg:grid-cols-12 lg:items-center">
            <div className="flex items-start gap-3 lg:col-span-7">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1B2B] text-[#0E9F6E]">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0B1B2B]">
                  Como a oportunidade é capturada na prática
                </p>
                <p className="mt-1 text-sm text-[#243447]">
                  {current.expansionAction}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#DCE3EB] pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
              <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-[#D98218]" />
              <div>
                <p className="text-xs font-semibold text-[#526273]">
                  Resultado comercial
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#0B1B2B]">
                  {current.businessImpact}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
