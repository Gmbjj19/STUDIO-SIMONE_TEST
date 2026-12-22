(() => {
  const $ = (selector) => document.querySelector(selector);
  const state = {
    user: null,
    profile: null,
    appointments: [],
    appointmentsReady: false,
    favorites: [],
    favoritesReady: false,
    notifications: [],
    notificationsReady: false,
    appointmentFilter: "upcoming"
  };
  const createSupabaseClient = getSupabaseClient;
  const AuthHelper = window.SimoneAuth;
  let supabaseClient;
  let activeSessionUserId = null;
  const fallbackServices = [
    "Estética capilar",
    "Unhas (manicure/pedicure)",
    "Sobrancelhas",
    "Beleza e estética",
    "Combo Personalizado",
    "Outro serviço"
  ];

  const authCard = $("#auth-card");
  const authTabs = $(".auth-tabs");
  const accountMessage = $("#account-message");
  const dashboardNotice = $("#dashboard-notice");
  const dashboard = $("#account-dashboard");
  const profileForm = $("#profile-form");
  const favoriteForm = $("#favorite-form");
  const passwordForm = $("#password-form");
  const emailForm = $("#email-form");
  const resetForm = $("#reset-form");
  const forgotForm = $("#forgot-form");
  const oauthOptions = $("#oauth-options");
  const authPanel = $("#auth-panel");
  const authSuccessOverlay = $("#auth-success-overlay");
  const REMEMBER_EMAIL_KEY = "simone_remembered_email";

  const EYE_OPEN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 10.6a3 3 0 0 0 4.2 4.2"/><path d="M9.9 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.3 4.3"/><path d="M6.6 6.6C4 8.3 2 12 2 12s3.5 7 10 7c1.6 0 3.1-.4 4.4-1"/></svg>';

  function triggerAuthShake() {
    if (!authCard) return;
    authCard.classList.remove("is-shaking");
    void authCard.offsetWidth;
    authCard.classList.add("is-shaking");
  }

  function setButtonLoading(button, loading, loadingText) {
    if (!button) return;
    if (loading) {
      if (!button.dataset.origHtml) button.dataset.origHtml = button.innerHTML;
      button.disabled = true;
      button.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${escapeHtml(loadingText)}</span>`;
    } else {
      button.disabled = false;
      if (button.dataset.origHtml) {
        button.innerHTML = button.dataset.origHtml;
        delete button.dataset.origHtml;
      }
    }
  }

  async function playWelcomeCurtain(user, isAdminRedirect = false) {
    if (!authSuccessOverlay || authCard.hidden) return;
    const displayName = AuthHelper
      ? AuthHelper.getUserDisplayName(user)
      : (user?.user_metadata?.nome || user?.user_metadata?.full_name || user?.email || "");
    const firstName = (displayName || "").trim().split(/\s+/)[0];
    const titleEl = $("#auth-success-title");
    const subEl = $("#auth-success-sub");
    if (titleEl) titleEl.textContent = firstName ? `Olá, ${firstName}!` : "Bem-vinda!";
    if (subEl) subEl.textContent = isAdminRedirect ? "Abrindo o Painel Executivo..." : "Preparando sua área exclusiva...";
    authSuccessOverlay.hidden = false;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    await new Promise((r) => setTimeout(r, reduced ? 120 : 620));
  }

  // Champagne Golden Particles Canvas + Cursor Spotlight
  function initAuthAmbientMotion() {
    if (authPanel) {
      authPanel.addEventListener("pointermove", (e) => {
        const rect = authPanel.getBoundingClientRect();
        authPanel.style.setProperty("--spot-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
        authPanel.style.setProperty("--spot-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
    }

    const canvas = $("#auth-particles");
    if (!canvas || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999 };
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.00022,
      vy: -(0.00012 + Math.random() * 0.00028),
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.55
    }));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    canvas.parentElement?.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    canvas.parentElement?.addEventListener("pointerleave", () => {
      pointer.x = -999;
      pointer.y = -999;
    });

    resize();
    window.addEventListener("resize", resize);

    let rafId = null;
    function frame(now) {
      if (authCard.hidden || document.hidden) {
        rafId = window.requestAnimationFrame(frame);
        return;
      }
      if (!width || !height) resize();
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.04) { p.y = 1.04; p.x = Math.random(); }
        if (p.x < -0.04) p.x = 1.04;
        if (p.x > 1.04) p.x = -0.04;
        let px = p.x * width;
        let py = p.y * height;
        const dx = px - pointer.x;
        const dy = py - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 95) {
          const push = (1 - dist / 95) * 8;
          px += (dx / dist) * push;
          py += (dy / dist) * push;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(now * 0.0022 + p.phase);
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 220, 186, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(frame);
    }
    rafId = window.requestAnimationFrame(frame);
    window.addEventListener("beforeunload", () => rafId && window.cancelAnimationFrame(rafId));
  }

  // Password toggles, Caps Lock detector, Password Strength Meter, Remember Email
  function initAuthSmartInputs() {
    document.querySelectorAll("[data-toggle-pw]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePw);
        if (!input) return;
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        btn.setAttribute("aria-pressed", String(!showing));
        btn.setAttribute("aria-label", showing ? "Mostrar senha" : "Ocultar senha");
        btn.innerHTML = showing ? EYE_OPEN_SVG : EYE_OFF_SVG;
        input.focus();
      });
    });

    const loginPw = $("#login-password");
    const capsHint = $("#caps-lock-hint");
    if (loginPw && capsHint) {
      const checkCaps = (e) => {
        if (typeof e.getModifierState === "function") {
          capsHint.hidden = !e.getModifierState("CapsLock");
        }
      };
      loginPw.addEventListener("keydown", checkCaps);
      loginPw.addEventListener("keyup", checkCaps);
      loginPw.addEventListener("blur", () => { capsHint.hidden = true; });
    }

    const signupPw = $("#signup-password");
    const strengthBox = $("#signup-strength");
    const strengthLabel = $("#signup-strength-label");
    if (signupPw && strengthBox && strengthLabel) {
      const labels = ["Muito fraca", "Fraca", "Média", "Forte", "Excelente"];
      signupPw.addEventListener("input", () => {
        const val = signupPw.value;
        strengthBox.hidden = val.length === 0;
        if (!val) return;
        const hasLen = val.length >= 8;
        const hasUpper = /[A-Z]/.test(val);
        const hasNumOrSym = /[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(val);
        let score = 1;
        if (val.length >= 6) score = 2;
        if (hasLen && (hasUpper || hasNumOrSym)) score = 3;
        if (hasLen && hasUpper && hasNumOrSym) score = 4;
        strengthBox.dataset.level = String(score);
        strengthLabel.textContent = labels[score];
        strengthBox.querySelector('[data-rule="len"]')?.classList.toggle("is-met", hasLen);
        strengthBox.querySelector('[data-rule="upper"]')?.classList.toggle("is-met", hasUpper);
        strengthBox.querySelector('[data-rule="num"]')?.classList.toggle("is-met", hasNumOrSym);
      });
    }

    try {
      const savedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
      if (savedEmail && $("#login-email")) {
        $("#login-email").value = savedEmail;
      }
    } catch {
      // Ignore storage restrictions
    }
  }

  function getAccountSupabase() {
    if (!supabaseClient) supabaseClient = createSupabaseClient();
    return supabaseClient;
  }

  function setMessage(element, message, error = false) {
    element.textContent = message;
    element.classList.toggle("error", error);
    element.classList.toggle("success", Boolean(message) && !error);
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function todayKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }

  function getAuthRedirectUrl() {
    const redirectUrl = new URL(window.location.href);
    redirectUrl.search = "";
    redirectUrl.hash = "";
    return redirectUrl.toString();
  }

  function formatDate(value) {
    if (!value) return "Data a combinar";
    const [year, month, day] = value.split("-").map(Number);
    if (!year || !month || !day) return "Data a combinar";
    return new Intl.DateTimeFormat("pt-BR", {
      day: "numeric", month: "long", year: "numeric"
    }).format(new Date(year, month - 1, day));
  }

  function getUpcomingAppointments() {
    return state.appointments
      .filter((appointment) =>
        !["Atendido", "Cancelado"].includes(appointment.status) &&
        (!appointment.data_preferencia || appointment.data_preferencia >= todayKey())
      )
      .sort((a, b) => (a.data_preferencia || "9999-12-31").localeCompare(b.data_preferencia || "9999-12-31"));
  }

  function getHistoryAppointments() {
    return state.appointments
      .filter((appointment) =>
        ["Atendido", "Cancelado"].includes(appointment.status) ||
        (appointment.data_preferencia && appointment.data_preferencia < todayKey())
      )
      .sort((a, b) => (b.data_preferencia || b.criado_em || "").localeCompare(a.data_preferencia || a.criado_em || ""));
  }

  function showAccountView(viewName) {
    const visibleViewName = viewName === "history" ? "appointments" : viewName;
    document.querySelectorAll("[data-account-view]").forEach((button) => {
      const active = button.dataset.accountView === viewName;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    document.querySelectorAll(".account-view").forEach((view) => {
      view.hidden = view.id !== `view-${visibleViewName}`;
    });
    const headings = {
      overview: "Visão geral",
      profile: "Meu perfil",
      appointments: "Meus agendamentos",
      history: "Histórico",
      favorites: "Favoritos",
      notifications: "Notificações",
      security: "Segurança"
    };
    $("#view-heading").textContent = headings[viewName] || headings.overview;
    if (viewName === "history") {
      state.appointmentFilter = "history";
      renderAppointments();
    } else if (viewName === "appointments") {
      state.appointmentFilter = "upcoming";
      renderAppointments();
    }
  }

  function setAppointmentFilter(filter) {
    state.appointmentFilter = filter;
    document.querySelectorAll("[data-appointment-filter]").forEach((button) => {
      const active = button.dataset.appointmentFilter === filter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderAppointments();
  }

  function getStatusTone(status) {
    if (status === "Confirmado") return "confirmed";
    if (status === "Atendido") return "completed";
    if (status === "Cancelado" || status === "Não compareceu") return "cancelled";
    return "pending";
  }

  function formatAppointmentSchedule(appointment) {
    if (!appointment.data_preferencia) return "Data e horário a combinar";
    const time = String(appointment.hora_preferencia || "").slice(0, 5);
    const timeLabel = !time
      ? "Horário a confirmar"
      : appointment.status === "Confirmado"
        ? `Horário confirmado: ${time}`
        : `Horário solicitado: ${time}`;
    return `${formatDate(appointment.data_preferencia)} · ${timeLabel}`;
  }

  function appointmentStepperHtml(status) {
    if (status === "Cancelado" || status === "Não compareceu") return "";
    const stepIndex = status === "Atendido" ? 3 : status === "Confirmado" ? 2 : 1;
    const steps = [
      { n: 1, label: "Solicitado" },
      { n: 2, label: "Confirmado" },
      { n: 3, label: "Atendido" }
    ];
    return `
      <div class="appointment-stepper" aria-label="Progresso do agendamento">
        ${steps
          .map((s) => {
            const cls = s.n < stepIndex ? "done" : s.n === stepIndex ? (stepIndex === 3 ? "done" : "current") : "";
            const glyph = s.n < stepIndex || (stepIndex === 3 && s.n === 3) ? "✓" : String(s.n);
            return `<div class="stepper-node ${cls}"><span class="step-dot">${glyph}</span><span>${s.label}</span></div>`;
          })
          .join("")}
      </div>
    `;
  }

  function appointmentCard(appointment) {
    const S = window.SimoneScheduling;
    const time = String(appointment.hora_preferencia || "").slice(0, 5);
    const date = formatAppointmentSchedule(appointment);
    const protocolLabel = appointment.protocolo ? `#${appointment.protocolo}` : `#${appointment.id}`;
    const durationText = S && appointment.duracao_minutos ? S.formatDuration(appointment.duracao_minutos) : "";
    const isActive = !["Atendido", "Cancelado", "Não compareceu"].includes(appointment.status || "Pendente");
    const isPastOrDone = !isActive || (appointment.data_preferencia && appointment.data_preferencia < todayKey());
    const disclaimer = appointment.status === "Confirmado" && time
      ? "Seu horário está confirmado pelo salão. Recomendamos chegar 10 minutos antes."
      : appointment.status === "Cancelado"
        ? "Esta solicitação foi cancelada. Você pode reagendar quando desejar."
        : "A data e o horário são preferências. Nossa equipe confirmará os detalhes pelo WhatsApp.";
    const waMessage = encodeURIComponent(
      `Olá! Gostaria de falar sobre meu agendamento ${protocolLabel} (${appointment.servico}${appointment.data_preferencia ? ` · ${formatDate(appointment.data_preferencia)}` : ""}).`
    );
    const calExport = S && appointment.data_preferencia ? S.buildCalendarExport(appointment) : null;
    const rebookUrl = `index.html?servico=${encodeURIComponent(appointment.servico || "")}${appointment.profissional ? `&profissional=${encodeURIComponent(appointment.profissional)}` : ""}#agendamento`;

    return `
      <article class="appointment-card">
        <div class="appointment-card-top">
          <div>
            <span class="card-eyebrow">PROTOCOLO ${escapeHtml(protocolLabel)}</span>
            <h3>${escapeHtml(appointment.servico)}</h3>
          </div>
          <span class="status-pill ${getStatusTone(appointment.status)}">${escapeHtml(appointment.status || "Pendente")}</span>
        </div>
        ${appointmentStepperHtml(appointment.status || "Pendente")}
        <div class="appointment-meta-row">
          <span>◷ ${escapeHtml(date)}</span>
          ${durationText ? `<span>⏱ ~${escapeHtml(durationText)}</span>` : ""}
          ${appointment.profissional ? `<span>✦ ${escapeHtml(appointment.profissional)}</span>` : ""}
        </div>
        ${appointment.observacoes ? `<p class="appointment-disclaimer" style="color:#655358;">Nota: ${escapeHtml(appointment.observacoes)}</p>` : ""}
        <p class="appointment-disclaimer">${escapeHtml(disclaimer)}</p>
        <div class="appointment-actions-bar">
          ${isActive && calExport ? `<a class="apt-action-chip" href="${calExport.googleUrl}" target="_blank" rel="noopener noreferrer">Google Agenda</a>` : ""}
          ${isActive && calExport ? `<button type="button" class="apt-action-chip" data-apt-ics="${escapeHtml(appointment.id)}">↓ .ICS</button>` : ""}
          <button type="button" class="apt-action-chip" data-apt-pdf="${escapeHtml(appointment.id)}">↓ Comprovante PDF</button>
          ${isActive ? `<button type="button" class="apt-action-chip primary" data-apt-reschedule="${escapeHtml(appointment.id)}">↻ Reagendar</button>` : ""}
          ${appointment.status === "Atendido" ? `<button type="button" class="apt-action-chip" data-apt-nps="${escapeHtml(appointment.id)}">★ Avaliar</button>` : ""}
          ${isPastOrDone
            ? `<a class="apt-action-chip primary" href="${rebookUrl}">↻ Agendar novamente</a>`
            : `<a class="apt-action-chip" href="https://wa.me/5511983758528?text=${waMessage}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>`
          }
          ${isActive ? `<button type="button" class="apt-action-chip danger" data-apt-cancel="${escapeHtml(appointment.id)}">× Cancelar</button>` : ""}
        </div>
      </article>
    `;
  }

  function renderAppointments() {
    const appointmentList = $("#appointment-list");
    document.querySelectorAll("[data-appointment-filter]").forEach((button) => {
      const active = button.dataset.appointmentFilter === state.appointmentFilter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (!state.appointmentsReady) {
      appointmentList.innerHTML = `<div class="empty-state">Não foi possível carregar os agendamentos. Atualize o esquema do Supabase ou tente novamente.</div>`;
      return;
    }
    const appointments = state.appointmentFilter === "history"
      ? getHistoryAppointments()
      : getUpcomingAppointments();
    if (!appointments.length) {
      appointmentList.innerHTML = `<div class="empty-state">${state.appointmentFilter === "history" ? "Seu histórico aparecerá aqui após os atendimentos." : "Você não possui solicitações futuras no momento."}</div>`;
      return;
    }
    appointmentList.innerHTML = appointments.map(appointmentCard).join("");
  }

  function renderOverview() {
    const upcoming = getUpcomingAppointments();
    const completedCount = state.appointments.filter((item) => item.status === "Atendido").length;
    $("#metric-upcoming").textContent = state.appointmentsReady ? String(upcoming.length) : "—";
    $("#metric-completed").textContent = state.appointmentsReady ? String(completedCount) : "—";
    $("#metric-pending").textContent = state.appointmentsReady
      ? String(state.appointments.filter((item) => item.status === "Pendente").length)
      : "—";
    $("#metric-favorites").textContent = state.favoritesReady ? String(state.favorites.length) : "—";

    // Clube Simone Digital Loyalty Card (6 stamps per reward cycle)
    const loyaltyCardEl = $("#loyalty-card");
    const stampsWrap = $("#loyalty-stamps");
    const loyaltyBadge = $("#loyalty-badge");
    const loyaltyNote = $("#loyalty-note");
    if (loyaltyCardEl && loyaltyCardEl.dataset.sheenBound !== "1") {
      loyaltyCardEl.dataset.sheenBound = "1";
      loyaltyCardEl.addEventListener("pointermove", (e) => {
        const rect = loyaltyCardEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        loyaltyCardEl.style.setProperty("--lx", `${px.toFixed(1)}%`);
        loyaltyCardEl.style.setProperty("--ly", `${py.toFixed(1)}%`);
        loyaltyCardEl.classList.add("is-shimmering");
      });
      loyaltyCardEl.addEventListener("pointerleave", () => {
        loyaltyCardEl.classList.remove("is-shimmering");
      });
    }
    if (stampsWrap && loyaltyBadge && loyaltyNote) {
      const cycleStamps = completedCount > 0 && completedCount % 6 === 0 ? 6 : completedCount % 6;
      const rewardsEarned = Math.floor(completedCount / 6);
      const tierLabel = completedCount >= 12 ? "VIP Ouro" : completedCount >= 4 ? "Cliente Frequente" : "Membro Simone";
      loyaltyBadge.textContent = `${tierLabel} · ${cycleStamps} / 6 selos`;
      stampsWrap.innerHTML = Array.from({ length: 6 }, (_, i) => {
        const earned = i < cycleStamps;
        return `<div class="loyalty-stamp ${earned ? "earned" : ""}" aria-label="Selo ${i + 1} ${earned ? "conquistado" : "pendente"}">${earned ? "✦" : i + 1}</div>`;
      }).join("");
      let tierBar = loyaltyCardEl?.querySelector(".loyalty-tier-bar");
      if (loyaltyCardEl && !tierBar) {
        tierBar = document.createElement("div");
        tierBar.className = "loyalty-tier-bar";
        tierBar.innerHTML = `<div class="loyalty-tier-fill" style="width:0%"></div>`;
        stampsWrap.insertAdjacentElement("afterend", tierBar);
      }
      const fillEl = tierBar?.querySelector(".loyalty-tier-fill");
      if (fillEl) fillEl.style.width = `${Math.round((cycleStamps / 6) * 100)}%`;

      if (cycleStamps === 6) {
        loyaltyNote.textContent = "Parabéns! Você completou 6 selos e desbloqueou seu Mimo Especial Simone — apresente esta tela no próximo atendimento.";
      } else {
        const remaining = 6 - cycleStamps;
        loyaltyNote.textContent = `Faltam ${remaining} ${remaining === 1 ? "atendimento concluído" : "atendimentos concluídos"} para liberar seu Mimo Especial Simone${rewardsEarned > 0 ? ` (${rewardsEarned} ciclo${rewardsEarned > 1 ? "s" : ""} já completado${rewardsEarned > 1 ? "s" : ""})` : ""}.`;
      }
    }

    const computeCountdown = (apt) => {
      if (!apt?.data_preferencia) return "";
      const [y, m, d] = apt.data_preferencia.split("-").map(Number);
      const [hh, mm] = String(apt.hora_preferencia || "09:00").slice(0, 5).split(":").map(Number);
      const target = new Date(y, (m || 1) - 1, d || 1, hh || 9, mm || 0, 0);
      const diffMs = target.getTime() - Date.now();
      if (diffMs <= 0) return "Hoje · Em breve";
      const totalHours = Math.floor(diffMs / 3600000);
      const days = Math.floor(totalHours / 24);
      const remHours = totalHours % 24;
      if (days === 0) return remHours <= 1 ? "Hoje · Em menos de 1 hora" : `Hoje · Em ${remHours}h`;
      if (days === 1) return `Amanhã${apt.hora_preferencia ? ` às ${String(apt.hora_preferencia).slice(0, 5)}` : ""}`;
      return `Faltam ${days} dias${remHours > 0 ? ` e ${remHours}h` : ""}`;
    };

    const nextAppointment = $("#next-appointment");
    if (!state.appointmentsReady) {
      nextAppointment.innerHTML = `<div class="empty-state">Não foi possível carregar seus agendamentos.</div>`;
    } else if (!upcoming.length) {
      nextAppointment.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon" aria-hidden="true">✦</span>
          <strong>Seu próximo momento de cuidado começa aqui.</strong>
          <p>Escolha um serviço e envie uma solicitação ao salão.</p>
          <a class="btn btn-primary btn-sm" href="index.html#agendamento">Solicitar agendamento</a>
        </div>
      `;
    } else {
      const next = upcoming[0];
      const countdown = computeCountdown(next);
      nextAppointment.innerHTML = `
        <article class="next-appointment">
          <div class="next-appointment-date">
            <span>${next.data_preferencia ? escapeHtml(new Intl.DateTimeFormat("pt-BR", { day: "2-digit" }).format(new Date(`${next.data_preferencia}T12:00:00`))) : "—"}</span>
            <small>${next.data_preferencia ? escapeHtml(new Intl.DateTimeFormat("pt-BR", { month: "short" }).format(new Date(`${next.data_preferencia}T12:00:00`)).replace(".", "")) : "A combinar"}</small>
          </div>
          <div class="next-appointment-details">
            <span class="card-eyebrow">PRÓXIMA SOLICITAÇÃO</span>
            <h3>${escapeHtml(next.servico)}</h3>
            <p>${escapeHtml(formatAppointmentSchedule(next))}</p>
            ${countdown ? `<span class="next-countdown-pill">◷ ${escapeHtml(countdown)}</span>` : ""}
          </div>
          <span class="status-pill ${getStatusTone(next.status)}">${escapeHtml(next.status || "Pendente")}</span>
        </article>
      `;
    }
  }

  function renderFavorites() {
    const list = $("#favorite-list");
    $("#metric-favorites").textContent = state.favoritesReady ? String(state.favorites.length) : "—";
    if (!state.favoritesReady) {
      list.innerHTML = `<div class="empty-state">Ative os recursos da conta executando a versão atualizada do SQL do Supabase.</div>`;
      return;
    }
    if (!state.favorites.length) {
      list.innerHTML = `<div class="empty-state">Adicione os serviços que você mais gosta para encontrá-los com facilidade.</div>`;
      return;
    }
    list.innerHTML = state.favorites.map((favorite) => `
      <article class="favorite-item">
        <span class="favorite-flower" aria-hidden="true">✿</span>
        <strong>${escapeHtml(favorite.servico)}</strong>
        <button class="icon-button" type="button" data-remove-favorite="${escapeHtml(favorite.id)}" aria-label="Remover ${escapeHtml(favorite.servico)} dos favoritos">×</button>
      </article>
    `).join("");
  }

  function renderNotifications() {
    const list = $("#notification-list");
    const unread = state.notifications.filter((item) => !item.lida).length;
    $("#notification-count").textContent = state.notificationsReady ? String(unread) : "—";
    if (!state.notificationsReady) {
      list.innerHTML = `<div class="empty-state">Ative as notificações executando a versão atualizada do SQL do Supabase.</div>`;
      return;
    }
    if (!state.notifications.length) {
      list.innerHTML = `<div class="empty-state">Você não tem notificações por enquanto.</div>`;
      return;
    }
    list.innerHTML = state.notifications.map((notification) => `
      <article class="notification-item ${notification.lida ? "read" : "unread"}">
        <span class="notification-dot" aria-hidden="true"></span>
        <div>
          <strong>${escapeHtml(notification.titulo)}</strong>
          <p>${escapeHtml(notification.mensagem)}</p>
          <small>${escapeHtml(new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(notification.criado_em)))}</small>
        </div>
        ${notification.lida ? "" : `<button class="text-action" type="button" data-read-notification="${escapeHtml(notification.id)}">Marcar como lida</button>`}
      </article>
    `).join("");
  }

  async function loadProfile(supabase) {
    const { data, error } = await supabase
      .from("perfis")
      .select("nome, telefone, data_nascimento, avatar_path")
      .eq("id", state.user.id)
      .maybeSingle();
    if (error) {
      setMessage($("#profile-message"), "Não foi possível carregar seu perfil. Confira se o SQL atualizado foi aplicado.", true);
      state.profile = null;
      return;
    }
    const metaName = AuthHelper
      ? AuthHelper.getUserDisplayName(state.user)
      : (state.user.user_metadata?.nome || state.user.user_metadata?.full_name || state.user.user_metadata?.name || "");
    state.profile = data || {
      nome: metaName,
      telefone: state.user.user_metadata?.telefone || "",
      data_nascimento: "",
      avatar_path: null
    };
    if (!state.profile.nome && metaName) state.profile.nome = metaName;
    $("#profile-name").value = state.profile.nome || "";
    $("#profile-phone").value = state.profile.telefone || "";
    $("#profile-birth-date").value = state.profile.data_nascimento || "";
    $("#profile-birth-date").max = todayKey();
    $("#profile-email").value = state.user.email || "";
    const initials = (state.profile.nome || state.user.email || "S")
      .trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
    $("#profile-initials").textContent = initials || "S";
    $("#profile-initials-edit").textContent = initials || "S";
    $("#profile-display-name").textContent = state.profile.nome || "Cliente Simone";
    $("#profile-display-name-edit").textContent = state.profile.nome || "Cliente Simone";
    $("#dashboard-greeting").textContent = `Olá, ${(state.profile.nome || state.user.email || "cliente").split(/\s+/)[0]}!`;
    $("#profile-display-email").textContent = state.user.email || "";
    const showAvatarImage = (src) => {
      ["#profile-avatar", "#profile-avatar-edit"].forEach((sel) => {
        const img = $(sel);
        if (!img) return;
        img.referrerPolicy = "no-referrer";
        img.onerror = () => {
          img.hidden = true;
          $("#profile-initials").hidden = false;
          $("#profile-initials-edit").hidden = false;
        };
        img.src = src;
        img.hidden = false;
      });
      $("#profile-initials").hidden = true;
      $("#profile-initials-edit").hidden = true;
    };
    $("#profile-avatar").removeAttribute("src");
    $("#profile-avatar-edit").removeAttribute("src");
    $("#profile-avatar").hidden = true;
    $("#profile-avatar-edit").hidden = true;
    $("#profile-initials").hidden = false;
    $("#profile-initials-edit").hidden = false;
    if (state.profile.avatar_path) {
      const { data: signedImage, error: imageError } = await supabase.storage
        .from("client-avatars")
        .createSignedUrl(state.profile.avatar_path, 3600);
      if (imageError) {
        const googleAvatar = AuthHelper?.getUserGoogleAvatar(state.user);
        if (googleAvatar) showAvatarImage(googleAvatar);
        else setMessage($("#profile-message"), "Não foi possível carregar sua foto de perfil.", true);
      } else {
        showAvatarImage(signedImage.signedUrl);
      }
    } else {
      const googleAvatar = AuthHelper?.getUserGoogleAvatar(state.user);
      if (googleAvatar) showAvatarImage(googleAvatar);
    }
  }

  async function loadAppointments(supabase) {
    let { data, error } = await supabase
      .from("agendamentos")
      .select("id, protocolo, servico, data_preferencia, hora_preferencia, duracao_minutos, profissional, observacoes, status, criado_em")
      .eq("user_id", state.user.id)
      .order("criado_em", { ascending: false });
    let usingLegacySchema = false;
    const isMissingCol = (err) =>
      err && (["42703", "PGRST204"].includes(err.code) || /column .* does not exist|Could not find/i.test(err.message || ""));

    if (isMissingCol(error)) {
      const calRes = await supabase
        .from("agendamentos")
        .select("id, servico, data_preferencia, hora_preferencia, profissional, observacoes, status, criado_em")
        .eq("user_id", state.user.id)
        .order("criado_em", { ascending: false });
      data = calRes.data;
      error = calRes.error;
    }
    if (isMissingCol(error)) {
      const legacyResult = await supabase
        .from("agendamentos")
        .select("id, servico, data_preferencia, observacoes, status, criado_em")
        .eq("user_id", state.user.id)
        .order("criado_em", { ascending: false });
      data = legacyResult.data;
      error = legacyResult.error;
      usingLegacySchema = !error;
    }
    if (error) {
      state.appointmentsReady = false;
      setMessage(dashboardNotice, "Não foi possível carregar seus agendamentos.", true);
      renderAppointments();
      renderOverview();
      return null;
    }
    state.appointments = (data || []).map((appointment) => ({
      ...appointment,
      protocolo: appointment.protocolo || null,
      duracao_minutos: appointment.duracao_minutos || null,
      hora_preferencia: appointment.hora_preferencia || null,
      profissional: appointment.profissional || null,
      observacoes: appointment.observacoes || null
    }));
    state.appointmentsReady = true;
    if (usingLegacySchema) {
      setMessage(dashboardNotice, "Exibindo os dados básicos. Execute a versão atualizada do SQL do Supabase para mostrar horários e profissionais.");
    }
    renderAppointments();
    renderOverview();
    return usingLegacySchema;
  }

  async function loadFavorites(supabase) {
    const { data, error } = await supabase
      .from("favoritos_cliente")
      .select("id, servico")
      .eq("user_id", state.user.id)
      .order("criado_em", { ascending: false });
    state.favoritesReady = !error;
    if (error) {
      state.favorites = [];
      setMessage($("#favorite-message"), "Não foi possível carregar os favoritos. Execute o SQL atualizado do Supabase.", true);
    } else {
      state.favorites = data || [];
    }
    renderFavorites();
    renderOverview();
  }

  async function loadNotifications(supabase) {
    const { data, error } = await supabase
      .from("notificacoes_cliente")
      .select("id, agendamento_id, titulo, mensagem, lida, criado_em")
      .eq("user_id", state.user.id)
      .order("criado_em", { ascending: false })
      .limit(30);
    state.notificationsReady = !error;
    if (error) {
      state.notifications = [];
      setMessage($("#notification-message"), "Não foi possível carregar as notificações. Execute o SQL atualizado do Supabase.", true);
    } else {
      state.notifications = data || [];
    }
    renderNotifications();
  }

  async function loadServiceSuggestions(supabase) {
    const datalist = $("#service-suggestions");
    fallbackServices.forEach((service) => {
      const option = document.createElement("option");
      option.value = service;
      datalist.append(option);
    });
    const { data, error } = await supabase.from("servicos").select("nome").eq("ativo", true);
    if (error) {
      console.warn("Não foi possível carregar sugestões do catálogo:", error.message);
      return;
    }
    (data || []).forEach((service) => {
      if (!service.nome) return;
      const option = document.createElement("option");
      option.value = service.nome;
      datalist.append(option);
    });
  }

  function syncSecurityCardForProvider(user) {
    const oauthOnly = Boolean(AuthHelper?.isOAuthOnlyUser(user));
    const currentField = $("#current-password-field");
    const currentInput = $("#current-password");
    const googleNote = $("#google-security-note");
    const title = $("#password-card-title");
    if (currentField) currentField.hidden = oauthOnly;
    if (currentInput) currentInput.required = !oauthOnly;
    if (googleNote) googleNote.hidden = !oauthOnly;
    if (title) title.textContent = oauthOnly ? "Definir senha de acesso" : "Alterar senha";
  }

  async function showAccount(supabase, user) {
    if (activeSessionUserId === user.id && !dashboard.hidden) return;
    activeSessionUserId = user.id;
    state.user = user;
    authCard.hidden = true;
    dashboard.hidden = false;
    setMessage(dashboardNotice, "");
    const name = AuthHelper
      ? AuthHelper.getUserDisplayName(user)
      : (user.user_metadata?.nome || user.user_metadata?.full_name || user.user_metadata?.name || user.email || "cliente");
    $("#dashboard-greeting").textContent = `Olá, ${(name || "cliente").split(/\s+/)[0]}!`;
    $("#profile-display-email").textContent = user.email || "";
    syncSecurityCardForProvider(user);
    await Promise.all([
      loadProfile(supabase),
      loadAppointments(supabase),
      loadFavorites(supabase),
      loadNotifications(supabase),
      loadServiceSuggestions(supabase)
    ]);
  }

  function selectAuthTab(tab) {
    const signup = tab === "signup";
    const isForgot = tab === "forgot";
    if (authTabs) {
      authTabs.hidden = isForgot;
      authTabs.classList.toggle("is-signup", signup);
    }
    $("#login-tab").classList.toggle("active", !signup && !isForgot);
    $("#signup-tab").classList.toggle("active", signup);
    $("#login-tab").setAttribute("aria-selected", String(!signup && !isForgot));
    $("#signup-tab").setAttribute("aria-selected", String(signup));
    $("#login-form").hidden = signup || isForgot;
    $("#signup-form").hidden = !signup;
    if (forgotForm) forgotForm.hidden = !isForgot;
    if (oauthOptions) oauthOptions.hidden = isForgot;
    const title = $("#auth-title");
    const sub = $("#auth-subtitle");
    if (title && sub) {
      if (isForgot) {
        title.textContent = "Recuperar acesso.";
        sub.textContent = "Enviaremos um link seguro no seu e-mail para redefinir a senha.";
      } else if (signup) {
        title.textContent = "Crie sua conta.";
        sub.textContent = "Cadastre-se em segundos e desbloqueie o Clube Simone.";
      } else {
        title.textContent = "Um momento só seu.";
        sub.textContent = "Entre para acompanhar seus agendamentos e benefícios exclusivos.";
      }
    }
    setMessage(accountMessage, "");
  }

  $("#login-tab").addEventListener("click", () => selectAuthTab("login"));
  $("#signup-tab").addEventListener("click", () => selectAuthTab("signup"));

  $("#google-signin").addEventListener("click", async () => {
    const supabase = getAccountSupabase();
    if (!supabase) return setMessage(accountMessage, "O sistema de contas está indisponível. Tente novamente mais tarde.", true);
    const button = $("#google-signin");
    setButtonLoading(button, true, "Conectando com o Google...");
    setMessage(accountMessage, "");
    const result = AuthHelper
      ? await AuthHelper.startGoogleSignIn(supabase, "conta.html")
      : await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: getAuthRedirectUrl() } });
    if (result?.error) {
      console.error("Erro no login Google:", result.error);
      setButtonLoading(button, false);
      triggerAuthShake();
      return setMessage(
        accountMessage,
        result.errorMessage || "Não foi possível conectar com o Google. Verifique a configuração do provedor e tente novamente.",
        true
      );
    }
  });

  $("#login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const supabase = getAccountSupabase();
    if (!supabase) return setMessage(accountMessage, "O sistema de contas está indisponível. Tente novamente mais tarde.", true);
    const email = $("#login-email").value.trim();
    const submit = $("#login-form button[type='submit']");
    setButtonLoading(submit, true, "Entrando...");
    setMessage(accountMessage, "");
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: $("#login-password").value
    });
    if (error) {
      setButtonLoading(submit, false);
      triggerAuthShake();
      return setMessage(accountMessage, "Não foi possível entrar. Confira seu e-mail e sua senha.", true);
    }
    try {
      if ($("#login-remember")?.checked) localStorage.setItem(REMEMBER_EMAIL_KEY, email);
      else localStorage.removeItem(REMEMBER_EMAIL_KEY);
    } catch {
      // Ignore storage restrictions
    }
    const { data: isAdmin, error: roleError } = await supabase.rpc("is_admin_autorizado");
    if (roleError) {
      setButtonLoading(submit, false);
      return setMessage(accountMessage, "Não foi possível verificar as permissões desta conta.", true);
    }
    await playWelcomeCurtain(data.user, Boolean(isAdmin));
    setButtonLoading(submit, false);
    if (isAdmin) {
      window.location.href = "admin.html";
      return;
    }
    await showAccount(supabase, data.user);
  });

  $("#signup-phone").addEventListener("input", (event) => {
    event.target.value = applyPhoneMask(event.target.value);
  });

  $("#signup-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const supabase = getAccountSupabase();
    if (!supabase) return setMessage(accountMessage, "O sistema de contas está indisponível. Tente novamente mais tarde.", true);
    const name = $("#signup-name").value.trim();
    const phone = $("#signup-phone").value.trim();
    const submit = $("#signup-form button[type='submit']");
    setButtonLoading(submit, true, "Criando sua conta...");
    setMessage(accountMessage, "");
    const { data, error } = await supabase.auth.signUp({
      email: $("#signup-email").value.trim(),
      password: $("#signup-password").value,
      options: {
        data: { nome: name, telefone: phone },
        emailRedirectTo: getAuthRedirectUrl()
      }
    });
    setButtonLoading(submit, false);
    if (error) {
      triggerAuthShake();
      const message = /already registered|already exists/i.test(error.message)
        ? "Este e-mail já possui uma conta. Entre ou recupere sua senha."
        : "Não foi possível criar a conta. Verifique os dados e tente novamente.";
      return setMessage(accountMessage, message, true);
    }
    if (data.session && data.user) {
      await playWelcomeCurtain(data.user, false);
      await showAccount(supabase, data.user);
    } else {
      setMessage(accountMessage, "Conta criada! Confira seu e-mail para confirmar o cadastro.");
    }
  });

  $("#forgot-password").addEventListener("click", () => {
    const typed = $("#login-email")?.value.trim() || "";
    if ($("#forgot-email") && typed) $("#forgot-email").value = typed;
    selectAuthTab("forgot");
    $("#forgot-email")?.focus();
  });

  $("#forgot-back")?.addEventListener("click", () => {
    selectAuthTab("login");
    $("#login-email")?.focus();
  });

  forgotForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const supabase = getAccountSupabase();
    const email = $("#forgot-email").value.trim();
    if (!email) return setMessage(accountMessage, "Informe seu e-mail para receber o link de recuperação.", true);
    if (!supabase) return setMessage(accountMessage, "O sistema de contas está indisponível. Tente novamente mais tarde.", true);
    const submit = forgotForm.querySelector("button[type='submit']");
    setButtonLoading(submit, true, "Enviando link...");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${getAuthRedirectUrl()}?redefinir=1`
    });
    setButtonLoading(submit, false);
    if (error) {
      triggerAuthShake();
      return setMessage(accountMessage, "Não foi possível enviar o link. Confira o e-mail e tente novamente.", true);
    }
    setMessage(accountMessage, "Se houver uma conta com este e-mail, enviamos um link seguro para redefinir sua senha.");
  });

  resetForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const supabase = getAccountSupabase();
    if (!supabase) return setMessage(accountMessage, "O sistema de contas está indisponível. Tente novamente mais tarde.", true);
    const password = $("#reset-password").value;
    if (password !== $("#reset-password-confirm").value) {
      triggerAuthShake();
      return setMessage(accountMessage, "As senhas não coincidem.", true);
    }
    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData.session) return setMessage(accountMessage, "Abra o link de redefinição recebido por e-mail para continuar.", true);
    const submit = resetForm.querySelector("button[type='submit']");
    setButtonLoading(submit, true, "Atualizando senha...");
    const { error } = await supabase.auth.updateUser({ password });
    setButtonLoading(submit, false);
    if (error) {
      triggerAuthShake();
      return setMessage(accountMessage, "Não foi possível redefinir a senha. Solicite um novo link.", true);
    }
    window.history.replaceState({}, "", window.location.pathname);
    resetForm.hidden = true;
    selectAuthTab("login");
    setMessage(accountMessage, "Senha atualizada com sucesso! Entre com sua nova senha.");
  });

  profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const supabase = getAccountSupabase();
    if (!supabase || !state.user) return setMessage($("#profile-message"), "Sua sessão expirou. Entre novamente.", true);
    const submit = profileForm.querySelector("button[type='submit']");
    submit.disabled = true;
    const profile = {
      id: state.user.id,
      nome: $("#profile-name").value.trim(),
      telefone: $("#profile-phone").value.trim() || null,
      data_nascimento: $("#profile-birth-date").value || null,
      avatar_path: state.profile?.avatar_path || null
    };
    if (profile.data_nascimento && profile.data_nascimento > todayKey()) {
      submit.disabled = false;
      return setMessage($("#profile-message"), "A data de nascimento não pode ser futura.", true);
    }
    const { data, error } = await supabase.from("perfis").upsert(profile, { onConflict: "id" }).select().maybeSingle();
    submit.disabled = false;
    if (error || !data) return setMessage($("#profile-message"), "Não foi possível salvar. Verifique a atualização do banco de dados.", true);
    state.profile = data;
    $("#dashboard-greeting").textContent = `Olá, ${profile.nome.split(/\s+/)[0]}!`;
    $("#profile-display-name").textContent = profile.nome;
    $("#profile-display-name-edit").textContent = profile.nome;
    const initials = profile.nome.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
    $("#profile-initials").textContent = initials || "S";
    $("#profile-initials-edit").textContent = initials || "S";
    setMessage($("#profile-message"), "Perfil atualizado com sucesso.");
  });

  $("#profile-phone").addEventListener("input", (event) => {
    event.target.value = applyPhoneMask(event.target.value);
  });

  $("#avatar-input").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type) || file.size > 3 * 1024 * 1024) {
      setMessage($("#profile-message"), "Escolha uma imagem JPG, PNG ou WebP de até 3 MB.", true);
      event.target.value = "";
      return;
    }
    const supabase = getAccountSupabase();
    if (!supabase || !state.user) return setMessage($("#profile-message"), "Sua sessão expirou. Entre novamente.", true);
    const extension = file.type.split("/")[1].replace("jpeg", "jpg");
    const path = `${state.user.id}/${Date.now()}.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from("client-avatars")
      .upload(path, file, { contentType: file.type, cacheControl: "3600", upsert: false });
    if (uploadError) return setMessage($("#profile-message"), "Não foi possível enviar a foto. Confira o SQL do armazenamento.", true);
    const { data: profileData, error: profileError } = await supabase
      .from("perfis")
      .upsert({
        id: state.user.id,
        nome: $("#profile-name").value.trim() || state.profile?.nome || "Cliente",
        telefone: $("#profile-phone").value.trim() || state.profile?.telefone || null,
        data_nascimento: $("#profile-birth-date").value || state.profile?.data_nascimento || null,
        avatar_path: path
      }, { onConflict: "id" })
      .select()
      .maybeSingle();
    if (profileError || !profileData) {
      const { error: cleanupError } = await supabase.storage.from("client-avatars").remove([path]);
      const cleanupMessage = cleanupError ? " O arquivo enviado não pôde ser removido; contate o salão." : "";
      return setMessage($("#profile-message"), `A foto foi enviada, mas o perfil não foi atualizado.${cleanupMessage}`, true);
    }
    const previousPath = state.profile?.avatar_path;
    state.profile = profileData;
    await loadProfile(supabase);
    if (previousPath && previousPath !== path) {
      const { error: removeError } = await supabase.storage.from("client-avatars").remove([previousPath]);
      if (removeError) return setMessage($("#profile-message"), "Foto atualizada, mas a imagem anterior não pôde ser removida.", true);
    }
    setMessage($("#profile-message"), "Foto de perfil atualizada.");
    event.target.value = "";
  });

  emailForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const supabase = getAccountSupabase();
    if (!supabase || !state.user) return setMessage($("#email-message"), "Sua sessão expirou. Entre novamente.", true);
    const email = $("#profile-email").value.trim();
    if (!email || email.toLowerCase() === (state.user.email || "").toLowerCase()) {
      return setMessage($("#email-message"), "Informe um e-mail diferente do atual.", true);
    }
    const { error } = await supabase.auth.updateUser({ email });
    if (error) return setMessage($("#email-message"), "Não foi possível solicitar a alteração. Confira o endereço e tente novamente.", true);
    setMessage($("#email-message"), "Enviamos uma confirmação para o novo e-mail. A alteração só será concluída após a validação.");
  });

  passwordForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const supabase = getAccountSupabase();
    if (!supabase || !state.user?.email) return setMessage($("#password-message"), "Sua sessão expirou. Entre novamente.", true);
    const currentPassword = $("#current-password").value;
    const newPassword = $("#new-password").value;
    if (newPassword !== $("#confirm-new-password").value) {
      return setMessage($("#password-message"), "As novas senhas não coincidem.", true);
    }
    if (newPassword.length < 8) return setMessage($("#password-message"), "Use uma senha com pelo menos 8 caracteres.", true);
    const oauthOnly = Boolean(AuthHelper?.isOAuthOnlyUser(state.user));
    const submit = passwordForm.querySelector("button[type='submit']");
    submit.disabled = true;
    if (!oauthOnly) {
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: state.user.email,
        password: currentPassword
      });
      if (verifyError) {
        submit.disabled = false;
        return setMessage($("#password-message"), "A senha atual não confere.", true);
      }
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    submit.disabled = false;
    if (error) return setMessage($("#password-message"), "Não foi possível atualizar a senha. Entre novamente e tente outra vez.", true);
    passwordForm.reset();
    setMessage($("#password-message"), oauthOnly ? "Senha definida com sucesso! Agora você pode entrar com Google ou e-mail e senha." : "Senha atualizada com sucesso.");
  });

  favoriteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const supabase = getAccountSupabase();
    const service = $("#favorite-service").value.trim();
    if (!supabase || !state.user) return setMessage($("#favorite-message"), "Sua sessão expirou. Entre novamente.", true);
    if (!service) return setMessage($("#favorite-message"), "Informe um serviço para adicionar.", true);
    const { data, error } = await supabase
      .from("favoritos_cliente")
      .insert({ user_id: state.user.id, servico: service })
      .select("id, servico")
      .single();
    if (error) {
      const message = error.code === "23505"
        ? "Esse serviço já está nos seus favoritos."
        : "Não foi possível salvar. Verifique se o SQL atualizado foi aplicado.";
      return setMessage($("#favorite-message"), message, true);
    }
    state.favorites.unshift(data);
    $("#favorite-service").value = "";
    state.favoritesReady = true;
    renderFavorites();
    renderOverview();
    setMessage($("#favorite-message"), "Serviço adicionado aos favoritos.");
  });

  $("#favorite-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-remove-favorite]");
    if (!button) return;
    const supabase = getAccountSupabase();
    if (!supabase || !state.user) return setMessage($("#favorite-message"), "Sua sessão expirou. Entre novamente.", true);
    const id = Number(button.dataset.removeFavorite);
    const { error } = await supabase
      .from("favoritos_cliente")
      .delete()
      .eq("id", id)
      .eq("user_id", state.user.id);
    if (error) return setMessage($("#favorite-message"), "Não foi possível remover este favorito.", true);
    state.favorites = state.favorites.filter((favorite) => favorite.id !== id);
    renderFavorites();
    renderOverview();
    setMessage($("#favorite-message"), "Serviço removido dos favoritos.");
  });

  $("#notification-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-read-notification]");
    if (!button) return;
    const supabase = getAccountSupabase();
    if (!supabase || !state.user) return setMessage($("#notification-message"), "Sua sessão expirou. Entre novamente.", true);
    const id = Number(button.dataset.readNotification);
    const { error } = await supabase
      .from("notificacoes_cliente")
      .update({ lida: true })
      .eq("id", id)
      .eq("user_id", state.user.id);
    if (error) return setMessage($("#notification-message"), "Não foi possível atualizar esta notificação.", true);
    const notification = state.notifications.find((item) => item.id === id);
    if (notification) notification.lida = true;
    renderNotifications();
  });

  let pendingCancelId = null;
  let pendingRescheduleApt = null;
  let selectedRescheduleTime = "";
  let pendingNpsApt = null;
  let selectedNpsScore = 5;
  const cancelModal = $("#cancel-apt-modal");
  const rescheduleModal = $("#reschedule-apt-modal");
  const npsModal = $("#nps-apt-modal");

  async function loadRescheduleSlots(dateKey) {
    const S = window.SimoneScheduling;
    const slotsWrap = $("#reschedule-slots");
    if (!S || !slotsWrap || !dateKey) return;
    selectedRescheduleTime = "";
    slotsWrap.innerHTML = `<small style="color:var(--muted);">Consultando horários...</small>`;
    const supabase = getAccountSupabase();
    const busyRes = await S.fetchBusySlots(supabase, dateKey, pendingRescheduleApt?.profissional || null);
    const dur = Number(pendingRescheduleApt?.duracao_minutos) || 60;
    const generated = S.generateSlotsForDate(dateKey, dur, busyRes.slots, 30);
    const open = generated.slots.filter((s) => s.available);
    if (!generated.isOpen || !open.length) {
      slotsWrap.innerHTML = `<small style="color:#9b3540;">Sem horários livres nesta data. Escolha outro dia.</small>`;
      return;
    }
    slotsWrap.innerHTML = generated.slots
      .map((s) => `<button type="button" class="reschedule-slot-btn" data-resched-time="${s.time}" ${s.available ? "" : "disabled"}>${s.time}</button>`)
      .join("");
  }

  $("#reschedule-date")?.addEventListener("change", (e) => loadRescheduleSlots(e.target.value));
  $("#reschedule-slots")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-resched-time]");
    if (!btn || btn.disabled) return;
    selectedRescheduleTime = btn.dataset.reschedTime;
    document.querySelectorAll(".reschedule-slot-btn").forEach((b) => b.classList.toggle("selected", b === btn));
  });
  $("#reschedule-close")?.addEventListener("click", () => {
    pendingRescheduleApt = null;
    rescheduleModal?.classList.remove("open");
  });
  $("#reschedule-apt-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!pendingRescheduleApt) return;
    const newDate = $("#reschedule-date").value;
    if (!newDate || !selectedRescheduleTime) {
      setMessage(dashboardNotice, "Escolha a nova data e um horário disponível.", true);
      return;
    }
    const supabase = getAccountSupabase();
    const confirmBtn = $("#reschedule-confirm");
    confirmBtn.disabled = true;
    try {
      const { data, error } = await supabase.rpc("reagendar_proprio_agendamento", {
        p_agendamento_id: Number(pendingRescheduleApt.id),
        p_nova_data: newDate,
        p_nova_hora: selectedRescheduleTime
      });
      if (error || !data) throw error || new Error("NOT_UPDATED");
      pendingRescheduleApt.data_preferencia = newDate;
      pendingRescheduleApt.hora_preferencia = selectedRescheduleTime;
      pendingRescheduleApt.status = "Pendente";
      rescheduleModal.classList.remove("open");
      pendingRescheduleApt = null;
      renderAppointments();
      renderOverview();
      await loadNotifications(supabase);
      setMessage(dashboardNotice, "Solicitação de reagendamento enviada! O salão confirmará o novo horário.");
    } catch {
      const apt = pendingRescheduleApt;
      rescheduleModal.classList.remove("open");
      pendingRescheduleApt = null;
      const msg = encodeURIComponent(`Olá Simone! Gostaria de reagendar meu atendimento #${apt.protocolo || apt.id} (${apt.servico}) para ${formatDate(newDate)} às ${selectedRescheduleTime}.`);
      window.open(`https://wa.me/5511983758528?text=${msg}`, "_blank", "noopener,noreferrer");
      setMessage(dashboardNotice, "Solicitação encaminhada pelo WhatsApp para confirmação rápida.");
    } finally {
      confirmBtn.disabled = false;
    }
  });

  function paintNpsStars(score) {
    selectedNpsScore = score;
    document.querySelectorAll("#nps-stars-picker .nps-star-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.star) <= score);
    });
  }
  $("#nps-stars-picker")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-star]");
    if (btn) paintNpsStars(Number(btn.dataset.star));
  });
  $("#nps-close")?.addEventListener("click", () => npsModal?.classList.remove("open"));
  $("#nps-done-close")?.addEventListener("click", () => npsModal?.classList.remove("open"));
  $("#nps-apt-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!pendingNpsApt) return;
    const supabase = getAccountSupabase();
    const comment = $("#nps-comment").value.trim() || null;
    const btn = $("#nps-submit");
    btn.disabled = true;
    try {
      if (supabase && state.user) {
        await supabase.from("nps_avaliacoes").insert([{
          user_id: state.user.id,
          agendamento_id: pendingNpsApt.id,
          nota: selectedNpsScore,
          comentario: comment
        }]);
      }
    } catch {
      // Non-blocking if SQL table not yet applied
    } finally {
      btn.disabled = false;
    }
    $("#nps-form-wrap").hidden = true;
    const resultWrap = $("#nps-result-wrap");
    const resultMsg = $("#nps-result-msg");
    const googleCta = $("#nps-google-cta");
    resultWrap.hidden = false;
    if (selectedNpsScore >= 4) {
      resultMsg.textContent = "Muito obrigada pelo carinho! Ficamos felizes que amou seu momento. Que tal compartilhar sua avaliação no Google para ajudar outras clientes?";
      googleCta.hidden = false;
    } else {
      resultMsg.textContent = "Obrigada pela sinceridade. Seu comentário foi encaminhado com prioridade para a Simone cuidar pessoalmente do seu atendimento.";
      googleCta.hidden = true;
    }
  });

  $("#appointment-list").addEventListener("click", (event) => {
    const icsBtn = event.target.closest("[data-apt-ics]");
    const pdfBtn = event.target.closest("[data-apt-pdf]");
    const cancelBtn = event.target.closest("[data-apt-cancel]");
    const reschedBtn = event.target.closest("[data-apt-reschedule]");
    const npsBtn = event.target.closest("[data-apt-nps]");
    const S = window.SimoneScheduling;

    if (reschedBtn && rescheduleModal && S) {
      const apt = state.appointments.find((a) => String(a.id) === String(reschedBtn.dataset.aptReschedule));
      if (!apt) return;
      pendingRescheduleApt = apt;
      $("#reschedule-apt-summary").textContent = `${apt.servico} · Atual: ${formatAppointmentSchedule(apt)}`;
      const dateField = $("#reschedule-date");
      const nextOpen = S.getNextOpenDateKey();
      dateField.min = S.getTodayKey();
      dateField.value = nextOpen;
      rescheduleModal.classList.add("open");
      loadRescheduleSlots(nextOpen);
      return;
    }

    if (npsBtn && npsModal) {
      const apt = state.appointments.find((a) => String(a.id) === String(npsBtn.dataset.aptNps));
      if (!apt) return;
      pendingNpsApt = apt;
      $("#nps-apt-summary").textContent = `${apt.servico} · ${formatDate(apt.data_preferencia)}`;
      $("#nps-comment").value = "";
      $("#nps-form-wrap").hidden = false;
      $("#nps-result-wrap").hidden = true;
      paintNpsStars(5);
      npsModal.classList.add("open");
      return;
    }

    if (icsBtn && S) {
      const apt = state.appointments.find((a) => String(a.id) === String(icsBtn.dataset.aptIcs));
      if (apt && S.downloadIcsFile(apt)) {
        setMessage(dashboardNotice, "Arquivo .ICS baixado para sua agenda.");
      }
      return;
    }

    if (pdfBtn && S) {
      const apt = state.appointments.find((a) => String(a.id) === String(pdfBtn.dataset.aptPdf));
      if (!apt) return;
      try {
        const protocol = apt.protocolo || `SIM-${apt.id}`;
        const createdText = apt.criado_em
          ? new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date(apt.criado_em))
          : "Registrado";
        const pdfBlob = S.buildPrebookingPdf({
          protocol,
          createdAt: createdText,
          name: state.profile?.nome || state.user?.email || "Cliente",
          phone: state.profile?.telefone || "—",
          service: apt.servico,
          professional: apt.profissional || "Primeira especialista disponível",
          date: apt.data_preferencia ? S.formatDateBr(apt.data_preferencia) : "A combinar",
          time: S.normalizeTime(apt.hora_preferencia) || "Horário a combinar",
          duration: apt.duracao_minutos ? `~${S.formatDuration(apt.duracao_minutos)}` : "Conforme avaliação",
          details: apt.observacoes || "",
          status: apt.status || "Pendente"
        });
        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `comprovante-simone-${String(protocol).toLowerCase()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        setMessage(dashboardNotice, "Comprovante PDF baixado com sucesso.");
      } catch (err) {
        console.error("Erro ao gerar PDF:", err);
        setMessage(dashboardNotice, "Não foi possível gerar o comprovante PDF.", true);
      }
      return;
    }

    if (cancelBtn && cancelModal) {
      const apt = state.appointments.find((a) => String(a.id) === String(cancelBtn.dataset.aptCancel));
      if (!apt) return;
      pendingCancelId = apt.id;
      $("#cancel-apt-summary").textContent = `${apt.servico} · ${formatAppointmentSchedule(apt)}`;
      $("#cancel-apt-reason").value = "";
      cancelModal.classList.add("open");
    }
  });

  if ($("#cancel-apt-close") && cancelModal) {
    $("#cancel-apt-close").addEventListener("click", () => {
      pendingCancelId = null;
      cancelModal.classList.remove("open");
    });
  }

  if ($("#cancel-apt-form") && cancelModal) {
    $("#cancel-apt-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!pendingCancelId) return;
      const supabase = getAccountSupabase();
      if (!supabase || !state.user) return setMessage(dashboardNotice, "Sua sessão expirou. Entre novamente.", true);
      const reason = $("#cancel-apt-reason").value.trim() || null;
      const confirmBtn = $("#cancel-apt-confirm");
      confirmBtn.disabled = true;
      try {
        const { data, error } = await supabase.rpc("cancelar_proprio_agendamento", {
          p_agendamento_id: Number(pendingCancelId),
          p_motivo: reason
        });
        if (error) throw error;
        if (!data) throw new Error("NOT_UPDATED");
        const apt = state.appointments.find((a) => String(a.id) === String(pendingCancelId));
        if (apt) apt.status = "Cancelado";
        cancelModal.classList.remove("open");
        pendingCancelId = null;
        renderAppointments();
        renderOverview();
        await loadNotifications(supabase);
        setMessage(dashboardNotice, "Agendamento cancelado com sucesso.");
      } catch (err) {
        console.error("Falha ao cancelar agendamento:", err);
        const apt = state.appointments.find((a) => String(a.id) === String(pendingCancelId));
        cancelModal.classList.remove("open");
        pendingCancelId = null;
        setMessage(dashboardNotice, "Para concluir o cancelamento rapidamente, avise nossa equipe pelo WhatsApp.", true);
        if (apt) {
          const msg = encodeURIComponent(`Olá! Gostaria de cancelar meu agendamento #${apt.protocolo || apt.id} (${apt.servico}).${reason ? ` Motivo: ${reason}` : ""}`);
          window.open(`https://wa.me/5511983758528?text=${msg}`, "_blank", "noopener,noreferrer");
        }
      } finally {
        confirmBtn.disabled = false;
      }
    });
  }

  document.querySelectorAll("[data-account-view]").forEach((button) => {
    button.addEventListener("click", () => showAccountView(button.dataset.accountView));
  });
  document.querySelectorAll("[data-appointment-filter]").forEach((button) => {
    button.addEventListener("click", () => setAppointmentFilter(button.dataset.appointmentFilter));
  });

  $("#refresh-account").addEventListener("click", async () => {
    const supabase = getAccountSupabase();
    if (!supabase || !state.user) return setMessage(dashboardNotice, "Sua sessão expirou. Entre novamente.", true);
    const [usingLegacyAppointmentsSchema] = await Promise.all([
      loadAppointments(supabase),
      loadFavorites(supabase),
      loadNotifications(supabase)
    ]);
    if (usingLegacyAppointmentsSchema === true) {
      setMessage(dashboardNotice, "Dados básicos atualizados. Execute o SQL atualizado para mostrar horários e profissionais.");
    } else if (usingLegacyAppointmentsSchema === false) {
      setMessage(dashboardNotice, "Informações atualizadas.");
    }
  });

  $("#logout-btn").addEventListener("click", async () => {
    const supabase = getAccountSupabase();
    if (supabase) {
      const { error } = await supabase.auth.signOut();
      if (error) return setMessage(dashboardNotice, "Não foi possível encerrar a sessão. Tente novamente.", true);
    }
    window.location.reload();
  });

  async function handleAuthenticatedSession(supabase, session) {
    if (!session?.user) return;
    const { data: isAdmin, error: roleError } = await supabase.rpc("is_admin_autorizado");
    if (roleError) {
      setMessage(accountMessage, "Não foi possível verificar as permissões desta conta.", true);
      return;
    }
    if (isAdmin) {
      window.location.href = "admin.html";
      return;
    }
    await showAccount(supabase, session.user);
  }

  async function initialize() {
    const supabase = getAccountSupabase();
    if (!supabase) {
      setMessage(accountMessage, "O sistema de contas está indisponível. Tente novamente mais tarde.", true);
      return;
    }
    const isPasswordReset = new URLSearchParams(window.location.search).get("redefinir") === "1";
    if (isPasswordReset) {
      $("#login-form").hidden = true;
      $("#signup-form").hidden = true;
      $("#forgot-password").hidden = true;
      oauthOptions.hidden = true;
      authTabs.hidden = true;
      resetForm.hidden = false;
      const { data, error } = await supabase.auth.getSession();
      if (error) return setMessage(accountMessage, "Não foi possível validar o link de redefinição. Solicite outro.", true);
      if (!data.session) setMessage(accountMessage, "Abra o link de redefinição recebido por e-mail para continuar.", true);
      return;
    }

    // Escuta eventos assíncronos de autenticação (retorno PKCE / hash do Google)
    if (typeof supabase.auth.onAuthStateChange === "function") {
      supabase.auth.onAuthStateChange((event, session) => {
        if ((event === "SIGNED_IN" || event === "TOKEN_REFRESHED") && session?.user) {
          AuthHelper?.clearOAuthUrlParams?.();
          handleAuthenticatedSession(supabase, session);
        }
      });
    }

    const resolved = AuthHelper
      ? await AuthHelper.resolveOAuthSession(supabase)
      : await supabase.auth.getSession().then(({ data, error }) => ({
          session: data?.session || null,
          error,
          errorMessage: error ? "Não foi possível verificar sua sessão. Atualize a página." : ""
        }));

    if (resolved.error) {
      console.error("Erro ao validar sessão/retorno OAuth:", resolved.error);
      setMessage(accountMessage, resolved.errorMessage || "Não foi possível verificar sua sessão. Atualize a página.", true);
      return;
    }
    if (!resolved.session) return;

    await handleAuthenticatedSession(supabase, resolved.session);
  }

  initAuthAmbientMotion();
  initAuthSmartInputs();
  initialize();
})();
