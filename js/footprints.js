/* Footprints that wander from one page to the next. Decoration only: delete this script line from a page to turn them off. */
(function () {
  var svg = document.querySelector(".feet"), first = document.querySelector(".first"); if (!svg || !first) return;
  var FOOT = '<path d="M0 -13C6 -13 8 -6 6 1C5 7 7 13 1 15C-5 16 -6 9 -5 3C-7 -5 -6 -13 0 -13Z"/><circle cx="-6" cy="-17" r="2.6"/><circle cx="-1" cy="-19" r="2.3"/><circle cx="3.6" cy="-18" r="2"/><circle cx="7.4" cy="-15" r="1.7"/>';
  function walk() {
    var o = document.body.getBoundingClientRect(), pts = [[o.width * .1, first.getBoundingClientRect().bottom - o.top + 34]], h = "", left = 26, side = 1;
    document.querySelectorAll("#items .lk").forEach(function (e) { var r = e.getBoundingClientRect(); pts.push([r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]); });
    var end = document.querySelector(".onto").getBoundingClientRect(); pts.push([o.width - 90, end.bottom - o.top - 60]);
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)], l = b;
      for (var s = 1; s <= 120; s++) {
        var t = s / 120, m = [0, 1].map(function (k) { return .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); }), g = Math.hypot(m[0] - l[0], m[1] - l[1]);
        left -= g;
        if (left < 0 && g > 0) {
          var an = Math.atan2(m[1] - l[1], m[0] - l[0]), x = m[0] - Math.sin(an) * 13 * side, y = m[1] + Math.cos(an) * 13 * side;
          h += '<g data-y="' + (y | 0) + '"><g style="opacity:1" fill="currentColor" transform="translate(' + (x | 0) + " " + (y | 0) + ")rotate(" + (an * 57.3 + 90 | 0) + ")scale(" + side * 1.15 + ' 1.15)">' + FOOT + "</g></g>"; left = 44; side = -side;
        }
        l = m;
      }
    }
    svg.setAttribute("viewBox", "0 0 " + (o.width | 0) + " " + (o.height | 0)); svg.innerHTML = h; step();
  }
  function step() { var y = scrollY + innerHeight * .86; svg.querySelectorAll(":scope>g").forEach(function (g) { g.classList.toggle("on", +g.dataset.y < y); }); }
  var t; addEventListener("scroll", step, { passive: true }); addEventListener("resize", function () { clearTimeout(t); t = setTimeout(walk, 200); });
  addEventListener("load", walk); if (document.fonts) document.fonts.ready.then(walk);
})();
