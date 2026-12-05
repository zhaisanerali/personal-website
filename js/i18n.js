(function () {
  "use strict";

  var SUPPORTED = ["en", "ru", "kk"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "portfolio-lang";

  function getLangFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var lang = params.get("lang");
    return SUPPORTED.indexOf(lang) !== -1 ? lang : null;
  }

  function getStoredLang() {
    try {
      var lang = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(lang) !== -1 ? lang : null;
    } catch (err) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* storage unavailable: preference is kept in the URL only */
    }
  }

  function detectLang() {
    return getLangFromUrl() || getStoredLang() || DEFAULT_LANG;
  }

  function applyTranslations(lang, dict) {
    document.documentElement.setAttribute("lang", lang);

    var titleEl = document.querySelector("title[data-i18n]");
    if (titleEl && dict[titleEl.getAttribute("data-i18n")]) {
      document.title = dict[titleEl.getAttribute("data-i18n")];
    }

    var desc = document.querySelector("meta[data-i18n-meta]");
    if (desc && dict[desc.getAttribute("data-i18n-meta")]) {
      desc.setAttribute("content", dict[desc.getAttribute("data-i18n-meta")]);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) {
        nodes[i].textContent = dict[key];
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var ariaKey = ariaNodes[j].getAttribute("data-i18n-aria");
      if (dict[ariaKey]) {
        ariaNodes[j].setAttribute("aria-label", dict[ariaKey]);
      }
    }
  }

  function updatePressedState(lang) {
    var buttons = document.querySelectorAll(".lang-switch button[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-lang") === lang ? "true" : "false");
    }
  }

  function updateUrl(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url);
    } catch (err) {
      /* older browsers: leave URL as is */
    }
  }

  function setLang(lang, updateUrlFlag) {
    if (SUPPORTED.indexOf(lang) === -1) {
      lang = DEFAULT_LANG;
    }

    var xhr = new XMLHttpRequest();
    xhr.open("GET", "locales/" + lang + ".json", true);
    xhr.responseType = "json";
    xhr.onload = function () {
      var dict = xhr.response;
      if (!dict || typeof dict !== "object") {
        return;
      }
      applyTranslations(lang, dict);
      storeLang(lang);
      updatePressedState(lang);
      if (updateUrlFlag) {
        updateUrl(lang);
      }
    };
    xhr.onerror = function () {
      /* keep existing page text if the locale file cannot be loaded */
    };
    xhr.send();
  }

  function init() {
    var initial = detectLang();
    setLang(initial, false);

    var buttons = document.querySelectorAll(".lang-switch button[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        setLang(event.currentTarget.getAttribute("data-lang"), true);
      });
    }
  }

  window.PortfolioI18n = { init: init, setLang: setLang };
})();
