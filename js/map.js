"use strict";
// Draws the branching map from the lists written in the page.
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var all = function (sel, root) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
  function make(name, attrs, parent) {
    var el = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    if (parent) { parent.appendChild(el); }
    return el;
  }

  all("[data-map]", document).forEach(function (map) {
    var lines = {};
    all(".map-lines li", map).forEach(function (li, row) {
      lines[li.getAttribute("data-line")] = { row: row, colour: li.getAttribute("data-colour"), name: li.textContent };
    });
    var points = all(".map-points > li", map).map(function (li) {
      return { li: li, id: li.id, line: li.getAttribute("data-line"), title: li.querySelector("h3").textContent,
               after: (li.getAttribute("data-after") || "").split(" ").filter(Boolean), before: [] };
    });
    var byId = {};
    points.forEach(function (p) { byId[p.id] = p; });
    points.forEach(function (p) {
      p.after = p.after.filter(function (id) { return byId[id]; });
      p.after.forEach(function (id) { byId[id].before.push(p.id); });
    });

    // Column = one step after the furthest point it follows.
    function column(p, seen) {
      if (p.col !== undefined) { return p.col; }
      if (seen.indexOf(p) !== -1) { return 0; }          // ignore accidental loops
      var c = 0;
      p.after.forEach(function (id) { c = Math.max(c, column(byId[id], seen.concat(p)) + 1); });
      p.col = c;
      return c;
    }
    var used = {};
    var rows = Object.keys(lines).length;
    var width = 0;
    points.forEach(function (p) {
      var col = column(p, []);
      var row = lines[p.line] ? lines[p.line].row : 0;
      while (used[col + "," + row]) { row += 1; }        // never stack two points
      used[col + "," + row] = true;
      rows = Math.max(rows, row + 1);
      p.x = 110 + col * 200;
      p.y = 60 + row * 120;
      width = Math.max(width, p.x + 110);
    });
    var height = 60 + rows * 120 - 20;

    var view = map.querySelector(".map-view");
    var detail = map.querySelector(".map-detail");
    var svg = make("svg", { viewBox: "0 0 " + width + " " + height });
    var zoom = 1;
    function size() { svg.setAttribute("width", width * zoom); svg.setAttribute("height", height * zoom); }

    function colourOf(p) { return lines[p.line] ? lines[p.line].colour : "#fff"; }
    points.forEach(function (p) {
      p.after.forEach(function (id) {
        var a = byId[id];
        // A fork takes the new line's colour; a merge keeps the colour it came from.
        var branch = a.before.length > 1 ? p : a;
        var bend = a.y === p.y ? "L" + p.x + " " + p.y
          : "C" + (a.x + 100) + " " + a.y + " " + (p.x - 100) + " " + p.y + " " + p.x + " " + p.y;
        make("path", { d: "M" + a.x + " " + a.y + bend, "class": "edge", stroke: colourOf(branch), "data-line": branch.line }, svg);
      });
    });

    function select(p, focus) {
      points.forEach(function (q) { q.node.classList.toggle("is-active", q === p); });
      while (detail.firstChild) { detail.removeChild(detail.firstChild); }
      all(":scope > *", p.li).forEach(function (child) { detail.appendChild(child.cloneNode(true)); });
      var steps = document.createElementNS("http://www.w3.org/1999/xhtml", "div");
      steps.setAttribute("class", "steps");
      p.after.concat(p.before).forEach(function (id) {
        var button = document.createElementNS("http://www.w3.org/1999/xhtml", "button");
        button.setAttribute("type", "button");
        button.textContent = (p.after.indexOf(id) !== -1 ? "\u2190 " : "") + byId[id].title + (p.before.indexOf(id) !== -1 ? " \u2192" : "");
        button.addEventListener("click", function () { select(byId[id], true); });
        steps.appendChild(button);
      });
      detail.appendChild(steps);
      detail.hidden = false;
      if (focus) {
        view.scrollLeft = p.x * zoom - view.clientWidth / 2;
        view.scrollTop = p.y * zoom - view.clientHeight / 2;
      }
    }

    points.forEach(function (p) {
      var g = make("g", { "class": "node", tabindex: "0", role: "button", "data-line": p.line }, svg);
      make("circle", { cx: p.x, cy: p.y, r: 20, stroke: colourOf(p) }, g);
      make("text", { x: p.x, y: p.y + 48 }, g).textContent = p.title;
      g.addEventListener("click", function () { select(p, false); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(p, false); }
      });
      p.node = g;
    });

    // Legend: press a line name to highlight it
    var legend = map.querySelector(".legend");
    var shown = null;
    Object.keys(lines).forEach(function (key) {
      var button = document.createElementNS("http://www.w3.org/1999/xhtml", "button");
      button.setAttribute("type", "button");
      button.textContent = lines[key].name;
      button.style.borderColor = lines[key].colour;
      button.addEventListener("click", function () {
        shown = shown === key ? null : key;
        all("[data-line]", svg).forEach(function (el) {
          el.classList.toggle("is-faded", shown !== null && el.getAttribute("data-line") !== shown);
        });
      });
      legend.appendChild(button);
    });

    all("[data-zoom]", map).forEach(function (button) {
      button.addEventListener("click", function () {
        zoom = Math.min(2, Math.max(0.4, zoom * (button.getAttribute("data-zoom") === "in" ? 1.25 : 0.8)));
        size();
      });
    });

    // Drag with a mouse (touch screens already scroll by themselves)
    var drag = null;
    view.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && !e.target.closest(".node")) {
        drag = { x: e.clientX + view.scrollLeft, y: e.clientY + view.scrollTop };
      }
    });
    window.addEventListener("pointermove", function (e) {
      if (drag) { view.scrollLeft = drag.x - e.clientX; view.scrollTop = drag.y - e.clientY; }
    });
    window.addEventListener("pointerup", function () { drag = null; });

    view.appendChild(svg);
    size();
    view.hidden = false;
    map.querySelector(".map-tools").hidden = false;
    map.classList.add("is-drawn");
    if (points.length) { select(points[0], false); }
  });
}());
