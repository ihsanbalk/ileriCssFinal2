(function () {
  try {
    var savedTheme = localStorage.getItem("codex-theme-v3");
    if (savedTheme === "obsidian" || savedTheme === "parchment") {
      document.documentElement.setAttribute("data-codex-theme", savedTheme);
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", savedTheme === "obsidian" ? "#0a0d12" : "#f3ead6");
      }
    }
  } catch (e) {}
})();
