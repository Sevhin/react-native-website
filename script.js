(function () {
  "use strict";

  function getStoredTheme() {
    try {
      return localStorage.getItem("theme");
    } catch (_) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem("theme", theme);
    } catch (_) {
      /* no-op */
    }
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
  }

  function initThemeToggle() {
    const toggleButton = document.getElementById("themeToggle");
    if (!toggleButton) return;

    const stored = getStoredTheme();
    if (stored) {
      applyTheme(stored);
    } else {
      const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
      applyTheme(prefersLight ? "light" : "dark");
    }

    toggleButton.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const next = isLight ? "dark" : "light";
      applyTheme(next);
      storeTheme(next);
      toggleButton.querySelector(".theme-icon").textContent = next === "light" ? "☀️" : "🌙";
    });
  }

  function initMobileNav() {
    const toggle = document.getElementById("navToggle");
    const navList = document.getElementById("primary-nav");
    if (!toggle || !navList) return;

    toggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navList.addEventListener("click", (ev) => {
      const target = ev.target;
      if (target && target.tagName === "A" && navList.classList.contains("open")) {
        navList.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (!href) return;
        const id = href.slice(1);
        const target = document.getElementById(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          history.pushState(null, "", `#${id}`);
        }
      });
    });
  }

  function validateEmail(email) {
    return /.+@.+\..+/.test(email);
  }

  function initForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    if (!form) return;

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const nameError = document.getElementById("error-name");
      const emailError = document.getElementById("error-email");
      const messageError = document.getElementById("error-message");

      let isValid = true;

      if (!nameInput.value.trim()) {
        isValid = false;
        nameError.textContent = "Please enter your name.";
      } else {
        nameError.textContent = "";
      }

      if (!validateEmail(emailInput.value)) {
        isValid = false;
        emailError.textContent = "Please enter a valid email.";
      } else {
        emailError.textContent = "";
      }

      if (!messageInput.value.trim()) {
        isValid = false;
        messageError.textContent = "Please enter a message.";
      } else {
        messageError.textContent = "";
      }

      if (!isValid) return;

      status.textContent = "Sending…";

      // Simulate sending. Replace with fetch to your backend.
      await new Promise((r) => setTimeout(r, 800));

      status.textContent = "Thanks! Your message has been sent.";
      status.style.color = "var(--success)";
      form.reset();
    });
  }

  function initYear() {
    const year = document.getElementById("year");
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  function init() {
    initThemeToggle();
    initMobileNav();
    initSmoothScroll();
    initForm();
    initYear();
    // eslint-disable-next-line no-console
    console.log("Acme WebApp Starter is ready ✨");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();