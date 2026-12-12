"use client";

import { useState, useMemo } from "react";
import {
  Zap,
  FileCheck2,
  PlugZap,
  GraduationCap,
  MessageSquare,
  Database,
  Copy,
  Check,
  Sparkles,
  Send,
  Clock,
  FileText,
  ShieldCheck,
  User,
  Wrench,
} from "lucide-react";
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

const trackIcons: Record<TriageTrackId, typeof Zap> = {
  eletrico_solar: Zap,
  laudo_pericia: FileCheck2,
  eletroposto_tcharge: PlugZap,
  curso_montador: GraduationCap,
};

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
      `*ATENDIMENTO — ECOSSISTEMA ENG. ROGÉRIO BATISTA*`,
      `Protocolo: ${protocolId}`,
      `Vertical: ${trackConfig.routedBrand}`,
      `Equipe destino: ${trackConfig.responsibleTeam}`,
      ``,
      `*Dados da solicitação:*`,
      `- Nome / Empresa: ${contactName.trim() || "Não informado"}`,
      `- Frente: ${trackConfig.label}`,
      `- Perfil: ${activeProfile}`,
      `- Localização: ${region}`,
      `- Necessidade principal: ${activeNeed}`,
    ];

    if (extraNote.trim()) {
      lines.push(`- Observação: ${extraNote.trim()}`);
    }

    if (includeSynergy) {
      lines.push(
        ``,
        `*Serviço complementar de interesse:*`,
        `+ ${trackConfig.synergySuggestion.targetBrand}: ${trackConfig.synergySuggestion.title}`
      );
    }

    lines.push(
      ``,
      `*Próximo passo:*`,
      `Enviar: ${trackConfig.requiredDocs[0]}.`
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
      origem: "portal_unificado_ecossistema",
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
      className="border-b border-[#DCE3EB] bg-[#F7F9FB] bg-light-grid py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1B2B] sm:text-3xl">
              {isTeamView
                ? "Simulador de Triagem Inteligente (Bastidores)"
                : "Solicite seu orçamento ou atendimento técnico"}
            </h2>
            <p className="mt-2.5 text-base text-[#526273]">
              {isTeamView
                ? "Visualização operacional: veja como os dados técnicos são qualificados, roteados para a equipe certa e estruturados em tempo real para WhatsApp e CRM."
                : "Escolha a frente desejada e responda 3 perguntas rápidas. Seu pedido já chega organizado no WhatsApp da nossa equipe técnica para um retorno mais ágil."}
            </p>
          </div>

          {/* Inline mirror of the mode toggle */}
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white p-1 text-xs">
              <button
                type="button"
                onClick={() => onChangeViewMode("cliente")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition-colors cursor-pointer ${
                  !isTeamView
                    ? "bg-[#0B1B2B] text-white"
                    : "text-[#526273] hover:text-[#0B1B2B]"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                Visão do Cliente
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode("equipe")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition-colors cursor-pointer ${
                  isTeamView
                    ? "bg-[#D98218] text-[#0B1B2B] font-semibold"
                    : "text-[#526273] hover:text-[#0B1B2B]"
                }`}
              >
                <Wrench className="h-3.5 w-3.5" />
                Visão da Equipe
              </button>
            </div>
          </div>
        </div>

        {/* Quick Demo Presets — Team View ONLY */}
        {isTeamView && (
          <div className="mt-6 rounded-xl border border-amber-200/80 bg-amber-50/70 p-4">
            <span className="block text-xs font-semibold text-[#0B1B2B]">
              Cenários prontos para demonstração ao vivo (1 clique):
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {DEMO_PRESETS.map((preset, idx) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(idx)}
                  className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#243447] transition-colors hover:border-[#0B1B2B] hover:text-[#0B1B2B] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Split Interactive Workbench */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Qualification form */}
          <div className="rounded-2xl border border-[#DCE3EB] bg-white p-6 shadow-sm lg:col-span-7 sm:p-7">
            {/* Step 1: Track selection */}
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#0B1B2B]">
                  {isTeamView
                    ? "1. Frente desejada"
                    : "1. Qual serviço você precisa hoje?"}
                </span>
                {isTeamView && (
                  <span className="font-mono text-xs text-[#526273]">
                    Roteamento automático
                  </span>
                )}
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(Object.keys(TRIAGE_TRACKS) as TriageTrackId[]).map((key) => {
                  const item = TRIAGE_TRACKS[key];
                  const Icon = trackIcons[key];
                  const isSelected = key === selectedTrack;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleTrackSwitch(key)}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#0B1B2B] bg-[#0B1B2B] text-white"
                          : "border-[#DCE3EB] bg-[#F7F9FB] text-[#243447] hover:border-[#9FB0C2]"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          isSelected
                            ? "bg-white/12 text-[#D98218]"
                            : "bg-white text-[#0B1B2B] border border-[#DCE3EB]"
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block truncate font-display text-sm font-semibold">
                          {item.shortLabel}
                        </span>
                        <span
                          className={`block truncate text-xs ${
                            isSelected ? "text-slate-300" : "text-[#526273]"
                          }`}
                        >
                          {item.routedBrand}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: 3 Quick Qualification Questions */}
            <div className="mt-6 space-y-5 border-t border-[#DCE3EB] pt-6">
              <div>
                <label className="block font-display text-sm font-bold text-[#0B1B2B]">
                  2. Perfil do imóvel ou atendimento
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {trackConfig.profiles.map((item) => {
                    const active = activeProfile === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setProfile(item)}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[#D98218] bg-amber-50 text-[#0B1B2B]"
                            : "border-[#DCE3EB] bg-white text-[#243447] hover:border-[#9FB0C2]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="triage-region"
                    className="block font-display text-sm font-bold text-[#0B1B2B]"
                  >
                    3. Cidade / Estado
                  </label>
                  <select
                    id="triage-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1B2B] focus:border-[#0B1B2B] focus:outline-none"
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
                    className="block font-display text-sm font-bold text-[#0B1B2B]"
                  >
                    4. Necessidade principal
                  </label>
                  <select
                    id="triage-need"
                    value={activeNeed}
                    onChange={(e) => setNeed(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1B2B] focus:border-[#0B1B2B] focus:outline-none"
                  >
                    {trackConfig.needs.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Optional context fields */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="triage-name"
                    className="block text-xs font-semibold text-[#526273]"
                  >
                    Seu nome ou empresa (opcional)
                  </label>
                  <input
                    id="triage-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ex: João Silva / Cond. Jardins"
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#0B1B2B] focus:border-[#0B1B2B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="triage-note"
                    className="block text-xs font-semibold text-[#526273]"
                  >
                    Detalhe breve (valor da conta, vagas ou prazo)
                  </label>
                  <input
                    id="triage-note"
                    type="text"
                    value={extraNote}
                    onChange={(e) => setExtraNote(e.target.value)}
                    placeholder="Ex: Conta média R$ 2.500/mês"
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#0B1B2B] focus:border-[#0B1B2B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Complementary Service Option */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSynergy}
                    onChange={(e) => setIncludeSynergy(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-emerald-400 accent-[#0E9F6E]"
                  />
                  <div className="text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0B1B2B]">
                        <Sparkles className="h-3.5 w-3.5 text-[#0E9F6E]" />
                        {isTeamView
                          ? "Sinergia automática detectada:"
                          : "Deseja aproveitar e incluir uma avaliação complementar?"}
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-xs font-medium text-emerald-800 border border-emerald-200">
                        {trackConfig.synergySuggestion.targetBrand}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#243447]">
                      <strong>{trackConfig.synergySuggestion.title}.</strong>{" "}
                      {trackConfig.synergySuggestion.description}
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Client Summary OR Full Team Technical Output */}
          {!isTeamView ? (
            <div className="flex flex-col justify-between rounded-2xl border border-[#1E3349] bg-[#0B1B2B] p-6 text-white shadow-lg lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="font-display text-base font-bold text-white">
                      Resumo do seu atendimento
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Direcionado para {trackConfig.routedBrand}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                </div>

                <dl className="mt-5 space-y-3.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-400">Frente</dt>
                    <dd className="text-right font-medium text-white">
                      {trackConfig.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-400">Perfil</dt>
                    <dd className="text-right font-medium text-white">
                      {activeProfile}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-400">Localização</dt>
                    <dd className="text-right font-medium text-white">
                      {region}
                    </dd>
                  </div>
                  <div className="border-b border-white/10 pb-2.5">
                    <dt className="text-slate-400">Necessidade principal</dt>
                    <dd className="mt-1 font-medium text-white">
                      {activeNeed}
                    </dd>
                  </div>
                  {includeSynergy && (
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
                      <dt className="text-xs font-semibold text-emerald-300">
                        Avaliação complementar incluída
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-slate-200">
                        {trackConfig.synergySuggestion.title} (
                        {trackConfig.synergySuggestion.targetBrand})
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold text-slate-200">
                    Para agilizar seu orçamento no WhatsApp, tenha em mãos:
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                    {trackConfig.requiredDocs.map((doc) => (
                      <li key={doc} className="flex items-start gap-2">
                        <span className="text-[#D98218]">•</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E9F6E] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B875D]"
                >
                  <Send className="h-4 w-4" />
                  Solicitar Orçamento no WhatsApp
                </a>
                <p className="mt-2.5 text-center text-xs text-slate-400">
                  Atendimento técnico conduzido pela equipe do Eng. Rogério
                  Batista.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col rounded-2xl border border-[#1E3349] bg-[#0B1B2B] text-white shadow-lg lg:col-span-5">
              {/* Output header + tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                <div>
                  <span className="font-mono text-xs text-[#F5B971]">
                    {protocolId}
                  </span>
                  <p className="font-display text-sm font-semibold text-white">
                    Saída estruturada em tempo real
                  </p>
                </div>

                <div className="inline-flex rounded-lg border border-white/15 bg-[#12263A] p-1">
                  <button
                    type="button"
                    onClick={() => setOutputTab("whatsapp")}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      outputTab === "whatsapp"
                        ? "bg-[#0E9F6E] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutputTab("crm")}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      outputTab === "crm"
                        ? "bg-[#D98218] text-[#0B1B2B] font-semibold"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Database className="h-3.5 w-3.5" />
                    CRM / JSON
                  </button>
                </div>
              </div>

              {/* Routing summary bar */}
              <div className="grid grid-cols-2 gap-3 border-b border-white/10 bg-[#12263A]/70 px-5 py-3 text-xs">
                <div>
                  <span className="block text-slate-400">Equipe roteada</span>
                  <span className="mt-0.5 block font-medium text-white">
                    {trackConfig.responsibleTeam}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-400">SLA recomendado</span>
                  <span className="mt-0.5 inline-flex items-center gap-1 font-medium text-emerald-300">
                    <Clock className="h-3 w-3" />
                    {trackConfig.sla}
                  </span>
                </div>
              </div>

              {/* Dynamic Preview Body */}
              <div className="flex-1 p-5">
                {outputTab === "whatsapp" ? (
                  <div className="rounded-xl border border-emerald-500/25 bg-[#10252A] p-4 font-sans text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
                    {whatsappMessage}
                  </div>
                ) : (
                  <div className="rounded-xl border border-white/10 bg-[#08131F] p-4 font-mono text-[11px] leading-relaxed text-emerald-300 overflow-x-auto">
                    <pre>{JSON.stringify(crmPayload, null, 2)}</pre>
                  </div>
                )}

                {/* Checklist of docs to request */}
                <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                    <FileText className="h-3.5 w-3.5 text-[#D98218]" />
                    Checklist automático de documentos para cotação
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                    {trackConfig.requiredDocs.map((doc) => (
                      <li key={doc} className="flex items-start gap-2">
                        <span className="text-[#0E9F6E]">•</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action buttons + Demo Notice */}
              <div className="border-t border-white/10 px-5 py-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0E9F6E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B875D]"
                  >
                    <Send className="h-4 w-4" />
                    Abrir resumo no WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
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
                <p className="mt-2.5 text-center text-[11px] text-slate-400">
                  Modo demonstração: o envio direciona para o WhatsApp de teste
                  da apresentação.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
