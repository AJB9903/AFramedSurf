/* Runs on every page: saved list, header count, flip direction, prefetch */
(function () {
  var AF = window.AF = window.AF || {}, KEY = "aframed-saved";
  function read() { try { var v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  AF.saved = read;
  AF.toggleSave = function (id) {
    var l = read(), on = l.indexOf(id) < 0;
    l = on ? l.concat(id) : l.filter(function (x) { return x !== id; });
    try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { return null; }   /* private mode: tell the caller it did not stick */
    count(); return on;
  };
  function count() {
    var a = document.querySelector(".top .sv"); if (!a) return;
    var l = read(), stock = window.AFRAMED_ITEMS;
    if (stock) l = l.filter(function (id) { return stock.some(function (s) { return s.id === id && s.status !== "draft"; }); });
    a.textContent = "Saved" + (l.length ? " " + l.length : "");
  }
  count(); addEventListener("pageshow", count); addEventListener("storage", count);
})();
