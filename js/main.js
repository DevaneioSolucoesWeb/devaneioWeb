/* ==========================================================================
   DEVaneio — interações do site
   ========================================================================== */
(function () {
  "use strict";

  var WHATSAPP_MAIN = "5511940646240";
  var REF_SITE = "https://emersonandradeperfil.github.io/templates/templates/";

  function waLink(number, text) {
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
  }

  /* ---------- Templates por segmento ---------- */
  var templates = [
    { id: "odonto", slug: "odonto", name: "Odontologia", desc: "Tratamentos, fotos e vídeos da clínica, Google Maps e pré-agendamento pelo WhatsApp." },
    { id: "psicologia", slug: "psicologia", name: "Psicologia", desc: "Abordagem terapêutica, atendimento online ou presencial e agendamento direto." },
    { id: "petshop", slug: "petshop", name: "Pet Shop & Veterinária", desc: "Consultas, banho, tosa e produtos, com avaliações de tutores e Google Maps." },
    { id: "podologia", slug: "podologia", name: "Podologia", desc: "Tratamentos, espaço e equipamentos, avaliações e agendamento pelo WhatsApp." },
    { id: "manicure", slug: "manicure", name: "Manicure", desc: "Portfólio com fotos e vídeos, tabela de serviços e agendamento rápido." },
    { id: "pedicure", slug: "pedicure", name: "Pedicure", desc: "Esmaltação e spa dos pés com fotos dos resultados e mapa de localização." },
    { id: "designunha", slug: "designunha", name: "Design de Unhas", desc: "Alongamento e manutenção com fotos em detalhe e avaliações de clientes." },
    { id: "designsombran", slug: "odonto", name: "Design de Sobrancelhas", desc: "Antes e depois, técnicas destacadas e agendamento pelo WhatsApp." },
    { id: "reformas", slug: "odonto", name: "Reformas", desc: "Qualidade em fotos e vídeos, área de atuação e orçamento pelo WhatsApp." },
    { id: "mecanico", slug: "odonto", name: "Oficina Mecânica", desc: "Serviços automotivos, fotos da oficina, rota no Maps e orçamento." },
    { id: "cabelereiro", slug: "odonto", name: "Cabeleireiro", desc: "Cortes, colorações e transformações, serviços e agendamento." },
    { id: "trancista", slug: "odonto", name: "Trancista", desc: "Modelos de tranças e cortes, estilos, cuidados e agendamento." }
  ];

  var grid = document.getElementById("templatesGrid");
  if (grid) {
    grid.innerHTML = templates.map(function (t) {
      return (
        '<a class="tpl-card reveal" href="' + REF_SITE + t.slug + '.html" target="_blank" rel="noopener">' +
          '<img src="img/covers/' + t.id + '/capa.webp" alt="Modelo de site para ' + t.name + '" loading="lazy" width="900" height="1200">' +
          '<div class="tpl-body">' +
            '<h3>' + t.name + '</h3>' +
            '<p>' + t.desc + '</p>' +
            '<span class="tpl-btn">Visualizar</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }

  /* ---------- Links de WhatsApp com mensagem pré-preenchida ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.href = waLink(WHATSAPP_MAIN, "Olá, DEVaneio! " + el.getAttribute("data-wa") + ".");
    if (el.getAttribute("target") === null) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });

  /* ---------- Menu mobile ---------- */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  function closeNav() {
    if (!nav) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeNav); });
    window.addEventListener("resize", function () { if (window.innerWidth > 980) closeNav(); });
  }

  /* ---------- Destaque do link ativo ao rolar ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav a:not(.nav-cta)");
  if ("IntersectionObserver" in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Revelar ao rolar ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add("in"); });
  }

  /* ---------- Contatos flutuante: abre opções e personaliza mensagens do WhatsApp ---------- */
  var fab = document.getElementById("waFab");
  var waMain = document.getElementById("waMain");
  if (fab && waMain) {
    fab.querySelectorAll("[data-wa-opt]").forEach(function (opt) {
      var num = opt.getAttribute("data-wa-opt");
      var person = opt.getAttribute("data-wa-name") || "";
      var greeting = person ? "Olá " + person + ", quero um orçamento" : "Olá, quero um orçamento";
      opt.href = waLink(num, greeting);
    });
    waMain.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = fab.classList.toggle("open");
      waMain.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) {
      if (!fab.contains(e.target)) {
        fab.classList.remove("open");
        waMain.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        fab.classList.remove("open");
        waMain.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Acessibilidade: texto e alto contraste ---------- */
  var KEY_SCALE = "devaneio-text-scale";
  var KEY_CONTRAST = "devaneio-contrast";
  var scale = parseFloat(localStorage.getItem(KEY_SCALE) || "100");
  function applyScale() {
    document.documentElement.style.fontSize = scale + "%";
    localStorage.setItem(KEY_SCALE, String(scale));
  }
  function applyContrast(on) {
    document.body.classList.toggle("high-contrast", on);
    localStorage.setItem(KEY_CONTRAST, on ? "1" : "0");
    var btn = document.querySelector('[data-a11y="contrast"]');
    if (btn) btn.setAttribute("aria-pressed", String(on));
  }
  applyScale();
  applyContrast(localStorage.getItem(KEY_CONTRAST) === "1");

  var a11y = document.getElementById("a11y");
  var a11yToggle = document.getElementById("a11yToggle");
  if (a11y && a11yToggle) {
    a11yToggle.addEventListener("click", function () {
      var open = a11y.classList.toggle("open");
      a11yToggle.setAttribute("aria-expanded", String(open));
    });
    a11y.querySelectorAll("[data-a11y]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var action = btn.getAttribute("data-a11y");
        if (action === "inc") scale = Math.min(150, scale + 10);
        if (action === "dec") scale = Math.max(80, scale - 10);
        if (action === "reset") scale = 100;
        if (action === "contrast") {
          applyContrast(!document.body.classList.contains("high-contrast"));
          return;
        }
        applyScale();
      });
    });
    document.addEventListener("click", function (e) {
      if (!a11y.contains(e.target)) {
        a11y.classList.remove("open");
        a11yToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Ano no rodapé ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
