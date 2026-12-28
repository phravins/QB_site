/*
 * The home page's three scroll effects: the tablet in the hero stands up ([data-tilt]), the
 * statement colours in letter by letter ([data-light-up]), and "Every contribution counts"
 * rises into view once ([data-rise]). With reduced motion the CSS shows all three finished.
 */
const tablet = document.querySelector<HTMLElement>("[data-tilt]");
const statement = document.querySelector<HTMLElement>("[data-light-up]");
const letters = statement ? [...statement.querySelectorAll<HTMLElement>(".split-letter")] : [];
const still = window.matchMedia("(prefers-reduced-motion: reduce)");

const clamp = (n: number) => Math.min(1, Math.max(0, n));
let lit = 0;

function update() {
  if (still.matches) return;

  if (tablet) {
    // The frame around the tablet doesn't move, so its position is a steady guide.
    const top = tablet.parentElement!.getBoundingClientRect().top + window.scrollY;
    tablet.style.setProperty("--tilt", (1 - clamp(window.scrollY / Math.max(200, top - 140))).toFixed(3));
  }

  if (statement) {
    const { top, height } = statement.getBoundingClientRect();
    const view = window.innerHeight;
    // Starts as the first line comes in, and is done when the statement is in the middle of the screen.
    const next = Math.round(clamp((view * 0.82 - top) / (height * 0.5 + view * 0.32)) * letters.length);
    for (; lit < next; lit++) letters[lit].classList.add("is-lit");
    for (; lit > next; lit--) letters[lit - 1].classList.remove("is-lit");
  }
}

let queued = false;
function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    update();
  });
}

window.addEventListener("scroll", queue, { passive: true });
window.addEventListener("resize", queue);
still.addEventListener("change", queue);
update();

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: "0px 0px -8% 0px" },
);
document.querySelectorAll("[data-rise]").forEach((el) => observer.observe(el));

export {}; // Keeps these names private to this file.
