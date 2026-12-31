/* Fills in shipping.html from data/shop.js and js/config.js */
(function () {
  var S = window.AFRAMED_SHOP, a = S.shipping.single, b = S.shipping.diptych, m = (window.AFRAMED_CONFIG || {}).contactEmail, d = function (n) { return n ? "$" + n : "free"; }, $ = function (i) { return document.getElementById(i); };
  $("sship").textContent = S.shipsTo + ". " + (a === b ? "Shipping is " + d(a) + " per order." : "Shipping is " + d(a) + " for one frame and " + d(b) + " for a two-frame set.");
  if (S.returns) { $("sret").hidden = false; $("sret").querySelector("p").textContent = S.returns; }
  if (m) { $("smail").hidden = false; var l = $("smail").querySelector("a"); l.href = "mailto:" + m; l.textContent = m; }
})();
