/* /api/shop  Tells the site whether checkout is on and what has sold */
import { key, whyNoKey, reason, isTest, items, links, soldOnStripe, closeStale } from "../lib/stripe.mjs";

export default async () => {
  const say = (body, seconds) => new Response(JSON.stringify(body), { headers: {
    "Content-Type": "application/json", "Cache-Control": "public, max-age=0, must-revalidate",
    "Netlify-CDN-Cache-Control": seconds ? "public, durable, max-age=" + seconds : "no-store" } });
  if (!key()) return say({ on: false, why: whyNoKey(), sold: [] }, 0);
  try {
    const all = await links();
    try { await closeStale(all); } catch (e) { console.error(e.message); }
    return say({ on: true, test: isTest(), sold: items.filter(i => soldOnStripe(all, i)).map(i => i.id) }, 60);
  } catch (e) {
    console.error(e.message);
    return say({ on: false, why: reason(e), sold: [] }, 0);
  }
};
export const config = { path: "/api/shop" };
