/*
 * The repository's star count when the site was built. Pages show it straight away, and
 * src/scripts/stars.ts then asks GitHub for a fresher one in the browser.
 *
 * It is null when GitHub can't be reached or refuses (for example, rate limiting), so a
 * failed request never fails the build: the count stays hidden until the browser loads it.
 * In GitHub Actions the workflow passes GITHUB_TOKEN, which gets a higher rate limit.
 */
import { links } from "./site";

async function fetchStars(): Promise<number | null> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const response = await fetch(links.repoApi, {
      headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    const { stargazers_count: count } = (await response.json()) as { stargazers_count?: unknown };
    if (typeof count !== "number") throw new Error("no stargazers_count in the answer");
    return count;
  } catch (error) {
    console.warn(`[stars] Couldn't get the star count at build time (${(error as Error).message}); pages will load it in the browser.`);
    return null;
  }
}

/** Fetched once per build and shared by every page. */
export const buildStars = await fetchStars();
