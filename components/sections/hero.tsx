"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/ui/typography";
import { site } from "@/data/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const HERO_SEQUENCE = ["Building Intelligence.", "Engineering Systems.", "Creating Impact."];
const SUBHEAD_ROTATION = [
  "Artificial Intelligence",
  "Machine Learning",
  "Business Analytics",
  "Generative AI",
  "LLM Evaluation",
  "Cloud",
];

export function Hero() {
  const [step, setStep] = useState(0); // 0..2 sequence, 3 = settled on name
  const [subheadIndex, setSubheadIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setStep(3);
      return;
    }
    if (step < HERO_SEQUENCE.length) {
      const t = setTimeout(() => setStep((s) => s + 1), 1100);
      return () => clearTimeout(t);
    }
  }, [step, reducedMotion]);

  useEffect(() => {
    if (step < 3) return;
    const interval = setInterval(() => {
      setSubheadIndex((i) => (i + 1) % SUBHEAD_ROTATION.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [step]);

  return (
    <SectionWrapper id="hero" fullHeight className="flex flex-col items-center justify-center text-center">
      {/* Avatar slot — swap in the generated cinematic illustration (see
          Part 9 prompt) at /public/images/avatar/hero.webp. Placeholder
          keeps layout and lighting-adjacent color intact until then. */}
      <div className="relative mb-48 h-[220px] w-[220px] rounded-full bg-gradient-to-br from-accent-blue/30 via-accent-purple/20 to-transparent blur-[2px] md:h-[280px] md:w-[280px]">
        <div className="absolute inset-4 rounded-full border border-glass-border" />
      </div>

      <div className="min-h-[1.4em]">
        <AnimatePresence mode="wait">
          {step < HERO_SEQUENCE.length ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7 }}
            >
              <Heading size="hero" as="h1">
                {HERO_SEQUENCE[step]}
              </Heading>
            </motion.div>
          ) : (
            <motion.div
              key="settled"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Heading size="hero" as="h1">
                {site.name}
              </Heading>
              <Text variant="body" tone="secondary" className="mt-16">
                {site.title}
              </Text>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {step >= 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-24 h-[1.6em]"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={subheadIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-caption tracking-wide text-accent-cyan"
            >
              {SUBHEAD_ROTATION[subheadIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      )}

      {step >= 3 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-48 flex flex-wrap items-center justify-center gap-16"
        >
          <Button variant="primary" size="lg" onClick={() => document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" })}>
            Enter the System
          </Button>
          <Button variant="glass" size="lg" onClick={() => document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" })}>
            Explore AI Lab
          </Button>
          <Button variant="ghost" size="lg" onClick={() => window.open("/resume.pdf", "_blank")}>
            Download Resume
          </Button>
        </motion.div>
      )}
    </SectionWrapper>
  );
}
