/* item.html?id=AF-001 */
(function () {
  var AF = window.AF, esc = AF.esc, q = new URLSearchParams(location.search), i = AF.find(q.get("id")), from = q.get("from") || "", main = document.getElementById("view");
  if (!i) { main.innerHTML = '<div class="about"><h1>We can’t find that page</h1><p>It may have been taken down. There’s only one of each.</p><p class="do" style="margin-top:20px"><a class="blob" href="all.html">See all pages</a></p></div>'; return; }
  var f = AF.frame(i), two = i.type === "diptych", ph = i.status === "placeholder", real = i.photos && i.photos.length, shot = 0;
  document.title = i.title + (i.status === "sold" ? " (sold)" : "") + " | A-Framed";
  var md = document.querySelector('meta[name="description"]'); if (md) md.content = i.title + ". Original " + i.decade + " surf magazine page in a black " + AF.size(i) + " frame.";

  /* The list you came from, so previous and next make sense */
  var list = from === "saved" ? AF.saved().map(AF.find).filter(Boolean) : from === "all" || !AF.inCat(from).length ? AF.items : AF.inCat(from);
  if (list.indexOf(i) < 0) { list = AF.items; from = "all"; }
  var at = list.indexOf(i), url = function (x) { return "item.html?id=" + encodeURIComponent(x.id) + "&from=" + (from || "all"); }, prev = list[(at - 1 + list.length) % list.length], next = list[(at + 1) % list.length];

  function picture() {
    if (real) return '<span class="big' + (shot ? "" : " wall") + '" style="--w:' + (two ? 1.62 : i.orientation === "landscape" ? 1.27 : .8) + '"><span class="pic"><img src="' + esc(i.photos[shot].src) + '" alt="' + esc(i.photos[shot].alt || i.title) + '"></span></span>';
    var a = AF.art.apply(null, i.drawing), one = '<span class="fr"><span class="pic">' + a + "</span></span>";
    return two ? '<span class="big duo" style="--w:1.58">' + one + one + "</span>" : '<span class="big" style="--w:.79">' + one + "</span>";
  }
  function stage() {
    document.getElementById("stage").innerHTML = '<span class="sh" style="display:grid;justify-items:center;width:100%">' + picture() + "</span>" +
      (real && i.photos.length > 1 ? '<div class="thumbs">' + i.photos.map(function (p, n) { return '<button type="button" data-shot="' + n + '" aria-pressed="' + (n === shot) + '" aria-label="Photo ' + (n + 1) + '"><img src="' + esc(p.src) + '" alt=""></button>'; }).join("") + "</div>" : "");
    ring();
  }
  function ring() { var b = document.querySelector("#stage .big"), r = b.parentElement.querySelector(".ring"), on = AF.saved().indexOf(i.id) >= 0; if (on && !r) { b.insertAdjacentHTML("afterend", AF.ring); } if (!on && r) r.remove(); }

  /* The buy button. It only turns on once the server says checkout is open and this page hasn't sold. */
  var asked = q.get("checkout"), ship = (window.AFRAMED_SHOP || {}).shipping;
  function buy() {
    var S = AF.shop || { state: "off" }, sold = i.status === "sold" || asked === "sold", b = "", w;
    if (ph) { b = '<button type="button" class="blob" disabled>Not for sale yet</button>'; w = "This is a drawing holding the spot for a real page. It can’t be bought."; }
    else if (sold) w = "There was only one of these, and it’s gone.";
    else if (S.state === "checking") { b = '<button type="button" class="blob" disabled>Checking it’s still here</button>'; w = "One second."; }
    else if (S.state === "on") { b = '<form method="POST" action="/api/buy" id="buyform"><input type="hidden" name="id" value="' + esc(i.id) + '"><button class="blob">Buy this page</button></form>'; w = asked === "error" ? "Checkout hiccuped and nothing was charged. Please try again." : "You’ll pay on Stripe’s secure checkout. There’s only one of these."; }
    else { b = '<button type="button" class="blob" disabled>Checkout opening soon</button>'; w = "This page is real, but checkout isn’t open yet, so nothing can be charged."; }
    document.getElementById("buy").innerHTML = b; document.getElementById("why").textContent = w;
    document.getElementById("price").textContent = sold ? "Sold" : AF.money(i.price);
    document.getElementById("ship").textContent = sold || ph || !ship ? "" : (ship[i.type] ? "+ " + AF.money(ship[i.type]) + " shipping. " : "Free shipping. ") + window.AFRAMED_SHOP.shipsTo + ".";
  }
  document.addEventListener("submit", function (e) { if (e.target.id === "buyform") { var b = e.target.querySelector("button"); setTimeout(function () { b.disabled = true; b.textContent = "Opening checkout"; }, 0); } });
  addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });
  var src = { printed: "The date is printed on the page or in the magazine.", confirmed: "We checked the date ourselves. It isn’t printed on the page.", estimate: "No date on the page. The decade is our best guess." }[i.yearSource] || "";
  var row = function (a, b) { return b ? "<dt>" + a + "</dt><dd>" + esc(b) + "</dd>" : ""; };

  main.innerHTML = '<div class="stage" id="stage"></div><div class="about" data-id="' + esc(i.id) + '"><h1>' + esc(i.title) + "</h1><p>" + esc(i.description) + '</p><p class="price" id="price"></p><p class="ship" id="ship"></p><dl class="spec">' +
    row("Frame", AF.size(i)) + row("Front", f.facing) + row("Condition", ph ? "Listed with the real page" : i.condition) + row("Year", AF.year(i)) + '</dl><div class="do"><span id="buy"></span>' + AF.saveButton(i) + '</div><p class="why" id="why" role="status"></p>' +
    '<details><summary>More info</summary><h2>The page</h2><ul>' + (i.magazine ? "<li>From " + esc(i.magazine) + " magazine</li>" : "") + "<li>The original page, cut from the magazine by hand. Not a reprint.</li>" + (real ? "<li>The first photo is your actual page, flattened and placed in a picture of the frame.</li>" : "") + (src ? "<li>" + src + "</li>" : "") + (i.back ? "<li>On the back: " + esc(i.back) + "</li>" : "") + "<li>Item number " + esc(i.id) + "</li></ul>" +
    (i.conditionNotes && i.conditionNotes.length ? "<h2>Condition</h2><ul>" + i.conditionNotes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "") +
    "<h2>The frame" + (two ? "s" : "") + "</h2><ul><li>Outside: " + esc(AF.size(i)) + ", " + f.deep + '" deep</li><li>Black edge: ' + f.border + '" wide</li><li>Opening: ' + (i.orientation === "landscape" ? f.openingLong + '" x ' + f.openingShort : f.openingShort + '" x ' + f.openingLong) + '", made for an ' + esc(f.fits) + "</li><li>" + esc(f.frameMaterial) + " frame</li><li>" + esc(f.facing) + "</li><li>" + esc(f.hanging) + "</li>" +
    (two ? "<li>The horizon lines up when you hang them level. The frame edges cover a thin strip where the two halves meet.</li>" : "") + "</ul></details>" +
    (list.length > 1 ? '<nav class="moves" aria-label="More pages"><a class="plain" id="prev" href="' + url(prev) + '">The one before</a><a class="plain" id="next" href="' + url(next) + '">The one after</a></nav>' : "") + "</div>";
  stage(); buy();
  document.addEventListener("aframed:shop", buy);
  document.addEventListener("aframed:saved", ring);
  document.getElementById("stage").addEventListener("click", function (e) {
    var t = e.target.closest("[data-shot]"); if (t) { shot = +t.dataset.shot; return stage(); }
    var b = e.target.closest(".big"); if (!b) return; var p = (e.target.closest(".pic") || b).getBoundingClientRect();
    b.style.setProperty("--ox", (e.clientX - p.left) / p.width * 100 + "%"); b.style.setProperty("--oy", (e.clientY - p.top) / p.height * 100 + "%"); b.classList.toggle("near");
  });
  addEventListener("keydown", function (e) { if (e.altKey || e.metaKey || e.ctrlKey || list.length < 2) return; if (e.key === "ArrowLeft") document.getElementById("prev").click(); if (e.key === "ArrowRight") document.getElementById("next").click(); });
})();
