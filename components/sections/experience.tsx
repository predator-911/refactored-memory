import { SectionWrapper } from "@/components/layout/section-wrapper";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <Reveal className="mb-64 text-center">
        <Heading>Experience</Heading>
        <Text variant="body" className="mx-auto mt-16 max-w-2xl">
          Real industry experience across AI, Analytics, Business Intelligence, DevOps and Generative AI.
        </Text>
      </Reveal>

      <div className="grid grid-cols-1 gap-24 md:grid-cols-2">
        {experience.map((entry, i) => (
          <Reveal key={entry.id} delay={i * 0.05}>
            <GlassPanel radius="card" className="flex h-full flex-col p-32">
              <div className="mb-16 flex items-start justify-between gap-16">
                <div>
                  <Heading as="h3" size="section" className="!text-xl">
                    {entry.company}
                  </Heading>
                  <Text variant="caption" tone="secondary" className="mt-4">
                    {entry.role}
                  </Text>
                </div>
                <div
                  className="h-8 w-8 shrink-0 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
              </div>

              <Text variant="caption" tone="muted" className="mb-16 font-mono">
                {entry.duration} · {entry.location}
              </Text>

              <ul className="mb-16 flex-1 space-y-4">
                {entry.highlights.map((h) => (
                  <li key={h} className="text-caption text-text-secondary">
                    · {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-8">
                {entry.technologies.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>

              {entry.impact && (
                <Text variant="caption" className="mt-16 font-medium text-accent-cyan">
                  {entry.impact}
                </Text>
              )}
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
