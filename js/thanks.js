/* thanks.html?id=AF-002  Stripe sends buyers here after they pay. Shows the page they just bought. */
(function () {
  var AF = window.AF, $ = function (x) { return document.getElementById(x); }, id = (new URLSearchParams(location.search).get("id") || "").trim().toUpperCase(), i = AF.find(id), m = (window.AFRAMED_CONFIG || {}).contactEmail;
  if (i && i.photos && i.photos.length) {
    var im = new Image(); im.alt = i.photos[0].alt || i.title; im.src = i.photos[0].src; $("art").replaceChildren(im);
    if (AF.wide(i)) document.querySelector(".ty").classList.add("wide");
    $("num").textContent = i.id; $("name").textContent = i.title; $("line").hidden = false;
  }
  if (m) { $("fix").hidden = false; $("fix").querySelector("a").href = "mailto:" + m + "?subject=" + encodeURIComponent("Address change" + (i ? " for " + i.id : "")); }
  /* Other pages they circled that can still be bought */
  function still() {
    var n = AF.saved().filter(function (s) { var x = AF.find(s); return x && x.status === "available" && s !== id; }).length;
    $("still").hidden = !n; $("still").textContent = n === 1 ? "See the other page you circled" : "See the " + n + " other pages you circled";
  }
  still(); document.addEventListener("aframed:shop", still);
})();
