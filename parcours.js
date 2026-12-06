// frise du parcours
document.addEventListener("DOMContentLoaded", () => {
  const timeline = document.querySelector(".timeline");
  if (!timeline) return;

  const items = timeline.querySelectorAll(".timeline__item");

  // apparition des etapes
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add("is-visible"));
  }

  // remplissage de la ligne
  function updateLine() {
    const rect = timeline.getBoundingClientRect();
    const middle = window.innerHeight * 0.6;
    let progress = (middle - rect.top) / rect.height;
    progress = Math.min(Math.max(progress, 0), 1);
    timeline.style.setProperty("--progress", progress.toFixed(3));

    // pour quand on clique dans le menu et qu'on saute direct en bas
    items.forEach((item) => {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.9) {
        item.classList.add("is-visible");
      }
    });
  }

  window.addEventListener("scroll", updateLine, { passive: true });
  window.addEventListener("resize", updateLine);
  updateLine();
});
