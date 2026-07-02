export interface GitHubUser {
  public_repos: number;
  followers: number;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
}

const GITHUB_USERNAME = "predator-911";

// Unauthenticated public GitHub REST API — 60 requests/hour per IP, no
// token required. Sufficient for a portfolio's traffic; if it's ever
// exceeded, the component below falls back gracefully rather than erroring.
export async function fetchGitHubUser(): Promise<GitHubUser | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}
