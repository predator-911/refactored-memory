"use client";

import { useState, useMemo } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { CertCard } from "@/components/sections/cert-card";
import { certifications, featuredCertifications } from "@/data/certifications";
import type { CertificationCategory } from "@/types";

const CATEGORIES: CertificationCategory[] = [
  "Artificial Intelligence",
  "Business Analytics",
  "Cloud",
  "Professional Development",
  "Infosys Springboard",
];

export function Certifications() {
  const [active, setActive] = useState<CertificationCategory | "Featured">("Featured");

  const shown = useMemo(() => {
    if (active === "Featured") return featuredCertifications;
    return certifications.filter((c) => c.category === active);
  }, [active]);

  return (
    <SectionWrapper id="certifications">
      <Reveal className="mb-48 text-center">
        <Heading>Learning Never Stops</Heading>
        <Text variant="body" className="mx-auto mt-16 max-w-2xl">
          Every certification represents a new capability, not just a badge.
        </Text>
      </Reveal>

      <Reveal className="mb-32 flex flex-wrap justify-center gap-8">
        <button onClick={() => setActive("Featured")}>
          <Badge active={active === "Featured"}>Featured</Badge>
        </button>
        {CATEGORIES.map((category) => (
          <button key={category} onClick={() => setActive(category)}>
            <Badge active={active === category}>{category}</Badge>
          </button>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.03}>
            <CertCard cert={cert} />
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
