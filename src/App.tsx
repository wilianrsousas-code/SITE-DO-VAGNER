import React, { useEffect } from "react";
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
import { PropertyPage } from "./pages/PropertyPage";
import { usePath } from "./router";

const HOME_TITLE = "Vagner Costa | Corretor de Imóveis em São Paulo e Franco da Rocha";

const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = HOME_TITLE;
    // Ao abrir um link como /#imoveis direto, rola até a seção depois que ela existe.
    const hash = window.location.hash.slice(1);
    if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
  }, []);
  return (
    <>
      <HeroSection />
      <DevelopmentsSection />
      <SearchQuiz />
      <StepsSection />
      <FaqSection />
      <AboutSection />
      <FinalCtaSection />
    </>
  );
};

export default function App() {
  const path = usePath();
  const match = /^\/imovel\/([a-z0-9-]+)\/?$/.exec(path);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF] text-[#0F2952] overflow-x-hidden">
      <Navbar />
      <main className="flex-1">{match ? <PropertyPage id={match[1]} /> : <HomePage />}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
