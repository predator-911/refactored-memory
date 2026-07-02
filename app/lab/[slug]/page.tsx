import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Reveal } from "@/components/animations/reveal";
import { ProjectVisualization } from "@/components/lab/visualizations";
import { ProjectCapsule } from "@/components/lab/project-capsule";
import { ProjectActions } from "@/components/lab/project-actions";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Lakshya Kumar`,
    description: project.tagline,
    openGraph: { title: project.title, description: project.tagline },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 2);

  return (
    <main className="min-h-screen px-24 py-96 md:px-64">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/#lab"
          className="mb-48 inline-flex items-center gap-8 text-caption text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft size={16} /> Back to AI Lab
        </Link>

        <Reveal>
          <Badge className="mb-16">{project.category}</Badge>
          <Heading size="hero" as="h1" className="!text-5xl md:!text-6xl">
            {project.title}
          </Heading>
          <Text variant="body" tone="primary" className="mt-16 max-w-2xl">
            {project.tagline}
          </Text>

          <div className="mt-32">
            <ProjectActions liveDemo={project.liveDemo} github={project.github} />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="my-64">
          <GlassPanel radius="panel" className="flex items-center justify-center p-48">
            <ProjectVisualization project={project} />
          </GlassPanel>
        </Reveal>

        <div className="grid grid-cols-1 gap-32 md:grid-cols-3">
          <div className="space-y-32 md:col-span-2">
            <Reveal>
              <Heading as="h2" size="section" className="!text-xl mb-8">
                Problem
              </Heading>
              <Text variant="body">{project.problem}</Text>
            </Reveal>
            <Reveal>
              <Heading as="h2" size="section" className="!text-xl mb-8">
                Solution
              </Heading>
              <Text variant="body">{project.solution}</Text>
            </Reveal>
            <Reveal>
              <Heading as="h2" size="section" className="!text-xl mb-8">
                Business Impact
              </Heading>
              <Text variant="body">{project.businessImpact}</Text>
            </Reveal>
            <Reveal>
              <Heading as="h2" size="section" className="!text-xl mb-8">
                Challenges
              </Heading>
              <Text variant="body">{project.challenges}</Text>
            </Reveal>
            <Reveal>
              <Heading as="h2" size="section" className="!text-xl mb-8">
                Lessons Learned
              </Heading>
              <Text variant="body">{project.lessonsLearned}</Text>
            </Reveal>
            <Reveal>
              <Heading as="h2" size="section" className="!text-xl mb-8">
                Future Improvements
              </Heading>
              <Text variant="body">{project.futureWork}</Text>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <GlassPanel radius="card" className="p-24">
              <Text variant="caption" tone="muted" className="mb-16 uppercase tracking-wider">
                Technologies
              </Text>
              <div className="flex flex-wrap gap-8">
                {project.technologies.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>

              {project.metrics.length > 0 && (
                <div className="mt-24 space-y-8">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="flex justify-between text-caption">
                      <span className="text-text-muted">{m.label}</span>
                      <span className="font-medium text-accent-cyan">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </GlassPanel>
          </Reveal>
        </div>

        {related.length > 0 && (
          <Reveal delay={0.2} className="mt-96">
            <Heading as="h2" size="section" className="!text-xl mb-24">
              Related Projects
            </Heading>
            <div className="grid grid-cols-1 gap-24 sm:grid-cols-2">
              {related.map((p) => (
                <ProjectCapsule key={p.id} project={p} />
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </main>
  );
}
