"use strict";
// Logic only: all visible words are in the .xhtml files, all colours in colours.css.
(function () {
  var byId = function (id) { return document.getElementById(id); };
  var pad = function (n) { return String(n).padStart(2, "0"); };
  var preview = null;

  document.documentElement.classList.add("js");

  function setText(id, text) {
    var el = byId(id);
    if (el) { el.textContent = text; }
  }

  // Copies the words for item number "index" out of a list written in the page
  function pickWord(listId, index) {
    var list = byId(listId);
    return list ? list.children[index].textContent : "";
  }

  function turnHand(id, degrees) {
    var el = byId(id);
    if (el) { el.setAttribute("transform", "rotate(" + degrees + " 1010 330)"); }
  }

  function tick() {
    var now = new Date();
    var hour = preview === null ? now.getHours() : preview;
    var minute = preview === null ? now.getMinutes() : 0;

    document.documentElement.setAttribute("data-hour", hour);
    setText("weekday", pickWord("weekday-names", now.getDay()));
    setText("date", now.getDate());
    setText("time", pad(hour) + ":" + pad(minute));
    setText("period", pickWord("period-names", hour));
    turnHand("hour-hand", (hour % 12 + minute / 60) * 30);
    turnHand("minute-hand", minute * 6);

    if (byId("hour")) {
      byId("hour").value = hour;
      setText("shown", pad(hour) + ":00");
      byId("shown").hidden = preview === null;
      byId("live").hidden = preview === null;
    }
  }

  // Hovering or tabbing to a link shows its card. Clicking follows the link.
  var links = Array.prototype.slice.call(document.querySelectorAll(".menu a"));
  links.forEach(function (link) {
    function show() {
      links.forEach(function (other) {
        var active = other === link;
        other.classList.toggle("is-active", active);
        var card = byId(other.getAttribute("aria-describedby"));
        if (card) { card.classList.toggle("is-active", active); }
      });
    }
    link.addEventListener("mouseenter", show);
    link.addEventListener("focus", show);
  });

  if (byId("hour")) {
    byId("hour").addEventListener("input", function (e) { preview = Number(e.target.value); tick(); });
    byId("live").addEventListener("click", function () { preview = null; tick(); });
  }
  document.addEventListener("visibilitychange", tick);
  tick();
  setInterval(tick, 1000);
}());
