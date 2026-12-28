/*
 * The repository's star and fork counts when the site was built. Pages show them straight
 * away, and src/scripts/stars.ts then asks GitHub for fresher ones in the browser.
 *
 * They are null when GitHub can't be reached or refuses (for example, rate limiting), so a
 * failed request never fails the build: the counts stay hidden until the browser loads them.
 * In GitHub Actions the workflow passes GITHUB_TOKEN, which gets a higher rate limit.
 */
import { githubJson } from "./github";
import { links } from "./site";

interface RepoCounts {
  stars: number;
  forks: number;
}

async function fetchCounts(): Promise<RepoCounts | null> {
  try {
    const { stargazers_count: stars, forks_count: forks } = (await githubJson(links.repoApi)) as Record<string, unknown>;
    if (typeof stars !== "number" || typeof forks !== "number") throw new Error("no star or fork count in the answer");
    return { stars, forks };
  } catch (error) {
    console.warn(`[stars] Couldn't get the counts at build time (${(error as Error).message}); pages will load them in the browser.`);
    return null;
  }
}

/** Fetched once per build and shared by every page. */
const counts = await fetchCounts();
export const buildStars = counts?.stars ?? null;
export const buildForks = counts?.forks ?? null;
