// ---- Micrographics live readouts: CRT timecode + poster scroll coordinate ----
(function initMicrocvReadouts() {
  var pad = function (n, width) {
    return String(n).padStart(width || 2, "0");
  };

  var tc = document.querySelector("[data-cv-timecode]");
  if (tc) {
    var frame = 0;
    var tick = function () {
      var d = new Date();
      frame = (frame + 1) % 25;
      tc.textContent =
        d.getUTCFullYear() +
        "-" +
        pad(d.getUTCMonth() + 1) +
        "-" +
        pad(d.getUTCDate()) +
        " " +
        pad(d.getUTCHours()) +
        ":" +
        pad(d.getUTCMinutes()) +
        ":" +
        pad(d.getUTCSeconds()) +
        ":" +
        pad(frame);
    };
    tick();
    setInterval(tick, 66);
  }

  var coords = document.querySelector("[data-cv-coords]");
  if (coords) {
    var update = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? Math.round((h.scrollTop / max) * 100) : 0;
      p = Math.max(0, Math.min(100, p));
      coords.textContent = "SCROLL " + pad(p, 3) + " / 100";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
})();
