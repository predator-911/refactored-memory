"use client";

import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProjectActions({ liveDemo, github }: { liveDemo: string | null; github: string }) {
  return (
    <div className="mt-32 flex flex-wrap gap-16">
      {liveDemo && (
        <Button variant="primary" onClick={() => window.open(liveDemo, "_blank", "noopener,noreferrer")}>
          <ExternalLink size={16} /> Live Demo
        </Button>
      )}
      <Button variant="glass" onClick={() => window.open(github, "_blank", "noopener,noreferrer")}>
        <Github size={16} /> GitHub
      </Button>
    </div>
  );
}
