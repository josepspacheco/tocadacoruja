(function () {
  const STORAGE_KEY = "owlden_theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    const btn = document.getElementById("theme-switch-btn");
    if (btn) {
      btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      btn.setAttribute(
        "title",
        theme === "light" ? "Alternar para Modo Noturno" : "Alternar para Modo Diurno"
      );
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY) || "dark";
  applyTheme(savedTheme);

  document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("theme-switch-btn");
    applyTheme(localStorage.getItem(STORAGE_KEY) || "dark");
    if (btn) {
      btn.addEventListener("click", function () {
        const isLight = root.getAttribute("data-theme") === "light";
        const nextTheme = isLight ? "dark" : "light";
        localStorage.setItem(STORAGE_KEY, nextTheme);
        applyTheme(nextTheme);
      });
    }
  });
})();

