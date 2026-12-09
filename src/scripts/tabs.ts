/**
 * Accessible tabs (WAI-ARIA tabs pattern) with gentle autoplay.
 *
 * - Arrow keys, Home and End move between tabs; the panel follows the focus.
 * - Autoplay moves on when the progress bar under the selected tab fills.
 *   It pauses while the pointer or keyboard focus is inside the component,
 *   or while it is off screen, and stops for good once someone picks a tab.
 * - No autoplay under prefers-reduced-motion.
 */
function setup(root: HTMLElement) {
  const list = root.querySelector<HTMLElement>('[role="tablist"]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls") ?? ""));
  if (!list || tabs.length === 0) return;

  let current = Math.max(0, tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true"));
  const paused = new Set<string>();

  const syncPaused = () => {
    if (paused.size > 0) root.dataset.paused = "";
    else delete root.dataset.paused;
  };

  const stopAutoplay = () => {
    delete root.dataset.autoplay;
  };

  // On narrow screens the tabs scroll sideways; keep the selected one in view
  // without moving the page itself.
  const reveal = (tab: HTMLElement) => {
    if (list.scrollWidth <= list.clientWidth) return;
    const offset = tab.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollTo({ left: list.scrollLeft + offset - 20, behavior: "smooth" });
  };

  const select = (index: number, { focus = false } = {}) => {
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, n) => {
      const on = n === current;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      const panel = panels[n];
      if (panel) panel.hidden = !on;
    });
    if (focus) tabs[current].focus();
    reveal(tabs[current]);
  };

  tabs.forEach((tab, n) =>
    tab.addEventListener("click", () => {
      stopAutoplay();
      select(n);
    }),
  );

  list.addEventListener("keydown", (event) => {
    const moves: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowDown: current + 1,
      ArrowLeft: current - 1,
      ArrowUp: current - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    stopAutoplay();
    select(moves[event.key], { focus: true });
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  root.dataset.autoplay = "on";

  root.addEventListener("animationend", (event) => {
    const target = event.target as HTMLElement;
    if (root.dataset.autoplay === "on" && target.classList.contains("tab-progress")) select(current + 1);
  });

  root.addEventListener("pointerenter", () => {
    paused.add("pointer");
    syncPaused();
  });
  root.addEventListener("pointerleave", () => {
    paused.delete("pointer");
    syncPaused();
  });
  root.addEventListener("focusin", () => {
    paused.add("focus");
    syncPaused();
  });
  root.addEventListener("focusout", (event) => {
    if (root.contains(event.relatedTarget as Node | null)) return;
    paused.delete("focus");
    syncPaused();
  });

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) paused.delete("offscreen");
    else paused.add("offscreen");
    syncPaused();
  }, { threshold: 0.35 }).observe(root);
}

document.querySelectorAll<HTMLElement>("[data-tabs]").forEach(setup);
