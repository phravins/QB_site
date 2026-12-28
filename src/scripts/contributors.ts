/*
 * Keeps the "Top contributors" ranking and the contributor count current.
 *
 * The build bakes a ranking into the page. This asks GitHub for the current list when the
 * page opens and when the visitor comes back to the tab, at most once every ten minutes,
 * and redraws the ranking if anything changed. If GitHub can't be reached, the ranking
 * from the build stays.
 */
import { MAX_SHOWN, avatarUrl, commitLabel, ordinal, pickContributors, profileUrl, splitName, type Contributor } from "../data/contributor-rules";
import { recall, remember } from "./recent";

const KEY = "qb-contributors";
const list = document.querySelector<HTMLElement>("[data-contributors]");
const template = document.querySelector<HTMLTemplateElement>("[data-contributor-template]");
const signature = (people: Contributor[]) => people.map((p) => `${p.id}:${p.login}:${p.commits}`).join();

let shown = list?.dataset.signature ?? "";

function card(person: Contributor, index: number): Node | null {
  const item = template?.content.cloneNode(true) as DocumentFragment | undefined;
  if (!item) return null;
  const set = (part: string, text: string) => {
    const el = item.querySelector(`[data-part="${part}"]`);
    if (el) el.textContent = text;
  };
  item.querySelector<HTMLElement>("[data-contributor]")?.style.setProperty("--i", String(index));
  const [head, tail] = splitName(person.login);
  set("rank", ordinal(index + 1));
  set("name-head", head);
  set("name-tail", tail);
  set("commits", commitLabel(person));
  item.querySelector("a")?.setAttribute("href", profileUrl(person));
  item.querySelector("img")?.setAttribute("src", avatarUrl(person));
  return item;
}

function show(people: Contributor[]) {
  const next = signature(people);
  if (!list || people.length === 0 || next === shown) return;
  const cards = people.slice(0, MAX_SHOWN).flatMap((person, index) => card(person, index) ?? []);
  if (cards.length === 0) return;
  // The "You?" bar stays last, one place after the final person.
  list.querySelectorAll("[data-contributor]").forEach((el) => el.remove());
  list.prepend(...cards);
  list.style.setProperty("--last", String(cards.length));
  document.querySelectorAll("[data-contributor-count]").forEach((el) => (el.textContent = String(people.length)));
  shown = next;
}

async function refresh() {
  const api = list?.dataset.contributors;
  if (!api) return;
  const recent = recall<Contributor[]>(KEY);
  if (recent) return show(recent);
  try {
    const response = await fetch(api);
    if (!response.ok) return;
    const people = pickContributors(await response.json());
    if (people.length === 0) return;
    show(people);
    remember(KEY, people);
  } catch {
    // Offline or rate-limited: keep what is on the page.
  }
}

if (list && template) {
  refresh();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") refresh();
  });
}
