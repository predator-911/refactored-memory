import { Heading, Text } from "@/components/ui/typography";
import { Reveal } from "@/components/animations/reveal";

export function Closing() {
  return (
    <div className="flex flex-col items-center justify-center px-24 py-96 text-center">
      <Reveal>
        <div className="relative mx-auto mb-32 h-[120px] w-[120px] rounded-full bg-gradient-to-br from-accent-blue/30 via-accent-purple/20 to-transparent">
          <div className="absolute inset-4 rounded-full border border-glass-border" />
        </div>
        <Heading as="h2" size="section">
          Thank you for exploring my journey.
        </Heading>
        <Text variant="body" className="mx-auto mt-16 max-w-lg">
          I hope we build something meaningful together.
        </Text>
      </Reveal>
    </div>
  );
}
