"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { Text, Heading } from "@/components/ui/typography";
import { useUIStore } from "@/lib/store";
import type { Project } from "@/types";

export function ProjectCapsule({ project, featured = false }: { project: Project; featured?: boolean }) {
  const setCursorVariant = useUIStore((s) => s.setCursorVariant);

  return (
    <Link
      href={`/lab/${project.slug}`}
      onMouseEnter={() => setCursorVariant("project")}
      onMouseLeave={() => setCursorVariant("default")}
      className="block h-full"
    >
      <motion.div
        whileHover={{ y: -6, rotate: -0.5 }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
        className="h-full"
      >
        <GlassPanel
          radius="card"
          glow="blue"
          className={`flex h-full flex-col p-24 transition-colors hover:border-accent-blue/40 ${
            featured ? "md:p-32" : ""
          }`}
        >
          <div
            className="mb-16 h-2 w-32 rounded-full"
            style={{ backgroundColor: project.colorPalette.primary }}
          />
          <Badge className="mb-16 self-start">{project.category}</Badge>
          <Heading as="h3" size="section" className={featured ? "!text-2xl" : "!text-lg"}>
            {project.title}
          </Heading>
          <Text variant="caption" tone="secondary" className="mt-8 flex-1">
            {project.tagline}
          </Text>
          <div className="mt-16 flex flex-wrap gap-8">
            {project.technologies.slice(0, 3).map((t) => (
              <span key={t} className="text-caption text-text-muted">
                {t}
                {" · "}
              </span>
            ))}
          </div>
        </GlassPanel>
      </motion.div>
    </Link>
  );
}
