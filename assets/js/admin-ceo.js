/**
 * Studios e Salão de Beleza Simone — Admin CEO Modules
 * Financeiro (Unit Economics, Comissões, Pix), Clientes 360° / Radar de Retenção,
 * Lista de Espera e CMS Autônomo (Serviços, Profissionais e Galeria).
 */
(function (global) {
  "use strict";

  const S = global.SimoneScheduling;
  const $ = (sel) => document.querySelector(sel);

  function safeGetStorage(key, fallback = "") {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota/private-mode errors
    }
  }

  const ceoState = {
    services: [],
    professionals: [],
    gallery: [],
    waitlist: [],
    birthdays: [],
    npsList: [],
    monthlyGoal: Number(safeGetStorage("simone_monthly_goal", "15000")) || 15000,
    pixKey: safeGetStorage("simone_pix_key", "")
  };

  function getAppointments() {
    return typeof global.getAdminAppointments === "function" ? global.getAdminAppointments() : [];
  }

  function formatDateKeyOfAppointment(item) {
    if (item.pago_em) return String(item.pago_em).slice(0, 10);
    if (item.data_preferencia) return String(item.data_preferencia).slice(0, 10);
    if (item.criado_em) return String(item.criado_em).slice(0, 10);
    return "";
  }

  // ------------------------------------------------------------------
  // 1. FINANCEIRO CEO (Competência por data de atendimento, Comissões, RevPAH, Pix)
  // ------------------------------------------------------------------
  function renderFinanceSuite() {
    const mount = $("#ceo-finance-root");
    if (!mount || !S) return;

    const all = getAppointments();
    const todayKey = S.getTodayKey();
    const monthPrefix = todayKey.slice(0, 7); // YYYY-MM

    const attendedMonth = all.filter(
      (a) => a.status === "Atendido" && formatDateKeyOfAppointment(a).startsWith(monthPrefix)
    );
    const confirmedFuture = all.filter(
      (a) => a.status === "Confirmado" && (a.data_preferencia || "") >= todayKey
    );
    const lostMonth = all.filter(
      (a) =>
        ["Cancelado", "Não compareceu"].includes(a.status) &&
        formatDateKeyOfAppointment(a).startsWith(monthPrefix)
    );

    const grossMonth = attendedMonth.reduce((sum, a) => sum + Math.max(0, Number(a.valor_servico || 0)), 0);
    const discountsMonth = attendedMonth.reduce((sum, a) => sum + Math.max(0, Number(a.desconto || 0)), 0);
    const netMonth = Math.max(0, grossMonth - discountsMonth);
    const totalMinsMonth = attendedMonth.reduce((sum, a) => sum + Math.max(30, Number(a.duracao_minutos || 60)), 0);
    const revPerHour = totalMinsMonth > 0 ? netMonth / (totalMinsMonth / 60) : 0;
    const pipelineVal = confirmedFuture.reduce((sum, a) => sum + Math.max(0, Number(a.valor_servico || 0)), 0);
    const lostVal = lostMonth.reduce((sum, a) => sum + Math.max(0, Number(a.valor_servico || 0)), 0);
    const goalPct = ceoState.monthlyGoal > 0 ? Math.min(100, Math.round((netMonth / ceoState.monthlyGoal) * 100)) : 0;

    // Payment method breakdown
    const byPayment = new Map();
    attendedMonth.forEach((a) => {
      const val = Math.max(0, Number(a.valor_servico || 0) - Number(a.desconto || 0));
      if (val <= 0) return;
      const method = a.forma_pagamento || "Não informado";
      byPayment.set(method, (byPayment.get(method) || 0) + val);
    });

    // Professional commissions
    const byProf = new Map();
    attendedMonth.forEach((a) => {
      const val = Math.max(0, Number(a.valor_servico || 0) - Number(a.desconto || 0));
      const prof = String(a.profissional || "Sem especialista").trim();
      const pct = a.comissao_percentual != null ? Number(a.comissao_percentual) : 0;
      const cur = byProf.get(prof) || { count: 0, gross: 0, commission: 0 };
      cur.count += 1;
      cur.gross += val;
      cur.commission += val * (pct / 100);
      byProf.set(prof, cur);
    });

    // Profitability per service (R$/hour)
    const byService = new Map();
    attendedMonth.forEach((a) => {
      const val = Math.max(0, Number(a.valor_servico || 0) - Number(a.desconto || 0));
      const mins = Math.max(30, Number(a.duracao_minutos || 60));
      const svc = String(a.servico || "Serviço").trim();
      const cur = byService.get(svc) || { count: 0, revenue: 0, mins: 0 };
      cur.count += 1;
      cur.revenue += val;
      cur.mins += mins;
      byService.set(svc, cur);
    });

    const paymentRows = [...byPayment.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(
        ([method, total]) =>
          `<div class="summary-row"><span>${escapeHtmlSafe(method)}</span><strong>${escapeHtmlSafe(S.formatCurrencyBrl(total))}</strong></div>`
      )
      .join("");

    const profRows = [...byProf.entries()]
      .sort((a, b) => b[1].gross - a[1].gross)
      .map(
        ([name, st]) => `
        <div class="summary-row">
          <span><strong>${escapeHtmlSafe(name)}</strong> · ${st.count} atend.</span>
          <strong>${escapeHtmlSafe(S.formatCurrencyBrl(st.gross))}${st.commission > 0 ? ` <small style="color:#7e4650;">(Comissão: ${escapeHtmlSafe(S.formatCurrencyBrl(st.commission))})</small>` : ""}</strong>
        </div>`
      )
      .join("");

    const svcProfitRows = [...byService.entries()]
      .sort((a, b) => b[1].revenue - a[1].revenue)
      .slice(0, 6)
      .map(([svc, st]) => {
        const rph = st.mins > 0 ? st.revenue / (st.mins / 60) : 0;
        return `
          <div class="summary-row">
            <span><strong>${escapeHtmlSafe(svc)}</strong> · ${st.count}x</span>
            <strong>${escapeHtmlSafe(S.formatCurrencyBrl(st.revenue))} <small style="color:var(--muted);">(${escapeHtmlSafe(S.formatCurrencyBrl(rph))}/h)</small></strong>
          </div>`;
      })
      .join("");

    mount.innerHTML = `
      <div class="ceo-kpi-grid">
        <article class="ceo-kpi-card highlight">
          <span>Receita Líquida do Mês</span>
          <strong>${escapeHtmlSafe(S.formatCurrencyBrl(netMonth))}</strong>
          <small>Meta: ${escapeHtmlSafe(S.formatCurrencyBrl(ceoState.monthlyGoal))} (${goalPct}%)</small>
          <div class="ceo-goal-track"><span style="width:${goalPct}%"></span></div>
        </article>
        <article class="ceo-kpi-card">
          <span>Receita por Hora (RevPAH)</span>
          <strong>${revPerHour > 0 ? escapeHtmlSafe(S.formatCurrencyBrl(revPerHour)) : "—"}</strong>
          <small>${S.formatDuration(totalMinsMonth) || "0 min"} produtivos no mês</small>
        </article>
        <article class="ceo-kpi-card">
          <span>Pipeline Confirmado</span>
          <strong>${pipelineVal > 0 ? escapeHtmlSafe(S.formatCurrencyBrl(pipelineVal)) : "—"}</strong>
          <small>${confirmedFuture.length} atendimentos futuros confirmados</small>
        </article>
        <article class="ceo-kpi-card">
          <span>Perda Cancelados / No-Show</span>
          <strong style="color:#a73541;">${lostVal > 0 ? escapeHtmlSafe(S.formatCurrencyBrl(lostVal)) : "R$ 0,00"}</strong>
          <small>${lostMonth.length} cancelamentos/faltas no mês</small>
        </article>
      </div>

      <div class="ceo-two-col">
        <article class="dashboard-card">
          <div class="card-heading"><div><p class="card-kicker">CAIXA</p><h2>Formas de Pagamento (Mês)</h2></div></div>
          ${paymentRows || `<div class="empty-state">Registre o valor e a forma de pagamento ao finalizar atendimentos no modal.</div>`}
        </article>
        <article class="dashboard-card">
          <div class="card-heading"><div><p class="card-kicker">REPASSES</p><h2>Produção &amp; Comissões</h2></div></div>
          ${profRows || `<div class="empty-state">Atribua profissional, valor e % de comissão ao concluir atendimentos.</div>`}
        </article>
      </div>

      <div class="ceo-two-col" style="margin-top:14px;">
        <article class="dashboard-card">
          <div class="card-heading"><div><p class="card-kicker">RENTABILIDADE</p><h2>Lucratividade por Serviço (R$/hora)</h2></div></div>
          ${svcProfitRows || `<div class="empty-state">Conclua atendimentos com valor registrado para ver a rentabilidade por hora.</div>`}
        </article>
        <article class="dashboard-card">
          <div class="card-heading"><div><p class="card-kicker">COBRANÇA &amp; META</p><h2>Configuração Financeira &amp; Sinal Pix</h2></div></div>
          <form id="ceo-finance-config-form" class="ceo-inline-form">
            <div class="ceo-form-2">
              <label>Meta mensal (R$)
                <input type="number" id="ceo-monthly-goal" class="admin-input" min="0" step="100" value="${escapeHtmlSafe(String(ceoState.monthlyGoal))}">
              </label>
              <label>Valor do sinal Pix (R$)
                <input type="number" id="ceo-pix-amount" class="admin-input" min="0" step="1" value="50" placeholder="Ex: 50.00">
              </label>
            </div>
            <label>Chave Pix do Salão (para sinais anti-no-show)
              <input type="text" id="ceo-pix-key" class="admin-input" placeholder="CNPJ, telefone, e-mail ou chave aleatória" value="${escapeHtmlSafe(ceoState.pixKey)}">
            </label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary btn-sm">Salvar configurações</button>
              <button type="button" id="ceo-test-pix-btn" class="btn btn-secondary btn-sm">Gerar Pix Copia-e-Cola</button>
            </div>
          </form>
          <div id="ceo-pix-output" class="ceo-pix-box" hidden></div>
        </article>
      </div>
    `;

    $("#ceo-finance-config-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      ceoState.monthlyGoal = Math.max(0, Number($("#ceo-monthly-goal").value) || 0);
      ceoState.pixKey = $("#ceo-pix-key").value.trim();
      safeSetStorage("simone_monthly_goal", String(ceoState.monthlyGoal));
      safeSetStorage("simone_pix_key", ceoState.pixKey);
      showAppToast("Meta mensal e chave Pix salvas!", "success");
      renderFinanceSuite();
    });

    $("#ceo-test-pix-btn")?.addEventListener("click", async () => {
      const key = ($("#ceo-pix-key")?.value || ceoState.pixKey || "").trim();
      if (!key) {
        showAppToast("Informe a chave Pix do salão primeiro.", "error");
        $("#ceo-pix-key")?.focus();
        return;
      }
      const rawVal = ($("#ceo-pix-amount")?.value || "0").replace(",", ".");
      const amount = Number(rawVal);
      const code = S.buildPixPayload({
        pixKey: key,
        amount: Number.isFinite(amount) && amount > 0 ? amount : 0,
        txid: S.generateProtocol(new Date())
      });
      const out = $("#ceo-pix-output");
      if (out && code) {
        out.hidden = false;
        out.innerHTML = `<strong>Código Pix Copia-e-Cola gerado:</strong><code style="display:block;word-break:break-all;font-size:11px;margin:6px 0;">${escapeHtmlSafe(code)}</code><button type="button" class="btn btn-secondary btn-sm" id="copy-pix-code-btn">Copiar código Pix</button>`;
        $("#copy-pix-code-btn")?.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(code);
            showAppToast("Pix Copia-e-Cola copiado! Envie no WhatsApp da cliente.", "success");
          } catch {
            showAppToast("Selecione e copie o código exibido.", "info");
          }
        });
      }
    });
  }

  // ------------------------------------------------------------------
  // 2. CLIENTES 360° & RADAR DE RETENÇÃO + LISTA DE ESPERA
  // ------------------------------------------------------------------
  function buildClientDirectory() {
    const map = new Map();
    getAppointments().forEach((a) => {
      const phoneDigits = String(a.telefone || "").replace(/\D/g, "");
      const key = phoneDigits || String(a.nome || "").trim().toLowerCase();
      if (!key) return;
      const dStr = a.data_preferencia || String(a.criado_em || "").slice(0, 10);
      const val = a.status === "Atendido" ? Math.max(0, Number(a.valor_servico || 0) - Number(a.desconto || 0)) : 0;
      const cur = map.get(key) || {
        key,
        name: a.nome || "Cliente",
        phone: a.telefone || "",
        visits: 0,
        attended: 0,
        ltv: 0,
        lastDate: "",
        lastService: a.servico || ""
      };
      cur.visits += 1;
      if (a.status === "Atendido") cur.attended += 1;
      cur.ltv += val;
      if (dStr && dStr >= cur.lastDate) {
        cur.lastDate = dStr;
        cur.name = a.nome || cur.name;
        cur.lastService = a.servico || cur.lastService;
      }
      map.set(key, cur);
    });
    return [...map.values()].sort((a, b) => b.ltv - a.ltv || b.visits - a.visits);
  }

  function renderClients360Suite() {
    const mount = $("#ceo-clients-root");
    if (!mount || !S) return;

    const clients = buildClientDirectory();
    const today = S.parseDateKey(S.getTodayKey());
    const inactiveClients = clients.filter((c) => {
      if (!c.lastDate) return false;
      const d = S.parseDateKey(c.lastDate);
      if (!d || !today) return false;
      const diffDays = Math.floor((today - d) / (1000 * 60 * 60 * 24));
      return diffDays >= 45;
    });

    const avgNps = ceoState.npsList.length
      ? (ceoState.npsList.reduce((s, r) => s + Number(r.nota || 0), 0) / ceoState.npsList.length).toFixed(1)
      : "—";

    mount.innerHTML = `
      <div class="ceo-two-col">
        <article class="dashboard-card">
          <div class="card-heading">
            <div><p class="card-kicker">RADAR DE RETENÇÃO</p><h2>Clientes para Reconquistar (+45 dias)</h2></div>
            <span class="notification-count">${inactiveClients.length}</span>
          </div>
          ${
            inactiveClients.length
              ? inactiveClients
                  .slice(0, 8)
                  .map((c) => {
                    const url = S.buildWhatsappUrl(
                      c.phone,
                      S.buildWhatsappMessage("retention", { nome: c.name, servico: c.lastService })
                    );
                    return `
                    <div class="summary-row">
                      <span><strong>${escapeHtmlSafe(c.name)}</strong><br><small style="color:var(--muted);">Última visita: ${escapeHtmlSafe(S.formatDateBr(c.lastDate))} · ${escapeHtmlSafe(c.lastService)}</small></span>
                      ${url ? `<a href="${url}" target="_blank" rel="noopener noreferrer" class="concierge-wa-link">Convidar WhatsApp ↗</a>` : ""}
                    </div>`;
                  })
                  .join("")
              : `<div class="empty-state">Nenhuma cliente inativa há mais de 45 dias. Excelente retenção!</div>`
          }
        </article>

        <article class="dashboard-card">
          <div class="card-heading">
            <div><p class="card-kicker">FILA DE ENCAIXE</p><h2>Lista de Espera VIP &amp; Aniversariantes</h2></div>
            <span class="notification-count">${ceoState.waitlist.length + ceoState.birthdays.length}</span>
          </div>
          ${
            ceoState.waitlist.length
              ? ceoState.waitlist
                  .map((w) => {
                    const url = S.buildWhatsappUrl(
                      w.telefone,
                      S.buildWhatsappMessage("waitlist_spot", {
                        nome: w.nome,
                        servico: w.servico,
                        data_preferencia: w.data_desejada
                      })
                    );
                    return `
                    <div class="summary-row">
                      <span><strong>${escapeHtmlSafe(w.nome)}</strong> · ${escapeHtmlSafe(w.servico)}<br><small style="color:var(--muted);">Deseja: ${escapeHtmlSafe(S.formatDateBr(w.data_desejada))}</small></span>
                      <div style="display:flex;gap:6px;">
                        ${url ? `<a href="${url}" target="_blank" rel="noopener noreferrer" class="concierge-wa-link">Avisar Vaga ↗</a>` : ""}
                        <button type="button" class="icon-btn" data-remove-waitlist="${escapeHtmlSafe(w.id)}" title="Remover da fila">✓</button>
                      </div>
                    </div>`;
                  })
                  .join("")
              : `<div class="empty-state" style="min-height:70px;">Nenhuma cliente aguardando encaixe na Lista de Espera.</div>`
          }
          ${
            ceoState.birthdays.length
              ? `<div style="margin-top:12px;padding-top:12px;border-top:1px solid #f0e2e4;">
                  <p class="card-kicker" style="margin-bottom:8px;">ANIVERSARIANTES DO MÊS</p>
                  ${ceoState.birthdays
                    .map((b) => {
                      const url = S.buildWhatsappUrl(b.telefone, S.buildWhatsappMessage("birthday", { nome: b.nome }));
                      return `<div class="summary-row"><span><strong>${escapeHtmlSafe(b.nome)}</strong> · ${escapeHtmlSafe(S.formatDateBr(b.data_nascimento).slice(0, 5))}</span>${url ? `<a href="${url}" target="_blank" rel="noopener noreferrer" class="concierge-wa-link">Enviar Mimo ↗</a>` : ""}</div>`;
                    })
                    .join("")}
                </div>`
              : ""
          }
        </article>
      </div>

      <article class="dashboard-card" style="margin-top:14px;">
        <div class="card-heading">
          <div><p class="card-kicker">BASE CRM 360°</p><h2>Diretório de Clientes &amp; LTV (${clients.length}) · Satisfação Média: ${avgNps}★</h2></div>
        </div>
        <div class="table-responsive" style="display:block;">
          <table>
            <thead><tr><th>Cliente</th><th>Telefone</th><th>Visitas / Concluídas</th><th>Último Serviço</th><th>LTV Registrado</th><th>Ação</th></tr></thead>
            <tbody>
              ${
                clients.length
                  ? clients
                      .slice(0, 30)
                      .map((c) => {
                        const url = S.buildWhatsappUrl(
                          c.phone,
                          S.buildWhatsappMessage("retention", { nome: c.name, servico: c.lastService })
                        );
                        return `
                        <tr>
                          <td><strong>${escapeHtmlSafe(c.name)}</strong></td>
                          <td>${escapeHtmlSafe(c.phone || "—")}</td>
                          <td>${c.visits} (${c.attended} atend.)</td>
                          <td>${escapeHtmlSafe(c.lastService || "—")}<br><small style="color:var(--muted);">${escapeHtmlSafe(S.formatDateBr(c.lastDate))}</small></td>
                          <td><strong>${c.ltv > 0 ? escapeHtmlSafe(S.formatCurrencyBrl(c.ltv)) : "—"}</strong></td>
                          <td>${url ? `<a href="${url}" target="_blank" rel="noopener noreferrer" class="concierge-wa-link">WhatsApp ↗</a>` : "—"}</td>
                        </tr>`;
                      })
                      .join("")
                  : `<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--muted);">As clientes aparecerão aqui conforme os atendimentos forem registrados.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </article>
    `;

    mount.querySelectorAll("[data-remove-waitlist]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.removeWaitlist;
        const client = getSupabaseClient();
        if (!client) return;
        const { error } = await client.from("lista_espera").delete().eq("id", id);
        if (!error) {
          ceoState.waitlist = ceoState.waitlist.filter((w) => String(w.id) !== String(id));
          showAppToast("Solicitação removida da fila de espera.", "success");
          renderClients360Suite();
        }
      });
    });
  }

  // ------------------------------------------------------------------
  // 3. CMS AUTÔNOMO (CRUD de Serviços, Profissionais e Galeria no Supabase)
  // ------------------------------------------------------------------
  function renderCmsSuite() {
    const mount = $("#ceo-cms-root");
    if (!mount || !S) return;

    mount.innerHTML = `
      <div class="ceo-two-col">
        <!-- Serviços CRUD -->
        <article class="dashboard-card">
          <div class="card-heading"><div><p class="card-kicker">CATÁLOGO PÚBLICO</p><h2>Serviços (${ceoState.services.length})</h2><p class="card-subtitle">Reflete automaticamente em Serviços e no Concierge da Home</p></div></div>
          <form id="cms-service-form" class="ceo-inline-form">
            <div class="ceo-form-2">
              <input id="cms-svc-name" class="admin-input" required placeholder="Nome do serviço *">
              <select id="cms-svc-cat" class="admin-input">
                <option value="Estética capilar">Estética capilar</option>
                <option value="Unhas">Unhas</option>
                <option value="Sobrancelhas">Sobrancelhas</option>
                <option value="Beleza e estética">Beleza e estética</option>
              </select>
              <input id="cms-svc-mins" type="number" min="15" step="5" class="admin-input" value="60" placeholder="Duração (min)">
              <input id="cms-svc-price" type="number" min="0" step="0.01" class="admin-input" placeholder="Preço R$ (opcional)">
            </div>
            <input id="cms-svc-desc" class="admin-input" placeholder="Descrição curta para as clientes">
            <button type="submit" class="btn btn-primary btn-sm" style="justify-self:start;">+ Adicionar Serviço</button>
          </form>
          <div class="ceo-crud-list" style="margin-top:14px;">
            ${
              ceoState.services.length
                ? ceoState.services
                    .map(
                      (s) => `
                  <div class="summary-row">
                    <span><strong>${escapeHtmlSafe(s.nome)}</strong> · ${escapeHtmlSafe(s.categoria)}<br><small style="color:var(--muted);">~${s.duracao_minutos || 60} min · ${s.preco != null ? escapeHtmlSafe(S.formatCurrencyBrl(s.preco)) : "Sob consulta"}</small></span>
                    <button type="button" class="icon-btn" data-del-service="${escapeHtmlSafe(s.id)}" title="Remover serviço">×</button>
                  </div>`
                    )
                    .join("")
                : `<div class="empty-state" style="min-height:60px;">Cadastre seus serviços aqui para torná-los 100% dinâmicos no site.</div>`
            }
          </div>
        </article>

        <!-- Profissionais CRUD -->
        <article class="dashboard-card">
          <div class="card-heading"><div><p class="card-kicker">EQUIPE &amp; CAPACIDADE</p><h2>Profissionais (${ceoState.professionals.length})</h2><p class="card-subtitle">Define a capacidade simultânea da agenda online e a vitrine na Home</p></div></div>
          <form id="cms-prof-form" class="ceo-inline-form">
            <input id="cms-prof-name" class="admin-input" required placeholder="Nome da especialista *">
            <input id="cms-prof-spec" class="admin-input" placeholder="Especialidades separadas por vírgula (ex: Cortes, Mechas)">
            <input id="cms-prof-bio" class="admin-input" placeholder="Mini bio profissional">
            <button type="submit" class="btn btn-primary btn-sm" style="justify-self:start;">+ Adicionar Especialista</button>
          </form>
          <div class="ceo-crud-list" style="margin-top:14px;">
            ${
              ceoState.professionals.length
                ? ceoState.professionals
                    .map(
                      (p) => `
                  <div class="summary-row">
                    <span><strong>${escapeHtmlSafe(p.nome)}</strong><br><small style="color:var(--muted);">${escapeHtmlSafe((p.especialidades || []).join(", ") || "Equipe Studios Simone")}</small></span>
                    <button type="button" class="icon-btn" data-del-prof="${escapeHtmlSafe(p.id)}" title="Remover especialista">×</button>
                  </div>`
                    )
                    .join("")
                : `<div class="empty-state" style="min-height:60px;">Adicione as especialistas da equipe para ativar a capacidade multi-profissional.</div>`
            }
          </div>
        </article>
      </div>

      <!-- Galeria CRUD -->
      <article class="dashboard-card" style="margin-top:14px;">
        <div class="card-heading"><div><p class="card-kicker">LOOKBOOK</p><h2>Curadoria da Galeria (${ceoState.gallery.length})</h2><p class="card-subtitle">Adicione fotos novas ao portfólio sem editar código</p></div></div>
        <form id="cms-gallery-form" class="ceo-inline-form">
          <div class="ceo-form-3">
            <input id="cms-gal-title" class="admin-input" required placeholder="Título da produção *">
            <select id="cms-gal-cat" class="admin-input">
              <option value="Estética capilar">Estética capilar</option>
              <option value="Unhas (manicure/pedicure)">Unhas (manicure/pedicure)</option>
              <option value="Sobrancelhas">Sobrancelhas</option>
              <option value="Beleza e estética">Beleza e estética</option>
            </select>
            <input id="cms-gal-url" class="admin-input" required placeholder="URL da imagem (https://... ou assets/img/...)">
          </div>
          <button type="submit" class="btn btn-primary btn-sm" style="justify-self:start;">+ Publicar na Galeria</button>
        </form>
        <div class="ceo-crud-list" style="margin-top:14px;">
          ${
            ceoState.gallery.length
              ? ceoState.gallery
                  .map(
                    (g) => `
                <div class="summary-row">
                  <span><strong>${escapeHtmlSafe(g.titulo || "Produção")}</strong> · ${escapeHtmlSafe(g.categoria)}</span>
                  <button type="button" class="icon-btn" data-del-gallery="${escapeHtmlSafe(g.id)}" title="Remover item">×</button>
                </div>`
                  )
                  .join("")
              : `<div class="empty-state" style="min-height:60px;">A galeria já exibe o lookbook padrão otimizado. Publique fotos adicionais aqui quando desejar.</div>`
          }
        </div>
      </article>
    `;

    $("#cms-service-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const client = getSupabaseClient();
      if (!client) return;
      const payload = {
        nome: $("#cms-svc-name").value.trim(),
        categoria: $("#cms-svc-cat").value,
        duracao_minutos: Number($("#cms-svc-mins").value) || 60,
        preco: $("#cms-svc-price").value !== "" ? Number($("#cms-svc-price").value) : null,
        descricao: $("#cms-svc-desc").value.trim() || null,
        ativo: true
      };
      const { data, error } = await client.from("servicos").insert([payload]).select("*").single();
      if (error) return showAppToast("Não foi possível salvar o serviço. Confirme o SQL atualizado.", "error");
      ceoState.services.push(data);
      showAppToast("Serviço publicado no catálogo!", "success");
      renderCmsSuite();
    });

    $("#cms-prof-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const client = getSupabaseClient();
      if (!client) return;
      const specs = $("#cms-prof-spec")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const payload = {
        nome: $("#cms-prof-name").value.trim(),
        especialidades: specs.length ? specs : null,
        biografia: $("#cms-prof-bio").value.trim() || null,
        ativo: true
      };
      const { data, error } = await client.from("profissionais").insert([payload]).select("*").single();
      if (error) return showAppToast("Não foi possível salvar a especialista. Confirme o SQL atualizado.", "error");
      ceoState.professionals.push(data);
      populateBlockProfessionalSelect();
      showAppToast("Especialista adicionada à equipe!", "success");
      renderCmsSuite();
    });

    $("#cms-gallery-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const client = getSupabaseClient();
      if (!client) return;
      const rawUrl = $("#cms-gal-url").value.trim();
      const safeUrl = typeof sanitizeSafeUrl === "function" ? sanitizeSafeUrl(rawUrl, "") : rawUrl;
      if (!safeUrl) {
        showAppToast("Informe uma URL de imagem válida (https://... ou assets/img/...).", "error");
        return;
      }
      const payload = {
        titulo: $("#cms-gal-title").value.trim(),
        categoria: $("#cms-gal-cat").value,
        imagem_url: safeUrl,
        ativo: true
      };
      const { data, error } = await client.from("galeria").insert([payload]).select("*").single();
      if (error) return showAppToast("Não foi possível publicar na galeria.", "error");
      ceoState.gallery.unshift(data);
      showAppToast("Foto publicada na galeria!", "success");
      renderCmsSuite();
    });

    mount.querySelectorAll("[data-del-service]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.delService;
        const { error } = await getSupabaseClient().from("servicos").delete().eq("id", id);
        if (!error) {
          ceoState.services = ceoState.services.filter((s) => String(s.id) !== String(id));
          showAppToast("Serviço removido.", "success");
          renderCmsSuite();
        }
      });
    });

    mount.querySelectorAll("[data-del-prof]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.delProf;
        const { error } = await getSupabaseClient().from("profissionais").delete().eq("id", id);
        if (!error) {
          ceoState.professionals = ceoState.professionals.filter((p) => String(p.id) !== String(id));
          populateBlockProfessionalSelect();
          showAppToast("Especialista removida.", "success");
          renderCmsSuite();
        }
      });
    });

    mount.querySelectorAll("[data-del-gallery]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.delGallery;
        const { error } = await getSupabaseClient().from("galeria").delete().eq("id", id);
        if (!error) {
          ceoState.gallery = ceoState.gallery.filter((g) => String(g.id) !== String(id));
          showAppToast("Item removido da galeria.", "success");
          renderCmsSuite();
        }
      });
    });
  }

  function populateBlockProfessionalSelect() {
    const sel = $("#block-professional");
    if (!sel) return;
    const current = sel.value;
    sel.replaceChildren(new Option("Todo o salão (bloqueio geral)", ""));
    ceoState.professionals.forEach((p) => {
      sel.add(new Option(p.nome, String(p.id)));
    });
    if ([...sel.options].some((o) => o.value === current)) sel.value = current;
  }

  async function loadCeoModulesData() {
    const client = getSupabaseClient();
    if (!client) return;
    const currentMonth = S.getTodayKey().slice(5, 7);

    const safeQuery = (promise) => promise.then((r) => r).catch(() => ({ data: [], error: true }));

    const [svcRes, profRes, galRes, wlRes, perfRes, npsRes] = await Promise.all([
      safeQuery(client.from("servicos").select("*").order("nome")),
      safeQuery(client.from("profissionais").select("*").order("nome")),
      safeQuery(client.from("galeria").select("*").order("criado_em", { ascending: false })),
      safeQuery(client.from("lista_espera").select("*").order("criado_em", { ascending: false })),
      safeQuery(client.from("perfis").select("nome, telefone, data_nascimento").not("data_nascimento", "is", null)),
      safeQuery(client.from("nps_avaliacoes").select("nota, comentario, criado_em").order("criado_em", { ascending: false }).limit(50))
    ]);

    if (!svcRes.error && Array.isArray(svcRes.data)) ceoState.services = svcRes.data;
    if (!profRes.error && Array.isArray(profRes.data)) ceoState.professionals = profRes.data;
    if (!galRes.error && Array.isArray(galRes.data)) ceoState.gallery = galRes.data;
    if (!wlRes.error && Array.isArray(wlRes.data)) ceoState.waitlist = wlRes.data;
    if (!npsRes.error && Array.isArray(npsRes.data)) ceoState.npsList = npsRes.data;
    if (!perfRes.error && Array.isArray(perfRes.data)) {
      ceoState.birthdays = perfRes.data.filter(
        (p) => p.data_nascimento && String(p.data_nascimento).slice(5, 7) === currentMonth
      );
    }

    populateBlockProfessionalSelect();
    refreshAllSuites();
  }

  function refreshAllSuites() {
    renderFinanceSuite();
    renderClients360Suite();
    renderCmsSuite();
  }

  global.AdminCeoSuite = {
    loadCeoModulesData,
    refreshAllSuites,
    getProfessionals: () => ceoState.professionals
  };
})(window);
