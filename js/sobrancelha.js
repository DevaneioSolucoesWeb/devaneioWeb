const services = [
  { id: "design", number: "01", name: "Design de Sobrancelhas", description: "Mapeamento e remoção precisa dos fios para valorizar o formato natural.", price: 55 },
  { id: "henna", number: "02", name: "Design com Henna", description: "Design personalizado com tonalização suave para mais definição.", price: 75 },
  { id: "coloracao", number: "03", name: "Coloração de Sobrancelhas", description: "Realce de cor pensado para harmonizar com seus fios e sua pele.", price: 85 },
  { id: "laminacao", number: "04", name: "Brow Lamination", description: "Alinhamento dos fios para um efeito mais preenchido e penteado.", price: 130 },
];

// Substitua pelos dados reais do estabelecimento antes de publicar.
const WHATSAPP_NUMBER = "5511999999999";
const priceFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const serviceList = document.querySelector("#services-list");
const serviceSelect = document.querySelector("#service-select");
const bookingForm = document.querySelector("#booking-form");

function renderServices() {
  serviceList.innerHTML = services.map((service) => `
    <article class="service-card" data-service-card="${service.id}">
      <span class="service-number" aria-hidden="true">${service.number}</span>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <div class="service-card-bottom">
        <span class="service-price">${priceFormatter.format(service.price)}</span>
        <a class="service-book" href="#agendar" data-book-service="${service.id}">Pré-agendar <span aria-hidden="true">→</span></a>
      </div>
    </article>`).join("");

  serviceSelect.innerHTML = `<option value="" disabled>Escolha um serviço</option>${services.map((service) => `<option value="${service.id}">${service.name} — ${priceFormatter.format(service.price)}</option>`).join("")}`;
}

function chooseService(id) {
  const service = services.find((item) => item.id === id);
  if (!service) return;
  serviceSelect.value = service.id;
  document.querySelectorAll("[data-service-card]").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.serviceCard === id);
  });
}

serviceList.addEventListener("click", (event) => {
  const link = event.target.closest("[data-book-service]");
  if (!link) return;
  chooseService(link.dataset.bookService);
});

serviceSelect.addEventListener("change", () => chooseService(serviceSelect.value));

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const chosenService = services.find((service) => service.id === formData.get("service"));
  const [year, month, day] = String(formData.get("date")).split("-");
  const message = [
    "Olá! Gostaria de solicitar um pré-agendamento de design de sobrancelhas.",
    "",
    `Serviço: ${chosenService.name} — ${priceFormatter.format(chosenService.price)}`,
    `Nome: ${String(formData.get("name")).trim()}`,
    `Data desejada: ${day}/${month}/${year}`,
    `Período: ${formData.get("period")}`,
    "",
    "Se possível, me conte quais horários estão disponíveis. Obrigada!",
  ].join("\n");

  window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
});

const dateInput = document.querySelector("#booking-date");
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
dateInput.min = localDate;
document.querySelector("#current-year").textContent = String(today.getFullYear());

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  mainNav.classList.toggle("is-open", !isOpen);
});
mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }
});

renderServices();
const initialService = new URLSearchParams(window.location.search).get("servico");
if (initialService) chooseService(initialService);
