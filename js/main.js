/* =========================================================
   JR SOFTWARE TECHNOLOGY — COMPORTAMIENTO DE LA PÁGINA
   ========================================================= */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var cfg = window.JR_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function waLink(text) {
    return "https://wa.me/" + (cfg.whatsapp || "") + "?text=" + encodeURIComponent(text || cfg.mensajeWhatsapp || "");
  }

  /* ---------- Datos de contacto desde config.js ---------- */
  $$(".js-whatsapp").forEach(function (a) { a.href = waLink(cfg.mensajeWhatsapp); });
  $$(".js-whatsapp-zenda").forEach(function (a) { a.href = waLink(cfg.mensajeZenda); });
  $$(".js-tel").forEach(function (a) { a.href = "tel:+" + (cfg.whatsapp || ""); });
  if (cfg.telefono) $$(".js-phone-text").forEach(function (el) { el.textContent = cfg.telefono; });

  function fill(key, textSel, wrapSel, hrefFn) {
    var value = cfg[key];
    $$(wrapSel).forEach(function (el) { el.hidden = !value; });
    if (!value) return;
    $$(textSel).forEach(function (el) { el.textContent = value; });
    if (hrefFn) $$(".js-" + key).forEach(function (a) { a.href = hrefFn(value); });
  }
  fill("email", ".js-email-text", ".js-email, .js-email-li", function (v) { return "mailto:" + v; });
  fill("ubicacion", ".js-location-text", ".js-location-li");
  fill("horario", ".js-hours-text", ".js-hours-li");

  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Encabezado y menú móvil ---------- */
  var header = $("#header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var toggle = $("#menuToggle");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
  }
  if (toggle) toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
  $$(".nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setMenu(false); closeLightbox(); } });

  /* Enlace activo según la sección visible */
  var links = $$('.nav__link[href^="#"]');
  if ("IntersectionObserver" in window && links.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (l) { var s = $(l.getAttribute("href")); if (s) spy.observe(s); });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  var items = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Pestañas de pantallas de Zenda ---------- */
  var tabs = $("#zendaTabs");
  if (tabs) {
    var btns = $$(".tab", tabs);
    var imgs = $$(".tabs__view img", tabs);
    var caption = $("#tabsCaption");
    var current = 0;
    var timer = null;
    function show(i) {
      current = i;
      btns.forEach(function (b, k) { b.classList.toggle("is-active", k === i); b.setAttribute("aria-selected", String(k === i)); });
      imgs.forEach(function (im, k) { im.classList.toggle("is-active", k === i); });
      if (caption) caption.textContent = imgs[i].getAttribute("data-caption") || "";
    }
    function auto() {
      stop();
      timer = setInterval(function () { show((current + 1) % imgs.length); }, 4500);
    }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        show(+b.getAttribute("data-i"));
        stop(); // si la persona elige una pestaña, se detiene el cambio automático
      });
    });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) auto();
  }

  /* ---------- Visor de imágenes ---------- */
  var lb = $("#lightbox");
  var lbImg = lb ? $("img", lb) : null;
  function openLightbox(src, alt) {
    if (!lb) return;
    lbImg.src = src;
    lbImg.alt = alt || "";
    lb.classList.add("is-open");
    $(".lightbox__close", lb).focus();
  }
  function closeLightbox() { if (lb) lb.classList.remove("is-open"); }
  if (lb) {
    lb.addEventListener("click", function (e) { if (e.target !== lbImg) closeLightbox(); });
    $$(".tabs__view img, .shot img").forEach(function (im) {
      im.addEventListener("click", function () { openLightbox(im.currentSrc || im.src, im.alt); });
    });
  }

  /* ---------- Video: versión vertical en celulares ---------- */
  var video = $("#promoVideo");
  if (video) {
    var vertical = window.matchMedia("(max-width: 640px)").matches;
    var src = video.getAttribute(vertical ? "data-src-vertical" : "data-src");
    var poster = video.getAttribute(vertical ? "data-poster-vertical" : "data-poster");
    if (vertical) video.style.aspectRatio = "9 / 16";
    if (poster) video.poster = poster;
    video.src = src;
  }

  /* ---------- Formulario → WhatsApp ---------- */
  var form = $("#contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      if (!nombre) {
        form.nombre.classList.add("is-invalid");
        form.nombre.focus();
        return;
      }
      form.nombre.classList.remove("is-invalid");
      var lines = ["Hola JR Software Technology, mi nombre es " + nombre + "."];
      if (form.negocio.value.trim()) lines.push("Negocio: " + form.negocio.value.trim());
      lines.push("Me interesa: " + form.servicio.value);
      if (form.mensaje.value.trim()) lines.push("", form.mensaje.value.trim());
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
    form.nombre.addEventListener("input", function () { form.nombre.classList.remove("is-invalid"); });
  }
})();
