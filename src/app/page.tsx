"use client";

import { useState } from "react";
import { Navbar, type ViewMode } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { VerticalsSection } from "@/components/VerticalsSection";
import { TriageSimulator } from "@/components/TriageSimulator";
import { SynergySection } from "@/components/SynergySection";
import { Footer } from "@/components/Footer";
import { VERTICALS, type TriageTrackId } from "@/data/ecosystem";

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>("cliente");
  const [activeVerticalId, setActiveVerticalId] = useState<string>(
    VERTICALS[0].id
  );
  const [selectedTrack, setSelectedTrack] =
    useState<TriageTrackId>("eletrico_solar");

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleHeroSelectVertical = (
    verticalId: string,
    track: TriageTrackId
  ) => {
    setActiveVerticalId(verticalId);
    setSelectedTrack(track);
    scrollToElement("empresas");
  };

  const handleStartVerticalTriage = (track: TriageTrackId) => {
    setSelectedTrack(track);
    scrollToElement("triagem");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onStartTriage={() => scrollToElement("triagem")}
      />
      <main className="flex-1">
        <HeroSection
          viewMode={viewMode}
          onSelectVertical={handleHeroSelectVertical}
          onStartTriage={() => scrollToElement("triagem")}
        />
        <VerticalsSection
          activeVerticalId={activeVerticalId}
          onChangeVertical={setActiveVerticalId}
          onStartVerticalTriage={handleStartVerticalTriage}
        />
        <TriageSimulator
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          selectedTrack={selectedTrack}
          onChangeTrack={setSelectedTrack}
        />
        {viewMode === "equipe" && <SynergySection />}
      </main>
      <Footer viewMode={viewMode} />
    </div>
  );
}
