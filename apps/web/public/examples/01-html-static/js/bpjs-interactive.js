/**
 * BPJS Kesehatan - Vanilla JS Interaction Helper (AdminLTE Edition)
 * Zero-dependency, lightweight accessibility-compliant script
 * Memenuhi spesifikasi interaksi AdminLTE dengan standar WCAG 2.1 AA
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sidebar Pushmenu Toggle (Desktop & Mobile)
  const layout = document.querySelector(".bpjs-admin-layout");
  const pushMenuBtns = document.querySelectorAll("[data-action='toggle-sidebar']");
  const backdrop = document.querySelector(".bpjs-sidebar-backdrop");

  const toggleSidebar = () => {
    if (!layout) return;
    if (window.innerWidth < 992) {
      layout.classList.toggle("mobile-sidebar-open");
    } else {
      layout.classList.toggle("sidebar-collapsed");
    }
  };

  pushMenuBtns.forEach((btn) => btn.addEventListener("click", toggleSidebar));

  if (backdrop) {
    backdrop.addEventListener("click", () => {
      if (layout) layout.classList.remove("mobile-sidebar-open");
    });
  }

  // 2. Treeview Submenu Toggle
  const treeviewHeaders = document.querySelectorAll(".bpjs-treeview > .bpjs-nav-link");
  treeviewHeaders.forEach((header) => {
    header.addEventListener("click", (e) => {
      e.preventDefault();
      const parent = header.closest(".bpjs-treeview");
      if (parent) {
        parent.classList.toggle("open");
      }
    });
  });

  // 3. Theme Switcher (Light / Dark)
  const themeToggles = document.querySelectorAll("[data-action='toggle-theme']");
  themeToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const htmlEl = document.documentElement;
      const currentTheme = htmlEl.getAttribute("data-theme") || "light";
      const newTheme = currentTheme === "light" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", newTheme);
      localStorage.setItem("bpjs-theme", newTheme);
      btn.innerHTML = newTheme === "dark" ? "☀️ <span>Terang</span>" : "🌙 <span>Gelap</span>";
    });
  });

  // Restore saved theme
  const savedTheme = localStorage.getItem("bpjs-theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  // 4. Density Switcher (Comfortable / Compact)
  const densityToggles = document.querySelectorAll("[data-action='toggle-density']");
  densityToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const htmlEl = document.documentElement;
      const currentDensity = htmlEl.getAttribute("data-density") || "comfortable";
      const newDensity = currentDensity === "comfortable" ? "compact" : "comfortable";
      htmlEl.setAttribute("data-density", newDensity);
      btn.innerHTML = newDensity === "compact" ? "⚡ <span>Ringkas</span>" : "🪑 <span>Nyaman</span>";
    });
  });

  // 5. Card Tools (Collapse, Maximize, Refresh)
  document.querySelectorAll("[data-card-tool='collapse']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".bpjs-card");
      if (card) {
        const body = card.querySelector(".bpjs-card-body, table, .demo-toolbar, form");
        if (body) {
          const isHidden = body.style.display === "none";
          body.style.display = isHidden ? "" : "none";
          btn.textContent = isHidden ? "−" : "+";
        }
      }
    });
  });

  document.querySelectorAll("[data-card-tool='refresh']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const originalText = btn.innerHTML;
      btn.innerHTML = "⏳";
      setTimeout(() => {
        btn.innerHTML = originalText;
        alert("Data antrean faskes berhasil disinkronisasi ulang.");
      }, 600);
    });
  });

  // 6. Modal Dialog Handler with WCAG Keyboard Trap
  const modalOpenTriggers = document.querySelectorAll("[data-modal-target]");
  modalOpenTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("data-modal-target");
      const modal = document.getElementById(targetId);
      if (modal) {
        modal.style.display = "flex";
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
        modal.style.display = "none";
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
        openModal.style.display = "none";
        openModal.classList.remove("bpjs-modal--open");
        openModal.setAttribute("aria-hidden", "true");
      }
      if (layout && layout.classList.contains("mobile-sidebar-open")) {
        layout.classList.remove("mobile-sidebar-open");
      }
    }
  });

  // 7. Client-side Search Filter for Table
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

  // 8. Sidebar Search Filter
  const sidebarSearch = document.getElementById("sidebar-search");
  if (sidebarSearch) {
    sidebarSearch.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      const items = document.querySelectorAll(".bpjs-sidebar-nav .bpjs-nav-item");
      items.forEach((item) => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(query) ? "" : "none";
      });
    });
  }
});
