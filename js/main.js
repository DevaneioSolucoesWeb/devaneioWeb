(function () {
  "use strict";

  var WHATSAPP_MAIN = "5511940646240";
  var REF_SITE = "templates/";

  function waLink(number, text) {
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
  }

  /* ---------- Templates por segmento ---------- */
  var templates = [
    { id: "odonto", slug: "odonto", name: "Odontologia", desc: "Tratamentos, fotos e vídeos da clínica, Google Maps e pré-agendamento pelo WhatsApp." },
    { id: "psicologia", slug: "psicologia", name: "Psicologia", desc: "Abordagem terapêutica, atendimento online ou presencial e agendamento direto." },
    { id: "petshop", slug: "petshop", name: "Pet Shop & Veterinária", desc: "Consultas, banho, tosa e produtos, com avaliações de tutores e Google Maps." },
    { id: "podologia", slug: "podologa", name: "Podologia", desc: "Tratamentos, espaço e equipamentos, avaliações e agendamento pelo WhatsApp." },
    { id: "manicure", slug: "manicure", name: "Manicure", desc: "Portfólio com fotos e vídeos, tabela de serviços e agendamento rápido." },
    { id: "pedicure", slug: "pedicure", name: "Pedicure", desc: "Esmaltação e spa dos pés com fotos dos resultados e mapa de localização." },
    { id: "designunha", slug: "designunha", name: "Design de Unhas", desc: "Alongamento e manutenção com fotos em detalhe e avaliações de clientes." },
    { id: "designsombran", slug: "sobrancelha", name: "Design de Sobrancelhas", desc: "Antes e depois, técnicas destacadas e agendamento pelo WhatsApp." },
    { id: "reformas", slug: "reformas", name: "Reformas", desc: "Qualidade em fotos e vídeos, área de atuação e orçamento pelo WhatsApp." },
    { id: "mecanico", slug: "mecanico", name: "Oficina Mecânica", desc: "Serviços automotivos, fotos da oficina, rota no Maps e orçamento." },
    { id: "cabelereiro", slug: "cabelereiro", name: "Cabeleireiro", desc: "Cortes, colorações e transformações, serviços e agendamento." },
    { id: "trancista", slug: "trancista", name: "Trancista", desc: "Modelos de tranças e cortes, estilos, cuidados e agendamento." }
  ];

  var grid = document.getElementById("templatesGrid");
  if (grid) {
    grid.innerHTML = templates.map(function (t) {
      return (
        '<a class="tpl-card reveal" href="' + REF_SITE + t.slug + '.html">' +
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

  /* ---------- Estado compartilhado: menu, contatos flutuante e blur ---------- */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mobileMenu");
  var fab = document.getElementById("waFab");
  var waMain = document.getElementById("waMain");
  var backdrop = document.getElementById("backdrop");
  var a11y = document.getElementById("a11y");
  var a11yToggle = document.getElementById("a11yToggle");

  function syncOverlay() {
    var navOpen = !!(nav && nav.classList.contains("open"));
    var fabOpen = !!(fab && fab.classList.contains("open"));
    document.body.classList.toggle("menu-open", navOpen);
    document.body.classList.toggle("fab-open", fabOpen);
    document.documentElement.classList.toggle("no-scroll", navOpen || fabOpen);
  }
  function closeNav() {
    if (!nav) return;
    nav.classList.remove("open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    }
    syncOverlay();
  }
  function closeFab() {
    if (!fab) return;
    fab.classList.remove("open");
    if (waMain) waMain.setAttribute("aria-expanded", "false");
    syncOverlay();
  }
  function closeA11y() {
    if (!a11y) return;
    a11y.classList.remove("open");
    if (a11yToggle) a11yToggle.setAttribute("aria-expanded", "false");
  }
  function closeAll() {
    closeNav();
    closeFab();
    closeA11y();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !nav.classList.contains("open");
      closeFab();
      closeA11y();
      nav.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
      toggle.setAttribute("aria-label", willOpen ? "Fechar menu" : "Abrir menu");
      syncOverlay();
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeNav); });
    window.addEventListener("resize", function () { if (window.innerWidth > 980) closeNav(); });
  }

  /* Clicar/tocar fora (no blur ou em qualquer área vazia) fecha menu e flutuante */
  if (backdrop) backdrop.addEventListener("click", closeAll);
  document.addEventListener("click", function (e) {
    if (nav && nav.classList.contains("open") && !nav.contains(e.target) && !(toggle && toggle.contains(e.target))) closeNav();
    if (fab && fab.classList.contains("open") && !fab.contains(e.target)) closeFab();
    if (a11y && a11y.classList.contains("open") && !a11y.contains(e.target)) closeA11y();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });

  /* ---------- Destaque do link ativo ao rolar ---------- */
  var navLinks = document.querySelectorAll(".nav a:not(.nav-cta), .mobile-menu a");
  var spyTargets = Array.prototype.slice.call(navLinks).map(function (l) {
    var href = l.getAttribute("href") || "";
    if (href.charAt(0) !== "#" || href.length < 2) return null;
    var el = document.getElementById(href.slice(1));
    return el ? { id: href.slice(1), el: el } : null;
  }).filter(Boolean);

  // Remove duplicatas (desktop + mobile)
  var seenIds = {};
  spyTargets = spyTargets.filter(function (item) {
    if (seenIds[item.id]) return false;
    seenIds[item.id] = true;
    return true;
  });

  function updateActiveNav() {
    if (!spyTargets.length) return;
    var headerEl = document.querySelector(".site-header");
    var offset = (headerEl ? headerEl.offsetHeight : 76) + 90;
    var scrollPos = window.scrollY + offset;
    var currentId = spyTargets[0].id;

    for (var i = 0; i < spyTargets.length; i++) {
      var top = spyTargets[i].el.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos) {
        currentId = spyTargets[i].id;
      }
    }

    // Se chegou ao final da página, ativa o último item (Orçamento)
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      currentId = spyTargets[spyTargets.length - 1].id;
    }

    navLinks.forEach(function (l) {
      l.classList.toggle("active", l.getAttribute("href") === "#" + currentId);
    });
  }

  if (navLinks.length && spyTargets.length) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateActiveNav();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener("resize", updateActiveNav);
    updateActiveNav();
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
  if (fab && waMain) {
    fab.querySelectorAll("[data-wa-opt]").forEach(function (opt) {
      var num = opt.getAttribute("data-wa-opt");
      var person = opt.getAttribute("data-wa-name") || "";
      var greeting = person ? "Olá " + person + ", quero um orçamento" : "Olá, quero um orçamento";
      opt.href = waLink(num, greeting);
    });
    waMain.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !fab.classList.contains("open");
      closeNav();
      closeA11y();
      fab.classList.toggle("open", willOpen);
      waMain.setAttribute("aria-expanded", String(willOpen));
      syncOverlay();
    });
    fab.querySelectorAll(".wa-options a").forEach(function (a) { a.addEventListener("click", closeFab); });
  }

  /* ---------- Acessibilidade: texto e alto contraste ---------- */
  var KEY_SCALE = "devaneio-text-scale";
  var KEY_CONTRAST = "devaneio-contrast";
  // localStorage pode falhar (modo privado, navegador embutido do Instagram etc.)
  function store(key, value) { try { localStorage.setItem(key, value); } catch (err) {} }
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v === null ? fallback : v; } catch (err) { return fallback; }
  }
  var scale = parseFloat(load(KEY_SCALE, "100")) || 100;
  function applyScale() {
    document.documentElement.style.fontSize = scale + "%";
    store(KEY_SCALE, String(scale));
  }
  function applyContrast(on) {
    document.body.classList.toggle("high-contrast", on);
    store(KEY_CONTRAST, on ? "1" : "0");
    var btn = document.querySelector('[data-a11y="contrast"]');
    if (btn) btn.setAttribute("aria-pressed", String(on));
  }
  applyScale();
  applyContrast(load(KEY_CONTRAST, "0") === "1");

  if (a11y && a11yToggle) {
    a11yToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !a11y.classList.contains("open");
      closeNav();
      closeFab();
      a11y.classList.toggle("open", willOpen);
      a11yToggle.setAttribute("aria-expanded", String(willOpen));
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
  }


  /* ---------- Botão flutuante: voltar ao topo ---------- */
  var backToTop = document.getElementById("backToTop");
  if (backToTop) {
    function toggleBackToTop() {
      backToTop.classList.toggle("show", window.scrollY > 360);
    }
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Ano no rodapé ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();