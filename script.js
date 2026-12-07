/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE SOFTWARE & DEVELOPMENT — page builder
   ---------------------------------------------------------------------
   Renders every data-driven section from content.js and wires up the
   detail panel, the navigation and the quote form.

   To change copy, services or contact details, edit content.js.
   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var D = window.ZONE_SOFTWARE || {};
  var CONTACT = D.CONTACT || {};
  var UI = D.UI || {};

  var activeFilter = "all";
  var lastFocused = null;

  /* ===================================================================
     Icon set — drawn rather than imported, so the stroke weight and
     corner language match the diagrams.
     =================================================================== */
  var ICONS = {
    code:      '<path d="M9 7 4 12l5 5"/><path d="m15 7 5 5-5 5"/>',
    browser:   '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 9.5h18M6.5 7h.01M9.5 7h.01"/>',
    mobile:    '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.8 18.6h2.4"/>',
    blocks:    '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><path d="M17.25 13.5v7.5M13.5 17.25h7.5"/>',
    nodes:     '<circle cx="5" cy="12" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="19" cy="18" r="2.4"/><path d="m7.2 10.9 9.6-3.6M7.2 13.1l9.6 3.6"/>',
    database:  '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
    cloud:     '<path d="M7.2 18.5h9.6a4.2 4.2 0 0 0 .6-8.36A6.2 6.2 0 0 0 6 9.1a4.05 4.05 0 0 0 1.2 9.4Z"/>',
    pipeline:  '<path d="M2.5 12H6l2.2-5.2L11.5 17l2.4-6 1.6 3h6"/>',
    ai:        '<circle cx="12" cy="12" r="3.1"/><path d="M12 3v3.4M12 17.6V21M3 12h3.4M17.6 12H21"/><path d="m6.4 6.4 2.4 2.4M15.2 15.2l2.4 2.4M17.6 6.4l-2.4 2.4M8.8 15.2l-2.4 2.4"/>',
    automation:'<path d="M3.8 12a8.2 8.2 0 0 1 14-5.8M20.2 12a8.2 8.2 0 0 1-14 5.8"/><path d="M17.8 2.6v3.9h-3.9M6.2 21.4v-3.9h3.9"/>',
    refresh:   '<path d="M12 20.5V6.2"/><path d="m6.3 11.9 5.7-5.7 5.7 5.7"/><path d="M4 3.5h16"/>',
    support:   '<path d="M12 2.8 4.6 6v6c0 4.4 3.2 8.1 7.4 9.2 4.2-1.1 7.4-4.8 7.4-9.2V6Z"/><path d="m9 11.9 2.2 2.2 4.3-4.3"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
           'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
           (ICONS[name] || ICONS.code) + "</svg>";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function el(id) { return document.getElementById(id); }

  /* ===================================================================
     CONTACT DETAILS
     One source of truth, written into every place they appear.
     =================================================================== */
  function fillContact() {
    var phoneLinks = [el("contactPhone"), el("footerPhone")];
    phoneLinks.forEach(function (node) {
      if (!node) return;
      node.textContent = CONTACT.DISPLAY_PHONE || "—";
      node.href = "tel:" + (CONTACT.CALL_PHONE || "");
    });

    var mailLinks = [el("contactEmail"), el("footerEmail")];
    mailLinks.forEach(function (node) {
      if (!node) return;
      node.textContent = CONTACT.EMAIL || "—";
      node.href = "mailto:" + (CONTACT.EMAIL || "");
    });

    if (el("contactHours")) el("contactHours").textContent = CONTACT.HOURS || "—";
    if (el("factCity")) el("factCity").textContent = CONTACT.CITY || "—";
    if (el("year")) el("year").textContent = new Date().getFullYear();
  }

  /* ===================================================================
     SERVICES — filters, grid, detail panel
     =================================================================== */
  function renderFilters() {
    var host = el("serviceFilters");
    if (!host) return;
    var filters = UI.filters || [];

    host.innerHTML = filters.map(function (f) {
      return '<button class="filter' + (f.key === "all" ? " is-active" : "") +
             '" type="button" data-filter="' + esc(f.key) + '"><span>' +
             esc(f.label) + "</span></button>";
    }).join("");

    host.addEventListener("click", function (event) {
      var button = event.target.closest(".filter");
      if (!button) return;
      activeFilter = button.getAttribute("data-filter");

      Array.prototype.forEach.call(host.querySelectorAll(".filter"), function (b) {
        b.classList.toggle("is-active", b === button);
      });

      renderServices();
    });
  }

  function visibleServices() {
    var services = D.SERVICES || [];
    if (activeFilter === "all") return services;
    return services.filter(function (s) { return s.cat === activeFilter; });
  }

  function renderServices() {
    var grid = el("servicesGrid");
    if (!grid) return;

    var list = visibleServices();
    var labels = {};
    (UI.filters || []).forEach(function (f) { labels[f.key] = f.label; });

    if (!list.length) {
      grid.innerHTML = '<p class="cards__empty">Asnjë shërbim në këtë kategori.</p>';
    } else {
      grid.innerHTML = list.map(function (s, i) {
        return (
          '<button class="card reveal" type="button" data-service="' + esc(s.id) + '"' +
            ' data-delay="' + (i % 3) + '">' +
            '<span class="card__icon" aria-hidden="true">' + icon(s.icon) + "</span>" +
            '<h3 class="card__title">' + esc(s.title) + "</h3>" +
            '<p class="card__summary">' + esc(s.summary) + "</p>" +
            '<span class="card__foot">' +
              '<span class="card__tagcat">' + esc(labels[s.cat] || "") + "</span>" +
              '<span class="card__more">' + esc(UI.readMore || "Detajet") + " →</span>" +
            "</span>" +
          "</button>"
        );
      }).join("");
    }

    var count = el("serviceCount");
    if (count) {
      count.textContent = list.length + " " +
        (list.length === 1 ? (UI.serviceCountOne || "shërbim") : (UI.serviceCount || "shërbime"));
    }

    // Re-register the new cards with the reveal observer.
    if (window.ZoneEngine && window.ZoneEngine.observe) window.ZoneEngine.observe();
  }

  function serviceById(id) {
    return (D.SERVICES || []).filter(function (s) { return s.id === id; })[0];
  }

  function openDetail(id) {
    var service = serviceById(id);
    var panel = el("detail");
    var body = el("detailBody");
    if (!service || !panel || !body) return;

    lastFocused = document.activeElement;

    body.innerHTML =
      '<span class="detail__icon" aria-hidden="true">' + icon(service.icon) + "</span>" +
      '<h2 class="detail__title" id="detailTitle">' + esc(service.title) + "</h2>" +
      '<p class="detail__headline">' + esc(service.headline) + "</p>" +
      '<p class="detail__text">' + esc(service.summary) + "</p>" +

      '<p class="detail__subhead">' + esc(UI.includesTitle || "Çfarë përfshin") + "</p>" +
      '<ul class="detail__list">' +
        (service.includes || []).map(function (item) {
          return "<li>" + esc(item) + "</li>";
        }).join("") +
      "</ul>" +

      '<p class="detail__subhead">' + esc(UI.valueTitle || "Vlera për biznesin") + "</p>" +
      '<p class="detail__value">' + esc(service.value) + "</p>" +

      '<p class="detail__subhead">' + esc(UI.techTitle || "Teknologji") + "</p>" +
      '<div class="detail__tags">' +
        (service.tech || []).map(function (t) {
          return '<span class="tag">' + esc(t) + "</span>";
        }).join("") +
      "</div>" +

      '<a class="btn btn--primary btn--wide" href="#kontakt" data-close>' +
        "<span>" + esc(UI.discussCta || "Diskuto projektin") + "</span>" +
        '<span class="btn__sweep" aria-hidden="true"></span>' +
      "</a>";

    panel.hidden = false;
    document.body.classList.add("is-locked");

    var close = panel.querySelector(".detail__close");
    if (close) close.focus();
  }

  function closeDetail() {
    var panel = el("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function initDetail() {
    var grid = el("servicesGrid");
    if (grid) {
      grid.addEventListener("click", function (event) {
        var card = event.target.closest(".card");
        if (card) openDetail(card.getAttribute("data-service"));
      });
    }

    var panel = el("detail");
    if (panel) {
      panel.addEventListener("click", function (event) {
        if (event.target.closest("[data-close]")) closeDetail();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { closeDetail(); return; }
      if (event.key !== "Tab") return;

      // Keep focus inside the panel while it is open, otherwise a
      // keyboard user tabs straight out into the page behind it.
      var open = el("detail");
      if (!open || open.hidden) return;

      var focusable = open.querySelectorAll(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ===================================================================
     LIFECYCLE
     =================================================================== */
  function renderLifecycle() {
    var host = el("lifecycle");
    if (!host) return;

    host.innerHTML = (D.LIFECYCLE || []).map(function (s, i) {
      var index = (i + 1 < 10 ? "0" : "") + (i + 1);
      return (
        '<li class="stage reveal">' +
          '<span class="stage__dot" aria-hidden="true"></span>' +
          '<span class="stage__index">' + index + "</span>" +
          '<h3 class="stage__name">' + esc(s.stage) + "</h3>" +
          '<p class="stage__note">' + esc(s.note) + "</p>" +
        "</li>"
      );
    }).join("");
  }

  /* ===================================================================
     CUSTOM SYSTEMS · INTEGRATIONS · AI FLOWS
     =================================================================== */
  function renderCustomSystems() {
    var host = el("customSystems");
    if (!host) return;

    host.innerHTML = (D.CUSTOM_SYSTEMS || []).map(function (t, i) {
      return (
        '<article class="tile reveal" data-delay="' + (i % 4) + '">' +
          '<h3 class="tile__name">' + esc(t.name) + "</h3>" +
          '<p class="tile__note">' + esc(t.note) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderIntegrationList() {
    var host = el("integrationList");
    if (!host) return;

    // Mirrors the SVG fan for narrow screens, where the fan is hidden.
    host.innerHTML = "<li>ZONE API Layer</li>" +
      (D.INTEGRATIONS || []).map(function (name) {
        return "<li>" + esc(name) + "</li>";
      }).join("");
  }

  function renderAiFlows() {
    var host = el("aiFlows");
    if (!host) return;

    host.innerHTML = (D.AI_FLOWS || []).map(function (flow, i) {
      var chain = (flow.steps || []).map(function (step, j) {
        var cls = "flow__step";
        if (/^ai/i.test(step)) cls += " flow__step--ai";
        if (j === flow.steps.length - 1) cls += " flow__step--end";
        var arrow = j < flow.steps.length - 1
          ? '<span class="flow__arrow" aria-hidden="true">→</span>' : "";
        return '<span class="' + cls + '">' + esc(step) + "</span>" + arrow;
      }).join("");

      return (
        '<article class="flow reveal" data-delay="' + i + '">' +
          "<div>" +
            '<h3 class="flow__label">' + esc(flow.label) + "</h3>" +
            '<p class="flow__note">' + esc(flow.note) + "</p>" +
          "</div>" +
          '<div class="flow__chain">' + chain + "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ===================================================================
     INDUSTRIES · REASONS · STEPS
     =================================================================== */
  function renderIndustries() {
    var host = el("industries");
    if (!host) return;

    host.innerHTML = (D.INDUSTRIES || []).map(function (item) {
      return (
        '<article class="industry">' +
          '<h3 class="industry__name">' + esc(item.name) + "</h3>" +
          '<p class="industry__note">' + esc(item.note) + "</p>" +
        "</article>"
      );
    }).join("");

    host.classList.add("reveal");
  }

  function renderReasons() {
    var host = el("reasons");
    if (!host) return;

    host.innerHTML = (D.REASONS || []).map(function (r, i) {
      return (
        '<div class="reason reveal" data-delay="' + (i % 3) + '">' +
          '<span class="reason__mark" aria-hidden="true"></span>' +
          "<div>" +
            '<h3 class="reason__title">' + esc(r.title) + "</h3>" +
            '<p class="reason__note">' + esc(r.note) + "</p>" +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderHowItWorks() {
    var host = el("howItWorks");
    if (!host) return;

    host.innerHTML = (D.HOW_IT_WORKS || []).map(function (s) {
      return (
        '<li class="step">' +
          '<h3 class="step__title">' + esc(s.title) + "</h3>" +
          '<p class="step__note">' + esc(s.note) + "</p>" +
        "</li>"
      );
    }).join("");

    host.classList.add("reveal");
  }

  /* ===================================================================
     CASE STUDIES
     Hidden until real projects exist. Nothing here is invented.
     =================================================================== */
  function renderCaseStudies() {
    var section = el("projekte");
    var host = el("caseStudies");
    if (!section || !host) return;
    if (!D.SHOW_CASE_STUDIES || !(D.CASE_STUDIES || []).length) return;

    section.hidden = false;
    host.innerHTML = D.CASE_STUDIES.map(function (c) {
      return (
        '<article class="card reveal">' +
          '<h3 class="card__title">' + esc(c.name) + "</h3>" +
          '<p class="card__summary">' + esc(c.problem) + "</p>" +
          '<p class="card__summary">' + esc(c.solution) + "</p>" +
          '<span class="card__foot"><span class="card__tagcat">' +
            esc(c.industry) + "</span></span>" +
        "</article>"
      );
    }).join("");
  }

  /* ===================================================================
     NAVIGATION
     =================================================================== */
  function initNav() {
    var burger = el("burger");
    var nav = el("nav");
    if (!burger || !nav) return;

    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Mbyll menunë" : "Hap menunë");
    });

    nav.addEventListener("click", function (event) {
      if (!event.target.closest("a")) return;
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  }

  /* ===================================================================
     QUOTE FORM
     Static site: the form validates, then hands a fully written
     message to the visitor's own mail client. Nothing is sent
     anywhere without them seeing it.
     =================================================================== */
  var picked = [];

  function renderChips() {
    var host = el("projectTypes");
    if (!host) return;

    host.innerHTML = (D.PROJECT_TYPES || []).map(function (type) {
      return '<button class="chip" type="button" data-type="' + esc(type) + '" ' +
             'aria-pressed="false">' + esc(type) + "</button>";
    }).join("");

    host.addEventListener("click", function (event) {
      var chip = event.target.closest(".chip");
      if (!chip) return;

      var type = chip.getAttribute("data-type");
      var index = picked.indexOf(type);
      if (index === -1) picked.push(type); else picked.splice(index, 1);

      var on = index === -1;
      chip.classList.toggle("is-picked", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
      showError("type", "");
    });
  }

  function showError(key, message) {
    var node = document.querySelector('[data-error="' + key + '"]');
    if (!node) return;
    node.textContent = message;
    node.classList.toggle("is-shown", !!message);
  }

  function initForm() {
    var form = el("quoteForm");
    if (!form) return;

    renderChips();

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var errors = UI.formErrors || {};
      var name = el("fName").value.trim();
      var company = el("fCompany").value.trim();
      var email = el("fEmail").value.trim();
      var phone = el("fPhone").value.trim();
      var message = el("fMessage").value.trim();
      var status = el("formStatus");
      var ok = true;

      showError("name", ""); showError("email", "");
      showError("type", ""); showError("message", "");
      el("fName").classList.remove("has-error");
      el("fEmail").classList.remove("has-error");
      el("fMessage").classList.remove("has-error");

      if (!name) {
        showError("name", errors.name || "Shkruani emrin tuaj.");
        el("fName").classList.add("has-error");
        ok = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showError("email", errors.email || "Shkruani një email të vlefshëm.");
        el("fEmail").classList.add("has-error");
        ok = false;
      }
      if (!picked.length) {
        showError("type", errors.type || "Zgjidhni të paktën një lloj projekti.");
        ok = false;
      }
      if (message.length < 10) {
        showError("message", errors.message || "Përshkruani shkurt projektin.");
        el("fMessage").classList.add("has-error");
        ok = false;
      }

      if (!ok) {
        if (status) {
          status.textContent = zgT("Kontrolloni fushat e shënuara.");
          status.classList.add("form__status--error");
        }
        return;
      }

      var body =
        zgT("Emri: ") + name + "\n" +
        (company ? zgT("Kompania: ") + company + "\n" : "") +
        zgT("Email: ") + email + "\n" +
        (phone ? zgT("Telefon: ") + phone + "\n" : "") +
        zgT("Lloji i projektit: ") + picked.join(", ") + "\n\n" +
        zgT("Përshkrimi:\n") + message + "\n";

      var href = "mailto:" + (CONTACT.EMAIL || "") +
        "?subject=" + encodeURIComponent(zgT("Kërkesë për ofertë — ") + picked.join(", ")) +
        "&body=" + encodeURIComponent(body);

      window.location.href = href;

      if (status) {
        status.classList.remove("form__status--error");
        status.textContent = (UI.formSent || "") + " " + (UI.formSentNote || "");
      }
    });
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    fillContact();
    renderFilters();
    renderServices();
    initDetail();
    renderLifecycle();
    renderCustomSystems();
    renderIntegrationList();
    renderAiFlows();
    renderIndustries();
    renderReasons();
    renderHowItWorks();
    renderCaseStudies();
    initNav();
    initForm();

    if (window.ZoneEngine && window.ZoneEngine.observe) window.ZoneEngine.observe();
  });
})();
