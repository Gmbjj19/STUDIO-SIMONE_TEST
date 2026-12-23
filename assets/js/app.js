/**
 * Studio Simone - App Shell, Luxury SVG Icons, LGPD Modal & Shared Utilities (v2)
 */

const STUDIO_WHATSAPP = "5511983758528";

window.StudioIcons = {
  home: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  sparkles: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.1 5.6L20 11l-5.9 2.4L12 19l-2.1-5.6L4 11l5.9-2.4z"/></svg>',
  gallery: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-4 4-2-2-7 7"/></svg>',
  mapPin: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  calendar: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 10h17"/></svg>',
  user: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
  shield: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9.5 12l1.8 1.8 3.7-3.8"/></svg>',
  clock: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  heart: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 8.8c0 5.3-8.8 11-8.8 11s-8.8-5.7-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/></svg>',
  star: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.9-5.4 2.9 1-6-4.3-4.2 6-.9L12 3Z"/></svg>',
  whatsapp: '<svg class="wa-icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.47-4.45 9.89-9.91 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>'
};

document.addEventListener("DOMContentLoaded", () => {
  if (window.SimoneAuth?.rescueOAuthRedirectIfNeeded?.()) return;
  initSiteThemeToggle();
  injectSharedShellElements();
  initScrollProgress();
  initMobileDrawer();
  initScrollReveal();
  initStudioStatus();
  highlightActiveNav();
  hydrateHeaderAccountState();
  initPrivacyModal();
  initEditorialMotion();
  initFlagshipMotion2();
  registerServiceWorker();
});

function isAdminPage() {
  const path = window.location.pathname.split("/").pop() || "";
  return path.toLowerCase() === "admin.html";
}

// 0. Inject unified App Shell extras (scroll progress, bottom nav on public pages, WhatsApp float, PWA banner, LGPD modal)
function injectSharedShellElements() {
  if (!document.querySelector("#scroll-progress") && !isAdminPage()) {
    const bar = document.createElement("div");
    bar.id = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);
  }

  // Ensure bottom app navigation exists on all public pages (including Home and Conta)
  if (!isAdminPage()) {
    document.body.classList.add("has-bottom-nav");
    if (!document.querySelector(".app-bottom-nav")) {
      const nav = document.createElement("nav");
      nav.className = "app-bottom-nav";
      nav.setAttribute("aria-label", "Menu rápido do aplicativo");
      nav.innerHTML = `
        <a href="index.html" class="tab-item" data-nav-page="index.html">
          ${window.StudioIcons.home}<span>Início</span>
        </a>
        <a href="servicos.html" class="tab-item" data-nav-page="servicos.html">
          ${window.StudioIcons.sparkles}<span>Serviços</span>
        </a>
        <a href="index.html#agendamento" class="tab-item tab-highlight">
          <div class="tab-highlight-pill">${window.StudioIcons.calendar}</div>
          <span>Agendar</span>
        </a>
        <a href="galeria.html" class="tab-item" data-nav-page="galeria.html">
          ${window.StudioIcons.gallery}<span>Galeria</span>
        </a>
        <a href="conta.html" class="tab-item" data-nav-page="conta.html">
          ${window.StudioIcons.user}<span>Conta</span>
        </a>
      `;
      document.body.appendChild(nav);
    }

    // Floating WhatsApp Concierge
    if (!document.querySelector(".whatsapp-float")) {
      const wa = document.createElement("a");
      wa.className = "whatsapp-float";
      wa.href = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent("Olá Simone! Vim pelo site e gostaria de falar sobre um atendimento.")}`;
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.setAttribute("aria-label", "Falar com o salão no WhatsApp");
      wa.innerHTML = `${window.StudioIcons.whatsapp}<span class="online-indicator" aria-hidden="true"></span><span class="wa-label">Concierge WhatsApp</span>`;
      document.body.appendChild(wa);
    }

    // PWA Install Banner
    if (!document.querySelector("#pwa-install-banner")) {
      const banner = document.createElement("div");
      banner.id = "pwa-install-banner";
      banner.className = "pwa-install-banner";
      banner.setAttribute("role", "dialog");
      banner.setAttribute("aria-label", "Instalar aplicativo Studio Simone");
      banner.innerHTML = `
        <div class="pwa-banner-copy">
          <strong>App Studio Simone</strong>
          <span>Agende em segundos direto da tela inicial</span>
        </div>
        <div class="pwa-banner-actions">
          <button type="button" id="pwa-install-btn" class="btn btn-gold btn-sm" style="min-height:34px;padding:0 13px;font-size:11.5px;">Instalar</button>
          <button type="button" id="pwa-dismiss-btn" class="drawer-close" style="width:32px;height:32px;background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;font-size:14px;" aria-label="Fechar aviso">×</button>
        </div>
      `;
      document.body.appendChild(banner);
    }
  }
}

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
    setDrawer(!drawer.classList.contains("open"));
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
    { root: null, threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

// 3b. Maison Simone CEO Editorial Motion Engine (Stagger Reveal, 3D Tilt, Magnetic Buttons, Hero Parallax & Particles)
function initEditorialMotion() {
  if (isAdminPage()) return;
  const reducedMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const finePointer = Boolean(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);

  // A. Auto-staggered scroll reveal across editorial sections & cards
  const revealSelectors = [
    ".section-heading",
    ".service-card",
    ".quiz-card",
    ".experience-image",
    ".experience-copy",
    ".gallery-item",
    ".specialist-card",
    ".review-card",
    ".treatment-card",
    ".gallery-card",
    ".pillar-card",
    ".location-panel",
    ".booking-concierge-shell"
  ];
  const targets = [...document.querySelectorAll(revealSelectors.join(", "))].filter(
    (el) => !el.classList.contains("reveal") && !el.classList.contains("reveal-left") && !el.classList.contains("reveal-right")
  );

  if (targets.length) {
    // Group siblings by parent so grids cascade naturally (0ms, 85ms, 170ms...)
    const byParent = new Map();
    targets.forEach((el) => {
      const list = byParent.get(el.parentElement) || [];
      list.push(el);
      byParent.set(el.parentElement, list);
    });
    byParent.forEach((siblings) => {
      siblings.forEach((el, idx) => {
        el.classList.add("ceo-reveal");
        el.style.setProperty("--stagger-delay", `${Math.min(idx, 5) * 85}ms`);
      });
    });

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
    } else {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
      );
      targets.forEach((el) => obs.observe(el));
    }
  }

  if (reducedMotion) return;

  // B. Subtle 3D Micro-Tilt & Champagne Specular Sheen on Luxury Cards (desktop pointer only)
  if (finePointer) {
    const tiltSelectors = ".service-card, .treatment-card, .gallery-card, .review-card, .specialist-card, .pillar-card";
    const bindTilt = (card) => {
      if (card.dataset.ceoTiltBound === "1") return;
      card.dataset.ceoTiltBound = "1";
      card.classList.add("ceo-tilt-card");
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 5.2; // max ~2.6deg subtle luxury tilt
        const ry = (px - 0.5) * 5.2;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.classList.add("is-tilting");
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 0)`;
      });
      card.addEventListener("pointerleave", () => {
        card.classList.remove("is-tilting");
        card.style.transform = "";
      });
    };

    document.querySelectorAll(tiltSelectors).forEach(bindTilt);
    // Also bind dynamically rendered cards (e.g. servicos.html / galeria.html / specialists)
    const mo = new MutationObserver(() => {
      document.querySelectorAll(tiltSelectors).forEach(bindTilt);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // C. Magnetic Shimmer on Primary CTAs
    document.querySelectorAll(".btn-primary, .hero-actions .button:first-child, #quiz-apply-btn").forEach((btn) => {
      btn.classList.add("ceo-magnetic-btn");
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
        btn.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // D. Hero Subtle Parallax + Champagne Ambient Particles (pauses off-screen)
  const hero = document.querySelector(".hero");
  const heroPhoto = hero?.querySelector(".hero-bg-photo");
  if (hero && heroPhoto) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const h = hero.offsetHeight || 700;
        if (y <= h * 1.2) {
          heroPhoto.style.setProperty("--hero-py", `${(y * 0.14).toFixed(1)}px`);
        }
        ticking = false;
      });
    }, { passive: true });
  }

  const heroCanvas = document.querySelector("#hero-particles");
  if (hero && heroCanvas) {
    const ctx = heroCanvas.getContext("2d");
    if (ctx) {
      let w = 0;
      let h = 0;
      let inView = true;
      const dots = Array.from({ length: 22 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.00018,
        vy: -(0.0001 + Math.random() * 0.00024),
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.45
      }));

      const resize = () => {
        const rect = heroCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = rect.width;
        h = rect.height;
        heroCanvas.width = Math.round(w * dpr);
        heroCanvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener("resize", resize);

      if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
        }, { threshold: 0.02 }).observe(hero);
      }

      let rafId = null;
      const loop = (now) => {
        if (inView && !document.hidden) {
          if (!w || !h) resize();
          ctx.clearRect(0, 0, w, h);
          for (const d of dots) {
            d.x += d.vx;
            d.y += d.vy;
            if (d.y < -0.04) { d.y = 1.04; d.x = Math.random(); }
            if (d.x < -0.04) d.x = 1.04;
            if (d.x > 1.04) d.x = -0.04;
            const twinkle = 0.6 + 0.4 * Math.sin(now * 0.002 + d.phase);
            ctx.beginPath();
            ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(243, 220, 186, ${(d.alpha * twinkle).toFixed(3)})`;
            ctx.fill();
          }
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
      window.addEventListener("beforeunload", () => rafId && window.cancelAnimationFrame(rafId));
    }
  }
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
        ? `Abre hoje às ${String(Math.floor(hours.opens / 60)).padStart(2, "0")}:00`
        : hours
          ? "Fechado · agende online 24h"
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

// 5. Highlight Active Navigation
function highlightActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav-page]").forEach((el) => {
    const target = el.getAttribute("data-nav-page");
    if (target === path || (path === "" && target === "index.html")) {
      el.classList.add("active");
    }
  });
}

// 5b. Hydrate header account link when logged in
async function hydrateHeaderAccountState() {
  if (isAdminPage() || typeof getSupabaseClient !== "function") return;
  const accountLinks = document.querySelectorAll(".site-account-link");
  if (!accountLinks.length) return;
  try {
    const client = getSupabaseClient();
    if (!client) return;
    const { data } = await client.auth.getSession();
    const user = data?.session?.user;
    if (!user) return;
    const firstName = (
      user.user_metadata?.nome ||
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email ||
      "Conta"
    ).trim().split(/\s+/)[0];
    accountLinks.forEach((link) => {
      link.classList.add("is-signed-in");
      link.innerHTML = `${window.StudioIcons.user}<span>Olá, ${escapeHtmlSafe(firstName)}</span>`;
    });
  } catch {
    // Non-blocking
  }
}

// 5c. Shared LGPD Privacy & Booking Policy Modal
function initPrivacyModal() {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-privacy]");
    if (trigger) {
      e.preventDefault();
      openPrivacyModal();
      return;
    }
    if (e.target && e.target.classList && e.target.classList.contains("app-modal-overlay") && e.target.classList.contains("open")) {
      e.target.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const openModals = document.querySelectorAll(".app-modal-overlay.open");
    if (openModals.length) {
      openModals[openModals.length - 1].classList.remove("open");
    }
  });
}

function openPrivacyModal() {
  let modal = document.querySelector("#lgpd-privacy-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "lgpd-privacy-modal";
    modal.className = "app-modal-overlay";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Política de Privacidade e Termos de Agendamento");
    modal.innerHTML = `
      <div class="app-modal-sheet">
        <div class="sheet-handle"></div>
        <span class="section-eyebrow">TRANSPARÊNCIA & LGPD</span>
        <h3 style="font-family:var(--font-serif);font-size:28px;color:var(--wine-800);margin-bottom:6px;">Privacidade & Política de Agendamento</h3>
        <div class="lgpd-modal-body">
          <p><strong>1. Finalidade dos dados:</strong> Nome, telefone/WhatsApp, e-mail e preferências informadas são utilizados exclusivamente para organizar, confirmar e personalizar seus atendimentos no Studios e Salão de Beleza Simone.</p>
          <p><strong>2. Proteção & Acesso:</strong> Seus registros ficam protegidos em banco de dados criptografado com políticas de isolamento individual (RLS). Jamais vendemos ou compartilhamos seus dados com terceiros.</p>
          <p><strong>3. Remarcações e Cancelamentos:</strong> Você pode solicitar cancelamento ou reagendamento pela sua Área da Cliente ou WhatsApp com antecedência recomendada de pelo menos 6 horas, liberando a vaga para outras clientes.</p>
          <p><strong>4. Seus direitos (Lei nº 13.709/2018):</strong> A qualquer momento você pode atualizar seus dados em <em>Minha Conta</em> ou solicitar a exclusão dos seus registros pelo WhatsApp oficial (11) 98375-8528.</p>
        </div>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-primary btn-sm" id="lgpd-close-btn">Entendi</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal || ev.target.id === "lgpd-close-btn") {
        modal.classList.remove("open");
      }
    });
  }
  modal.classList.add("open");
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
  toast.innerHTML = `<span style="font-weight:700;color:${type === "error" ? "#FFB8BE" : "#E8D5B7"}">${icon}</span><span>${escapeHtmlSafe(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-10px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, duration);
}

// 7. Phone Formatting & Validation Helpers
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
  if (text == null) return "";
  return String(text).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[m]);
}

function sanitizeSafeUrl(raw, fallback = "") {
  const val = String(raw || "").trim();
  if (!val) return fallback;
  if (/^https?:\/\//i.test(val) || /^(\.?\/)?assets\//i.test(val)) return val;
  return fallback;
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

    let dismissed = false;
    try { dismissed = sessionStorage.getItem("pwa_dismissed") === "1"; } catch { dismissed = false; }
    if (dismissed) return;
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
          try { sessionStorage.setItem("pwa_dismissed", "1"); } catch {}
          banner.classList.remove("visible");
        };
      }
    }
  });
}

// ============================================================================
// 9. VOLUME 1 — NOITE CHAMPAGNE THEME ENGINE, MOTION 2.0, CELEBRATION & .ICS
// ============================================================================

const SITE_THEME_KEY = "simone_site_theme";
const MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
const SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

function applyPublicTheme(theme) {
  if (isAdminPage()) return;
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = resolved;

  // Swap header wine logo to gold champagne logo in dark mode for crisp luxury contrast
  document.querySelectorAll("header .brand-logo, header .account-brand img").forEach((img) => {
    const isDark = resolved === "dark";
    const targetSrc = isDark ? "assets/images/logo-simone-dourado.png" : "assets/images/logo-simone-vinho.png";
    const targetSrcset = isDark
      ? "assets/images/logo-simone-dourado-450.png 450w, assets/images/logo-simone-dourado.png 900w"
      : "assets/images/logo-simone-vinho-450.png 450w, assets/images/logo-simone-vinho.png 900w";
    if (img.getAttribute("src") && img.getAttribute("src").includes("logo-simone-")) {
      img.setAttribute("src", targetSrc);
      if (img.hasAttribute("srcset")) img.setAttribute("srcset", targetSrcset);
    }
  });

  document.querySelectorAll(".simone-theme-toggle").forEach((btn) => {
    const isDark = resolved === "dark";
    btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("aria-label", isDark ? "Ativar modo claro editorial" : "Ativar modo Noite Champagne (escuro)");
    btn.title = isDark ? "Modo Claro Editorial" : "Modo Noite Champagne";
  });
}

// Apply saved theme immediately before paint if possible
try {
  if (!isAdminPage()) {
    const saved = localStorage.getItem(SITE_THEME_KEY);
    if (saved === "dark" || saved === "light") {
      document.documentElement.dataset.theme = saved;
    }
  }
} catch {}

function initSiteThemeToggle() {
  if (isAdminPage()) return;
  let current = "light";
  try {
    const saved = localStorage.getItem(SITE_THEME_KEY);
    if (saved === "dark" || saved === "light") current = saved;
  } catch {}

  const createToggleBtn = () => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "simone-theme-toggle";
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(SITE_THEME_KEY, next); } catch {}
      applyPublicTheme(next);
      showAppToast(
        next === "dark" ? "Modo Noite Champagne ativado." : "Modo Claro Editorial ativado.",
        "info",
        2000
      );
    });
    return btn;
  };

  // Inject into header across all public pages without touching their shared HTML structure
  if (!document.querySelector(".simone-theme-toggle")) {
    const navRight = document.querySelector("#main-header .nav-actions-right");
    const indexNav = document.querySelector("#main-header .nav");
    const contaNav = document.querySelector(".account-topbar .nav");
    if (navRight) {
      navRight.insertBefore(createToggleBtn(), navRight.firstChild);
    } else if (indexNav) {
      const mobileToggle = indexNav.querySelector("#mobile-toggle");
      const btn = createToggleBtn();
      if (mobileToggle) indexNav.insertBefore(btn, mobileToggle);
      else indexNav.appendChild(btn);
    } else if (contaNav) {
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;align-items:center;gap:10px;";
      const backLink = contaNav.querySelector(".account-back-link");
      if (backLink) {
        contaNav.insertBefore(wrap, backLink);
        wrap.appendChild(createToggleBtn());
        wrap.appendChild(backLink);
      } else {
        contaNav.appendChild(createToggleBtn());
      }
    }
  }

  applyPublicTheme(current);
}

function initFlagshipMotion2() {
  if (isAdminPage()) return;
  const reducedMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // 1. Floating Back-to-Top button
  if (!document.querySelector(".simone-back-top")) {
    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "simone-back-top";
    backBtn.setAttribute("aria-label", "Voltar ao topo da página");
    backBtn.title = "Voltar ao topo";
    backBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
    backBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
    document.body.appendChild(backBtn);

    const toggleBackTop = () => {
      backBtn.classList.toggle("visible", (window.scrollY || 0) > 620);
    };
    window.addEventListener("scroll", toggleBackTop, { passive: true });
    toggleBackTop();
  }

  // 2. Editorial Mask Reveal on section headings
  const maskHeadings = document.querySelectorAll(".simone-mask-reveal");
  if (maskHeadings.length) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      maskHeadings.forEach((el) => el.classList.add("is-visible"));
    } else {
      const mObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      maskHeadings.forEach((el) => mObs.observe(el));
    }
  }

  // 3. Animated Numeric Counters ([data-count-to])
  const counters = document.querySelectorAll("[data-count-to]");
  if (counters.length) {
    const runCounter = (el) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const target = parseFloat(el.dataset.countTo || "0");
      const decimals = Number(el.dataset.countDecimals || "0");
      const prefix = el.dataset.countPrefix || "";
      const suffix = el.dataset.countSuffix || "";
      if (reducedMotion) {
        el.textContent = `${prefix}${target.toFixed(decimals).replace(".", ",")}${suffix}`;
        return;
      }
      const duration = 1100;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = `${prefix}${current.toFixed(decimals).replace(".", ",")}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      const cObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      counters.forEach((el) => cObs.observe(el));
    } else {
      counters.forEach(runCounter);
    }
  }

  // 4. Subtle Champagne Ripple feedback on primary interactions
  if (!reducedMotion) {
    document.addEventListener("pointerdown", (e) => {
      const host = e.target.closest(".btn-primary, .btn-gold, .button:not(.button-ghost), .chip-btn, .quiz-opt");
      if (!host || host.disabled) return;
      host.classList.add("simone-ripple-host");
      const rect = host.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.65;
      const wave = document.createElement("span");
      wave.className = "simone-ripple-wave";
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - rect.left - size / 2}px`;
      wave.style.top = `${e.clientY - rect.top - size / 2}px`;
      host.appendChild(wave);
      window.setTimeout(() => wave.remove(), 650);
    });
  }
}

// Champagne Luxury Celebration Burst (Canvas)
window.SimoneCelebration = {
  burst(originEl) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.className = "simone-confetti-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return; }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = originEl?.getBoundingClientRect?.();
    const ox = rect ? rect.left + rect.width / 2 : w / 2;
    const oy = rect ? Math.max(120, Math.min(h - 120, rect.top + rect.height * 0.35)) : h * 0.35;
    const palette = ["#E8D5B7", "#C8A878", "#D89AA4", "#7E4650", "#FFF4E3"];
    const pieces = Array.from({ length: 46 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 3.8 + Math.random() * 6.5;
      return {
        x: ox + (Math.random() - 0.5) * 60,
        y: oy + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 3.5 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1
      };
    });

    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.988;
        p.rot += p.vrot;
        p.life = Math.max(0, 1 - elapsed / 1450);
        if (p.life > 0.02) {
          alive++;
          ctx.save();
          ctx.globalAlpha = p.life;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
          ctx.restore();
        }
      }
      if (alive > 0 && elapsed < 1500) {
        requestAnimationFrame(step);
      } else {
        canvas.remove();
      }
    };
    requestAnimationFrame(step);
  }
};

// Shared .ICS Calendar File Download Helper (Apple Calendar / Google / Outlook)
window.SimoneCalendar = {
  downloadIcs({ title, date, time, durationMins = 60, description = "", location = "Studios e Salão de Beleza Simone - Rua Antonio de Alencar, 213, São Paulo, SP" }) {
    if (!date) {
      showAppToast("Este agendamento ainda não possui data definida para salvar no calendário.", "info");
      return;
    }
    const [y, m, d] = String(date).split("-").map(Number);
    const [hh, mm] = String(time || "09:00").slice(0, 5).split(":").map(Number);
    const startDate = new Date(y, (m || 1) - 1, d || 1, hh || 9, mm || 0, 0);
    const endDate = new Date(startDate.getTime() + (Number(durationMins) || 60) * 60000);
    const fmt = (dt) =>
      dt.getFullYear() +
      String(dt.getMonth() + 1).padStart(2, "0") +
      String(dt.getDate()).padStart(2, "0") +
      "T" +
      String(dt.getHours()).padStart(2, "0") +
      String(dt.getMinutes()).padStart(2, "0") +
      "00";
    const esc = (s) => String(s || "").replace(/[\\,;]/g, "\\$&").replace(/\n/g, "\\n");
    const uid = `simone-${Date.now()}@studiosimone.com.br`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Studios Simone//Agenda//PT-BR",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(startDate)}`,
      `DTEND:${fmt(endDate)}`,
      `SUMMARY:${esc(title || "Atendimento · Studios Simone")}`,
      `DESCRIPTION:${esc(description)}`,
      `LOCATION:${esc(location)}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `simone_${date}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showAppToast("Evento salvo! Abra o arquivo .ics para adicionar à sua agenda.", "success", 2800);
  }
};

