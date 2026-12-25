"use strict";
// Search box and shelf buttons for the lore library.
(function () {
  var search = document.getElementById("lore-search");
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-kind]"));
  var books = Array.prototype.slice.call(document.querySelectorAll(".book"));
  var kind = "";

  function apply() {
    var words = search.value.trim().toLowerCase();
    var count = 0;
    books.forEach(function (book) {
      var shelf = book.querySelector('[data-slot="kind_of"]').textContent;
      var show = (!kind || shelf === kind) && book.textContent.toLowerCase().indexOf(words) !== -1;
      book.hidden = !show;
      if (show) { count += 1; }
    });
    document.getElementById("lore-empty").hidden = count > 0;
  }
  search.addEventListener("input", apply);
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      kind = button.getAttribute("data-kind");
      buttons.forEach(function (b) { b.classList.toggle("is-active", b === button); });
      apply();
    });
  });
}());
