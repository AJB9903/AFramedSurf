/* Makes an item page live: buy button, photos, red circle, previous and next */
(function () {
  var AF = window.AF, q = new URLSearchParams(location.search), main = document.getElementById("view"), ready = main.dataset.item, from = q.get("from") || "", i = AF.find(ready || (q.get("id") || "").trim().toUpperCase());
  if (!i) {
    document.title = "Page not found | A-Framed";
    main.innerHTML = '<div class="about"><h1>We can’t find that page</h1><p>The link may be old, or the page may have been taken down.</p><p style="margin-top:20px"><a class="blob" href="all.html">See all pages</a></p></div>'; return;
  }
  if (!ready) { main.innerHTML = AF.itemHTML(i); document.title = i.title + " | A-Framed"; }
  var $ = function (x) { return document.getElementById(x); }, shot = 0;

  /* Previous and next follow the stack you came from */
  var list = from === "saved" ? AF.saved().map(AF.find).filter(Boolean) : AF.inCat(from); if (list.indexOf(i) < 0) { list = AF.items; from = "all"; }
  list = list.filter(function (x) { return !x.test || x === i; });
  var at = list.indexOf(i), n = list.length; $("near").innerHTML = AF.near(list[(at - 1 + n) % n], list[(at + 1) % n], from);

  function buy() {
    var S = AF.shop || { state: "off" }, asked = q.get("checkout"), sold = i.status === "sold" || asked === "sold", off = !sold && (S.state === "off" || (S.state === "checking" && asked === "off"));
    $("price").textContent = sold ? "Sold" : AF.money(i.price); $("ship").textContent = sold ? "" : AF.shipLine(i);
    document.querySelector(".about").classList.toggle("out", sold); var s = document.querySelector(".about .save"); if (s && sold) s.remove(); if (sold) ring(); $("buy").innerHTML = sold ? (i.test ? "" : AF.similarButton(i)) : off ? '<button type="button" class="blob" disabled>Checkout opening soon</button>' : AF.buyForm(i);
    $("why").textContent = sold && i.test ? "The test worked." : sold ? "You missed this one. There was only one, but we can hunt for something like it." : off ? "Checkout isn’t open yet, so nothing can be charged." : asked === "error" ? "Checkout hiccuped and nothing was charged. Please try again." : "";
  }
  function ring() { var b = $("shot"), r = b.querySelector(".ring"), on = i.status !== "sold" && q.get("checkout") !== "sold" && AF.saved().indexOf(i.id) >= 0; if (on && !r) b.insertAdjacentHTML("beforeend", AF.ring); if (!on && r) r.remove(); }
  var sv = document.querySelector(".about .save"); if (sv) sv.outerHTML = AF.saveButton(i);
  buy(); ring();
  document.addEventListener("aframed:shop", buy); document.addEventListener("aframed:saved", ring);
  document.addEventListener("submit", function (e) { if (e.target.id === "buyform") { var b = e.target.querySelector("button"); setTimeout(function () { b.disabled = true; b.textContent = "Opening checkout"; }, 0); } });
  addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });
  main.addEventListener("click", function (e) {
    var t = e.target.closest("[data-shot]");
    if (t) { shot = +t.dataset.shot; $("shot").innerHTML = AF.photo(i, shot); ring(); main.querySelectorAll("[data-shot]").forEach(function (b) { b.setAttribute("aria-pressed", b === t); }); return; }
    var z = e.target.closest("#zoom"); if (z && AF.zoom && !e.metaKey && !e.ctrlKey) { e.preventDefault(); AF.zoom(i.photos[shot], z, e); }
  });
  addEventListener("keydown", function (e) { if (e.altKey || e.metaKey || e.ctrlKey || document.querySelector("dialog[open]")) return; var a = e.key === "ArrowLeft" ? $("prev") : e.key === "ArrowRight" ? $("next") : null; if (a) a.click(); });
})();
