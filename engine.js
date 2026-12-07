/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE SOFTWARE & DEVELOPMENT — motion engine
   ---------------------------------------------------------------------
   Four jobs, all obeying the same rule: flow runs FORWARD along the
   wire — packets travel start to end, the rail fills top to bottom.

     1. REVEAL   — modules settle into place as they enter the viewport.
     2. FLOW     — scroll velocity feeds the --flow variable, so every
                   packet on the page brightens while you are moving.
     3. RAIL     — the deploy rail on the right reads scroll progress
                   as a build: the fill is a damped spring, so it
                   overshoots and settles when you stop, and the stage
                   label advances COMMIT → BUILD → TEST → DEPLOY → LIVE.
     4. TRACE    — a cool smear lagging behind the cursor, desktop only.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ===================================================================
     1. REVEAL
     =================================================================== */
  var observer = null;

  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      // No support: show everything rather than leaving it hidden.
      var all = document.querySelectorAll(".reveal");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-in");
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) return;
    var items = document.querySelectorAll(".reveal:not(.is-in)");
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  /* ===================================================================
     2 & 3. FLOW + RAIL
     Both run off the same loop so they never drift apart.
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;   // smoothed scroll speed
  var flow = 0;       // what we write to CSS, eased toward velocity

  // The rail head is a spring: it chases the true level and overshoots.
  var level = 0;      // true scroll progress, 0..1
  var head = 0;       // where the fill actually ends
  var headVel = 0;

  var fillEl, packetEl, readoutEl, stageEl, tickEls;

  var STAGES = [
    { at: 0.00, name: "COMMIT" },
    { at: 0.25, name: "BUILD"  },
    { at: 0.50, name: "TEST"   },
    { at: 0.75, name: "DEPLOY" },
    { at: 0.99, name: "LIVE"   }
  ];

  var currentStage = -1;

  function initRail() {
    fillEl = document.getElementById("railFill");
    packetEl = document.getElementById("railPacket");
    readoutEl = document.getElementById("railReadout");
    stageEl = document.getElementById("railStage");
    tickEls = document.querySelectorAll(".rail__tick");

    if (reduced) {
      // No spring, no flow variable — just an honest progress readout.
      window.addEventListener("scroll", function () {
        var p = progress();
        paintRail(p, p);
      }, { passive: true });
      paintRail(0, 0);
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(tick);
  }

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, window.pageYOffset / max));
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function onScroll() {
    var y = window.pageYOffset;
    var delta = Math.abs(y - lastY);
    lastY = y;
    // Capped so one flick of the wheel doesn't peg every packet at full.
    velocity = Math.min(1, velocity + delta / 200);
  }

  function paintRail(fillLevel, trueLevel) {
    var clamped = Math.max(0, Math.min(1, fillLevel));

    if (fillEl) fillEl.style.height = (clamped * 100).toFixed(2) + "%";
    if (packetEl) packetEl.style.top = (clamped * 100).toFixed(2) + "%";
    if (readoutEl) readoutEl.textContent = pad(Math.round(trueLevel * 100));

    // Stage label + ticks advance with the true level, not the spring,
    // so the label never flickers backwards on the overshoot.
    var stage = 0;
    for (var i = 0; i < STAGES.length; i++) {
      if (trueLevel >= STAGES[i].at) stage = i;
    }

    if (stage !== currentStage) {
      currentStage = stage;
      if (stageEl) stageEl.textContent = STAGES[stage].name;
      if (tickEls) {
        for (var t = 0; t < tickEls.length; t++) {
          tickEls[t].classList.toggle("is-passed", t <= stage);
        }
      }
    }
  }

  function tick() {
    // --- flow: rises fast while scrolling, drains slowly when you stop
    velocity *= 0.90;
    flow += (velocity - flow) * 0.15;
    root.style.setProperty("--flow", flow.toFixed(3));

    // --- rail head: damped spring toward the true level
    level = progress();
    var force = (level - head) * 0.13;
    headVel = (headVel + force) * 0.83;
    head += headVel;

    paintRail(head, level);
    updateNav();

    requestAnimationFrame(tick);
  }

  /* ===================================================================
     Navigation state — which section is under the bar right now
     =================================================================== */
  var navLinks = [];
  var sections = [];
  var lastCurrent = null;
  var navFrame = 0;

  function initNavSpy() {
    navLinks = Array.prototype.slice.call(
      document.querySelectorAll('.nav__link:not(.nav__link--cta)')
    );

    sections = navLinks.map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    });

    if (reduced) {
      window.addEventListener("scroll", updateNav, { passive: true });
      updateNav();
    }
  }

  function updateNav() {
    // Only worth recomputing a few times a second.
    if (navFrame++ % 6 !== 0) return;
    if (!sections.length) return;

    var mark = window.pageYOffset + 120;
    var current = null;

    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      if (!section) continue;
      if (section.offsetTop <= mark) current = i;
    }

    if (current === lastCurrent) return;
    lastCurrent = current;

    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.toggle("is-current", j === current);
    }
  }

  /* ===================================================================
     4. POINTER TRACE — desktop only
     =================================================================== */
  function initTrace() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var traceEl = document.getElementById("trace");
    if (!traceEl) return;

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;

    window.addEventListener("mousemove", function (event) {
      tx = event.clientX;
      ty = event.clientY;
      traceEl.classList.add("is-live");
    }, { passive: true });

    (function follow() {
      // A low factor means heavy lag, which is what makes it feel
      // like something being pulled along rather than a cursor glow.
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      traceEl.style.transform =
        "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initNavSpy();
    initRail();
    initTrace();
  });

  // Lets script.js re-register cards after a filter change.
  window.ZoneEngine = { observe: observeAll };
})();
