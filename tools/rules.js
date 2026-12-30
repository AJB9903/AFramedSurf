/* The rules every item has to pass. Used by check.html (in a browser) and check-items.js (on GitHub and Netlify). */
(function (root) {
  var CATS = ["diptychs", "covers", "shortboards", "longboards", "black-and-white", "articles", "ads"];
  var STATUS = ["available", "sold", "draft", "placeholder"];

  /* Returns { errors, warnings, photos }. Errors stop the site from updating. Warnings don't. */
  function check(items, frames) {
    var errors = [], warnings = [], photos = [], ids = {}, links = {};
    if (!Array.isArray(items)) return { errors: ["data/items.js did not load. Look for a missing comma or quote."], warnings: [], photos: [] };
    items.forEach(function (it, i) {
      if (!it || typeof it !== "object") { errors.push("Entry " + (i + 1) + " is empty. Look for a double comma."); return; }
      var who = it.id || "Entry " + (i + 1);
      function bad(m) { errors.push(who + ": " + m); }
      function hmm(m) { warnings.push(who + ": " + m); }
      if (!it.id) bad("has no id.");
      else if (!/^(AF|PH)-\d{3,}$/.test(it.id)) bad('id should look like "AF-001".');
      else if (ids[it.id]) bad("this id is used twice.");
      ids[it.id] = true;
      if (STATUS.indexOf(it.status) < 0) bad('status "' + it.status + '" is not one of: ' + STATUS.join(", ") + ".");
      if (it.status === "draft") return;
      if (!it.title) bad("needs a title.");
      if (["single", "diptych"].indexOf(it.type) < 0) bad('type must be "single" or "diptych".');
      if (!Array.isArray(it.categories) || !it.categories.length) bad("needs at least one category.");
      else {
        it.categories.forEach(function (c) { if (CATS.indexOf(c) < 0) bad('category "' + c + '" does not exist.'); });
        if ((it.type === "diptych") !== (it.categories.indexOf("diptychs") >= 0)) bad('a diptych needs type "diptych" and category "diptychs" together.');
      }
      if (typeof it.price !== "number" || !(it.price > 0)) bad("price must be a number with no dollar sign or quotes.");
      if (!/^(19[7-9]0|20[01]0)s$/.test(it.decade || "")) bad('decade should look like "1990s".');
      if (!frames || !frames[it.frame]) bad('frame "' + it.frame + '" is not in data/frames.js.');

      if (it.status === "placeholder") {
        if (it.buyLink) bad("a placeholder can't have a buy link.");
        if (!it.drawing) bad("a placeholder needs a drawing.");
        return;
      }
      /* Real items from here down */
      if (/^PH-/.test(it.id || "")) bad("PH numbers are for drawings. Real items use AF numbers.");
      if (it.drawing) bad("a real item can't use a drawing. Use photos.");
      if (!Array.isArray(it.photos) || !it.photos.length) bad("needs at least one photo.");
      else it.photos.forEach(function (p) {
        if (!p || !p.src) return bad("has a photo with no src.");
        if (!/^images\/items\/[A-Za-z0-9._-]+\.(jpe?g|png|webp)$/.test(p.src)) bad("photo path looks wrong: " + p.src);
        if (!p.alt) hmm("describe this photo in alt: " + p.src);
        photos.push({ id: it.id, src: p.src });
      });
      if (!it.condition) bad("needs a condition.");
      if (!it.description) hmm("has no description.");
      if (["portrait", "landscape"].indexOf(it.orientation) < 0) bad('orientation must be "portrait" or "landscape".');
      if (["printed", "confirmed", "estimate"].indexOf(it.yearSource) < 0) bad('yearSource must be "printed", "confirmed" or "estimate".');
      if (it.year) {
        if (it.year < 1970 || it.year > 2010) bad("year " + it.year + " is outside 1970 to 2010.");
        if (it.decade && Math.floor(it.year / 10) * 10 !== parseInt(it.decade, 10)) bad("year and decade don't match.");
        if (it.yearSource === "estimate") bad("don't give an exact year on a guess. Leave year out and keep the decade.");
      }
      if (it.status === "available") {
        if (!it.buyLink) hmm("has no buy link, so visitors can see it but not buy it.");
        else if (!/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/.test(it.buyLink)) bad("buyLink should start with https://buy.stripe.com/");
        else if (/\/test_/.test(it.buyLink)) bad("this is a Stripe test link. Swap in the live one.");
        if (it.buyLink && links[it.buyLink]) bad("shares a buy link with " + links[it.buyLink] + ". Each item needs its own.");
        if (it.buyLink) links[it.buyLink] = it.id;
      }
    });
    return { errors: errors, warnings: warnings, photos: photos };
  }
  var api = { check: check, CATS: CATS };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AFRAMED_RULES = api;
})(this);
