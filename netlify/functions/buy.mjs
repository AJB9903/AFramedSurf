/* /api/buy  Checks the page is still here, then sends the buyer to Stripe */
import { key, reason, items, links, soldOnStripe, checkout } from "../lib/stripe.mjs";

const go = to => new Response(null, { status: 303, headers: { Location: to, "Cache-Control": "no-store" } });

export default async req => {
  const id = String((await req.formData()).get("id") || ""), i = items.find(x => x.id === id);
  if (!i) return go("/all.html");
  const back = "/" + i.id + ".html";
  if (i.status === "sold") return go(back + "?checkout=sold");
  if (i.status !== "available" || !key()) return go(back + "?checkout=off");
  try {
    const all = await links();
    return go(soldOnStripe(all, i) ? back + "?checkout=sold" : await checkout(i, all));
  } catch (e) {
    console.error(e.message);
    return go(back + "?checkout=error&why=" + reason(e));
  }
};
export const config = { path: "/api/buy", method: "POST" };
