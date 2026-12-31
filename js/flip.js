/* Decides which way the page turns. Loaded in <head> so it is ready before the first paint. */
(function () {
  var ORDER = ["", "index", "journey", "diptychs", "covers", "shortboards", "longboards", "black-and-white", "articles", "ads", "about", "request"];
  function spot(url) { return ORDER.indexOf(new URL(url).pathname.split("/").pop().replace(".html", "")); }
  /* Browsers swallow taps while a page is turning. So a tap mid-flip ends the flip and then lands where it was aimed. */
  function letTapsThrough(vt) {
    function tap(e) {
      if (e.target !== document.documentElement) return;
      var x = e.clientX, y = e.clientY;
      vt.skipTransition();
      vt.finished.then(function () { var el = document.elementFromPoint(x, y); el = el && el.closest("a,button,input,select,textarea,summary"); if (el) { el.focus({ preventScroll: true }); el.click(); } });
    }
    addEventListener("click", tap, true);
    vt.finished.catch(function () {}).then(function () { removeEventListener("click", tap, true); });
    vt.ready.catch(function () {}); vt.updateCallbackDone.catch(function () {});
  }
  addEventListener("pagereveal", function (e) {
    if (e.viewTransition) letTapsThrough(e.viewTransition);
    if (!e.viewTransition || !window.navigation || !navigation.activation || !navigation.activation.from) return;
    var a = spot(navigation.activation.from.url), b = spot(location.href);
    if ((a >= 0 && b >= 0 && b < a) || navigation.activation.navigationType === "traverse" && b < a) e.viewTransition.types.add("back");
  });
})();
