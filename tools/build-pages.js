/* Runs on Netlify every time the site publishes. Makes a ready-made page for every item (AF-001.html and so on),
   fills in All pages, and writes a sitemap. You never edit or upload what it makes. */
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8"), write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const site = (process.env.URL || "").replace(/\/$/, "");
const ctx = { document: { addEventListener() {} }, location: { protocol: "https:" }, AF: { saved: () => [] } }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ["data/frames.js", "data/shop.js", "data/items.js", "js/drawings.js", "js/cards.js", "js/item-view.js"]) vm.runInContext(read(f), ctx, { filename: f });
const AF = ctx.AF, esc = AF.esc, shell = read("item.html"), L = AF.items.filter(i => i.photos && i.photos.length);
const real = L.filter(i => !i.test);
const put = (s, a, b) => { if (!s.includes(a)) throw new Error("build-pages: could not find " + a.slice(0, 60)); return s.replace(a, () => b); };

L.forEach((i, n) => {
  const pic = (i.photos.find(p => /\.jpe?g$/.test(p.src)) || i.photos[0]).src, about = i.description + (i.test ? "" : " Original page in a black frame, one of one.");
  const ld = { "@context": "https://schema.org", "@type": "Product", name: i.title, description: i.description, sku: i.id, image: site + "/" + pic,
    offers: { "@type": "Offer", price: i.price.toFixed(2), priceCurrency: "USD", url: site + "/" + i.id.toLowerCase(), availability: "https://schema.org/" + (i.status === "sold" ? "SoldOut" : "InStock") } };
  let h = shell.replace(/<title>.*?<\/title>/, () => `<title>${esc(i.title)} | A-Framed</title>`)
    .replace(/<meta name="description" content=".*?">/, () => `<meta name="description" content="${esc(about)}">` + (site ? `\n<link rel="canonical" href="${site}/${i.id.toLowerCase()}">\n<meta property="og:title" content="${esc(i.title)}">\n<meta property="og:description" content="${esc(about)}">\n<meta property="og:image" content="${site}/${pic}">\n<meta property="og:url" content="${site}/${i.id.toLowerCase()}">\n<meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""))
    .replace(i.test ? /$^/ : /\n<meta name="robots" content="noindex">/, "").replace(/<noscript>.*?<\/noscript>\n?/s, "");
  h = put(h, h.match(/<main class="view" id="view">.*?<\/main>/s)[0], `<main class="view" id="view" data-item="${i.id}">${AF.itemHTML(i)}</main>`);
  h = put(h, '<nav id="near" aria-label="More pages"></nav>', `<nav id="near" aria-label="More pages">${AF.near(real[(n - 1 + real.length) % real.length], real[(n + 1) % real.length], "")}</nav>`);
  write(i.id + ".html", h);
});
/* All pages works before (or without) JavaScript */
write("all.html", read("all.html").replace(/<div class="heap" id="items">.*?<\/div><!--items-->/s, () => `<div class="heap" id="items">${L.map(i => AF.card(i, "", "")).join("")}</div><!--items-->`));
if (site) {
  const P = ["", "journey", "all", ...AF.stacks.map(c => c.id), "about", "request", "shipping", ...real.map(i => i.id.toLowerCase())];
  write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + P.map(p => `<url><loc>${site}/${p}</loc></url>`).join("\n") + "\n</urlset>\n");
  write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /check\nDisallow: /api/\nSitemap: ${site}/sitemap.xml\n`);
}
console.log("Made " + L.length + " item pages.");
