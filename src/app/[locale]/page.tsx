"use client";

import { useEffect, useState } from "react";
import LoadingAnimation from "@/components/LoadingAnimation";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  const [showLoading, setShowLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Show loading only on first visit per session
    const hasVisited = sessionStorage.getItem("portfolio_visited");
    if (!hasVisited) {
      setShowLoading(true);
    } else {
      setReady(true);
    }
  }, []);

  const handleLoadingComplete = () => {
    setShowLoading(false);
    setReady(true);
    sessionStorage.setItem("portfolio_visited", "true");
  };

  if (showLoading) {
    return <LoadingAnimation onComplete={handleLoadingComplete} />;
  }

  if (!ready) return null;

  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}