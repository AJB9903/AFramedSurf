/* saved.html: everything circled in red on this device */
(function () {
  var AF = window.AF, tilt = [-1.8, 1.4, -1, 2];
  function draw() {
    var l = AF.saved().map(AF.find).filter(Boolean);
    document.getElementById("items").innerHTML = l.map(function (i, n) { return AF.card(i, "--r:" + tilt[n % 4] + "deg", "saved"); }).join("");
    document.getElementById("none").hidden = l.length > 0;
  }
  draw(); document.addEventListener("aframed:saved", draw); document.addEventListener("aframed:shop", draw);
})();
