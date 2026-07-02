"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Heading, Text } from "@/components/ui/typography";
import { Reveal } from "@/components/animations/reveal";
import { technologies } from "@/data/technologies";
import { projects } from "@/data/projects";

export function Skills() {
  const [active, setActive] = useState<string | null>(null);
  const activeTech = technologies.find((t) => t.id === active);
  const relatedProjects = projects.filter((p) => activeTech?.relatedProjectSlugs.includes(p.slug));

  return (
    <SectionWrapper id="skills" className="text-center">
      <Reveal className="mb-48">
        <Heading>Technologies</Heading>
        <Text variant="body" className="mx-auto mt-16 max-w-2xl">
          Each one is a milestone, not a percentage bar. Hover to see where it&apos;s been used.
        </Text>
      </Reveal>

      <Reveal className="grid grid-cols-2 gap-16 sm:grid-cols-3 md:grid-cols-5">
        {technologies.map((tech, i) => (
          <motion.button
            key={tech.id}
            onMouseEnter={() => setActive(tech.id)}
            onMouseLeave={() => setActive(null)}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03, type: "spring", stiffness: 200 }}
          >
            <GlassPanel
              radius="card"
              className={`flex h-[96px] items-center justify-center p-16 transition-colors ${
                active === tech.id ? "border-accent-blue/50" : ""
              }`}
            >
              <Text variant="caption" tone="primary" className="font-medium">
                {tech.name}
              </Text>
            </GlassPanel>
          </motion.button>
        ))}
      </Reveal>

      <div className="mt-32 min-h-[60px]">
        <AnimatePresence mode="wait">
          {activeTech && (
            <motion.div
              key={activeTech.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <Text variant="caption" tone="muted">
                {activeTech.yearsUsed} {activeTech.yearsUsed === 1 ? "year" : "years"} ·{" "}
                {relatedProjects.length > 0
                  ? `used in ${relatedProjects.map((p) => p.title).join(", ")}`
                  : "foundational skill"}
              </Text>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
