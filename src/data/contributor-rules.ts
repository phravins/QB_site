/*
 * Who appears in "Top contributors". The build (contributors.ts, next to this file) and the
 * browser (src/scripts/contributors.ts) both use these rules, so they always agree.
 *
 * Left out: the maintainer, accounts GitHub marks as bots, names ending in "bot" or "agent",
 * and the automated accounts listed below, which GitHub registers as ordinary users.
 */

export interface Contributor {
  id: number;
  login: string;
  commits: number;
}

const MAINTAINER = "phravins";

/**
 * Automated accounts registered as ordinary users, by GitHub's numeric account id.
 * To leave out another one, add the "id" shown at https://api.github.com/users/<login>.
 */
const AUTOMATED_IDS: ReadonlySet<number> = new Set([81847, 326739730]);

/** The bars stay readable up to this many people; the contributor count includes everyone. */
export const MAX_SHOWN = 21;

/** Turns GitHub's answer into a ranking, most commits first, without the accounts above. */
export function pickContributors(raw: unknown): Contributor[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .flatMap((entry): Contributor[] => {
      const { id, login, type, contributions } = (entry ?? {}) as Record<string, unknown>;
      if (typeof id !== "number" || typeof login !== "string" || typeof contributions !== "number") return [];
      if (type === "Bot" || AUTOMATED_IDS.has(id)) return [];
      // The second check also refuses anything that isn't a plain GitHub name.
      if (login.toLowerCase() === MAINTAINER || !/^[a-z\d-]+$/i.test(login) || /(bot|agent)$/i.test(login)) return [];
      return [{ id, login, commits: contributions }];
    })
    .sort((a, b) => b.commits - a.commits); // A stable sort: equal counts keep GitHub's order.
}

/* ---- How one person is written ------------------------------------------- */

export const profileUrl = (person: Contributor) => `https://github.com/${person.login}`;
export const avatarUrl = (person: Contributor) => `https://avatars.githubusercontent.com/u/${person.id}?s=240&v=4`;
export const commitLabel = (person: Contributor) => `${person.commits} ${person.commits === 1 ? "commit" : "commits"}`;

/** 1st, 2nd, 3rd, 4th, 11th, 21st. */
export function ordinal(n: number): string {
  const suffix = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${suffix[(v - 20) % 10] ?? suffix[v] ?? suffix[0]}`;
}

/**
 * The verified tick stays on the same line as the last part of a name, so a long name
 * breaks after its last hyphen, or else before its last capitalised word
 * ("Vanshika" + "Chauhan4"), rather than leaving the tick on its own.
 */
export function splitName(login: string): [string, string] {
  const cut = login.lastIndexOf("-") + 1 || login.search(/[a-z\d][A-Z][^A-Z]*$/) + 1;
  return [login.slice(0, cut), login.slice(cut)];
}
