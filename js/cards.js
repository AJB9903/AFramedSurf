/* Turns entries in data/items.js into cards. Used by the category pages, All pages, Saved and the item page. */
(function () {
  var AF = window.AF = window.AF || {}, ITEMS = window.AFRAMED_ITEMS || [], FRAMES = window.AFRAMED_FRAMES || {};
  var esc = AF.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt() + ";"; }); };
  AF.CATS = [
    { id: "diptychs", name: "Centerfold diptychs", ink: "#12395c" }, { id: "covers", name: "Covers", ink: "#a3271c" },
    { id: "shortboards", name: "Shortboards", ink: "#17396b" }, { id: "longboards", name: "Longboards", ink: "#8a3b12" },
    { id: "black-and-white", name: "Black and white", ink: "#111" }, { id: "articles", name: "Articles", ink: "#6a2a5c" }, { id: "ads", name: "Vintage ads", ink: "#4b1d86" }
  ];
  /* Everything visitors may see. For sale first, then drawings, then sold. */
  var RANK = { available: 0, placeholder: 1, sold: 2 };
  AF.items = ITEMS.filter(function (i) { return i.status in RANK; }).sort(function (a, b) { return !!a.test - !!b.test || RANK[a.status] - RANK[b.status]; });
  AF.find = function (id) { return AF.items.filter(function (i) { return i.id === id; })[0]; };
  AF.inCat = function (c) { return AF.items.filter(function (i) { return i.categories.indexOf(c) >= 0; }).sort(function (a, b) { return RANK[a.status] - RANK[b.status] || (b.categories[0] === c) - (a.categories[0] === c); }); };
  AF.stacks = AF.CATS.filter(function (c) { return AF.inCat(c.id).length; });
  AF.frame = function (i) { return FRAMES[i.frame] || {}; };
  /* Published, every item has its own ready-made page. Opened from a folder on your computer, item.html stands in. */
  AF.url = function (i, from) { return /^http/.test(location.protocol) ? i.id + ".html" + (from ? "?from=" + from : "") : "item.html?id=" + i.id + (from ? "&from=" + from : ""); };
  AF.money = function (n) { return "$" + (n % 1 ? n.toFixed(2) : n); };
  AF.wide = function (i) { return i.type === "diptych" || i.orientation === "landscape"; };
  AF.size = function (i) {
    var f = AF.frame(i), s = i.orientation === "landscape" ? f.long + '" x ' + f.short + '"' : f.short + '" x ' + f.long + '"';
    return i.type === "diptych" ? "Two frames, each " + s : s;
  };
  AF.year = function (i) { return i.year ? String(i.year) : i.decade; };
  AF.ring = '<svg class="ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M58 3C22 -2 1 20 2 52C3 86 26 99 54 98C86 97 99 76 98 46C97 14 74 -1 40 4C30 6 22 10 16 16"/></svg>';

  /* Real photos are shown clean. Only drawings get torn edges, so nobody thinks a real page is ripped. */
  AF.sheet = function (i, now) {
    if (i.photos && i.photos.length) return '<span class="real"><img src="' + esc(i.photos[0].src) + '" alt="" loading="' + (now ? "eager" : "lazy") + '" decoding="async" style="aspect-ratio:auto ' + (i.type === "diptych" ? 1.6 : i.orientation === "landscape" ? 1.264 : .791) + '"></span>';
    var n = ITEMS.indexOf(i) + 1, a = AF.art.apply(null, i.drawing);
    function t(k) { return '<span class="tear" style="clip-path:' + AF.tear(n * 3 + k) + ";--p:" + n * 137 % 900 + "px " + n * 211 % 900 + 'px">' + a + "</span>"; }
    return i.type === "diptych" ? '<span class="two">' + t(0) + t(1) + "</span>" : t(0);
  };
  AF.saveButton = function (i) {
    var on = AF.saved().indexOf(i.id) >= 0;
    return '<button type="button" class="save" data-save="' + esc(i.id) + '" aria-pressed="' + on + '" aria-label="Circle for later: ' + esc(i.title) + '">' + AF.ring.replace(' class="ring"', "").replace(' preserveAspectRatio="none"', "") + "<span>" + (on ? "Circled" : "Circle for later") + "</span></button>";
  };
  /* Sold: no more circling a page nobody can buy. Point them at the request form instead. */
  AF.similar = function (i) { return "request.html?like=" + encodeURIComponent(i.id); };
  AF.soldLine = function (i) { return i.test ? '<p class="gone"><b>Sold</b></p>' : '<p class="gone"><b>Sold · 1 of 1</b> <a href="' + AF.similar(i) + '" aria-label="Missed it? Request something similar to ' + esc(i.title) + '">Missed it? Request similar</a></p>'; };
  AF.card = function (i, style, from) {
    var url = AF.url(i, from), ph = i.status === "placeholder";
    return '<article class="pc ' + (i.type === "diptych" ? "pair " : i.orientation === "landscape" ? "land " : "") + i.status + (i.photos && i.photos.length ? " hung" : "") + '" data-id="' + esc(i.id) + '" style="' + (style || "") + '">' +
      '<a class="lk" href="' + url + '" aria-label="' + esc(i.title) + (i.status === "sold" ? ", sold" : "") + '"><span class="sh">' + AF.sheet(i) + (i.status !== "sold" && AF.saved().indexOf(i.id) >= 0 ? AF.ring : "") + (i.status === "sold" ? '<span class="stamp">Sold</span>' : "") + "</span></a>" +
      '<div class="tag"><a href="' + url + '">' + esc(i.title) + "</a>" + (i.status === "sold" ? "" : "<b>" + AF.money(i.price) + "</b>") + "</div>" +
      (ph ? '<p class="quick">Drawing holding the spot, not for sale</p>' : "") + (i.status === "sold" ? AF.soldLine(i) + (from === "saved" ? '<button type="button" class="save" data-save="' + esc(i.id) + '"><span>Remove from Saved</span></button>' : "") : AF.saveButton(i)) + "</article>";
  };
  /* One listener handles every Circle for later button */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-save]"); if (!b) return;
    var id = b.dataset.save, on = AF.toggleSave(id);
    if (on === null) { b.querySelector("span").textContent = "Your browser is blocking saves"; return; }
    b.setAttribute("aria-pressed", on); b.querySelector("span").textContent = on ? "Circled" : "Circle for later";
    document.querySelectorAll('[data-id="' + id + '"] .sh').forEach(function (s) { var r = s.querySelector(".ring"); if (on && !r) s.insertAdjacentHTML("beforeend", AF.ring); if (!on && r) r.remove(); });
    document.dispatchEvent(new CustomEvent("aframed:saved", { detail: { id: id, on: on } }));
  });
})();
