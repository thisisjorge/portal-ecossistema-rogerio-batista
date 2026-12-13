"use client";

import { useState, useMemo } from "react";
import { Copy, Check, Send } from "lucide-react";
import {
  TRIAGE_TRACKS,
  REGIONS,
  DEMO_PRESETS,
  type TriageTrackId,
} from "@/data/ecosystem";
import type { ViewMode } from "@/components/Navbar";

interface TriageSimulatorProps {
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  selectedTrack: TriageTrackId;
  onChangeTrack: (track: TriageTrackId) => void;
}

const DEMO_WHATSAPP_NUMBER = "557988453785";

export function TriageSimulator({
  viewMode,
  onChangeViewMode,
  selectedTrack,
  onChangeTrack,
}: TriageSimulatorProps) {
  const trackConfig = TRIAGE_TRACKS[selectedTrack];
  const isTeamView = viewMode === "equipe";

  const [profile, setProfile] = useState<string>(trackConfig.profiles[0]);
  const [region, setRegion] = useState<string>(REGIONS[0]);
  const [need, setNeed] = useState<string>(trackConfig.needs[0]);
  const [contactName, setContactName] = useState<string>("");
  const [extraNote, setExtraNote] = useState<string>("");
  const [includeSynergy, setIncludeSynergy] = useState<boolean>(true);
  const [outputTab, setOutputTab] = useState<"whatsapp" | "crm">("whatsapp");
  const [copied, setCopied] = useState<boolean>(false);

  const handleTrackSwitch = (newTrack: TriageTrackId) => {
    onChangeTrack(newTrack);
    const next = TRIAGE_TRACKS[newTrack];
    setProfile(next.profiles[0]);
    setNeed(next.needs[0]);
  };

  const applyPreset = (presetIndex: number) => {
    const preset = DEMO_PRESETS[presetIndex];
    if (!preset) return;
    onChangeTrack(preset.track);
    setProfile(preset.profile);
    setRegion(preset.region);
    setNeed(preset.need);
    setContactName(preset.contactName);
    setExtraNote(preset.extraNote);
    setIncludeSynergy(true);
  };

  const protocolId = useMemo(() => {
    const prefixMap: Record<TriageTrackId, string> = {
      eletrico_solar: "SOL",
      laudo_pericia: "PER",
      eletroposto_tcharge: "ELP",
      curso_montador: "CUR",
    };
    const seed =
      (profile.length * 13 + region.length * 7 + need.length * 3) % 900;
    return `RB-${prefixMap[selectedTrack]}-${100 + seed}`;
  }, [selectedTrack, profile, region, need]);

  const activeProfile = trackConfig.profiles.includes(profile)
    ? profile
    : trackConfig.profiles[0];
  const activeNeed = trackConfig.needs.includes(need)
    ? need
    : trackConfig.needs[0];

  const whatsappMessage = useMemo(() => {
    const lines = [
      `*ATENDIMENTO: ENG. ROGÉRIO BATISTA*`,
      `Protocolo: ${protocolId}`,
      `Empresa: ${trackConfig.routedBrand}`,
      `Equipe destino: ${trackConfig.responsibleTeam}`,
      ``,
      `*Dados informados:*`,
      `- Nome ou empresa: ${contactName.trim() || "Não informado"}`,
      `- Serviço: ${trackConfig.label}`,
      `- Perfil: ${activeProfile}`,
      `- Cidade / Estado: ${region}`,
      `- Necessidade principal: ${activeNeed}`,
    ];

    if (extraNote.trim()) {
      lines.push(`- Observação: ${extraNote.trim()}`);
    }

    if (includeSynergy) {
      lines.push(
        ``,
        `*Avaliação complementar solicitada:*`,
        `+ ${trackConfig.synergySuggestion.targetBrand}: ${trackConfig.synergySuggestion.title}`
      );
    }

    lines.push(
      ``,
      `*Documento para agilizar o orçamento:*`,
      `${trackConfig.requiredDocs[0]}.`
    );

    return lines.join("\n");
  }, [
    protocolId,
    trackConfig,
    contactName,
    activeProfile,
    region,
    activeNeed,
    extraNote,
    includeSynergy,
  ]);

  const crmPayload = useMemo(
    () => ({
      protocolo: protocolId,
      origem: "portal_rogerio_batista",
      vertical_principal: trackConfig.routedBrand,
      equipe_destino: trackConfig.responsibleTeam,
      sla_alvo: trackConfig.sla,
      lead: {
        nome: contactName.trim() || "Não informado",
        perfil: activeProfile,
        regiao: region,
        necessidade: activeNeed,
        observacao: extraNote.trim() || null,
      },
      sinergia_cross_sell: includeSynergy
        ? {
            ativa: true,
            vertical_sugerida: trackConfig.synergySuggestion.targetBrand,
            oferta: trackConfig.synergySuggestion.title,
          }
        : { ativa: false },
      checklist_pre_orcamento: trackConfig.requiredDocs,
    }),
    [
      protocolId,
      trackConfig,
      contactName,
      activeProfile,
      region,
      activeNeed,
      extraNote,
      includeSynergy,
    ]
  );

  const handleCopy = async () => {
    const textToCopy =
      outputTab === "whatsapp"
        ? whatsappMessage
        : JSON.stringify(crmPayload, null, 2);
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      id="triagem"
      className="border-y border-linha bg-fundo py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Moldura do capítulo com alternador à direita */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="rotulo text-marca">
              {isTeamView ? "Bastidores da triagem" : "Orçamento direto"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-tinta sm:text-4xl">
              {isTeamView
                ? "Como o pedido chega pronto na equipe"
                : "Responda 3 perguntas e mande direto no WhatsApp"}
              <span className="text-marca">.</span>
            </h2>
            <p className="mt-3 text-base text-tinta-2">
              {isTeamView
                ? "A triagem coleta perfil, cidade e escopo antes do primeiro oi, roteia para a frente certa e já gera a ficha do CRM."
                : "Em menos de um minuto você informa o básico da sua obra ou imóvel e já fala com a equipe técnica certa."}
            </p>
          </div>

          <div
            role="group"
            aria-label="Modo do simulador"
            className="inline-flex self-start rounded-[var(--r-controle)] border border-linha-forte bg-superficie p-0.5 text-xs lg:self-auto"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode("cliente")}
              className={`min-h-[38px] rounded-[6px] px-3.5 font-medium transition-colors duration-150 cursor-pointer ${
                !isTeamView
                  ? "bg-acao text-acao-texto"
                  : "text-tinta-2 hover:text-tinta"
              }`}
            >
              Visão do Cliente
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode("equipe")}
              className={`min-h-[38px] rounded-[6px] px-3.5 font-medium transition-colors duration-150 cursor-pointer ${
                isTeamView
                  ? "bg-marca text-acao-texto"
                  : "text-tinta-2 hover:text-tinta"
              }`}
            >
              Visão da Equipe
            </button>
          </div>
        </div>

        {/* Cenários prontos de 1 clique: visíveis apenas na Visão da Equipe */}
        {isTeamView && (
          <div className="mt-8 border-y border-linha py-4">
            <p className="rotulo text-tinta-3">
              Cenários rápidos para testar na reunião
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {DEMO_PRESETS.map((preset, idx) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(idx)}
                  className="min-h-[40px] rounded-[var(--r-controle)] border border-linha-forte bg-superficie px-3.5 text-xs font-medium text-tinta transition-colors duration-150 hover:border-marca hover:text-marca cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bancada dividida 7/5 */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* ESQUERDA (7/12): formulário limpo */}
          <div className="rounded-[var(--r-bloco)] border border-linha-forte bg-superficie p-6 sm:p-8 lg:col-span-7">
            <div>
              <span className="block font-display text-base font-bold text-tinta">
                1. Qual serviço você precisa?
              </span>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(Object.keys(TRIAGE_TRACKS) as TriageTrackId[]).map((key) => {
                  const item = TRIAGE_TRACKS[key];
                  const isSelected = key === selectedTrack;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleTrackSwitch(key)}
                      className={`min-h-[56px] rounded-[var(--r-controle)] border px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? "border-acao bg-acao text-acao-texto"
                          : "border-linha-forte bg-fundo text-tinta hover:border-tinta"
                      }`}
                    >
                      <span className="block font-display text-sm font-bold">
                        {item.shortLabel}
                      </span>
                      <span
                        className={`mt-0.5 block text-xs ${
                          isSelected ? "text-tinta-inversa-2" : "text-tinta-3"
                        }`}
                      >
                        {item.routedBrand}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-6 border-t border-linha pt-6">
              <div>
                <span className="block font-display text-base font-bold text-tinta">
                  2. Tipo de imóvel ou atendimento
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {trackConfig.profiles.map((item) => {
                    const active = activeProfile === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setProfile(item)}
                        className={`min-h-[40px] rounded-[var(--r-controle)] border px-3.5 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                          active
                            ? "border-marca bg-marca-suave text-tinta"
                            : "border-linha-forte bg-superficie text-tinta-2 hover:border-tinta hover:text-tinta"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="triage-region"
                    className="block font-display text-base font-bold text-tinta"
                  >
                    3. Cidade e estado
                  </label>
                  <select
                    id="triage-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-2 min-h-[44px] w-full rounded-[var(--r-controle)] border border-linha-forte bg-superficie px-3.5 text-base sm:text-sm text-tinta touch-manipulation"
                  >
                    {REGIONS.map((reg) => (
                      <option key={reg} value={reg}>
                        {reg}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="triage-need"
                    className="block font-display text-base font-bold text-tinta"
                  >
                    4. O que precisa resolver
                  </label>
                  <select
                    id="triage-need"
                    value={activeNeed}
                    onChange={(e) => setNeed(e.target.value)}
                    className="mt-2 min-h-[44px] w-full rounded-[var(--r-controle)] border border-linha-forte bg-superficie px-3.5 text-base sm:text-sm text-tinta touch-manipulation"
                  >
                    {trackConfig.needs.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="triage-name"
                    className="block text-sm font-medium text-tinta-2"
                  >
                    Seu nome ou empresa (opcional)
                  </label>
                  <input
                    id="triage-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ex.: Carlos Eduardo / Clínica Jardins"
                    className="mt-1.5 min-h-[44px] w-full rounded-[var(--r-controle)] border border-linha-forte bg-superficie px-3.5 text-base sm:text-sm text-tinta placeholder:text-tinta-3"
                  />
                </div>
                <div>
                  <label
                    htmlFor="triage-note"
                    className="block text-sm font-medium text-tinta-2"
                  >
                    Detalhe rápido (conta de luz, vagas ou prazo)
                  </label>
                  <input
                    id="triage-note"
                    type="text"
                    value={extraNote}
                    onChange={(e) => setExtraNote(e.target.value)}
                    placeholder="Ex.: Fatura Energisa em torno de R$ 2.500"
                    className="mt-1.5 min-h-[44px] w-full rounded-[var(--r-controle)] border border-linha-forte bg-superficie px-3.5 text-base sm:text-sm text-tinta placeholder:text-tinta-3"
                  />
                </div>
              </div>

              {/* Opção de serviço complementar */}
              <div className="border-t border-linha pt-5">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSynergy}
                    onChange={(e) => setIncludeSynergy(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[var(--ok)]"
                  />
                  <div className="text-sm leading-relaxed">
                    <span className="font-semibold text-tinta">
                      {isTeamView
                        ? `Cross-sell sugerido (${trackConfig.synergySuggestion.targetBrand}): `
                        : "Quero aproveitar a visita e avaliar também: "}
                    </span>
                    <span className="text-tinta-2">
                      {trackConfig.synergySuggestion.title}.{" "}
                      {trackConfig.synergySuggestion.description}
                    </span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* DIREITA (5/12): Folha limpa do Cliente OU Console técnico da Equipe */}
          {!isTeamView ? (
            <div className="rounded-[var(--r-bloco)] border border-linha-forte bg-superficie p-6 sm:p-8 lg:col-span-5">
              <p className="rotulo text-tinta-3">Resumo do pedido</p>
              <h3 className="mt-1 font-display text-xl font-bold text-tinta">
                {trackConfig.routedBrand}
              </h3>

              <dl className="mt-5 divide-y divide-linha text-sm">
                <div className="py-3">
                  <dt className="text-xs text-tinta-3">Serviço</dt>
                  <dd className="mt-0.5 font-medium text-tinta">
                    {trackConfig.label}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-tinta-3">Perfil</dt>
                  <dd className="mt-0.5 font-medium text-tinta">
                    {activeProfile}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-tinta-3">Local</dt>
                  <dd className="mt-0.5 font-medium text-tinta">{region}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-tinta-3">Necessidade</dt>
                  <dd className="mt-0.5 font-medium text-tinta">
                    {activeNeed}
                  </dd>
                </div>
                {includeSynergy && (
                  <div className="py-3">
                    <dt className="text-xs font-semibold text-ok">
                      Avaliação complementar incluída
                    </dt>
                    <dd className="mt-0.5 text-tinta-2">
                      {trackConfig.synergySuggestion.title} (
                      {trackConfig.synergySuggestion.targetBrand})
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 border-t border-linha pt-4">
                <p className="text-xs font-semibold text-tinta-2">
                  Se puder, já deixe separado para enviar na conversa:
                </p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-tinta-3">
                  {trackConfig.requiredDocs.map((doc) => (
                    <li key={doc}>• {doc}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--r-controle)] bg-ok px-5 text-base font-semibold text-acao-texto touch-manipulation transition-[background-color,transform] duration-150 hover:bg-ok-forte active:scale-[0.97]"
                >
                  <Send className="h-4 w-4" />
                  Solicitar orçamento no WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-[var(--r-bloco)] bg-escuro p-6 text-tinta-inversa sm:p-7 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linha-inversa pb-4">
                <div>
                  <span className="font-mono text-xs text-marca-clara">
                    {protocolId}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-tinta-inversa">
                    Saída para equipe e CRM
                  </h3>
                </div>

                <div className="inline-flex rounded-[var(--r-controle)] border border-linha-inversa bg-escuro-elevado p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setOutputTab("whatsapp")}
                    className={`min-h-[34px] rounded-[6px] px-3 font-medium transition-colors duration-150 cursor-pointer ${
                      outputTab === "whatsapp"
                        ? "bg-ok text-acao-texto"
                        : "text-tinta-inversa-2 hover:text-tinta-inversa"
                    }`}
                  >
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutputTab("crm")}
                    className={`min-h-[34px] rounded-[6px] px-3 font-medium transition-colors duration-150 cursor-pointer ${
                      outputTab === "crm"
                        ? "bg-marca text-acao-texto"
                        : "text-tinta-inversa-2 hover:text-tinta-inversa"
                    }`}
                  >
                    CRM / JSON
                  </button>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-4 border-b border-linha-inversa pb-4 text-xs">
                <div>
                  <dt className="text-tinta-inversa-2">Equipe roteada</dt>
                  <dd className="mt-1 font-medium text-tinta-inversa">
                    {trackConfig.responsibleTeam}
                  </dd>
                </div>
                <div>
                  <dt className="text-tinta-inversa-2">Prazo de resposta</dt>
                  <dd className="mt-1 font-medium text-marca-clara">
                    {trackConfig.sla}
                  </dd>
                </div>
              </dl>

              <div className="mt-4">
                {outputTab === "whatsapp" ? (
                  <div className="rounded-[var(--r-controle)] border border-linha-inversa bg-escuro-elevado p-4 font-sans text-xs leading-relaxed text-tinta-inversa whitespace-pre-wrap">
                    {whatsappMessage}
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-[var(--r-controle)] border border-linha-inversa bg-escuro-elevado p-4 font-mono text-xs leading-relaxed text-marca-clara">
                    <pre>{JSON.stringify(crmPayload, null, 2)}</pre>
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-linha-inversa pt-4 text-xs text-tinta-inversa-2">
                <p className="font-semibold text-tinta-inversa">
                  Checklist automático de pré-orçamento:
                </p>
                <ul className="mt-1.5 space-y-1">
                  {trackConfig.requiredDocs.map((doc) => (
                    <li key={doc}>• {doc}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[var(--r-controle)] bg-ok px-4 text-sm font-semibold text-acao-texto transition-colors duration-150 hover:bg-ok-forte"
                >
                  <Send className="h-4 w-4" />
                  Enviar para WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-[var(--r-controle)] border border-linha-inversa bg-escuro-elevado px-4 text-sm font-medium text-tinta-inversa transition-colors duration-150 hover:border-tinta-inversa cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-marca-clara" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 text-center text-xs text-tinta-inversa-2">
                Modo demonstração: o envio direciona para o WhatsApp de teste da
                apresentação.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
