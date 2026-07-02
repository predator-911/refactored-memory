"use client";

import { useState } from "react";
import { BootSequence } from "@/components/sections/boot-sequence";
import { Hero } from "@/components/sections/hero";
import { Spark } from "@/components/sections/spark";
import { Journey } from "@/components/sections/journey";
import { AiLab } from "@/components/sections/ai-lab";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Certifications } from "@/components/sections/certifications";
import { GitHubIntelligence } from "@/components/sections/github-intelligence";
import { Contact } from "@/components/sections/contact";
import { Closing } from "@/components/sections/closing";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <>
      <BootSequence onComplete={() => setBootComplete(true)} />
      <main className={bootComplete ? "opacity-100" : "opacity-0"} style={{ transition: "opacity 0.6s" }}>
        <Hero />
        <Spark />
        <Journey />
        <AiLab />
        <Experience />
        <Skills />
        <Certifications />
        <GitHubIntelligence />
        <Contact />
        <Closing />
        <Footer />
      </main>
    </>
  );
}
