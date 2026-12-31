/* Full-screen zoom. Drag to move around, pinch or scroll to zoom, tap to go in and out. */
(function () {
  var d, img, x = 0, y = 0, s = 1, W, H, pts = {}, moved, last, from;
  function clamp() { var mx = Math.max(0, (W * s - innerWidth) / 2 + 30), my = Math.max(0, (H * s - innerHeight) / 2 + 30); if (W * s <= innerWidth) mx = 0; if (H * s <= innerHeight) my = 0; x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); }
  function draw(ease) { clamp(); img.style.transition = ease && !matchMedia("(prefers-reduced-motion:reduce)").matches ? "transform .22s" : "none"; img.style.transform = "translate(-50%,-50%) translate(" + x + "px," + y + "px) scale(" + s + ")"; d.classList.toggle("in", s > 1.01); }
  /* Zoom while keeping the spot under the finger or mouse in place */
  function to(n, cx, cy, ease) { n = Math.max(1, Math.min(6, n)); var dx = cx - innerWidth / 2, dy = cy - innerHeight / 2; x = dx - (dx - x) * n / s; y = dy - (dy - y) * n / s; s = n; draw(ease); }
  function fit() { var r = (img.naturalWidth || 4) / (img.naturalHeight || 5); W = Math.min(innerWidth * .94, innerHeight * .9 * r); H = W / r; img.style.width = W + "px"; }
  function two() { var k = Object.keys(pts); return k.length > 1 ? [pts[k[0]], pts[k[1]]] : null; }
  function gap(p) { return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); }
  function make() {
    d = document.createElement("dialog"); d.className = "zoom"; d.setAttribute("aria-label", "Zoomed photo");
    d.innerHTML = '<img alt="" draggable="false"><p>Drag to look around</p><div class="zb"><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="x">Close</button></div>';
    document.body.append(d); img = d.querySelector("img");
    d.addEventListener("click", function (e) { var b = e.target.closest("[data-z]"); if (!b) return; if (b.dataset.z === "x") d.close(); else to(s * (b.dataset.z === "in" ? 1.6 : 1 / 1.6), innerWidth / 2, innerHeight / 2, 1); });
    d.addEventListener("close", function () { document.documentElement.style.overflow = ""; if (from.isConnected) from.focus({ preventScroll: true }); });
    d.addEventListener("pointerdown", function (e) { if (e.target.closest(".zb")) return; d.setPointerCapture(e.pointerId); pts[e.pointerId] = { x: e.clientX, y: e.clientY }; if (Object.keys(pts).length === 1) moved = 0; else moved = 99; });
    d.addEventListener("pointermove", function (e) {
      var p = pts[e.pointerId]; if (!p) return; var a = two(), g = a && gap(a), mx = a && (a[0].x + a[1].x) / 2, my = a && (a[0].y + a[1].y) / 2, dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (a) { var nx = (a[0].x + a[1].x) / 2, ny = (a[0].y + a[1].y) / 2; x += nx - mx; y += ny - my; to(s * gap(a) / (g || 1), nx, ny); } else { x += dx; y += dy; draw(); }
    });
    function up(e) { if (!pts[e.pointerId]) return; delete pts[e.pointerId]; if (e.type === "pointerup" && moved < 8 && !Object.keys(pts).length) { if (e.target !== img && !img.contains(document.elementFromPoint(e.clientX, e.clientY)) && s <= 1.01) return d.close(); s > 1.01 ? to(1, innerWidth / 2, innerHeight / 2, 1) : to(2.6, e.clientX, e.clientY, 1); } }
    d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
    d.addEventListener("wheel", function (e) { e.preventDefault(); to(s * Math.exp(-e.deltaY * .0022), e.clientX, e.clientY); }, { passive: false });
    d.addEventListener("keydown", function (e) { var m = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key]; if (m) { e.preventDefault(); x += m[0]; y += m[1]; draw(1); } if (e.key === "+" || e.key === "=") to(s * 1.6, innerWidth / 2, innerHeight / 2, 1); if (e.key === "-") to(s / 1.6, innerWidth / 2, innerHeight / 2, 1); });
    addEventListener("resize", function () { if (d.open) { fit(); draw(); } });
  }
  window.AF.zoom = function (photo, link, e) {
    if (!d) make(); from = link; pts = {}; var r = link.getBoundingClientRect(), fx = e.clientX ? (e.clientX - r.left) / r.width - .5 : 0, fy = e.clientX ? (e.clientY - r.top) / r.height - .5 : 0;
    function go() { fit(); s = 2.2; x = -fx * W * s; y = -fy * H * s; draw(); }
    img.onload = go; img.src = photo.src; img.alt = photo.alt || ""; document.documentElement.style.overflow = "hidden"; d.showModal(); if (img.complete) go();
  };
})();
