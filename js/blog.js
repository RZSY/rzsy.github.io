"use strict";
// Reading options. The visitor's choices are remembered in their browser.
(function () {
  var body = document.body;
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem("blog-reading")) || {}; } catch (e) { saved = {}; }

  var dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var state = {
    mode: saved.mode || (dark ? "dark" : "light"),
    background: saved.background || "hour",
    font: saved.font || "serif",
    size: saved.size || 20
  };

  function apply() {
    body.setAttribute("data-mode", state.mode);
    body.setAttribute("data-background", state.background);
    body.setAttribute("data-font", state.font);
    body.style.setProperty("--read-size", state.size + "px");
    var mode = document.getElementById("mode");
    if (mode) {
      document.getElementById("background").value = state.background;
      document.getElementById("font").value = state.font;
    }
    try { localStorage.setItem("blog-reading", JSON.stringify(state)); } catch (e) { /* storage blocked */ }
  }

  function on(id, event, action) {
    var el = document.getElementById(id);
    if (el) { el.addEventListener(event, function () { action(el); apply(); }); }
  }
  on("mode", "click", function () { state.mode = state.mode === "dark" ? "light" : "dark"; });
  on("background", "change", function (el) { state.background = el.value; });
  on("font", "change", function (el) { state.font = el.value; });
  on("smaller", "click", function () { state.size = Math.max(16, state.size - 2); });
  on("bigger", "click", function () { state.size = Math.min(30, state.size + 2); });
  apply();
}());
