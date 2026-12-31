/* All pages: search and filters. The choices live in the address, so a filtered list can be shared. */
(function () {
  var AF = window.AF, $ = function (i) { return document.getElementById(i); }, q = new URLSearchParams(location.search), tilt = [-1.8, 1.4, -1, 2];
  $("cat").insertAdjacentHTML("beforeend", AF.stacks.map(function (c) { return '<option value="' + c.id + '">' + c.name + "</option>"; }).join(""));
  $("dec").insertAdjacentHTML("beforeend", ["1970s", "1980s", "1990s", "2000s", "2010s"].filter(function (d) { return AF.items.some(function (i) { return i.decade === d; }); }).map(function (d) { return "<option>" + d + "</option>"; }).join(""));
  $("q").value = q.get("q") || ""; $("cat").value = q.get("cat") || ""; $("dec").value = q.get("decade") || ""; $("sold").checked = q.get("sold") !== "hide";
  if ($("cat").selectedIndex < 0) $("cat").value = ""; if ($("dec").selectedIndex < 0) $("dec").value = "";
  function draw() {
    var t = $("q").value.trim().toLowerCase(), c = $("cat").value, d = $("dec").value, s = $("sold").checked, u = new URLSearchParams();
    if (t) u.set("q", t); if (c) u.set("cat", c); if (d) u.set("decade", d); if (!s) u.set("sold", "hide");
    try { history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : "")); } catch (e) {}
    var l = AF.items.filter(function (i) {
      var words = [i.id, i.title, i.description, i.magazine, i.year, i.decade, i.condition].concat(i.categories).join(" ").toLowerCase();
      return (!c || i.categories.indexOf(c) >= 0) && (!d || i.decade === d) && (s || i.status !== "sold") && t.split(/\s+/).every(function (w) { return words.indexOf(w) >= 0; });
    });
    $("count").textContent = l.length === 1 ? "1 page" : l.length + " pages";
    $("items").innerHTML = l.map(function (i, n) { return AF.card(i, "--r:" + tilt[n % 4] + "deg", "all"); }).join("");
    $("none").hidden = l.length > 0;
  }
  ["q", "cat", "dec", "sold"].forEach(function (i) { $(i).addEventListener("input", draw); });
  $("picks").addEventListener("submit", function (e) { e.preventDefault(); });
  document.addEventListener("aframed:shop", draw);
  draw();
})();
