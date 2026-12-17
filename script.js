document.addEventListener("DOMContentLoaded", () => {
  // Tab scroll spy
  const tabBtns = document.querySelectorAll(".tab-btn[data-target]");
  const sections = Array.from(tabBtns)
    .map(btn => document.getElementById(btn.dataset.target))
    .filter(Boolean);

  if (tabBtns.length && sections.length) {
    const updateActiveTab = () => {
      const scrollPos = window.scrollY + 120;
      let currentId = sections[0].id;
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      }
      tabBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.target === currentId);
      });
    };

    window.addEventListener("scroll", updateActiveTab, { passive: true });
    updateActiveTab();
  }

  // Back to top button
  const topBtn = document.getElementById("backToTop");
  if (topBtn) {
    window.addEventListener("scroll", () => {
      topBtn.classList.toggle("show", window.scrollY > 360);
    }, { passive: true });
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
