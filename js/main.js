/* =========================================================
   [COMPANY NAME] — shared JavaScript (no libraries)
   1. Mobile navigation   2. Sticky header shadow
   3. Footer year         4. Scroll reveal
   5. Quote form validation + submission (Formspree or Netlify)
   ========================================================= */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* 1. Mobile navigation ------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1000) setOpen(false); });
  }

  /* 2. Header shadow once the page scrolls ------------------ */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* 3. Footer year ------------------------------------------ */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* 4. Subtle reveal on scroll ------------------------------ */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* 5. Quote form ------------------------------------------- */
  var form = document.getElementById("quote-form");
  if (!form) return;

  // Earliest move date = today
  var dateInput = form.querySelector("#move-date");
  if (dateInput) {
    var t = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    dateInput.min = t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate());
  }

  // Pre-tick a service when arriving from a link like quote.html?service=packing
  var params = new URLSearchParams(window.location.search);
  var pre = params.get("service");
  if (pre) {
    var box = form.querySelector('input[name="services"][value="' + pre.replace(/"/g, "") + '"]');
    if (box) box.checked = true;
  }

  var status = document.getElementById("form-status");
  var rules = {
    name: function (v) { return v.trim().length >= 2 || "Please enter your name."; },
    phone: function (v) {
      var digits = v.replace(/\D/g, "");
      return (digits.length === 10 || (digits.length === 11 && digits[0] === "1")) || "Please enter a 10-digit phone number, e.g. 705-555-0123.";
    },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address."; },
    from: function (v) { return v.trim().length >= 3 || "Where are you moving from?"; },
    to: function (v) { return v.trim().length >= 3 || "Where are you moving to?"; },
    "move-date": function (v) {
      if (!v) return "Please choose a move date (an estimate is fine).";
      var chosen = new Date(v + "T00:00:00"); var today = new Date(); today.setHours(0, 0, 0, 0);
      return chosen >= today || "Please choose a date that is today or later.";
    },
    "home-size": function (v) { return v !== "" || "Please choose your home size."; }
  };

  function fieldFor(input) { return input.closest(".field"); }
  function validateField(input) {
    var rule = rules[input.id];
    if (!rule) return true;
    var result = rule(input.value);
    var field = fieldFor(input);
    var err = field && field.querySelector(".error");
    if (result === true) {
      field && field.classList.remove("has-error");
      input.removeAttribute("aria-invalid");
      if (err) err.textContent = "";
      return true;
    }
    field && field.classList.add("has-error");
    input.setAttribute("aria-invalid", "true");
    if (err) err.textContent = result;
    return false;
  }

  Object.keys(rules).forEach(function (id) {
    var input = form.querySelector("#" + CSS.escape(id));
    if (!input) return;
    input.addEventListener("blur", function () { if (input.value) validateField(input); });
    input.addEventListener("input", function () { if (fieldFor(input).classList.contains("has-error")) validateField(input); });
    input.addEventListener("change", function () { if (fieldFor(input).classList.contains("has-error")) validateField(input); });
  });

  function showStatus(type, msg) {
    status.className = "form-status is-" + type;
    status.textContent = msg;
  }

  form.addEventListener("submit", function (e) {
    var firstBad = null;
    Object.keys(rules).forEach(function (id) {
      var input = form.querySelector("#" + CSS.escape(id));
      if (input && !validateField(input) && !firstBad) firstBad = input;
    });
    if (firstBad) {
      e.preventDefault();
      showStatus("error", "Please fix the highlighted fields and try again.");
      firstBad.focus();
      return;
    }

    // Formspree: send in the background and go to the thank-you page.
    // Netlify Forms (or any other action): let the browser submit normally.
    var action = form.getAttribute("action") || "";
    if (action.indexOf("formspree.io") === -1) return;

    e.preventDefault();
    if (action.indexOf("[") !== -1) {
      showStatus("error", "The form isn't connected yet. Please call us at the number above. (Site owner: add your Formspree form ID in quote.html.)");
      return;
    }
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "Sending…";
    fetch(action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("Bad response");
        window.location.href = "thank-you.html";
      })
      .catch(function () {
        showStatus("error", "Sorry, something went wrong sending your request. Please call or email us instead.");
        btn.disabled = false; btn.textContent = btn.dataset.label;
      });
  });
})();
