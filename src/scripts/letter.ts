/**
 * Brightens the open letter word by word as it scrolls through the viewport.
 * It sets --lit on the letter; CSS gives each word (index --i) an opacity
 * from that. Without JavaScript, or with reduced motion, every word is lit.
 */
const letter = document.querySelector<HTMLElement>("[data-letter]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

if (letter && !reduce.matches) {
  const count = Number(getComputedStyle(letter).getPropertyValue("--count")) || 0;
  let frame = 0;

  const update = () => {
    frame = 0;
    const rect = letter.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 when the letter's top reaches 85% down the screen,
    // 1 when its bottom reaches the middle of the screen.
    const start = vh * 0.85;
    const end = vh * 0.5 - rect.height;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
    letter.style.setProperty("--lit", (progress * (count + 4)).toFixed(2));
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
}
