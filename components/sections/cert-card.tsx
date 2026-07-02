import { ShieldCheck, ExternalLink } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Text } from "@/components/ui/typography";
import type { Certification } from "@/types";

// Note (see README): a few source verification URLs (LinkedIn "overlay"
// deep links, Forage S3 links with embedded timestamps) may not be
// permanent. There's no reliable client-side way to detect a dead
// cross-origin link before the user clicks (no CORS access to check
// status), so if one breaks in practice, swap `verificationUrl` for that
// cert in data/certifications.ts to the LinkedIn certifications page.
export function CertCard({ cert }: { cert: Certification }) {
  return (
    <GlassPanel radius="card" className="flex flex-col gap-16 p-24">
      <div className="flex items-start justify-between gap-16">
        <div>
          <Text variant="body" tone="primary" className="font-medium">
            {cert.title}
          </Text>
          <Text variant="caption" tone="muted" className="mt-4">
            {cert.issuer}
          </Text>
        </div>
        <ShieldCheck size={20} className="shrink-0 text-accent-cyan" />
      </div>

      <a
        href={cert.verificationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-8 text-caption text-accent-blue hover:underline"
      >
        Verify Credential <ExternalLink size={14} />
      </a>
    </GlassPanel>
  );
}
