import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { technologies } from "@/data/technologies";

export function Spark() {
  return (
    <SectionWrapper id="spark" className="text-center">
      <Reveal>
        <Heading>Every engineer starts with curiosity.</Heading>
        <Text variant="body" className="mx-auto mt-24 max-w-2xl">
          Not code. Curiosity. Every one of these was a milestone, not a checkbox.
        </Text>
      </Reveal>

      <Reveal delay={0.15} className="mt-48 flex flex-wrap justify-center gap-16">
        {technologies.map((tech) => (
          <Badge key={tech.id}>{tech.name}</Badge>
        ))}
      </Reveal>
    </SectionWrapper>
  );
}
