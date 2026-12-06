/**
 * Studios e Salão de Beleza Simone — Executive Scheduling Engine
 * Shared across index.html, servicos.html, conta.html, and admin.html.
 */
(function (global) {
  "use strict";

  const STUDIO_NAME = "Studios e Salão de Beleza Simone";
  const STUDIO_SHORT_NAME = "Studios Simone";
  const STUDIO_ADDRESS = "Rua Antonio de Alencar, 213 · São Paulo, SP";
  const STUDIO_WHATSAPP = "5511983758528";
  const STUDIO_TIMEZONE = "America/Sao_Paulo";

  // 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
  const BUSINESS_HOURS = {
    0: null,
    1: null,
    2: { open: 9 * 60, close: 19 * 60, label: "09:00 às 19:00" },
    3: { open: 9 * 60, close: 19 * 60, label: "09:00 às 19:00" },
    4: { open: 9 * 60, close: 19 * 60, label: "09:00 às 19:00" },
    5: { open: 9 * 60, close: 19 * 60, label: "09:00 às 19:00" },
    6: { open: 9 * 60, close: 18 * 60, label: "09:00 às 18:00" }
  };

  const DEFAULT_SERVICES = [
    {
      id: "estetica-capilar",
      category: "Cabelos",
      name: "Estética capilar",
      subtitle: "Corte, escova, hidratação e coloração",
      duration: 60,
      priceHint: "Desde R$ 65"
    },
    {
      id: "unhas",
      category: "Unhas",
      name: "Unhas (manicure/pedicure)",
      subtitle: "Manicure, pedicure e spa completo",
      duration: 60,
      priceHint: "Desde R$ 45"
    },
    {
      id: "sobrancelhas",
      category: "Sobrancelhas",
      name: "Sobrancelhas",
      subtitle: "Design estratégico, henna e nutrição",
      duration: 40,
      priceHint: "Desde R$ 40"
    },
    {
      id: "beleza-estetica",
      category: "Estética",
      name: "Beleza e estética",
      subtitle: "Cuidados faciais e rituais de autocuidado",
      duration: 60,
      priceHint: "Sob consulta"
    },
    {
      id: "combo-personalizado",
      category: "Combos",
      name: "Combo Personalizado",
      subtitle: "Experiência completa combinando serviços",
      duration: 120,
      priceHint: "Personalizar"
    },
    {
      id: "outro-servico",
      category: "Personalizado",
      name: "Outro serviço",
      subtitle: "Consultoria ou atendimento sob medida",
      duration: 45,
      priceHint: "Sob consulta"
    }
  ];

  const SERVICE_ALIASES = {
    "Cabelos": "Estética capilar",
    "Coloração": "Estética capilar",
    "Cortes": "Estética capilar",
    "Tratamentos Capilares": "Estética capilar",
    "Unhas": "Unhas (manicure/pedicure)",
    "Design de Sobrancelhas": "Sobrancelhas"
  };

  const QUICK_PREFERENCE_TAGS = [
    "Primeira visita",
    "Evento especial",
    "Cabelo com química",
    "Horário flexível",
    "Atendimento silencioso"
  ];

  function getSaoPauloNowParts() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: STUDIO_TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(now);
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    return {
      dateKey: `${map.year}-${map.month}-${map.day}`,
      hour: Number(map.hour),
      minute: Number(map.minute),
      minutesOfDay: Number(map.hour) * 60 + Number(map.minute)
    };
  }

  function getTodayKey() {
    return getSaoPauloNowParts().dateKey;
  }

  function parseDateKey(dateKey) {
    if (!dateKey || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return null;
    const [y, m, d] = dateKey.split("-").map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  }

  function toDateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function addDays(dateKey, offset) {
    const d = parseDateKey(dateKey) || new Date();
    d.setDate(d.getDate() + offset);
    return toDateKey(d);
  }

  function formatDateBr(dateKey) {
    if (!dateKey) return "A combinar";
    const parts = String(dateKey).split("-");
    if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
    return String(dateKey);
  }

  function formatDateLongBr(dateKey) {
    const d = parseDateKey(dateKey);
    if (!d) return "Data a combinar";
    return new Intl.DateTimeFormat("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(d);
  }

  function formatDuration(minutes) {
    const mins = Number(minutes);
    if (!Number.isFinite(mins) || mins <= 0) return "";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h > 0 && m > 0) return `${h}h ${m}min`;
    if (h > 0) return `${h}h`;
    return `${m} min`;
  }

  function formatCurrencyBrl(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return "—";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(num);
  }

  function normalizeTime(value) {
    const str = String(value || "").trim().slice(0, 5);
    return /^([01]\d|2[0-3]):[0-5]\d$/.test(str) ? str : "";
  }

  function parseTimeToMinutes(value) {
    const t = normalizeTime(value);
    if (!t) return null;
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  }

  function minutesToTime(totalMinutes) {
    const safe = Math.max(0, Math.min(23 * 60 + 59, Math.round(totalMinutes)));
    const h = Math.floor(safe / 60);
    const m = safe % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function getBusinessHoursForDate(dateKey) {
    const d = parseDateKey(dateKey);
    if (!d) return null;
    return BUSINESS_HOURS[d.getDay()] || null;
  }

  function getUpcomingDays(count = 14) {
    const startKey = getTodayKey();
    const days = [];
    for (let i = 0; i < count; i += 1) {
      const key = addDays(startKey, i);
      const dateObj = parseDateKey(key);
      const hours = BUSINESS_HOURS[dateObj.getDay()];
      days.push({
        key,
        dayNumber: dateObj.getDate(),
        weekdayShort: new Intl.DateTimeFormat("pt-BR", { weekday: "short" })
          .format(dateObj)
          .replace(".", ""),
        monthShort: new Intl.DateTimeFormat("pt-BR", { month: "short" })
          .format(dateObj)
          .replace(".", ""),
        isToday: i === 0,
        isTomorrow: i === 1,
        isOpen: Boolean(hours),
        hours
      });
    }
    return days;
  }

  function getNextOpenDateKey() {
    const days = getUpcomingDays(10);
    const nowParts = getSaoPauloNowParts();
    for (const day of days) {
      if (!day.isOpen) continue;
      if (day.isToday && nowParts.minutesOfDay >= day.hours.close - 60) continue;
      return day.key;
    }
    return getTodayKey();
  }

  function isIntervalOverlapping(startA, durA, startB, durB) {
    const endA = startA + Math.max(15, durA || 60);
    const endB = startB + Math.max(15, durB || 60);
    return startA < endB && startB < endA;
  }

  /**
   * Generates grouped time slots for a given date, supporting multi-professional
   * capacity, studio-wide blocks, last-spot badges, and smart gap recommendations.
   */
  function generateSlotsForDate(dateKey, durationMinutes = 60, busyIntervals = [], stepMinutes = 30, options = {}) {
    const customHours = options.businessHoursOverride || getBusinessHoursForDate(dateKey);
    const hours = customHours;
    if (!hours) {
      return {
        isOpen: false,
        hoursLabel: "Fechado (atendimento sob consulta)",
        groups: [],
        slots: []
      };
    }

    const dur = Math.max(30, Number(durationMinutes) || 60);
    const nowParts = getSaoPauloNowParts();
    const isToday = dateKey === nowParts.dateKey;
    const minStartToday = nowParts.minutesOfDay + 30;
    const selectedProf = String(options.selectedProfessional || "").trim().toLowerCase();
    const totalCapacity = selectedProf ? 1 : Math.max(1, Number(options.totalCapacity) || 1);

    const normalizedBusy = (busyIntervals || [])
      .map((item) => {
        const start = parseTimeToMinutes(item.hora_inicio || item.hora_preferencia || item.start);
        if (start === null) return null;
        return {
          start,
          duration: Math.max(30, Number(item.duracao_minutos || item.duration) || 60),
          origem: item.origem || "agendamento",
          profissional: String(item.profissional || "").trim().toLowerCase()
        };
      })
      .filter(Boolean);

    const slots = [];
    for (let m = hours.open; m + Math.min(dur, 60) <= hours.close; m += stepMinutes) {
      if (m + dur > hours.close + 15) continue;
      const time = minutesToTime(m);
      const isPast = isToday && m < minStartToday;

      const overlapping = normalizedBusy.filter((b) => isIntervalOverlapping(m, dur, b.start, b.duration));
      const hasGlobalBlock = overlapping.some((b) => b.origem === "bloqueio" && !b.profissional);
      let isBusy = false;
      let busyOrigin = null;
      let lastSpot = false;

      if (hasGlobalBlock) {
        isBusy = true;
        busyOrigin = "bloqueio";
      } else if (selectedProf) {
        const match = overlapping.find((b) => !b.profissional || b.profissional === selectedProf);
        if (match) {
          isBusy = true;
          busyOrigin = match.origem;
        }
      } else if (overlapping.length >= totalCapacity) {
        isBusy = true;
        busyOrigin = overlapping[0].origem;
      } else if (totalCapacity > 1 && overlapping.length === totalCapacity - 1) {
        lastSpot = true;
      }

      // Smart gap highlight: available slot adjacent (within 15 min) to an existing appointment
      const isRecommended =
        !isPast &&
        !isBusy &&
        normalizedBusy.some((b) => {
          if (b.origem !== "agendamento") return false;
          const bEnd = b.start + b.duration;
          const slotEnd = m + dur;
          return Math.abs(m - bEnd) <= 15 || Math.abs(slotEnd - b.start) <= 15;
        });

      const period = m < 12 * 60 ? "Manhã" : m < 17 * 60 ? "Tarde" : "Final do dia";
      slots.push({
        time,
        minutes: m,
        period,
        isPast,
        isBusy,
        busyOrigin,
        lastSpot,
        isRecommended,
        available: !isPast && !isBusy
      });
    }

    const periods = ["Manhã", "Tarde", "Final do dia"];
    const groups = periods
      .map((label) => ({
        label,
        slots: slots.filter((s) => s.period === label)
      }))
      .filter((g) => g.slots.length > 0);

    return {
      isOpen: true,
      hoursLabel: hours.label,
      groups,
      slots
    };
  }

  /**
   * Detects conflicts against blocked agenda intervals on the same date.
   */
  function detectBlockConflicts(blocks, candidate) {
    if (!candidate || !candidate.data_preferencia) return [];
    const candStart = parseTimeToMinutes(candidate.hora_preferencia);
    if (candStart === null) return [];
    const candDur = Math.max(30, Number(candidate.duracao_minutos) || 60);
    const candProf = String(candidate.profissional || "").trim().toLowerCase();

    return (blocks || []).filter((b) => {
      const startDate = new Date(b.inicio);
      const endDate = new Date(b.fim);
      if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) return false;
      const bKey = new Intl.DateTimeFormat("en-CA", {
        timeZone: STUDIO_TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(startDate);
      if (bKey !== candidate.data_preferencia) return false;
      const fmtTime = (d) =>
        new Intl.DateTimeFormat("pt-BR", {
          timeZone: STUDIO_TIMEZONE,
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23"
        }).format(d);
      const bStart = parseTimeToMinutes(fmtTime(startDate));
      const bEnd = parseTimeToMinutes(fmtTime(endDate));
      if (bStart === null || bEnd === null) return false;
      const bDur = Math.max(15, bEnd - bStart);
      if (!isIntervalOverlapping(candStart, candDur, bStart, bDur)) return false;

      const blockProf = String(b.profissional_nome || b.profissional || "").trim().toLowerCase();
      if (candProf && blockProf && candProf !== blockProf) return false;
      return true;
    });
  }

  /**
   * Generates a valid EMV Pix BR Code (Copia-e-Cola) with CRC16-CCITT.
   */
  function buildPixPayload({ pixKey, merchantName = "STUDIOS SIMONE", merchantCity = "SAO PAULO", amount = 0, txid = "SIMONE" }) {
    const cleanKey = String(pixKey || "").trim();
    if (!cleanKey) return "";
    const tlv = (id, val) => `${id}${String(val.length).padStart(2, "0")}${val}`;
    const stripAccents = (s) =>
      String(s || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^A-Za-z0-9 ]/g, "")
        .toUpperCase();
    const merchantAccount = tlv("00", "br.gov.bcb.pix") + tlv("01", cleanKey);
    const cleanTx = String(txid || "SIMONE").replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "SIMONE";
    const additionalData = tlv("05", cleanTx);
    let payload =
      tlv("00", "01") +
      tlv("26", merchantAccount) +
      tlv("52", "0000") +
      tlv("53", "986") +
      (Number(amount) > 0 ? tlv("54", Number(amount).toFixed(2)) : "") +
      tlv("58", "BR") +
      tlv("59", stripAccents(merchantName).slice(0, 25) || "STUDIOS SIMONE") +
      tlv("60", stripAccents(merchantCity).slice(0, 15) || "SAO PAULO") +
      tlv("62", additionalData) +
      "6304";

    let crc = 0xffff;
    for (let i = 0; i < payload.length; i += 1) {
      crc ^= payload.charCodeAt(i) << 8;
      for (let bit = 0; bit < 8; bit += 1) {
        crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
      }
    }
    return payload + crc.toString(16).toUpperCase().padStart(4, "0");
  }

  /**
   * Detects overlapping appointments on the same date.
   * Only checks active appointments (Pendente, Confirmado).
   */
  function detectAppointmentConflicts(appointments, candidate, excludeId = null) {
    if (!candidate || !candidate.data_preferencia) return [];
    const candStart = parseTimeToMinutes(candidate.hora_preferencia);
    if (candStart === null) return [];
    const candDur = Math.max(30, Number(candidate.duracao_minutos) || 60);
    const candProf = String(candidate.profissional || "").trim().toLowerCase();

    return (appointments || []).filter((item) => {
      if (excludeId != null && String(item.id) === String(excludeId)) return false;
      if (!["Pendente", "Confirmado"].includes(item.status || "Pendente")) return false;
      if (item.data_preferencia !== candidate.data_preferencia) return false;
      const itemStart = parseTimeToMinutes(item.hora_preferencia);
      if (itemStart === null) return false;
      const itemDur = Math.max(30, Number(item.duracao_minutos) || 60);
      if (!isIntervalOverlapping(candStart, candDur, itemStart, itemDur)) return false;

      const itemProf = String(item.profissional || "").trim().toLowerCase();
      // If both have explicit DIFFERENT professionals, they can run in parallel
      if (candProf && itemProf && candProf !== itemProf) return false;
      return true;
    });
  }

  function findAllConflictIds(appointments) {
    const active = (appointments || []).filter(
      (a) =>
        ["Pendente", "Confirmado"].includes(a.status || "Pendente") &&
        a.data_preferencia &&
        normalizeTime(a.hora_preferencia)
    );
    const conflictMap = new Map();
    for (const item of active) {
      const conflicts = detectAppointmentConflicts(active, item, item.id);
      if (conflicts.length > 0) {
        conflictMap.set(String(item.id), conflicts);
      }
    }
    return conflictMap;
  }

  function generateProtocol(date = new Date()) {
    const spKey = new Intl.DateTimeFormat("en-CA", {
      timeZone: STUDIO_TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(date);
    const ymd = spKey.slice(2).replace(/-/g, "");
    const rand = String(Math.floor(Math.random() * 9000) + 1000);
    return `SIM-${ymd}-${rand}`;
  }

  function getServiceDurationHint(serviceName, catalog = DEFAULT_SERVICES) {
    const normalized = String(serviceName || "").trim().toLowerCase();
    const match = (catalog || DEFAULT_SERVICES).find(
      (s) => String(s.name || s.nome || "").trim().toLowerCase() === normalized
    );
    if (match) return Number(match.duration || match.duracao_minutos) || 60;
    if (/combo|ritual|mechas|colora/i.test(normalized)) return 120;
    if (/sobrancelha/i.test(normalized)) return 40;
    return 60;
  }

  /**
   * Concierge WhatsApp message builder (Client -> Salon or Salon -> Client)
   */
  function buildWhatsappMessage(type, data) {
    const name = data.nome || data.name || "Cliente";
    const service = data.servico || data.service || "atendimento";
    const dateText = data.data_preferencia
      ? formatDateBr(data.data_preferencia)
      : data.date || "A combinar";
    const timeText = normalizeTime(data.hora_preferencia || data.time) || "A combinar";
    const profText = data.profissional || data.professional || "";
    const protocol = data.protocolo || data.protocol || (data.id ? `#${data.id}` : "");
    const durationText = formatDuration(data.duracao_minutos || data.duration);
    const notes = data.observacoes || data.details || "";

    switch (type) {
      case "request": {
        const lines = [
          "Olá Simone! Gostaria de solicitar um agendamento.",
          ""
        ];
        if (protocol) lines.push(`Protocolo: ${protocol.startsWith("#") ? protocol : `#${protocol}`}`);
        lines.push(`Nome: ${name}`);
        if (data.telefone || data.phone) lines.push(`Telefone: ${data.telefone || data.phone}`);
        lines.push(`Serviço: ${service}`);
        if (durationText) lines.push(`Duração estimada: ${durationText}`);
        if (profText) lines.push(`Profissional: ${profText}`);
        lines.push(`Data preferida: ${dateText}`);
        lines.push(`Horário preferido: ${timeText}`);
        if (notes) lines.push(`Observações: ${notes}`);
        return lines.join("\n");
      }
      case "confirm": {
        const lines = [
          `Olá ${name}! ✨`,
          `Seu atendimento no ${STUDIO_NAME} está *CONFIRMADO*!`,
          "",
          `• Serviço: ${service}`,
          `• Data: ${dateText}`,
          `• Horário: ${timeText}`
        ];
        if (profText) lines.push(`• Profissional: ${profText}`);
        if (durationText) lines.push(`• Duração estimada: ${durationText}`);
        lines.push(`• Endereço: ${STUDIO_ADDRESS}`);
        lines.push("", "Será um prazer receber você. Caso precise ajustar algo, é só nos responder por aqui!");
        return lines.join("\n");
      }
      case "reminder": {
        const lines = [
          `Olá ${name}! 🤍`,
          `Passando com carinho para lembrar do seu momento no ${STUDIO_SHORT_NAME}:`,
          "",
          `• Serviço: ${service}`,
          `• Data: ${dateText}`,
          `• Horário: ${timeText}`
        ];
        if (profText) lines.push(`• Profissional: ${profText}`);
        lines.push(`• Local: ${STUDIO_ADDRESS}`);
        lines.push("", "Está tudo certinho para te recebermos?");
        return lines.join("\n");
      }
      case "reschedule": {
        const lines = [
          `Olá ${name}! Tudo bem?`,
          `Aqui é a equipe do ${STUDIO_SHORT_NAME} falando sobre seu agendamento de *${service}* (${dateText}${timeText !== "A combinar" ? ` às ${timeText}` : ""}).`,
          "",
          "Gostaríamos de combinar um novo horário que fique ainda melhor para você. Qual período prefere?"
        ];
        return lines.join("\n");
      }
      case "thanks": {
        return [
          `Olá ${name}! ✨`,
          `Muito obrigada pela sua visita ao ${STUDIO_NAME}! Esperamos que tenha amado o resultado de *${service}*.`,
          "",
          "Quando quiser reservar seu próximo momento de cuidado, estamos sempre por aqui!"
        ].join("\n");
      }
      case "cancel": {
        return [
          `Olá ${name}!`,
          `Confirmamos o cancelamento da sua solicitação de *${service}* (${dateText}).`,
          "Quando desejar remarcar seu momento no Studios Simone, será um prazer atender você!"
        ].join("\n");
      }
      case "retention": {
        return [
          `Olá ${name}! ✨`,
          `Sentimos sua falta no ${STUDIO_SHORT_NAME}! Já está no momento ideal de renovar seu cuidado de *${service}*.`,
          "",
          "Separamos horários especiais esta semana para você. Quer que eu reserve um momento?"
        ].join("\n");
      }
      case "birthday": {
        return [
          `Feliz aniversário, ${name}! 🥂✨`,
          `Toda a equipe do ${STUDIO_NAME} deseja um novo ciclo radiante!`,
          "",
          "Preparamos um mimo especial para celebrar o seu mês conosco. Quando gostaria de agendar seu momento?"
        ].join("\n");
      }
      case "waitlist_spot": {
        return [
          `Olá ${name}! ✨`,
          `Acabou de abrir uma vaga especial na nossa agenda para *${service}* em *${dateText}*${timeText !== "A combinar" ? ` às *${timeText}*` : ""}!`,
          "",
          "Como você estava na nossa lista de preferência, quer que eu garanta esse horário para você?"
        ].join("\n");
      }
      default:
        return `Olá ${name}! Aqui é a equipe do ${STUDIO_SHORT_NAME} falando sobre seu agendamento de ${service}.`;
    }
  }

  function buildWhatsappUrl(phone, message) {
    const digits = String(phone || "").replace(/\D/g, "");
    if (!digits) return "";
    const target = digits.startsWith("55") && digits.length >= 12 ? digits : `55${digits}`;
    return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Google Calendar URL + .ics file generation (Sao Paulo local time)
   */
  function buildCalendarExport(appointment) {
    const dateKey = appointment.data_preferencia || appointment.dateKey;
    if (!dateKey || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return null;

    const time = normalizeTime(appointment.hora_preferencia || appointment.time) || "10:00";
    const dur = Math.max(30, Number(appointment.duracao_minutos || appointment.duration) || 60);
    const startMin = parseTimeToMinutes(time);
    const endMin = startMin + dur;
    const endTime = minutesToTime(Math.min(endMin, 23 * 60 + 55));

    const ymd = dateKey.replace(/-/g, "");
    const dtStart = `${ymd}T${time.replace(":", "")}00`;
    const dtEnd = `${ymd}T${endTime.replace(":", "")}00`;

    const service = appointment.servico || appointment.service || "Atendimento";
    const prof = appointment.profissional || appointment.professional;
    const protocol = appointment.protocolo || appointment.protocol || (appointment.id ? `#${appointment.id}` : "");
    const title = `${service} · ${STUDIO_SHORT_NAME}`;
    const details = [
      `Serviço: ${service}`,
      prof ? `Profissional: ${prof}` : null,
      protocol ? `Protocolo: ${protocol}` : null,
      appointment.status ? `Status: ${appointment.status}` : "Status: Aguardando confirmação",
      `WhatsApp do salão: (11) 98375-8528`
    ]
      .filter(Boolean)
      .join("\n");

    const googleUrl =
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      `&text=${encodeURIComponent(title)}` +
      `&dates=${dtStart}/${dtEnd}` +
      `&ctz=${encodeURIComponent(STUDIO_TIMEZONE)}` +
      `&details=${encodeURIComponent(details)}` +
      `&location=${encodeURIComponent(STUDIO_ADDRESS)}`;

    const uid = `${protocol || Date.now()}-${ymd}@studiosimone.com.br`;
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const escapeIcs = (str) =>
      String(str || "")
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Studios Simone//Agenda Executiva//PT-BR",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=${STUDIO_TIMEZONE}:${dtStart}`,
      `DTEND;TZID=${STUDIO_TIMEZONE}:${dtEnd}`,
      `SUMMARY:${escapeIcs(title)}`,
      `DESCRIPTION:${escapeIcs(details)}`,
      `LOCATION:${escapeIcs(STUDIO_ADDRESS)}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    return {
      googleUrl,
      icsContent,
      icsFilename: `agendamento-simone-${ymd}.ics`
    };
  }

  function downloadIcsFile(appointment) {
    const exported = buildCalendarExport(appointment);
    if (!exported) return false;
    const blob = new Blob([exported.icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = exported.icsFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  }

  /**
   * Upgraded Luxury Pre-Booking / Confirmation PDF Receipt (zero external dependencies)
   */
  function pdfTextHex(value) {
    const special = {
      8364: 128, 8218: 130, 402: 131, 8222: 132, 8230: 133, 8224: 134, 8225: 135,
      710: 136, 8240: 137, 352: 138, 8249: 139, 338: 140, 381: 142, 8216: 145,
      8217: 146, 8220: 147, 8221: 148, 8226: 149, 8211: 150, 8212: 151, 732: 152,
      8482: 153, 353: 154, 8250: 155, 339: 156, 382: 158, 376: 159
    };
    let hex = "";
    for (const char of String(value || "")) {
      const code = char.codePointAt(0);
      const byte = code <= 255 ? code : (special[code] ?? 63);
      hex += byte.toString(16).padStart(2, "0");
    }
    return `<${hex.toUpperCase()}>`;
  }

  function buildPrebookingPdf(receipt) {
    const width = 595;
    const height = 842;
    const commands = [];
    const color = (hex) =>
      hex.match(/[0-9a-f]{2}/gi).map((v) => (parseInt(v, 16) / 255).toFixed(3)).join(" ");
    const rect = (x, y, w, h, fill) => commands.push(`${color(fill)} rg ${x} ${y} ${w} ${h} re f`);
    const strokeRect = (x, y, w, h, stroke, lineW = 0.8) =>
      commands.push(`${color(stroke)} RG ${lineW} w ${x} ${y} ${w} ${h} re S`);
    const line = (x1, y1, x2, y2, stroke) =>
      commands.push(`${color(stroke)} RG 0.7 w ${x1} ${y1} m ${x2} ${y2} l S`);
    const text = (value, x, y, size, font = "F1", fill = "#302825") =>
      commands.push(`BT /${font} ${size} Tf ${color(fill)} rg ${x} ${y} Td ${pdfTextHex(value)} Tj ET`);
    const wrap = (value, max = 78) => {
      const words = String(value || "").split(/\s+/).filter(Boolean);
      const lines = [];
      let current = "";
      for (let word of words) {
        while (word.length > max) {
          if (current) { lines.push(current); current = ""; }
          lines.push(word.slice(0, max));
          word = word.slice(max);
        }
        const next = current ? `${current} ${word}` : word;
        if (next.length > max && current) {
          lines.push(current);
          current = word;
        } else {
          current = next;
        }
      }
      if (current) lines.push(current);
      return lines;
    };

    const isConfirmed = String(receipt.status || "").toLowerCase() === "confirmado";
    const badgeBg = isConfirmed ? "#E4F3E9" : "#F1CED4";
    const badgeFg = isConfirmed ? "#2F6B48" : "#7E4650";
    const badgeText = isConfirmed ? "HORÁRIO CONFIRMADO" : "AGUARDANDO CONFIRMAÇÃO";
    const docTitle = isConfirmed ? "COMPROVANTE DE AGENDAMENTO" : "PRÉ-AGENDAMENTO";

    // Page canvas
    rect(0, 0, width, height, "#FFF9FA");
    // Wine luxury header
    rect(0, 650, width, 192, "#6E3B46");
    rect(0, 646, width, 4, "#DEC69B");
    strokeRect(48, 746, 48, 48, "#DEC69B", 1.2);
    text("S", 60, 753, 35, "F3", "#F1CED4");
    text("STUDIOS & SALÃO", 115, 778, 15, "F2", "#FFFFFF");
    text("DE BELEZA SIMONE", 115, 757, 13, "F2", "#FFFFFF");
    text("SIMONE BEAUTY EXPERIENCE · SÃO PAULO", 115, 738, 8, "F1", "#F1CED4");
    text("COMPROVANTE EXECUTIVO", 48, 697, 9, "F2", "#DEC69B");
    text(docTitle, 48, 669, 21, "F3", "#FFFFFF");
    rect(396, 682, 151, 27, badgeBg);
    text(badgeText, 405, 692, 7.5, "F2", badgeFg);

    // Protocol & request timestamp
    const protocolDisplay = receipt.protocol
      ? (String(receipt.protocol).startsWith("#") ? receipt.protocol : `#${receipt.protocol}`)
      : "#SIM";
    text("PROTOCOLO", 48, 616, 8, "F2", "#A65F69");
    text(protocolDisplay, 48, 592, 19, "F2", "#302825");
    text("REGISTRADO EM", 371, 616, 8, "F2", "#A65F69");
    text(receipt.createdAt || "Agora", 371, 592, 11, "F1", "#302825");
    line(48, 570, 547, 570, "#EAD8DC");

    // Structured two-column details card
    text("DADOS DA EXPERIÊNCIA", 48, 544, 9, "F2", "#7E4650");

    const drawField = (label, value, x, y, maxW = 230) => {
      text(label.toUpperCase(), x, y, 7.5, "F2", "#8C777B");
      const displayVal = String(value || "A combinar");
      const fontSize = Math.min(12.5, Math.max(8.5, maxW / (Math.max(1, displayVal.length) * 0.56)));
      text(displayVal, x, y - 19, fontSize, "F2", "#302825");
    };

    drawField("Cliente", receipt.name, 48, 514, 235);
    drawField("WhatsApp / Telefone", receipt.phone, 310, 514, 230);

    drawField("Serviço solicitado", receipt.service, 48, 456, 480);

    drawField("Data", receipt.date || "A combinar", 48, 398, 160);
    drawField("Horário", receipt.time || "A combinar", 220, 398, 140);
    drawField("Duração estimada", receipt.duration || "Conforme avaliação", 375, 398, 165);

    drawField("Profissional", receipt.professional || "Primeira especialista disponível", 48, 340, 480);

    line(48, 310, 547, 310, "#EAD8DC");

    // Notes
    text("OBSERVAÇÕES & PREFERÊNCIAS", 48, 288, 8, "F2", "#8C777B");
    const notes = receipt.details ? wrap(receipt.details, 92).slice(0, 6) : ["Nenhuma observação informada."];
    notes.forEach((lineText, idx) => text(lineText, 48, 269 - idx * 12, 8.5, "F1", "#302825"));

    // Important notice box
    const noticeTop = Math.min(205, 269 - (notes.length - 1) * 12 - 20);
    const noticeY = noticeTop - 68;
    rect(48, noticeY, 499, 68, "#F5E8EB");
    rect(48, noticeY, 4, 68, "#7E4650");
    text("INFORMAÇÕES IMPORTANTES", 64, noticeY + 47, 8, "F2", "#7E4650");
    if (isConfirmed) {
      text("Seu horário está confirmado. Recomendamos chegar com 10 minutos de antecedência.", 64, noticeY + 29, 8.8, "F2", "#302825");
      text("Precisa remarcar? Avise nossa equipe pelo WhatsApp com antecedência.", 64, noticeY + 13, 8.5, "F1", "#302825");
    } else {
      text("Este comprovante confirma o recebimento da sua solicitação, sujeita à confirmação final.", 64, noticeY + 29, 8.8, "F2", "#302825");
      text("Nossa equipe confirmará disponibilidade e detalhes pelo WhatsApp e na sua Área da Cliente.", 64, noticeY + 13, 8.5, "F1", "#302825");
    }

    // Footer
    const footerTitleY = Math.min(112, noticeY - 28);
    text("STUDIOS E SALÃO DE BELEZA SIMONE", 48, footerTitleY, 8.5, "F2", "#7E4650");
    text(`${STUDIO_ADDRESS} · Ter a Sex 09h-19h · Sáb 09h-18h`, 48, footerTitleY - 16, 8.5, "F1", "#756D69");
    text("WhatsApp Concierge: (11) 98375-8528", 48, footerTitleY - 31, 8.5, "F1", "#756D69");
    line(48, footerTitleY - 46, 547, footerTitleY - 46, "#EAD8DC");
    text("Guarde este documento para referência rápida do seu protocolo.", 48, footerTitleY - 62, 7.8, "F1", "#8C777B");

    const stream = commands.join("\n");
    const objects = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>",
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
    ];
    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((object, index) => {
      offsets.push(pdf.length);
      pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    });
    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    offsets.slice(1).forEach((offset) => {
      pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
    });
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    return new Blob([pdf], { type: "application/pdf" });
  }

  /**
   * Schema-adaptive Supabase helpers so new columns never break older live schemas.
   */
  const FINANCE_COLUMNS = ["forma_pagamento", "desconto", "comissao_percentual", "pago_em", "sinal_valor", "sinal_status", "extras_descricao"];
  const EXTENDED_COLUMNS = ["protocolo", "duracao_minutos", "valor_servico", "motivo_cancelamento"];
  const CALENDAR_COLUMNS = ["hora_preferencia", "profissional"];

  function isMissingColumnError(error) {
    if (!error) return false;
    return ["42703", "PGRST204"].includes(error.code) || /column .* does not exist|Could not find the .* column/i.test(error.message || "");
  }

  function stripColumns(obj, cols) {
    const copy = { ...obj };
    cols.forEach((c) => delete copy[c]);
    return copy;
  }

  async function insertAppointmentAdaptive(supabase, record, returnRow = false) {
    const attempt = async (payload) => {
      const q = supabase.from("agendamentos").insert([payload]);
      return returnRow ? q.select("*").single() : q;
    };

    let res = await attempt(record);
    if (!res.error) return { ...res, schemaLevel: "full" };

    if (isMissingColumnError(res.error)) {
      const withoutFinance = stripColumns(record, FINANCE_COLUMNS);
      res = await attempt(withoutFinance);
      if (!res.error) return { ...res, schemaLevel: "extended" };

      if (isMissingColumnError(res.error)) {
        const withoutExtended = stripColumns(withoutFinance, EXTENDED_COLUMNS);
        res = await attempt(withoutExtended);
        if (!res.error) return { ...res, schemaLevel: "calendar" };

        if (isMissingColumnError(res.error)) {
          const legacy = stripColumns(withoutExtended, CALENDAR_COLUMNS);
          res = await attempt(legacy);
          if (!res.error) return { ...res, schemaLevel: "legacy" };
        }
      }
    }
    return { ...res, schemaLevel: "error" };
  }

  async function updateAppointmentAdaptive(supabase, id, patch) {
    const attempt = (payload) =>
      supabase.from("agendamentos").update(payload).eq("id", id).select("id").maybeSingle();

    let res = await attempt(patch);
    if (!res.error) return { ...res, schemaLevel: "full" };

    if (isMissingColumnError(res.error)) {
      const withoutFinance = stripColumns(patch, FINANCE_COLUMNS);
      res = await attempt(withoutFinance);
      if (!res.error) return { ...res, schemaLevel: "extended" };

      if (isMissingColumnError(res.error)) {
        const withoutExtended = stripColumns(withoutFinance, EXTENDED_COLUMNS);
        res = await attempt(withoutExtended);
        if (!res.error) return { ...res, schemaLevel: "calendar" };

        if (isMissingColumnError(res.error)) {
          const legacy = stripColumns(withoutExtended, CALENDAR_COLUMNS);
          res = await attempt(legacy);
          if (!res.error) return { ...res, schemaLevel: "legacy" };
        }
      }
    }
    return { ...res, schemaLevel: "error" };
  }

  async function fetchBusySlots(supabase, dateKey, professional = null) {
    if (!supabase || !dateKey) return { live: false, slots: [] };
    try {
      const { data, error } = await supabase.rpc("consultar_horarios_ocupados", {
        p_data: dateKey,
        p_profissional: professional || null
      });
      if (error) return { live: false, slots: [] };
      return { live: true, slots: data || [] };
    } catch {
      return { live: false, slots: [] };
    }
  }

  async function loadCatalogAndTeam(supabase) {
    const result = {
      services: DEFAULT_SERVICES.slice(),
      professionals: []
    };
    if (!supabase) return result;
    try {
      const [svcRes, profRes] = await Promise.all([
        supabase.from("servicos").select("id, categoria, nome, descricao, duracao_minutos, preco").eq("ativo", true).order("nome"),
        supabase.from("profissionais").select("id, nome, especialidades, biografia, imagem_url").eq("ativo", true).order("nome")
      ]);
      if (!svcRes.error && Array.isArray(svcRes.data) && svcRes.data.length > 0) {
        result.services = svcRes.data.map((s) => ({
          id: `db-${s.id}`,
          category: s.categoria || "Serviço",
          name: s.nome,
          subtitle: s.descricao || "",
          duration: Number(s.duracao_minutos) || 60,
          priceHint: s.preco != null ? formatCurrencyBrl(s.preco) : "Sob consulta",
          price: s.preco != null ? Number(s.preco) : null
        }));
      }
      if (!profRes.error && Array.isArray(profRes.data) && profRes.data.length > 0) {
        result.professionals = profRes.data.map((p) => ({
          id: p.id,
          name: p.nome,
          bio: p.biografia || "",
          img: p.imagem_url || "",
          specialties: Array.isArray(p.especialidades) ? p.especialidades : []
        }));
      }
    } catch {
      // Fallback silently to defaults
    }
    return result;
  }

  global.SimoneScheduling = {
    STUDIO_NAME,
    STUDIO_SHORT_NAME,
    STUDIO_ADDRESS,
    STUDIO_WHATSAPP,
    STUDIO_TIMEZONE,
    BUSINESS_HOURS,
    DEFAULT_SERVICES,
    SERVICE_ALIASES,
    QUICK_PREFERENCE_TAGS,
    getSaoPauloNowParts,
    getTodayKey,
    parseDateKey,
    toDateKey,
    addDays,
    formatDateBr,
    formatDateLongBr,
    formatDuration,
    formatCurrencyBrl,
    normalizeTime,
    parseTimeToMinutes,
    minutesToTime,
    getBusinessHoursForDate,
    getUpcomingDays,
    getNextOpenDateKey,
    isIntervalOverlapping,
    generateSlotsForDate,
    detectAppointmentConflicts,
    detectBlockConflicts,
    findAllConflictIds,
    buildPixPayload,
    generateProtocol,
    getServiceDurationHint,
    buildWhatsappMessage,
    buildWhatsappUrl,
    buildCalendarExport,
    downloadIcsFile,
    buildPrebookingPdf,
    isMissingColumnError,
    insertAppointmentAdaptive,
    updateAppointmentAdaptive,
    fetchBusySlots,
    loadCatalogAndTeam
  };
})(window);
