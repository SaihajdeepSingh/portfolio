(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Boot line ---------- */
  var bootEl = document.getElementById("bootLine");
  var bootText = "$ connecting to saihajdeep.dev ... socket established";
  if (bootEl) {
    if (reduceMotion) {
      bootEl.textContent = bootText;
    } else {
      var bi = 0;
      (function typeBoot() {
        bootEl.textContent = bootText.slice(0, bi);
        bi++;
        if (bi <= bootText.length) {
          setTimeout(typeBoot, 18);
        }
      })();
    }
  }

  /* ---------- Typed role ---------- */
  var typedEl = document.getElementById("typedRole");
  var roles = [
    "real-time systems",
    "full-stack web apps",
    "mobile apps",
    "APIs that don't drop the connection"
  ];

  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = roles[0];
    } else {
      var roleIdx = 0, charIdx = 0, deleting = false;

      function tick() {
        var current = roles[roleIdx];
        if (!deleting) {
          charIdx++;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tick, 1600);
            return;
          }
          setTimeout(tick, 55);
        } else {
          charIdx--;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(tick, 300);
            return;
          }
          setTimeout(tick, 28);
        }
      }
      setTimeout(tick, 700);
    }
  }

  /* ---------- Status bar clock + session uptime ---------- */
  var timeEl = document.getElementById("localTime");
  var uptimeEl = document.getElementById("uptime");
  var startedAt = Date.now();

  function pad(n) { return String(n).padStart(2, "0"); }

  function updateClock() {
    if (timeEl) {
      var now = new Date();
      var opts = { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false };
      try {
        timeEl.textContent = now.toLocaleTimeString("en-GB", opts) + " IST";
      } catch (e) {
        timeEl.textContent = now.toLocaleTimeString();
      }
    }
    if (uptimeEl) {
      var elapsed = Math.floor((Date.now() - startedAt) / 1000);
      var h = pad(Math.floor(elapsed / 3600));
      var m = pad(Math.floor((elapsed % 3600) / 60));
      var s = pad(elapsed % 60);
      uptimeEl.textContent = h + ":" + m + ":" + s;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.getElementById("navToggle");
  var links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Scroll hint click ---------- */
  var scrollHint = document.getElementById("scrollHint");
  if (scrollHint) {
    scrollHint.addEventListener("click", function () {
      var about = document.getElementById("about");
      if (about) about.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealTargets = document.querySelectorAll(
    ".about__grid, .services > .service, .manifest, .activity__card, .contact__links"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Nav background on scroll (subtle) ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 12) nav.style.boxShadow = "0 8px 24px rgba(0,0,0,0.25)";
    else nav.style.boxShadow = "none";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
