/* The stacks on journey.html */
(function () {
  var AF = window.AF, tilt = [-1.5, 2, -2.5, 1.6, -1.4, 2.4, -2];
  document.getElementById("stacks").innerHTML = AF.stacks.map(function (c, n) {
    var i = AF.inCat(c.id)[0];
    return '<a class="cat ' + (c.id === "diptychs" ? "big" : "") + '" href="' + c.id + '.html" style="--r:' + tilt[n] + 'deg">' + (i ? '<span class="sh">' + AF.sheet(i) + "</span>" : "") + '<span class="nm" style="color:' + c.ink + '">' + c.name + "</span></a>";
  }).join("");
  document.querySelectorAll("[data-peek]").forEach(function (p) { var i = AF.inCat(p.dataset.peek)[0]; if (i && AF.wide(i)) p.classList.add("wide"); if (i) p.innerHTML = '<span class="sh">' + AF.sheet(i, 1) + "</span>"; });
})();
