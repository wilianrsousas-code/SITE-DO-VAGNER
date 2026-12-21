import React from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SearchQuiz } from "./components/SearchQuiz";
import { DevelopmentsSection } from "./components/DevelopmentsSection";
import { StepsSection } from "./components/StepsSection";
import { FaqSection } from "./components/FaqSection";
import { AboutSection } from "./components/AboutSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF] text-[#0F2952] overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SearchQuiz />
        <DevelopmentsSection />
        <StepsSection />
        <FaqSection />
        <AboutSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
