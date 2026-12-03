/**
 * Studio Simone - App Shell & Shared Utilities
 */

const STUDIO_WHATSAPP = "5511983758528";

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initMobileDrawer();
  initScrollReveal();
  initStudioStatus();
  highlightActiveNav();
  registerServiceWorker();
});

// 1. Scroll Progress & Header Elevation
function initScrollProgress() {
  const header = document.querySelector("#main-header");
  const scrollProgress = document.querySelector("#scroll-progress");

  const onScroll = () => {
    const winScroll = window.scrollY || document.documentElement.scrollTop || 0;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (scrollProgress) {
      const scrolled = height > 0 ? Math.min(100, Math.max(0, (winScroll / height) * 100)) : 0;
      scrollProgress.style.width = scrolled + "%";
    }
    if (header) {
      header.classList.toggle("scrolled", winScroll > 36);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// 2. Mobile Drawer Menu
function initMobileDrawer() {
  const mobileToggle = document.querySelector("#mobile-toggle");
  const drawer = document.querySelector("#mobile-drawer");
  const drawerBackdrop = document.querySelector("#drawer-backdrop");
  const drawerClose = document.querySelector("#drawer-close");

  if (!mobileToggle || !drawer) return;

  const setDrawer = (open) => {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    mobileToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      const focusTarget = drawerClose || drawer.querySelector('a[href], button:not([disabled])');
      window.requestAnimationFrame(() => {
        if (drawer.classList.contains("open")) focusTarget?.focus();
      });
    } else {
      mobileToggle.focus();
    }
  };

  mobileToggle.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("open");
    setDrawer(!isOpen);
  });

  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawer(false));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  document.addEventListener("keydown", (e) => {
    if (!drawer.classList.contains("open")) return;
    if (e.key === "Escape") {
      setDrawer(false);
      return;
    }
    if (e.key === "Tab") {
      const focusable = [...drawer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

// 3. Scroll Reveal Observer
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("active"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

// 4. Live São Paulo Studio Open/Closed Status
function initStudioStatus() {
  const pills = document.querySelectorAll("[data-studio-status]");
  if (!pills.length) return;

  const schedule = {
    2: { opens: 9 * 60, closes: 19 * 60, closeText: "19:00" },
    3: { opens: 9 * 60, closes: 19 * 60, closeText: "19:00" },
    4: { opens: 9 * 60, closes: 19 * 60, closeText: "19:00" },
    5: { opens: 9 * 60, closes: 19 * 60, closeText: "19:00" },
    6: { opens: 9 * 60, closes: 18 * 60, closeText: "18:00" }
  };
  const weekdayNumbers = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  const updateStatus = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "America/Sao_Paulo"
    }).formatToParts(now);
    const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    const day = weekdayNumbers[values.weekday];
    const currentMinutes = Number(values.hour) * 60 + Number(values.minute);
    const hours = schedule[day];
    const isOpen = Boolean(hours && currentMinutes >= hours.opens && currentMinutes < hours.closes);
    const label = isOpen
      ? `Aberto agora · até ${hours.closeText}`
      : hours && currentMinutes < hours.opens
        ? `Fechado · abre às ${String(Math.floor(hours.opens / 60)).padStart(2, "0")}:00`
        : hours
          ? "Fechado · consulte os próximos horários"
          : "Horário sob consulta";

    pills.forEach((pill) => {
      const textEl = pill.querySelector(".status-text");
      pill.classList.toggle("closed", !isOpen);
      pill.classList.toggle("open", isOpen);
      if (textEl) textEl.textContent = label;
      pill.setAttribute("aria-label", label);
    });
  };

  updateStatus();
  window.setInterval(updateStatus, 60_000);
}

// 5. Highlight Active Navigation (Desktop + Bottom App Tab Bar)
function highlightActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav-page]").forEach((el) => {
    const target = el.getAttribute("data-nav-page");
    if (target === path || (path === "" && target === "index.html")) {
      el.classList.add("active");
    }
  });
}

// 6. Toast Notifications
function showAppToast(message, type = "info", duration = 3800) {
  let container = document.querySelector(".app-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "app-toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `app-toast ${type}`;
  const icon = type === "success" ? "✓" : type === "error" ? "!" : "✦";
  toast.innerHTML = `<span style="font-weight:700;color:${type === "error" ? "#ffb3b3" : "#E8D8BA"}">${icon}</span><span>${escapeHtmlSafe(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-10px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, duration);
}

// 7. Phone Formatting & Validation Helpers (supports 10 and 11 digits)
function applyPhoneMask(raw) {
  const digits = String(raw || "").replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

function normalizeWhatsappNumber(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("55") && digits.length >= 12) return digits;
  return "55" + digits;
}

function formatBrDate(val) {
  if (!val) return "A combinar";
  const parts = String(val).split("-");
  if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
  return val;
}

function escapeHtmlSafe(text) {
  if (!text) return "";
  return String(text).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[m]);
}

// 8. PWA Service Worker & Install Prompt
function registerServiceWorker() {
  if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.warn("Não foi possível registrar o service worker:", error);
    });
  }

  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;

    if (sessionStorage.getItem("pwa_dismissed") === "1") return;
    const banner = document.querySelector("#pwa-install-banner");
    const installBtn = document.querySelector("#pwa-install-btn");
    const dismissBtn = document.querySelector("#pwa-dismiss-btn");

    if (banner && installBtn) {
      banner.classList.add("visible");
      installBtn.onclick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        banner.classList.remove("visible");
      };
      if (dismissBtn) {
        dismissBtn.onclick = () => {
          sessionStorage.setItem("pwa_dismissed", "1");
          banner.classList.remove("visible");
        };
      }
    }
  });
}
