// Shared by the homepage and Projects during static rendering.
const counts = new Map<string, Promise<number>>();

async function fetchStars(repo: string, fallbackStars: number): Promise<number> {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'umai-tech-site' },
      signal: AbortSignal.timeout(3000),
    });
    if (response.ok) {
      const data = await response.json();
      const count = data?.stargazers_count;
      if (data?.private === false && Number.isSafeInteger(count) && count >= 0) return count;
    }
  } catch {
    // A GitHub outage should not prevent a deployment.
  }
  return fallbackStars;
}

export function getStars(repo: string, fallbackStars: number): Promise<number> {
  const cached = counts.get(repo);
  if (cached) return cached;
  const count = fetchStars(repo, fallbackStars);
  counts.set(repo, count);
  return count;
}
