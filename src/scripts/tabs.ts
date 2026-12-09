/**
 * Accessible tabs (WAI-ARIA tabs pattern). Click or use the arrow keys, Home
 * and End; the panel follows the selected tab.
 */
function setup(root: HTMLElement) {
  const list = root.querySelector<HTMLElement>('[role="tablist"]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls") ?? ""));
  if (!list || tabs.length === 0) return;

  let current = Math.max(0, tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true"));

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
  };

  tabs.forEach((tab, n) => tab.addEventListener("click", () => select(n)));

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
    select(moves[event.key], { focus: true });
  });
}

document.querySelectorAll<HTMLElement>("[data-tabs]").forEach(setup);
