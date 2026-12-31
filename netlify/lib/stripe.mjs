/* Everything that talks to Stripe. Your key is read from Netlify (STRIPE_KEY) and never leaves the server. */
import { createHash } from "node:crypto";
import "./window.mjs";
import "../../data/items.js";
import "../../data/shop.js";

const TAG = "aframed";                                   // so other things in the same Stripe account are ignored
export const items = globalThis.window.AFRAMED_ITEMS;
export const shop = globalThis.window.AFRAMED_SHOP;
/* STRIPE_KEY is the name to use. Other common names work too, and stray quotes or spaces are ignored. */
const clean = v => (v || "").trim().replace(/^["']|["']$/g, "").trim();
const secret = v => /^(rk|sk)_(test|live)_/.test(v);
export const key = () => {
  const names = ["STRIPE_KEY", "STRIPE_SECRET_KEY", "STRIPE_API_KEY", "STRIPE_RESTRICTED_KEY", ...Object.keys(process.env).filter(n => /stripe/i.test(n)).sort()];
  return names.map(n => clean(process.env[n])).find(secret) || "";
};
/* Why checkout is off, without giving anything away */
export const whyNoKey = () => Object.keys(process.env).some(n => /stripe/i.test(n) && clean(process.env[n])) ? "wrong_key" : "no_key";
export const reason = e => e.status === 401 ? "key_rejected" : e.status === 403 ? "needs_permission_" + e.part : "stripe_error_" + (e.part || "network");
export const isTest = () => /_test_/.test(key());
export const site = () => (process.env.URL || "").replace(/\/$/, "");

async function stripe(method, path, body) {
  const form = body ? new URLSearchParams(body).toString() : undefined;
  const headers = { Authorization: "Bearer " + key(), "Stripe-Version": "2024-06-20" };
  if (body) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    /* Same request twice in a row (two people tapping Buy at once) gives back the same thing, not a second one */
    if (path.split("/").length === 1) headers["Idempotency-Key"] = TAG + "-" + createHash("sha256").update(path + form).digest("hex").slice(0, 40);
  }
  const r = await fetch("https://api.stripe.com/v1/" + path, { method, headers, body: form });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error("Stripe said no to " + path.split("?")[0] + ": " + (j.error ? j.error.message : r.status)), { status: r.status, part: path.split(/[?/]/)[0] });
  return j;
}

export async function links() {
  const all = [];
  for (let after = ""; ;) {
    const page = await stripe("GET", "payment_links?limit=100" + (after ? "&starting_after=" + after : ""));
    all.push(...page.data);
    if (!page.has_more || !page.data.length) break;
    after = page.data[page.data.length - 1].id;
  }
  return all.filter(l => l.metadata && l.metadata.shop === TAG);
}

const round = i => String(i.round || 1);
const mine = (l, i) => l.metadata.item_id === i.id && l.metadata.round === round(i);
const paid = l => !!(l.restrictions && l.restrictions.completed_sessions && l.restrictions.completed_sessions.count > 0);
export const soldOnStripe = (all, i) => all.some(l => mine(l, i) && paid(l));
export const close = l => stripe("POST", "payment_links/" + l.id, { active: "false" });

/* Items marked sold by hand (Depop) must not stay buyable through an old checkout page */
export async function closeStale(all) {
  for (const l of all) {
    const i = items.find(x => x.id === l.metadata.item_id);
    if (l.active && !paid(l) && (!i || i.status !== "available" || !mine(l, i))) await close(l);
  }
}

/* Finds this item's checkout, or makes it. One payment, then it locks. */
export async function checkout(i, all) {
  const cents = Math.round(i.price * 100), ship = Math.round((i.shipping ?? shop.shipping[i.type]) * 100), sig = cents + "-" + ship + "-v2";   // bump v2 when checkout itself changes, so old links get replaced
  if (!(cents > 0) || !(ship >= 0)) throw new Error("Bad price or shipping for " + i.id);
  const open = all.filter(l => mine(l, i) && l.active);
  const good = open.find(l => l.metadata.sig === sig);
  if (good) return good.url;
  for (const l of open) await close(l);                  // the price changed

  const jpg = (i.photos || []).find(p => /\.jpe?g$/.test(p.src));
  const product = {
    name: i.title + " (" + i.id + ")",
    description: i.test ? "Checkout test. Not a magazine page, and nothing ships." : (i.type === "diptych" ? "Original magazine pages in two black frames." : "Original magazine page in a black frame.") + " One of one.",
    "default_price_data[currency]": "usd",
    "default_price_data[unit_amount]": String(cents),
    "metadata[shop]": TAG, "metadata[item_id]": i.id, "metadata[round]": round(i)
  };
  if (jpg) product["images[0]"] = site() + "/" + jpg.src;
  const made = await stripe("POST", "products", product);
  const rate = await stripe("POST", "shipping_rates", {
    display_name: ship ? "Standard shipping" : "Free shipping", type: "fixed_amount",
    "fixed_amount[amount]": String(ship), "fixed_amount[currency]": "usd", "metadata[item_id]": i.id, "metadata[round]": round(i)
  });
  const body = {
    "line_items[0][price]": made.default_price, "line_items[0][quantity]": "1",
    "restrictions[completed_sessions][limit]": "1",
    inactive_message: "Sorry, this one is gone. There was only one.",
    "payment_method_types[0]": "card",
    "shipping_options[0][shipping_rate]": rate.id,
    "after_completion[type]": "redirect", "after_completion[redirect][url]": site() + "/thanks.html?id=" + i.id,
    "metadata[shop]": TAG, "metadata[item_id]": i.id, "metadata[round]": round(i), "metadata[sig]": sig,
    "payment_intent_data[description]": "A-Framed " + i.id + ": " + i.title,
    "payment_intent_data[metadata][item_id]": i.id
  };
  shop.countries.forEach((c, n) => { body["shipping_address_collection[allowed_countries][" + n + "]"] = c; });
  return (await stripe("POST", "payment_links", body)).url;
}
