/* The HTML for one item. Used twice: at publish time to make a ready-made page for every item
   (tools/build-pages.js), and in the browser by item.html as a backup. */
(function () {
  var AF = window.AF, esc = AF.esc, SHOP = window.AFRAMED_SHOP || {};
  var row = function (a, b) { return b ? "<dt>" + a + "</dt><dd>" + esc(b) + "</dd>" : ""; };
  /* Real wear only. Notes about how the photo was taken go under More info. */
  AF.wear = function (i) { return [i.condition].concat((i.conditionNotes || []).filter(function (n) { return !/photo|reflect/i.test(n); })).filter(Boolean).join(". ") + "."; };
  AF.shipLine = function (i) { var n = i.shipping != null ? i.shipping : SHOP.shipping ? SHOP.shipping[i.type] : null; return n == null ? "" : (n ? "+ " + AF.money(n) + " shipping. " : "Free shipping. ") + SHOP.shipsTo + "."; };
  AF.buyForm = function (i) { return '<form method="POST" action="/api/buy" id="buyform"><input type="hidden" name="id" value="' + esc(i.id) + '"><button class="blob">' + (i.test ? "Buy the test" : "Buy this page") + '</button></form>'; };
  AF.similarButton = function (i) { return '<a class="blob" href="' + AF.similar(i) + '">Request similar</a>'; };
  AF.photo = function (i, n) {
    var p = i.photos[n], w = i.type === "diptych" ? 1.62 : i.orientation === "landscape" ? 1.27 : .8;
    return '<a class="big' + (n ? "" : " wall") + '" id="zoom" href="' + esc(p.src) + '" style="--w:' + w + '" aria-label="Zoom in"><img src="' + esc(p.src) + '" alt="' + esc(p.alt || i.title) + '" fetchpriority="high"></a>';
  };
  AF.near = function (prev, next, from) {
    function one(x, cls, word) { return '<a class="' + cls + '" id="' + cls + '" href="' + AF.url(x, from) + '"><img src="' + esc(x.photos[0].src) + '" alt="" loading="lazy"><span><b>' + word + "</b>" + esc(x.title) + "</span></a>"; }
    return prev && next && prev !== next ? one(prev, "prev", "Previous") + one(next, "next", "Next") : "";
  };
  AF.itemHTML = function (i) {
    var f = AF.frame(i), two = i.type === "diptych", sold = i.status === "sold", land = i.orientation === "landscape", s = two ? "s" : "";
    var dated = { printed: "The date is printed on the page.", confirmed: "The date isn’t printed on the page. We confirmed it separately.", estimate: "There’s no date printed on the page, so we dated it by its style and content." }[i.yearSource] || "";
    var li = function (a) { return a.filter(Boolean).map(function (x) { return "<li>" + x + "</li>"; }).join(""); };
    return '<div class="stage"><div class="sh" id="shot">' + AF.photo(i, 0) + "</div>" +
      (i.photos.length > 1 ? '<div class="thumbs">' + i.photos.map(function (p, n) { return '<button type="button" data-shot="' + n + '" aria-pressed="' + !n + '" aria-label="Photo ' + (n + 1) + '"><img src="' + esc(p.src) + '" alt=""></button>'; }).join("") + "</div>" : "") + "</div>" +
      '<div class="about" data-id="' + esc(i.id) + '"><h1>' + esc(i.title) + '</h1><p class="price"><span id="price">' + (sold ? "Sold" : AF.money(i.price)) + '</span> <span class="one" id="one">' + (i.test ? "" : "1 of 1") + '</span></p><p class="ship" id="ship">' + (sold ? "" : AF.shipLine(i)) + '</p>' +
      '<div class="do"><span id="buy">' + (sold ? (i.test ? "" : AF.similarButton(i)) : AF.buyForm(i)) + "</span>" + (sold ? "" : AF.saveButton(i)) + '</div>' + (sold || i.test || !SHOP.finalSale ? "" : '<p class="final">' + esc(SHOP.finalSale) + ' <a href="shipping.html#returns">Read the policy</a></p>') + '<p class="why" id="why" role="status">' + (sold && i.test ? "The test worked." : sold ? "You missed this one. There was only one, but we can hunt for something like it." : "") + "</p>" +
      (i.test ? "<p>" + esc(i.description) + "</p></div>" :
      '<dl class="spec">' + row("Frame", AF.size(i)) + row("Front", f.facing) + row("Condition", AF.wear(i)) + row("Year", AF.year(i)) + "</dl><p>" + esc(i.description) + "</p>" +
      '<details><summary>More info</summary><div class="more"><h2>The page' + s + "</h2><ul>" + li([i.magazine && "From " + esc(i.magazine) + " magazine", "The original, cut from the magazine by hand. Not a reprint.", dated, i.back && "On the back: " + esc(i.back), "The first photo is your actual page, flattened and placed in a picture of the frame."].concat((i.conditionNotes || []).filter(function (n) { return /photo|reflect/i.test(n); }).map(esc), "Item number " + esc(i.id))) + "</ul>" +
      "<h2>The frame" + s + "</h2><ul>" + li(["Outside: " + esc(AF.size(i)) + ", " + f.deep + '" deep', "Black edge: " + f.border + '" wide', "Opening: " + (land ? f.openingLong + '" x ' + f.openingShort : f.openingShort + '" x ' + f.openingLong) + '", made for an ' + esc(f.fits), esc(f.frameMaterial) + " frame", esc(f.hanging), two && "The frame edges cover a thin strip where the two halves meet."]) + '</ul><p><a href="shipping.html">Shipping and help</a></p></div></details></div>');
  };
})();
