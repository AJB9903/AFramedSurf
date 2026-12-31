/* Fills a category page. The page itself says which one:  <body data-category="covers">  */
(function () {
  var AF = window.AF, cat = document.body.dataset.category, box = document.getElementById("items"), list = AF.inCat(cat);
  /* Where cards land: desktop columns, drop, tilt, phone columns */
  var SPOTS = [["7/13", "0", 2, "3/13"], ["1/6", "170px", -2.6, "1/11"], ["8/13", "70px", -1.5, "3/13"], ["2/7", "40px", 1.7, "1/11"], ["7/12", "80px", -2, "3/13"], ["1/6", "50px", 2.2, "1/11"]];
  box.innerHTML = list.map(function (i, n) {
    if (i.type === "diptych") return AF.card(i, "--r:" + (n % 2 ? 1 : -1) + "deg;--d:" + (n % 2 ? "3/13" : "1/11") + ";--mt:60px", cat);
    if (i.orientation === "landscape") return AF.card(i, "--r:" + (n % 2 ? 1 : -1) + "deg;--d:" + (n % 2 ? "5/13" : "1/9") + ";--mt:50px;--m:1/13", cat);
    var s = SPOTS[n % 6]; return AF.card(i, "--r:" + s[2] + "deg;--d:" + s[0] + ";--mt:" + s[1] + ";--m:" + s[3], cat);
  }).join("") || '<p class="say" style="grid-column:1/-1">Nothing in this stack right now. <a href="request.html">Request a page</a> and we’ll look for it.</p>';

  var room = document.getElementById("room"); if (room) room.innerHTML = '<span class="sh"><span class="tear" style="clip-path:' + AF.tear(91) + '">' + AF.room(2) + "</span></span>";
  var c = document.querySelector("[data-crumb]"); if (c) c.innerHTML = AF.crumbs[c.dataset.crumb] || "";
  document.querySelectorAll("[data-peek]").forEach(function (p) { var i = AF.inCat(p.dataset.peek)[0]; if (i && AF.wide(i)) p.classList.add("wide"); if (i) p.innerHTML = '<span class="sh">' + AF.sheet(i, 1) + "</span>"; });
})();
