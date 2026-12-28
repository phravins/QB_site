/*
 * Keeps every star count ([data-stars]) and fork count ([data-forks]) on the page current.
 *
 * The build bakes the counts into the page. This asks GitHub for fresh ones, reusing an
 * answer from the last ten minutes so moving between pages doesn't spend the visitor's API
 * limit (60 requests an hour). After a visitor opens GitHub from a star link
 * ([data-star-link]), it checks again when they come back, since they may just have starred
 * the repository. If GitHub can't be reached, the counts from the build stay.
 */
import { formatStars } from "./stars-format";
import { recall, remember } from "./recent";

interface Counts {
  stars: number;
  forks: number;
}

const KEY = "qb-repo";
const api = document.querySelector<HTMLElement>("[data-stars][data-api]")?.dataset.api;

function fill(name: keyof Counts, count: number) {
  document.querySelectorAll<HTMLElement>(`[data-${name}]`).forEach((el) => {
    const value = el.querySelector("[data-count-value]");
    if (value) value.textContent = formatStars(count);
    el.hidden = false;
  });
}

function show(counts: Counts) {
  fill("stars", counts.stars);
  fill("forks", counts.forks);
}

async function refresh(fresh = false) {
  if (!api) return;
  const recent = fresh ? null : recall<Counts>(KEY);
  if (recent) return show(recent);
  try {
    const response = await fetch(api, { cache: fresh ? "no-store" : "default" });
    if (!response.ok) return;
    const { stargazers_count: stars, forks_count: forks } = (await response.json()) as Record<string, unknown>;
    if (typeof stars !== "number" || typeof forks !== "number") return;
    show({ stars, forks });
    remember(KEY, { stars, forks });
  } catch {
    // Offline or rate-limited: keep what is on the page.
  }
}

if (api) {
  refresh();

  let visitedGitHub = false;
  document.addEventListener("click", (event) => {
    if ((event.target as Element | null)?.closest?.("[data-star-link]")) visitedGitHub = true;
  });
  document.addEventListener("visibilitychange", () => {
    if (visitedGitHub && document.visibilityState === "visible") {
      visitedGitHub = false;
      refresh(true);
    }
  });
}
