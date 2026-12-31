/* Run with:  node tools/check-items.js   (GitHub and Netlify run it for you) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), ctx = { window: {} };
/* Stop if a file the site needs got deleted by accident */
const gone = ["index.html", "item.html", "data/frames.js", "data/items.js", "data/shop.js", "netlify/lib/window.mjs", "netlify/lib/stripe.mjs", "netlify/functions/shop.mjs", "netlify/functions/buy.mjs", "js/shop.js", "thanks.html", "shipping.html", "js/thanks.js", "css/thanks.css", "js/item-view.js", "js/item.js", "js/zoom.js", "tools/build-pages.js", "images/logo.svg", "images/mark.svg", "images/paper.jpg", "images/wave-wide.webp", "images/wave-tall.webp", "css/base.css", "css/shop.css", "css/item.css", "css/landing.css", "js/cards.js", "js/drawings.js", "js/site.js", "js/flip.js"].filter(f => !fs.existsSync(path.join(root, f)));
if (gone.length) { console.error("STOP: these files are missing. Upload them again:\n  " + gone.join("\n  ")); process.exit(1); }
for (const f of ["data/frames.js", "data/shop.js", "data/items.js"]) {
  try { vm.runInNewContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }); }
  catch (e) { console.error("STOP: " + f + " has a typo.\n" + String(e.stack).split("\n").slice(0, 4).join("\n")); process.exit(1); }
}
/* Copy out of the sandbox so plain array checks work */
const items = JSON.parse(JSON.stringify(ctx.window.AFRAMED_ITEMS || null)), frames = JSON.parse(JSON.stringify(ctx.window.AFRAMED_FRAMES || null));
const r = require("./rules.js").check(items, frames);
const ship = (ctx.window.AFRAMED_SHOP || {}).shipping || {};
for (const t of ["single", "diptych"]) if (typeof ship[t] !== "number" || ship[t] < 0) r.errors.push("data/shop.js: shipping." + t + " must be a number, no dollar sign.");
/* Exact-case match, because the live server cares about capitals even if Windows doesn't */
const dir = path.join(root, "images/items"), have = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
for (const p of r.photos) {
  const n = path.basename(p.src);
  if (!have.includes(n)) r.errors.push(p.id + ": photo is missing: " + p.src);
  else if (fs.statSync(path.join(dir, n)).size > 600 * 1024) r.warnings.push(p.id + ": photo is over 600 KB and will load slowly: " + p.src);
}
const cfg = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, "js/config.js"), "utf8"), cfg);
if (!cfg.window.AFRAMED_CONFIG.contactEmail) r.warnings.push("js/config.js: add contactEmail before you take real money.");
if (!((ctx.window.AFRAMED_SHOP || {}).returns || []).length) r.warnings.push("data/shop.js: write your returns policy before you take real money.");
const n = s => (items || []).filter(i => i && i.status === s).length;
console.log(`${n("available")} available, ${n("sold")} sold, ${n("draft")} draft, ${n("placeholder")} placeholder`);
r.warnings.forEach(w => console.log("Heads up  " + w));
r.errors.forEach(e => console.log("FIX       " + e));
console.log(r.errors.length ? `\n${r.errors.length} to fix. The site was not updated.` : "\nAll good.");
process.exit(r.errors.length ? 1 : 0);
