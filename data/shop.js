/* SHIPPING. The one place it is set. Dollars, added on top of the price at checkout.
   Set a number to 0 for free shipping. */
window.AFRAMED_SHOP = {
  shipping: { single: 7, diptych: 7 },
  countries: ["US"],                      // where you ship, two-letter codes
  shipsTo: "Ships within the US",

  /* Short line under the Buy button. It links to the full policy. */
  finalSale: "All sales final.",

  /* The full policy on the Shipping and help page: a heading, then the text. */
  returns: [
    ["All sales are final", "These are original magazine pages from 1970 to 2010, and there’s one of each. Light age wear, ink variation and the small chips or creases shown in the photos are part of the piece, not defects."],
    ["Damaged or wrong page", "If your frame arrives damaged, or you get the wrong page, email us within 48 hours of delivery. Send photos of the box, the packing and the item. We’ll refund you in full, or work out a swap or credit with you. You don’t need to ship anything back."],
    ["Cancellations", "You can cancel for a full refund within 24 hours of ordering, as long as it hasn’t shipped yet."]
  ]
};
