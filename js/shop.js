/* Asks the server what has sold and whether checkout is on, then updates the page */
(function () {
  var AF = window.AF, S = AF.shop = { state: /^http/.test(location.protocol) ? "checking" : "off", test: false };
  function done() { document.dispatchEvent(new Event("aframed:shop")); }
  if (S.state === "off") return;
  fetch("/api/shop").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
    S.state = j.on ? "on" : "off"; S.test = !!j.test;
    (j.sold || []).forEach(function (id) {
      var i = AF.find(id); if (!i) return; i.status = "sold";
      document.querySelectorAll('.pc[data-id="' + id + '"]').forEach(function (c) {
        c.classList.remove("available"); c.classList.add("sold");
        if (!c.querySelector(".stamp")) c.querySelector(".sh").insertAdjacentHTML("beforeend", '<span class="stamp">Sold</span>');
        var b = c.querySelector(".tag b"), s = c.querySelector(".save"), r = c.querySelector(".ring"); if (b) b.remove(); if (r) r.remove();
        if (s && !c.querySelector(".gone")) s.outerHTML = AF.soldLine(i); c.querySelector(".lk").setAttribute("aria-label", i.title + ", sold");
      });
    });
    if (S.test) document.body.insertAdjacentHTML("beforeend", '<p class="testing">Test mode. No real money moves.</p>');
    done();
  }).catch(function () { S.state = "off"; done(); });
})();
