(function () {
  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("wgtdt-theme", theme); } catch (e) {}
    if (toggle) {
      toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      toggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    }
  }

  if (toggle) {
    applyTheme(currentTheme());
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  var form = document.querySelector("[data-filter-form]");
  if (form) {
    var q = form.querySelector("[name='q']");
    var category = form.querySelector("[name='category']");
    var episode = form.querySelector("[name='episode']");
    var person = form.querySelector("[name='person']");
    var status = document.querySelector("[data-filter-status]");
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-entry]"));

    function paramsFromUrl() {
      var params = new URLSearchParams(window.location.search);
      if (q && params.get("q")) q.value = params.get("q");
      if (category && params.get("category")) category.value = params.get("category");
      if (episode && params.get("episode")) episode.value = params.get("episode");
      if (person && params.get("person")) person.value = params.get("person");
    }

    function applyFilters() {
      var query = (q && q.value ? q.value : "").trim().toLowerCase();
      var cat = category ? category.value : "";
      var ep = episode ? episode.value : "";
      var who = person ? person.value : "";
      var shown = 0;
      items.forEach(function (item) {
        var text = item.getAttribute("data-text") || "";
        var ok = true;
        if (query && text.indexOf(query) === -1) ok = false;
        if (cat && item.getAttribute("data-category") !== cat) ok = false;
        if (ep) {
          var eps = (item.getAttribute("data-episodes") || "").split(",");
          if (eps.indexOf(ep) === -1) ok = false;
        }
        if (who && item.getAttribute("data-person") !== who) ok = false;
        item.classList.toggle("hidden-by-filter", !ok);
        if (ok) shown += 1;
      });
      if (status) {
        status.textContent = shown + (shown === 1 ? " entry" : " entries") + " shown";
      }
    }

    paramsFromUrl();
    form.addEventListener("input", applyFilters);
    form.addEventListener("change", applyFilters);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      applyFilters();
    });
    applyFilters();
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-copy");
      var node = id ? document.getElementById(id) : null;
      var text = node ? node.textContent || "" : "";
      var done = function () {
        button.textContent = "Copied";
        window.setTimeout(function () { button.textContent = "Copy prompt"; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          button.textContent = "Copy failed";
        });
      } else {
        var area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); done(); } catch (e) { button.textContent = "Copy failed"; }
        document.body.removeChild(area);
      }
    });
  });

  document.querySelectorAll("[data-expand]").forEach(function (button) {
    var target = document.getElementById(button.getAttribute("data-expand"));
    if (!target) return;
    target.classList.add("prompt-preview");
    button.hidden = false;
    button.addEventListener("click", function () {
      var open = target.classList.toggle("prompt-preview") === false;
      button.textContent = open ? "Show less" : "Show full prompt";
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
})();
