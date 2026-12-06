(() => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const resultsCount = document.getElementById("results-count");
  const topLinks = document.querySelectorAll('a[href="#top"]');
  const totalCount = projectCards.length;

  function applyFilter(selectedDay, label) {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const matches =
        selectedDay === "all" || card.dataset.day === selectedDay;
      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    });

    if (resultsCount) {
      if (selectedDay === "all") {
        resultsCount.textContent = `Showing all ${totalCount} pages`;
      } else {
        const unit = visibleCount === 1 ? "page" : "pages";
        resultsCount.textContent = `${label}: ${visibleCount} ${unit} (${totalCount} total)`;
      }
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedDay = button.dataset.filter || "all";
      const label = button.textContent ? button.textContent.trim() : "";

      filterButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });

      applyFilter(selectedDay, label);
    });
  });

  topLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
})();
