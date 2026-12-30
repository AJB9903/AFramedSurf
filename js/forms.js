/* Both forms. Nothing says "sent" unless the server said yes, and typed text is never thrown away. */
(function () {
  var C = window.AFRAMED_CONFIG || {}, mode = C.forms || "off", live = mode === "netlify" || /^https:\/\//.test(mode);
  document.querySelectorAll("form[data-form]").forEach(function (f) {
    var note = f.querySelector(".note"), b = f.querySelector("button"), label = b.textContent;
    var mail = C.contactEmail ? " You can email us at " + C.contactEmail + "." : "";
    if (!live) { b.disabled = true; note.textContent = "This form isn’t connected yet, so it can’t send anything." + mail; return; }
    f.addEventListener("submit", function (e) {
      e.preventDefault(); b.disabled = true; b.textContent = "Sending"; note.textContent = "";
      var d = new FormData(f); d.set("form-name", f.getAttribute("name"));
      fetch(mode === "netlify" ? "/" : mode, mode === "netlify" ? { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(d).toString() } : { method: "POST", headers: { Accept: "application/json" }, body: d })
        .then(function (r) { if (!r.ok) throw 0; f.reset(); note.textContent = f.dataset.done; })
        .catch(function () { note.textContent = "That didn’t go through. Everything you typed is still here, so please try again." + mail; })
        .then(function () { b.disabled = false; b.textContent = label; });
    });
  });
})();
