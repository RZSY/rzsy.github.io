"use strict";
// Video player. Everything it needs is written in the page: see videos/video-template.xhtml
(function () {
  function time(seconds) {
    var s = Math.floor(seconds || 0);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function setup(player) {
    // The video element is created here, so no page needs a video tag.
    var video = document.createElementNS("http://www.w3.org/1999/xhtml", "video");
    video.setAttribute("playsinline", "playsinline");
    video.setAttribute("preload", "metadata");
    player.querySelector(".screen").insertBefore(video, player.querySelector(".big-play"));
    var bar = player.querySelector(".bar");
    var seek = player.querySelector(".seek");
    var volume = player.querySelector(".volume");
    var error = player.querySelector(".player-error");
    var links = Array.prototype.slice.call(player.querySelectorAll(".playlist a"));
    var current = 0;

    function play() {
      var promise = video.play();
      if (promise) { promise.catch(function () { /* the visitor can press Play again */ }); }
    }
    function toggle() { if (video.paused) { play(); } else { video.pause(); } }

    function choose(index, start) {
      current = index;
      links.forEach(function (a, i) { a.classList.toggle("is-active", i === index); });
      error.hidden = true;
      player.classList.remove("started", "playing");
      video.poster = links[index].getAttribute("data-poster") || "";
      video.src = links[index].getAttribute("href");
      player.querySelector("[data-now]").textContent = links[index].textContent;
      video.load();
      seek.value = 0;
      if (start) { play(); }
    }

    function fullScreen() {
      if (document.fullscreenElement) { document.exitFullscreen(); }
      else if (player.requestFullscreen) { player.requestFullscreen(); }
      else if (video.webkitEnterFullscreen) { video.webkitEnterFullscreen(); }  // iPhone
    }

    var actions = {
      play: toggle,
      stop: function () { video.pause(); video.currentTime = 0; player.classList.remove("started"); video.load(); },
      mute: function () { video.muted = !video.muted; },
      full: fullScreen
    };
    Array.prototype.slice.call(player.querySelectorAll("[data-action]")).forEach(function (button) {
      button.addEventListener("click", actions[button.getAttribute("data-action")]);
    });
    video.addEventListener("click", toggle);

    video.addEventListener("play", function () { player.classList.add("playing", "started"); });
    video.addEventListener("pause", function () { player.classList.remove("playing"); });
    video.addEventListener("volumechange", function () {
      player.classList.toggle("muted", video.muted || video.volume === 0);
    });
    video.addEventListener("timeupdate", function () {
      player.querySelector('[data-time="now"]').textContent = time(video.currentTime);
      if (video.duration) { seek.value = video.currentTime / video.duration * 1000; }
    });
    video.addEventListener("loadedmetadata", function () {
      player.querySelector('[data-time="all"]').textContent = time(video.duration);
    });
    video.addEventListener("error", function () { error.hidden = false; });
    video.addEventListener("ended", function () {
      if (current + 1 < links.length) { choose(current + 1, true); }
    });

    seek.addEventListener("input", function () {
      if (video.duration) { video.currentTime = seek.value / 1000 * video.duration; }
    });
    volume.addEventListener("input", function () { video.volume = volume.value; video.muted = false; });
    player.querySelector(".speed").addEventListener("change", function (e) {
      video.playbackRate = video.defaultPlaybackRate = Number(e.target.value);
    });

    links.forEach(function (link, i) {
      link.addEventListener("click", function (e) { e.preventDefault(); choose(i, true); });
    });

    // Keyboard: space or K play, arrows skip 5 seconds, M mute, F full screen
    player.addEventListener("keydown", function (e) {
      if (/INPUT|SELECT|BUTTON|A/.test(e.target.nodeName) || e.ctrlKey || e.metaKey) { return; }
      var key = e.key.toLowerCase();
      if (key === " " || key === "k") { toggle(); }
      else if (key === "arrowright") { video.currentTime += 5; }
      else if (key === "arrowleft") { video.currentTime -= 5; }
      else if (key === "m") { actions.mute(); }
      else if (key === "f") { fullScreen(); }
      else { return; }
      e.preventDefault();
    });

    bar.hidden = false;
    if (links.length) { choose(0, false); }
  }

  Array.prototype.slice.call(document.querySelectorAll("[data-player]")).forEach(setup);
}());
