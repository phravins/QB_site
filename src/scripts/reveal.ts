/**
 * Fades sections in as they enter the viewport. Elements marked data-reveal
 * start hidden only when the html element has the "js" class (set in the
 * head), so the page is fully readable without JavaScript.
 */
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");

if (!("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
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
  items.forEach((el) => observer.observe(el));
}
