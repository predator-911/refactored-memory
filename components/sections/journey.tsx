import { SectionWrapper } from "@/components/layout/section-wrapper";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { experience, achievements } from "@/data/experience";

export function Journey() {
  // Chronological (oldest first) for the storytelling scroll — the
  // Experience section re-uses the same data reverse-chronologically.
  const chronological = [...experience].reverse();

  return (
    <SectionWrapper id="journey">
      <Reveal className="mb-64 text-center">
        <Heading>The Journey</Heading>
        <Text variant="body" className="mx-auto mt-16 max-w-2xl">
          Every experience taught something. Every project solved something.
        </Text>
      </Reveal>

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-16 top-0 h-full w-px bg-divider md:left-1/2" />

        <ol className="space-y-64">
          {chronological.map((entry, i) => (
            <li key={entry.id} className="relative pl-48 md:pl-0">
              <Reveal delay={i * 0.05}>
                <div
                  className="absolute left-[10px] top-8 h-12 w-12 rounded-full border-2 border-background md:left-1/2 md:-translate-x-1/2"
                  style={{ backgroundColor: entry.color }}
                />
                <GlassPanel radius="card" className="p-32">
                  <Text variant="caption" tone="muted" className="mb-8 font-mono uppercase tracking-wider">
                    {entry.duration}
                  </Text>
                  <Heading as="h3" size="section" className="!text-2xl">
                    {entry.company}
                  </Heading>
                  <Text variant="body" tone="primary" className="mt-4">
                    {entry.role}
                  </Text>
                  <Text variant="caption" tone="secondary" className="mt-16 italic">
                    “{entry.mission}”
                  </Text>

                  <ul className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {entry.highlights.map((h) => (
                      <li key={h} className="text-caption text-text-secondary">
                        · {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-16 flex flex-wrap gap-8">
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
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="mx-auto mt-64 max-w-3xl">
        <Heading as="h3" size="section" className="!text-xl text-center mb-24">
          Achievements
        </Heading>
        <div className="grid grid-cols-1 gap-16 sm:grid-cols-3">
          {achievements.map((a) => (
            <GlassPanel key={a.id} radius="card" className="p-24 text-center">
              <Text variant="body" tone="primary" className="font-medium">
                {a.title}
              </Text>
              {a.note && (
                <Text variant="caption" tone="muted" className="mt-4">
                  {a.note}
                </Text>
              )}
            </GlassPanel>
          ))}
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
