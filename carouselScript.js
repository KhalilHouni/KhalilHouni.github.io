
/**
 * Carousel des projets + panneau de details
 */
document.addEventListener("DOMContentLoaded", function () {
  const containers = document.querySelectorAll(".carousel__container");
  const prevButton = document.querySelector(".prev-button");
  const nextButton = document.querySelector(".next-button");
  const currentPageSpan = document.querySelector(".current-page");
  const totalPagesSpan = document.querySelector(".total-pages");
  let currentIndex = 0;

  if (containers.length === 0) return;

  // Ferme tous les panneaux de details ouverts
  function closeAllDetails() {
    document.querySelectorAll(".project-card.show-details").forEach((card) => {
      card.classList.remove("show-details");
      const btn = card.querySelector(".project-info-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function showContainer(index) {
    containers.forEach((container, i) => {
      const isActive = i === index;
      container.style.display = isActive ? "grid" : "none";
      container.classList.toggle("active", isActive);
    });

    closeAllDetails();
    currentIndex = index;
    currentPageSpan.textContent = currentIndex + 1;
    prevButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === containers.length - 1;
  }

  nextButton?.addEventListener("click", () => {
    if (currentIndex < containers.length - 1) showContainer(currentIndex + 1);
  });

  prevButton?.addEventListener("click", () => {
    if (currentIndex > 0) showContainer(currentIndex - 1);
  });

  // Fleches du clavier : seulement si on n'est pas en train d'ecrire
  // (avant, taper dans le formulaire de contact changeait la page du carousel)
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable) return;

    if (e.key === "ArrowRight" && !nextButton.disabled) nextButton.click();
    if (e.key === "ArrowLeft" && !prevButton.disabled) prevButton.click();
    if (e.key === "Escape") closeAllDetails();
  });

  // Bouton "i" : ouvre / ferme les details (utile sur mobile et au clavier)
  document.querySelectorAll(".project-info-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const card = btn.closest(".project-card");
      const open = !card.classList.contains("show-details");
      closeAllDetails();
      card.classList.toggle("show-details", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Toucher le panneau ouvert le referme
  document.querySelectorAll(".project-details").forEach((panel) => {
    panel.addEventListener("click", () => closeAllDetails());
  });

  totalPagesSpan.textContent = containers.length;
  showContainer(0);
});
