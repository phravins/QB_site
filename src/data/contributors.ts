/*
 * The contributors when the site was built. The page shows them straight away, and
 * src/scripts/contributors.ts then asks GitHub for the current list in the browser.
 */
import { pickContributors, type Contributor } from "./contributor-rules";
import { githubJson } from "./github";
import { links } from "./site";

/** Used only when GitHub can't be reached during a build. As of 28 December 2026. */
const saved: Contributor[] = [
  { id: 84148379, login: "WiseShrestha", commits: 32 },
  { id: 229684761, login: "arnavarya001", commits: 6 },
  { id: 183263614, login: "Trunal2005", commits: 6 },
  { id: 285353667, login: "priyanshiy1312-ui", commits: 5 },
  { id: 159722679, login: "Nandaninaulaa", commits: 3 },
  { id: 81704124, login: "bhav-17", commits: 1 },
  { id: 228553216, login: "jerittajancy08-eng", commits: 1 },
  { id: 184341131, login: "CoderSoham345", commits: 1 },
  { id: 218396356, login: "VanshikaChauhan4", commits: 1 },
];

async function fetchContributors(): Promise<Contributor[]> {
  try {
    const people = pickContributors(await githubJson(links.contributorsApi));
    if (people.length === 0) throw new Error("no contributors in the answer");
    return people;
  } catch (error) {
    console.warn(`[contributors] Couldn't get the list at build time (${(error as Error).message}); using the saved one.`);
    return saved;
  }
}

/** Fetched once per build. */
export const buildContributors = await fetchContributors();
