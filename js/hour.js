"use strict";
// Sets the hourly colours on inner pages, and the clock hands if the page has them.
(function () {
  function update() {
    var now = new Date();
    document.documentElement.setAttribute("data-hour", now.getHours());
    var h = document.getElementById("hour-hand");
    var m = document.getElementById("minute-hand");
    if (h && m) {
      h.setAttribute("transform", "rotate(" + (now.getHours() % 12 + now.getMinutes() / 60) * 30 + " 1010 330)");
      m.setAttribute("transform", "rotate(" + now.getMinutes() * 6 + " 1010 330)");
    }
  }
  update();
  document.addEventListener("DOMContentLoaded", update);
  setInterval(update, 10000);
}());
