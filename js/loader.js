"use strict";
// Shows the loading screen until the page is ready. Include it in <head>.
(function () {
  var root = document.documentElement;
  if (window.self !== window.top) { return; }   // never inside preview frames
  root.classList.add("loading");
  var start = Date.now();
  var finished = false;

  function done() {
    if (finished) { return; }
    finished = true;
    setTimeout(function () { root.classList.remove("loading"); }, Math.max(0, 400 - (Date.now() - start)));
  }
  // Wait for the fonts and the visible pictures, but not for slideshow previews.
  document.addEventListener("DOMContentLoaded", function () {
    var waits = Array.prototype.slice.call(document.images).map(function (img) {
      return img.complete ? null : new Promise(function (ok) { img.onload = img.onerror = ok; });
    });
    if (document.fonts) { waits.push(document.fonts.ready); }
    Promise.all(waits).then(done, done);
  });
  setTimeout(done, 5000);                        // never get stuck
  window.addEventListener("pageshow", function (e) { if (e.persisted) { root.classList.remove("loading"); } });
}());
