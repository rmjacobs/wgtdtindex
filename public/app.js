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
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-type-filter]"));
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-entry]"));
  var status = document.querySelector("[data-filter-status]");
  var empty = document.querySelector("[data-filter-empty]");
  var activeType = "";

  function applyFilters() {
    var q = form ? form.querySelector("[name='q']") : null;
    var query = (q && q.value ? q.value : "").trim().toLowerCase();
    var shown = 0;
    items.forEach(function (item) {
      var text = item.getAttribute("data-text") || "";
      var ok = true;
      if (query && text.indexOf(query) === -1) ok = false;
      if (activeType && item.getAttribute("data-type") !== activeType) ok = false;
      item.classList.toggle("hidden-by-filter", !ok);
      if (ok) shown += 1;
    });
    if (status) status.textContent = shown + (shown === 1 ? " item" : " items") + " shown";
    if (empty) empty.hidden = shown > 0;
  }

  if (form || chips.length) {
    var params = new URLSearchParams(window.location.search);
    var qInput = form ? form.querySelector("[name='q']") : null;
    if (qInput && params.get("q")) qInput.value = params.get("q");
    if (params.get("type")) activeType = params.get("type");
    chips.forEach(function (chip) {
      var value = chip.getAttribute("data-type-filter") || "";
      chip.setAttribute("aria-pressed", value === activeType ? "true" : "false");
      chip.addEventListener("click", function () {
        activeType = value;
        chips.forEach(function (other) {
          other.setAttribute("aria-pressed", other === chip ? "true" : "false");
        });
        applyFilters();
      });
    });
    if (form) {
      form.addEventListener("input", applyFilters);
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        applyFilters();
      });
    }
    applyFilters();
  }

  function copyText(text, button) {
    var done = function () {
      var original = button.getAttribute("data-label") || button.textContent;
      button.setAttribute("data-label", original);
      button.textContent = "Copied";
      window.setTimeout(function () { button.textContent = original; }, 1600);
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
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-copy");
      var node = id ? document.getElementById(id) : null;
      copyText(node ? node.textContent || "" : "", button);
    });
  });

  document.querySelectorAll("[data-copy-url]").forEach(function (button) {
    button.addEventListener("click", function () {
      var url = button.getAttribute("data-copy-url");
      if (!url) return;
      fetch(url).then(function (response) { return response.text(); }).then(function (text) {
        copyText(text, button);
      }).catch(function () {
        button.textContent = "Copy failed";
      });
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
