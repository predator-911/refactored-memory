"use client";

import { useEffect, useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { fetchGitHubUser, fetchGitHubRepos, type GitHubUser, type GitHubRepo } from "@/lib/github";
import { socials } from "@/data/site";

function RepoSkeleton() {
  return (
    <GlassPanel radius="card" className="h-[120px] animate-pulse p-24">
      <div className="mb-8 h-16 w-1/2 rounded bg-white/10" />
      <div className="h-12 w-3/4 rounded bg-white/5" />
    </GlassPanel>
  );
}

export function GitHubIntelligence() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null);

  useEffect(() => {
    fetchGitHubUser().then(setUser);
    fetchGitHubRepos().then(setRepos);
  }, []);

  return (
    <SectionWrapper id="github">
      <Reveal className="mb-48 text-center">
        <Heading>GitHub Intelligence</Heading>
        <Text variant="body" className="mx-auto mt-16 max-w-2xl">
          Live from {socials.github.replace("https://", "")}.
        </Text>
      </Reveal>

      <Reveal className="mb-32 flex justify-center gap-48">
        <div className="text-center">
          <Text variant="body" tone="primary" className="text-3xl font-semibold">
            {user ? user.public_repos : "—"}
          </Text>
          <Text variant="caption" tone="muted">
            Public Repos
          </Text>
        </div>
        <div className="text-center">
          <Text variant="body" tone="primary" className="text-3xl font-semibold">
            {user ? user.followers : "—"}
          </Text>
          <Text variant="caption" tone="muted">
            Followers
          </Text>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 lg:grid-cols-3">
        {repos === null && Array.from({ length: 6 }).map((_, i) => <RepoSkeleton key={i} />)}

        {repos?.length === 0 && (
          <Text variant="caption" tone="muted" className="col-span-full text-center">
            Couldn&apos;t reach the GitHub API right now — visit the profile directly below.
          </Text>
        )}

        {repos?.map((repo, i) => (
          <Reveal key={repo.id} delay={i * 0.05}>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
              <GlassPanel radius="card" className="h-full p-24 transition-colors hover:border-accent-blue/40">
                <Text variant="body" tone="primary" className="font-medium">
                  {repo.name}
                </Text>
                <Text variant="caption" tone="secondary" className="mt-8 line-clamp-2">
                  {repo.description ?? "No description provided."}
                </Text>
                <div className="mt-16 flex items-center gap-16 text-caption text-text-muted">
                  {repo.language && <span>{repo.language}</span>}
                  <span className="inline-flex items-center gap-4">
                    <Star size={12} /> {repo.stargazers_count}
                  </span>
                </div>
              </GlassPanel>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-48 text-center">
        <Button variant="glass" onClick={() => window.open(socials.github, "_blank")}>
          View Full Profile <ExternalLink size={16} />
        </Button>
      </div>
    </SectionWrapper>
  );
}
