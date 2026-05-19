/* =========================================================
   Cuaderno HSST — interacción
   - Toggle ES/EN persistente
   - Footer dinámico (año)
   - Filtrado de posts por idioma (atributo data-langs)
   ========================================================= */

(function () {
  const STORAGE_KEY = "cuaderno-hsst:lang";

  function getInitialLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en") return saved;
    const browser = (navigator.language || "es").toLowerCase();
    return browser.startsWith("en") ? "en" : "es";
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);
    const dict = (window.I18N && window.I18N[lang]) || {};

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active);
    });

    // Hide post cards that don't include the active language
    document.querySelectorAll(".post-card[data-langs]").forEach((card) => {
      const langs = (card.dataset.langs || "").split(/\s+/);
      card.style.display = langs.includes(lang) ? "" : "none";
    });

    localStorage.setItem(STORAGE_KEY, lang);
  }

  function bindToggle() {
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.dataset.lang));
    });
  }

  function setYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindToggle();
    applyLang(getInitialLang());
    setYear();
  });
})();
