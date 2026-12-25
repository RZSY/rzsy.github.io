"use strict";
// Makes previews copy their words and pictures from the page they link to.
// A linked page marks what to share with data-preview="title", "summary", "date" or "photo".
// (A hidden frame is used so this also works when you just double-click the files.)
(function () {
  function all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }
  function textOf(name) {
    var el = document.querySelector('[data-preview="' + name + '"]');
    return el ? el.textContent.trim() : "";
  }

  // How many previews deep this page is (0 = the visitor is looking at it).
  var depth = 0;
  for (var w = window; w !== w.parent; w = w.parent) { depth += 1; }

  var links = depth < 4 ? all("a[data-from-page]") : [];
  var waiting = [];
  var sent = false;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Send this page's details to the page that is previewing it. Its pictures are
  // its own, plus pictures taken in turn from each page it links to.
  function report() {
    if (sent || depth === 0) { return; }
    sent = true;
    var lists = [all('img[data-preview="photo"]').map(function (img) { return img.src; })];
    links.forEach(function (link) { lists.push(link.photos || []); });
    var photos = [];
    for (var i = 0; i < 100 && photos.length < 8; i += 1) {
      lists.forEach(function (list) {
        if (list[i] && photos.length < 8) { photos.push(list[i]); }
      });
    }
    // A page with a data-latest-list also passes on its first (newest) entry.
    var newest = document.querySelector("[data-latest-list] a[data-from-page]");
    window.parent.postMessage({
      kind: "preview",
      latest: newest && newest.details ? newest.details : null,
      status: textOf("status"),
      kind_of: textOf("kind"),
      title: textOf("title"),
      summary: textOf("summary"),
      date: textOf("date"),
      photos: photos
    }, "*");
  }

  function slideshow(box, photos) {
    var images = photos.map(function (src, i) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = "";
      if (i === 0) { img.className = "on"; }
      box.appendChild(img);
      return img;
    });
    var current = 0;
    if (images.length > 1 && !still) {
      setInterval(function () {
        images[current].className = "";
        current = (current + 1) % images.length;
        images[current].className = "on";
      }, 3500);
    }
  }

  window.addEventListener("message", function (event) {
    waiting.forEach(function (item) {
      if (event.source !== item.frame.contentWindow || !event.data || event.data.kind !== "preview") { return; }
      var data = event.data;
      item.link.details = {
        href: item.link.href, title: data.title, summary: data.summary,
        date: data.date, photos: data.photos
      };
      if (item.link.hasAttribute("data-latest")) {
        data = data.latest;
        if (data) { item.link.href = data.href; }
      }
      if (data) {
        ["title", "summary", "date", "status", "kind_of"].forEach(function (name) {
          var slot = item.link.querySelector('[data-slot="' + name + '"]');
          if (slot && data[name]) { slot.textContent = data[name]; }
        });
        var cover = item.link.querySelector('img[data-slot="cover"]');
        if (cover && data.photos && data.photos[0]) { cover.src = data.photos[0]; }
      }
      var box = item.link.querySelector(".slides");
      if (box) { slideshow(box, event.data.photos); }
      item.frame.parentNode.removeChild(item.frame);
      item.link.photos = event.data.photos;
      item.done = true;
    });
    waiting = waiting.filter(function (item) { return !item.done; });
    if (waiting.length === 0) { report(); }
  });

  links.forEach(function (link) {
    var frame = document.createElement("iframe");
    frame.className = "preview-loader";
    frame.setAttribute("aria-hidden", "true");
    frame.setAttribute("tabindex", "-1");
    frame.src = link.getAttribute("href");
    waiting.push({ link: link, frame: frame });
    document.body.appendChild(frame);
  });

  if (links.length === 0) {
    report();
  } else {
    // Don't wait forever if one of the links is broken.
    setTimeout(report, 8000 - depth * 1800);
  }
}());
