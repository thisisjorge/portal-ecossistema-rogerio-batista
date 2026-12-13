"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PersonalPillarsSection } from "@/components/PersonalPillarsSection";
import { PortfolioTrajectorySection } from "@/components/PortfolioTrajectorySection";
import { VerticalsSection } from "@/components/VerticalsSection";
import { TriageSimulator } from "@/components/TriageSimulator";
import { Footer } from "@/components/Footer";
import { VERTICALS, type TriageTrackId } from "@/data/ecosystem";

export default function Home() {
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

  const handleStartTrackTriage = (track: TriageTrackId) => {
    setSelectedTrack(track);
    scrollToElement("triagem");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onStartTriage={() => scrollToElement("triagem")} />
      <main className="flex-1">
        <HeroSection onStartTriage={() => scrollToElement("triagem")} />
        <PersonalPillarsSection onSelectTrack={handleStartTrackTriage} />
        <PortfolioTrajectorySection />
        <VerticalsSection
          activeVerticalId={activeVerticalId}
          onChangeVertical={setActiveVerticalId}
          onStartVerticalTriage={handleStartTrackTriage}
        />
        <TriageSimulator
          selectedTrack={selectedTrack}
          onChangeTrack={setSelectedTrack}
        />
      </main>
      <Footer />
    </div>
  );
}
