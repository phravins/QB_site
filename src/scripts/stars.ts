/*
 * Keeps every star count on the page ([data-stars], from StarCount.astro) current.
 *
 * The build bakes a count into the page. This asks GitHub for a fresh one, reusing a count
 * from the last ten minutes so moving between pages doesn't spend the visitor's API limit
 * (60 requests an hour). After a visitor opens GitHub from a star link ([data-star-link]),
 * it checks again when they come back, since they may just have starred the repository.
 * If GitHub can't be reached, the count from the build stays.
 */
import { formatStars } from "./stars-format";

const KEY = "qb-stars";
const MAX_AGE = 10 * 60 * 1000;

const counts = document.querySelectorAll<HTMLElement>("[data-stars]");
const api = counts[0]?.dataset.api;

function show(count: number) {
  for (const el of counts) {
    const value = el.querySelector("[data-stars-value]");
    if (value) value.textContent = formatStars(count);
    el.hidden = false;
  }
}

function saved(): number | null {
  try {
    const entry = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as { count: number; at: number } | null;
    return entry && Date.now() - entry.at < MAX_AGE ? entry.count : null;
  } catch {
    return null; // Storage blocked or unreadable: ask GitHub instead.
  }
}

async function refresh(fresh = false) {
  if (!api) return;
  const recent = fresh ? null : saved();
  if (recent !== null) return show(recent);
  try {
    const response = await fetch(api, { cache: fresh ? "no-store" : "default" });
    if (!response.ok) return;
    const { stargazers_count: count } = (await response.json()) as { stargazers_count?: unknown };
    if (typeof count !== "number") return;
    show(count);
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ count, at: Date.now() }));
    } catch {
      // Storage blocked: the count still shows, it just isn't reused.
    }
  } catch {
    // Offline or rate-limited: keep what is on the page.
  }
}

if (counts.length) {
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
