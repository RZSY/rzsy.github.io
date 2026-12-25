"use strict";
// Builds the contents list from the h2 headings of a wiki page.
(function () {
  var list = document.querySelector(".contents ol");
  if (!list) { return; }
  Array.prototype.slice.call(document.querySelectorAll(".wiki h2")).forEach(function (heading, i) {
    heading.id = heading.id || "section-" + (i + 1);
    var item = document.createElementNS("http://www.w3.org/1999/xhtml", "li");
    var link = document.createElementNS("http://www.w3.org/1999/xhtml", "a");
    link.setAttribute("href", "#" + heading.id);
    link.textContent = heading.textContent;
    item.appendChild(link);
    list.appendChild(item);
  });
}());
