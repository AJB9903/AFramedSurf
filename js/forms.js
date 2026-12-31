/* Both forms. Nothing says "sent" unless the server said yes, and typed text is never thrown away. */
(function () {
  /* Came from a sold page: request.html?like=AF-002 */
  var like = new URLSearchParams(location.search).get("like"), it = like && (window.AFRAMED_ITEMS || []).filter(function (i) { return i.id === like; })[0], box = document.getElementById("rhunt");
  if (it && box) {
    box.value = "Something like " + it.title + " (" + it.id + ").\n"; var m = document.getElementById("missed"); m.hidden = false;
    m.querySelector("img").src = it.photos[0].src; m.querySelector("span").textContent = "You missed " + it.title + ". Tell us what you liked about it and we’ll look for something close.";
  }
  var C = window.AFRAMED_CONFIG || {}, mode = C.forms || "off", live = mode === "netlify" || /^https:\/\//.test(mode);
  document.querySelectorAll("form[data-form]").forEach(function (f) {
    var note = f.querySelector(".note"), b = f.querySelector("button"), label = b.textContent;
    var mail = C.contactEmail ? " You can email us at " + C.contactEmail + "." : "";
    /* Not connected yet, but there's an email address: write the email for them */
    if (!live && C.contactEmail) {
      b.textContent = f.dataset.mail || "Write the email"; note.textContent = "This opens your email app with everything filled in. Press send there.";
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var t = []; new FormData(f).forEach(function (v, k) { if (k !== "bot-field" && k !== "form-name" && v) t.push(k.charAt(0).toUpperCase() + k.slice(1) + ": " + v); });
        location.href = "mailto:" + C.contactEmail + "?subject=" + encodeURIComponent(f.dataset.subject || "A-Framed") + "&body=" + encodeURIComponent(t.join("\n\n"));
        note.textContent = "Email didn’t open? Write to " + C.contactEmail + ". What you typed is still here.";
      }); return;
    }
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
