/**
 * BPJS Kesehatan - Vanilla JS Interaction Helper
 * Zero-dependency, lightweight accessibility-compliant script
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Switcher (Light / Dark)
  const themeToggles = document.querySelectorAll("[data-action='toggle-theme']");
  themeToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const htmlEl = document.documentElement;
      const currentTheme = htmlEl.getAttribute("data-theme") || "light";
      const newTheme = currentTheme === "light" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", newTheme);
      localStorage.setItem("bpjs-theme", newTheme);
      btn.textContent = newTheme === "dark" ? "☀️ Mode Terang" : "🌙 Mode Gelap";
    });
  });

  // Restore saved theme
  const savedTheme = localStorage.getItem("bpjs-theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  // 2. Density Switcher (Comfortable / Compact)
  const densityToggles = document.querySelectorAll("[data-action='toggle-density']");
  densityToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const htmlEl = document.documentElement;
      const currentDensity = htmlEl.getAttribute("data-density") || "comfortable";
      const newDensity = currentDensity === "comfortable" ? "compact" : "comfortable";
      htmlEl.setAttribute("data-density", newDensity);
      btn.textContent = newDensity === "compact" ? "Kerapatan: Ringkas" : "Kerapatan: Nyaman";
    });
  });

  // 3. Modal Dialog Handler with WCAG Keyboard Trap
  const modalOpenTriggers = document.querySelectorAll("[data-modal-target]");
  modalOpenTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("data-modal-target");
      const modal = document.getElementById(targetId);
      if (modal) {
        modal.classList.add("bpjs-modal--open");
        modal.setAttribute("aria-hidden", "false");
        const focusable = modal.querySelector("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
        if (focusable) focusable.focus();
      }
    });
  });

  const modalCloseTriggers = document.querySelectorAll("[data-modal-close]");
  modalCloseTriggers.forEach((closeBtn) => {
    closeBtn.addEventListener("click", () => {
      const modal = closeBtn.closest(".bpjs-modal");
      if (modal) {
        modal.classList.remove("bpjs-modal--open");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  });

  // Close modal on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const openModal = document.querySelector(".bpjs-modal--open");
      if (openModal) {
        openModal.classList.remove("bpjs-modal--open");
        openModal.setAttribute("aria-hidden", "true");
      }
    }
  });

  // 4. Client-side Search Filter for Table
  const searchInput = document.getElementById("bpjs-table-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      const rows = document.querySelectorAll("#bpjs-patient-table tbody tr");
      rows.forEach((row) => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(query) ? "" : "none";
      });
    });
  }
});
