import React from "react";
import { Navbar } from "@/components/Navbar";
import { CoverSlide } from "@/components/CoverSlide";
import { IntroSlide } from "@/components/IntroSlide";
import { AboutSlide } from "@/components/AboutSlide";
import { HowIWorkSlide } from "@/components/HowIWorkSlide";
import { CompetenciesSlide } from "@/components/CompetenciesSlide";
import { ExperienceSlide } from "@/components/ExperienceSlide";
import { InsideBridgeSlide } from "@/components/InsideBridgeSlide";
import { MebisoftSlide } from "@/components/MebisoftSlide";
import { EarlyExperienceSlide } from "@/components/EarlyExperienceSlide";
import { CaseStudiesSlide } from "@/components/CaseStudiesSlide";
import { CertificatesSlide } from "@/components/CertificatesSlide";
import { ContactSlide } from "@/components/ContactSlide";

export default function HomePage() {
  return (
    <main className="min-h-screen pb-16">
      <Navbar />
      <CoverSlide />
      <IntroSlide />
      <AboutSlide />
      <HowIWorkSlide />
      <CompetenciesSlide />
      <ExperienceSlide />
      <InsideBridgeSlide />
      <MebisoftSlide />
      <EarlyExperienceSlide />
      <CaseStudiesSlide />
      <CertificatesSlide />
      <ContactSlide />
    </main>
  );
}
