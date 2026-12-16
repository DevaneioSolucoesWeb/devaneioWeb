const SALON_PHONE = "5511940646240"; // Número demonstrativo do template: substitua pelo WhatsApp do salão.

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const form = document.querySelector("#booking-form");
const serviceSelect = document.querySelector("#service-select");
const selectedSummary = document.querySelector("#selected-summary");
const dateField = document.querySelector("#preferred-date");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    mainNav.classList.toggle("is-open", !isOpen);
  });
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  }));
}

function updateServiceSummary() {
  const option = serviceSelect.selectedOptions[0];
  const price = Number(option.dataset.price || 0);
  selectedSummary.textContent = `${option.value} — R$ ${price.toLocaleString("pt-BR")}`;
}

serviceSelect.addEventListener("change", updateServiceSummary);
document.querySelectorAll(".service-card").forEach((card) => {
  card.querySelector(".service-action").addEventListener("click", () => {
    serviceSelect.value = card.dataset.service;
    updateServiceSummary();
    document.querySelector("#agendar").scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => document.querySelector("#client-name").focus({ preventScroll: true }), 450);
  });
});

if (dateField) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateField.min = localToday;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const chosen = serviceSelect.selectedOptions[0];
  const price = Number(chosen.dataset.price || 0).toLocaleString("pt-BR");
  const [year, month, day] = String(data.get("date")).split("-");
  const message = [
    "Olá! Gostaria de solicitar um pré-agendamento no Ateliê Capilar.",
    "",
    `Serviço: ${data.get("service")} — R$ ${price}`,
    `Nome: ${data.get("name")}`,
    `Data desejada: ${day}/${month}/${year}`,
    `Período: ${data.get("period")}`,
    "",
    "Se possível, me confirmem a disponibilidade. Obrigada!"
  ].join("
");
  window.open(`https://wa.me/${SALON_PHONE}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
updateServiceSummary();