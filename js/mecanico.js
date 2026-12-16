const WORKSHOP = {
  demo: true,
  name: "AutoForge",
  tagline: "Centro Automotivo",
  agency: "DEVaneio Soluções Web",
  brandMark: "AF",
  locationLabel: "SÃO PAULO",
  heroImage: "../img/mecanico/image-1.webp",
  brand: {
    accent: "#f97316",
    accentDark: "#ea580c",
    charcoal: "#171a1c",
    paper: "#f5f5f4"
  },
  contact: {
    whatsapp: "5511999999999",
    phone: "551140002026",
    phoneDisplay: "(11) 4000-2026",
    email: "contato@autoforge.exemplo",
    address: "Av. Exemplo, 1200 — Vila Nova, São Paulo — SP",
    mapQuery: "Av. Exemplo, 1200, São Paulo, SP",
    hours: [
      "Segunda a sexta · 08:00–18:00",
      "Sábado · 08:00–13:00",
      "Domingo · Fechado"
    ],
    preferenceTimes: ["08:00", "09:00", "10:00", "11:00", "13:30", "14:30", "15:30", "16:30"],
    preferences: ["Manhã", "Tarde"]
  },
  services: [
    { id: "revisao", icon: "⚙", name: "Revisão Preventiva", description: "Checagem completa dos sistemas essenciais para você rodar tranquilo." },
    { id: "oleo", icon: "💧", name: "Troca de Óleo & Filtros", description: "Lubrificantes especificados pela montadora e filtros novos." },
    { id: "freios", icon: "🛑", name: "Sistema de Freios", description: "Inspeção e troca de pastilhas, discos, fluido e sensores ABS." },
    { id: "suspensao", icon: "🔩", name: "Suspensão & Direção", description: "Amortecedores, molas, buchas, pivôs e alinhamento preciso." },
    { id: "diagnostico", icon: "⚡", name: "Diagnóstico Eletrônico", description: "Leitura computadorizada para identificar falhas com precisão." },
    { id: "ar", icon: "❄", name: "Ar-Condicionado Automotivo", description: "Higienização, recarga de gás e manutenção do sistema térmico." }
  ],
  process: [
    { number: "01", title: "Conversa inicial", text: "Ouvimos o que você percebeu no carro e agendamos a avaliação." },
    { number: "02", title: "Diagnóstico claro", text: "Inspecionamos o veículo e mostramos exatamente o que precisa de atenção." },
    { number: "03", title: "Orçamento aprovado", text: "Nada é executado sem sua autorização prévia de valores e prazos." },
    { number: "04", title: "Entrega revisada", text: "Testamos o carro e entregamos com explicação de tudo que foi feito." }
  ],
  differentiators: [
    { number: "01", title: "Sem surpresas na conta", text: "Orçamento detalhado antes de qualquer peça ser trocada." },
    { number: "02", title: "Peças de procedência", text: "Trabalhamos com componentes originais e primeiras linhas homologadas." },
    { number: "03", title: "Acompanhamento direto", text: "Você fala direto com quem cuida do seu carro pelo WhatsApp." }
  ],
  about: {
    title: "Trabalho bem-feito.",
    accentTitle: "Confiança de verdade.",
    paragraphs: [
      "Somos uma oficina independente com paixão por resolver problemas e compromisso em fazer isso do jeito certo. Você conversa com quem entende — e entende o que está sendo feito.",
      "Do primeiro diagnóstico à entrega do veículo, valorizamos transparência, cuidado com cada carro e respeito às escolhas de quem confia na nossa equipe."
    ],
    signature: "Oficina independente.",
    signaturePromise: "Compromisso em cada detalhe.",
    teamCaption: "01 / EQUIPE TÉCNICA",
    teamDescription: "OFICINA ORGANIZADA · ATENDIMENTO PRÓXIMO",
    values: [
      { number: "01", title: "Clareza sempre", text: "Explicamos antes de executar." },
      { number: "02", title: "Cuidado técnico", text: "Ferramenta e procedimento adequados." },
      { number: "03", title: "Respeito a você", text: "Seu carro, seu tempo, sua decisão." }
    ]
  },
  mission: "Cuidar de cada veículo com rigor técnico e transparência para que você dirija com segurança.",
  gallery: [
    { src: "../img/mecanico/image-2.webp", alt: "Técnico realiza diagnóstico eletrônico em um veículo na oficina", label: "01 / DIAGNÓSTICO", caption: "Precisão em cada leitura" },
    { src: "../img/mecanico/image-3.webp", alt: "Mecânicos da equipe trabalham em conjunto em um centro automotivo limpo" }
  ],
  galleryCallouts: [
    { title: "EQUIPAMENTOS", text: "Recursos certos para avaliar cada sistema." },
    { title: "ORGANIZAÇÃO", text: "Espaço cuidado, atenção em cada etapa." }
  ],
  testimonials: [
    { rating: 5, quote: "Explicaram cada item do orçamento com calma e não tentaram empurrar nada desnecessário.", name: "Carlos Eduardo", vehicle: "Honda Civic 2020" },
    { rating: 5, quote: "Atendimento pontual e oficina impecável. Meu carro saiu rodando macio como novo.", name: "Mariana Ribeiro", vehicle: "Hyundai HB20 2022" },
    { rating: 5, quote: "Finalmente encontrei uma oficina onde a gente entende o que está pagando.", name: "Roberto Almeida", vehicle: "Jeep Compass 2021" }
  ]
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const whatsappDigits = WORKSHOP.contact.whatsapp.replace(/\D/g, "");
const phoneDigits = WORKSHOP.contact.phone.replace(/\D/g, "");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

function formatLocalDate(isoDate) {
  if (!isoDate) return "Não informada";
  const [y, m, d] = String(isoDate).split("-");
  return y && m && d ? `${d}/${m}/${y}` : isoDate;
}

function buildWhatsAppUrl(phone, text) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function buildBookingMessage(data) {
  return [
    `Olá! Gostaria de solicitar um atendimento na *${WORKSHOP.name}*.`,
    "",
    `*Cliente:* ${data.name}`,
    `*Telefone:* ${data.phone}`,
    data.email ? `*E-mail:* ${data.email}` : null,
    `*Veículo:* ${data.brand} ${data.model} (${data.year})`,
    data.engine ? `*Motor:* ${data.engine}` : null,
    data.plate ? `*Placa:* ${data.plate.toUpperCase()}` : null,
    `*Serviços:* ${data.services.join(", ")}`,
    data.issue ? `*Relato:* ${data.issue}` : null,
    data.notes ? `*Observações:* ${data.notes}` : null,
    `*Preferência:* ${data.dateLabel} às ${data.time}${data.period ? ` (${data.period})` : ""}`,
    "",
    "Aguardo a confirmação de disponibilidade!"
  ].filter(Boolean).join("\n");
}

function applyConfig() {
  const root = document.documentElement;
  root.style.setProperty("--accent", WORKSHOP.brand.accent);
  root.style.setProperty("--accent-dk", WORKSHOP.brand.accentDark);
  root.style.setProperty("--ink", WORKSHOP.brand.charcoal);
  root.style.setProperty("--paper", WORKSHOP.brand.paper);
  $$('[data-brand-name]').forEach((node) => { node.textContent = WORKSHOP.name; });
  $$('[data-brand-tagline]').forEach((node) => { node.textContent = WORKSHOP.tagline.toUpperCase(); });
  $$('[data-agency]').forEach((node) => { node.textContent = WORKSHOP.agency; });
  $$(".signature-mark, .map-pin").forEach((node) => { node.textContent = WORKSHOP.brandMark; });
  $$('[data-location-label]').forEach((node) => { node.textContent = `CENTRO AUTOMOTIVO · ${WORKSHOP.locationLabel}`; });
  $$('[data-phone]').forEach((node) => {
    node.textContent = WORKSHOP.contact.phoneDisplay;
    if (node.tagName === "A") node.href = `tel:+${phoneDigits}`;
  });
  $$('[data-email]').forEach((node) => { node.textContent = WORKSHOP.contact.email; node.href = `mailto:${WORKSHOP.contact.email}`; });
  $$('[data-address]').forEach((node) => { node.textContent = WORKSHOP.contact.address; });
  $$('[data-hours]').forEach((node) => { node.innerHTML = WORKSHOP.contact.hours.map((line) => escapeHtml(line)).join("<br>"); });
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(WORKSHOP.contact.mapQuery)}`;
  $$('[data-map-link]').forEach((node) => { node.href = mapsUrl; });
  $$('[data-map-label]').forEach((node) => { node.textContent = `${WORKSHOP.contact.address.split("—").slice(-2).join("·").trim()}`; });
  $$('[data-whatsapp-link]').forEach((node) => {
    node.href = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre os serviços da ${WORKSHOP.name}.`)}`;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
  });
  const mapFrame = $("#contact-map-frame");
  if (mapFrame) {
    mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(WORKSHOP.contact.mapQuery)}&output=embed`;
    mapFrame.title = `Mapa da localização demonstrativa de ${WORKSHOP.name}`;
  }
  const year = $("#current-year");
  if (year) year.textContent = new Date().getFullYear();
}

function renderServices() {
  const serviceGrid = $("#service-grid");
  if (!serviceGrid) return;
  serviceGrid.innerHTML = WORKSHOP.services.map((service, index) => `
    <article class="service-card">
      <div class="service-card-top"><span class="service-icon" aria-hidden="true">${escapeHtml(service.icon)}</span><span class="service-index">${String(index + 1).padStart(2, "0")} / ${String(WORKSHOP.services.length).padStart(2, "0")}</span></div>
      <h3>${escapeHtml(service.name)}</h3><p>${escapeHtml(service.description)}</p>
      <a class="service-action" href="#agendamento" data-prefill-service="${escapeHtml(service.id)}">Solicitar orçamento <span>↗</span></a>
    </article>`).join("");
  const options = $("#service-options");
  if (options) {
    options.innerHTML = WORKSHOP.services.map((service) => `
      <label class="service-check"><input type="checkbox" name="services" value="${escapeHtml(service.id)}"><span aria-hidden="true">✓</span>${escapeHtml(service.name)}</label>`).join("");
  }
  const count = $(".service-count");
  if (count) count.textContent = `${String(WORKSHOP.services.length).padStart(2, "0")} ESPECIALIDADES`;
  $$("[data-prefill-service]").forEach((link) => link.addEventListener("click", () => {
    const checkbox = $(`#service-options input[value="${CSS.escape(link.dataset.prefillService)}"]`);
    if (checkbox) checkbox.checked = true;
  }));
}

function renderContent() {
  const processEl = $("#process-steps");
  if (processEl) {
    processEl.innerHTML = WORKSHOP.process.map((step) => `<article class="process-step"><span>${escapeHtml(step.number)}</span><div><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></div><b aria-hidden="true">↗</b></article>`).join("");
  }
  const diffEl = $("#differentiators");
  if (diffEl) {
    diffEl.innerHTML = WORKSHOP.differentiators.map((item) => `<article class="difference-card"><span>${escapeHtml(item.number)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`).join("");
  }
  const testEl = $("#testimonials");
  if (testEl) {
    testEl.innerHTML = WORKSHOP.testimonials.map((item) => `<article class="testimonial-card"><div class="stars" aria-label="${item.rating} de 5 estrelas">${"★".repeat(item.rating)}${"☆".repeat(5 - item.rating)}</div><blockquote>“${escapeHtml(item.quote)}”</blockquote><footer><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.vehicle)}</span></footer></article>`).join("");
  }
}

const form = $("#booking-form");
const state = { step: 1 };
const panels = $$(".form-panel");
const previousButton = $("#previous-step");
const nextButton = $("#next-step");
const submitButton = $("#submit-booking");
const statusBox = $("#booking-status");

function populatePreferences() {
  const time = $("#preferred-time");
  if (time) WORKSHOP.contact.preferenceTimes.forEach((entry) => time.add(new Option(entry, entry)));
  const period = $("#preferred-period");
  if (period) WORKSHOP.contact.preferences.forEach((entry) => period.add(new Option(entry, entry)));
  const date = $("#requested-date");
  if (date) {
    const today = new Date();
    date.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  }
}

function getData() {
  const data = Object.fromEntries(new FormData(form).entries());
  data.services = $$("#service-options input[name='services']:checked").map((input) => WORKSHOP.services.find((s) => s.id === input.value)?.name).filter(Boolean);
  data.dateLabel = formatLocalDate(data.date);
  return data;
}

function setError(message = "") {
  const el = $(`#error-step-${state.step}`);
  if (el) el.textContent = message;
}

function validateStep(step) {
  setError();
  const data = getData();
  if (step === 1) {
    if (!String(data.name || "").trim()) return "Informe seu nome completo.";
    const digits = String(data.phone || "").replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) return "Informe um telefone/WhatsApp válido com DDD.";
    const emailInput = $("[name=email]");
    if (data.email && emailInput && !emailInput.validity.valid) return "Confira o formato do e-mail ou deixe o campo vazio.";
  }
  if (step === 2) {
    if (!String(data.brand || "").trim() || !String(data.model || "").trim() || !String(data.year || "").trim()) return "Informe a marca, o modelo e o ano do veículo.";
    const year = Number(data.year);
    const currentYear = new Date().getFullYear() + 1;
    if (!Number.isInteger(year) || year < 1950 || year > currentYear) return `Informe um ano entre 1950 e ${currentYear}.`;
  }
  if (step === 3 && data.services.length === 0) return "Selecione pelo menos um serviço para continuar.";
  if (step === 4) {
    if (!data.date) return "Informe uma data válida para sua preferência.";
    if (data.date < $("#requested-date").min) return "Escolha uma data de hoje em diante.";
    if (!data.time) return "Escolha um horário preferencial para que a equipe possa retornar.";
  }
  return "";
}

function renderProgress() {
  panels.forEach((panel) => { panel.hidden = Number(panel.dataset.step) !== state.step; });
  $$("[data-progress-step]").forEach((button) => {
    const number = Number(button.dataset.progressStep);
    button.classList.toggle("active", number === state.step);
    button.classList.toggle("completed", number < state.step);
    button.setAttribute("aria-current", number === state.step ? "step" : "false");
    button.disabled = number >= state.step;
  });
  $("#step-counter").innerHTML = `${String(state.step).padStart(2, "0")} <span>/ 05</span>`;
  previousButton.hidden = state.step === 1;
  nextButton.hidden = state.step === 5;
  submitButton.hidden = state.step !== 5;
  statusBox.hidden = true;
  $("#send-fallback").hidden = true;
  if (state.step === 5) renderSummary();
}

function summaryBlock(title, lines, step) {
  const rows = lines.map((line) => `<p>${escapeHtml(line)}</p>`).join("");
  return `<section class="review-block"><h4>${escapeHtml(title)} <button type="button" data-edit-step="${step}">EDITAR</button></h4>${rows}</section>`;
}

function renderSummary() {
  const data = getData();
  const selectedServices = data.services.length ? data.services.join(", ") : "Nenhum selecionado";
  const appointment = [data.dateLabel, data.time, data.period].filter((v) => v && v !== "Não informada").join(" · ") || "Sem preferência de data ou horário";
  $("#booking-summary").innerHTML = [
    summaryBlock("CLIENTE", [data.name, data.phone, data.email || "E-mail não informado"], 1),
    summaryBlock("VEÍCULO", [`${data.brand} ${data.model} · ${data.year}`, data.engine || "Motorização não informada", data.plate || "Placa não informada"], 2),
    summaryBlock("SERVIÇOS", [selectedServices, data.issue || "Descrição não informada", data.notes ? `Observações: ${data.notes}` : "Sem observações adicionais"], 3),
    summaryBlock("PREFERÊNCIA", [appointment, "Sujeita à confirmação pela oficina"], 4)
  ].join("");
  $$('[data-edit-step]').forEach((button) => button.addEventListener("click", () => {
    state.step = Number(button.dataset.editStep);
    renderProgress();
  }));
}

function openWhatsApp(url) {
  const opened = window.open(url, "_blank");
  if (opened) {
    statusBox.textContent = "O WhatsApp abriu com sua mensagem preenchida. Toque em Enviar dentro do aplicativo para a oficina receber sua solicitação.";
    statusBox.hidden = false;
    return;
  }
  $("#fallback-whatsapp").href = url;
  $("#send-fallback").hidden = false;
  statusBox.textContent = "O navegador bloqueou a abertura automática. Toque no botão “Abrir WhatsApp” abaixo para continuar.";
  statusBox.hidden = false;
}

function setupForm() {
  if (!form) return;
  populatePreferences();
  $("[name=phone]")?.addEventListener("input", (event) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 11);
    event.target.value = digits.length > 10 ? digits.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3") : digits.length > 6 ? digits.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3") : digits.length > 2 ? digits.replace(/^(\d{2})(\d{0,5})/, "($1) $2") : digits;
  });
  nextButton?.addEventListener("click", () => {
    const error = validateStep(state.step);
    if (error) { setError(error); return; }
    state.step = Math.min(5, state.step + 1);
    renderProgress();
    $("#agendamento")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  previousButton?.addEventListener("click", () => {
    state.step = Math.max(1, state.step - 1);
    renderProgress();
  });
  $$('[data-progress-step]').forEach((button) => button.addEventListener("click", () => {
    const targetStep = Number(button.dataset.progressStep);
    if (targetStep < state.step) { state.step = targetStep; renderProgress(); }
  }));
  submitButton?.addEventListener("click", () => {
    const data = getData();
    const url = buildWhatsAppUrl(whatsappDigits, buildBookingMessage(data));
    openWhatsApp(url);
  });
}

function setupContactActions() {
  const contactForm = $("#contact-form");
  if (!contactForm) return;
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const values = new FormData(contactForm);
    const message = `Olá! Meu nome é ${String(values.get("contactName")).trim()}.\n\n${String(values.get("contactMessage")).trim()}\n\nEnvio esta mensagem pelo formulário de contato do site da ${WORKSHOP.name}.`;
    const url = buildWhatsAppUrl(whatsappDigits, message);
    const opened = window.open(url, "_blank");
    const status = $("#contact-form-status");
    status.hidden = false;
    if (opened) {
      status.textContent = "WhatsApp aberto com a mensagem preenchida. Envie-a dentro do aplicativo para a equipe receber seu contato.";
      $("#contact-form-fallback").hidden = true;
    } else {
      status.textContent = "O navegador bloqueou a abertura automática. Use o link abaixo para continuar no WhatsApp.";
      $("#contact-fallback-link").href = url;
      $("#contact-form-fallback").hidden = false;
    }
  });
}

applyConfig();
renderServices();
renderContent();
setupForm();
setupContactActions();