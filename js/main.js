// Small site script: footer year, active nav link, and the theme toggle.
(function () {
  "use strict";

  /* ---------- year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- active nav link ---------- */
  var current = document.body.dataset.page;
  if (current) {
    document.querySelectorAll(".nav-link").forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var target = href === "index.html" ? "home" : href.replace(".html", "");
      if (target === current) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- theme toggle ---------- */
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  if (!toggle) return;

  function currentTheme() {
    return root.dataset.theme || (media.matches ? "dark" : "light");
  }

  function label() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    var text = "Switch to " + next + " theme";
    toggle.setAttribute("aria-label", text);
    toggle.setAttribute("title", text);
    toggle.setAttribute("aria-pressed", String(currentTheme() === "dark"));
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* private mode / storage disabled: still apply for this page view */
    }
    label();
  }

  toggle.addEventListener("click", function () {
    setTheme(currentTheme() === "dark" ? "light" : "dark");
  });

  // Keep the button's label in sync when the OS preference changes and the
  // visitor hasn't made an explicit choice.
  media.addEventListener("change", label);

  label();
})();
