(function () {
  var langs = ["en", "tr", "de", "ru", "ar", "fr", "es"];
  try {
    var savedTheme = localStorage.getItem("codex-theme-v3");
    if (savedTheme === "obsidian" || savedTheme === "parchment") {
      document.documentElement.setAttribute("data-codex-theme", savedTheme);
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", savedTheme === "obsidian" ? "#0a0d12" : "#f3ead6");
      }
    }
    var savedLang = localStorage.getItem("codex-lang-v3");
    var resolvedLang = langs.indexOf(savedLang) !== -1 ? savedLang : "en";
    document.documentElement.setAttribute("lang", resolvedLang);
    document.documentElement.setAttribute("dir", resolvedLang === "ar" ? "rtl" : "ltr");
    if (resolvedLang !== "en") {
      document.documentElement.classList.add("i18n-bekliyor");
      setTimeout(function () {
        document.documentElement.classList.remove("i18n-bekliyor");
      }, 1200);
    }
  } catch (e) {
    document.documentElement.setAttribute("lang", "en");
    document.documentElement.setAttribute("dir", "ltr");
  }
})();
