"use client";

import { useMemo, useState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { ProjectCapsule } from "@/components/lab/project-capsule";
import { projects, featuredProjects } from "@/data/projects";
import type { ProjectCategory } from "@/types";

const CATEGORIES: ProjectCategory[] = [
  "Generative AI",
  "LLM",
  "NLP",
  "Audio Intelligence",
  "Computer Vision",
  "Predictive Analytics",
  "Business AI",
  "Automation",
  "Deep Learning",
  "Cloud",
];

export function AiLab() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects.filter((p) => !p.featured);
    return projects.filter((p) => !p.featured && p.category === activeCategory);
  }, [activeCategory]);

  const availableCategories = CATEGORIES.filter((c) => projects.some((p) => p.category === c));

  return (
    <SectionWrapper id="lab">
      <Reveal className="mb-64 text-center">
        <Text variant="caption" tone="muted" className="mb-8 uppercase tracking-widest">
          Ideas become experiments. Experiments become systems.
        </Text>
        <Heading>AI Lab</Heading>
      </Reveal>

      <Reveal className="mb-48">
        <div className="grid grid-cols-1 gap-24 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCapsule key={project.id} project={project} featured />
          ))}
        </div>
      </Reveal>

      <Reveal className="mb-32 flex flex-wrap justify-center gap-8">
        <button onClick={() => setActiveCategory("All")}>
          <Badge active={activeCategory === "All"}>All</Badge>
        </button>
        {availableCategories.map((category) => (
          <button key={category} onClick={() => setActiveCategory(category)}>
            <Badge active={activeCategory === category}>{category}</Badge>
          </button>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 gap-24 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCapsule key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
