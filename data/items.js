/* ALL THE STOCK. This one file feeds every page on the site.

   TO MARK SOMETHING SOLD: find its id and change  "status": "available"  to  "status": "sold"

   status       "available"   real, for sale
                "sold"        real, gone. Shows a Sold stamp, no buy button
                "draft"       hidden from the site
                "placeholder" a drawing holding a spot. Can never be bought
   type         "single" (one frame) or "diptych" (two frames side by side)
   categories   diptychs, covers, shortboards, longboards, black-and-white, articles, ads

   A real item looks like this:

  {
    "id": "AF-001",                    same number on the sleeve, on Depop and here
    "status": "available",
    "type": "single",
    "categories": ["covers", "shortboards"],
    "title": "Surfer cover, August 1998",
    "description": "One or two plain sentences.",
    "magazine": "Surfer",
    "year": 1998,                      leave out if you don't know it
    "decade": "1990s",
    "yearSource": "printed",           "printed", "confirmed" (you checked) or "estimate"
    "price": 28,
    "frame": "black-letter",           from data/frames.js
    "orientation": "portrait",         or "landscape"
    "condition": "Light corner wear",  short, shows next to the price
    "conditionNotes": ["Small crease, top right corner", "Edges slightly yellowed"],
    "back": "What is printed on the back, if you want to say",
    "photos": [
      { "src": "images/items/AF-001-framed.jpg", "alt": "Surfer cover in a black frame" },
      { "src": "images/items/AF-001-front.jpg",  "alt": "The page out of the frame" }
    ],
    "buyLink": "https://buy.stripe.com/...",   one Stripe link per item, limited to 1 payment
    "alsoOn": ["depop"]                for your own tracking, never shown
  }
*/
window.AFRAMED_ITEMS = [
  {
    "id": "AF-001",
    "status": "available",
    "type": "single",
    "categories": ["ads", "shortboards"],
    "title": "Rusty surf ad, Serena Brooke, Road to Cabo",
    "description": "Peep this piece of Y2K surf history. An original Rusty ad with pro surfer Serena Brooke, written like a raw travel journal about hunting for waves outside Cabo and finding Juan's Reef.",
    "decade": "2000s",
    "yearSource": "estimate",
    "price": 28,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "No rips or creases showing",
    "conditionNotes": ["The page is a little smaller than the frame opening, so a thin strip of brown backing shows at the edges", "White marks on the glossy areas in the photos are light reflections"],
    "photos": [
      { "src": "images/items/AF-001-framed.jpg", "alt": "Rusty surf ad with Serena Brooke riding a blue wave, in a black frame on a counter" },
      { "src": "images/items/AF-001-front.jpg", "alt": "The Rusty ad straight on, showing the Road to Cabo story and the Rusty logo" }
    ],
    "buyLink": ""
  },
  {"id": "PH-001", "status": "placeholder", "type": "diptych", "categories": ["diptychs"], "title": "Right-hander, matched pair", "description": "A centerfold split at the staples into two matching frames that hang side by side.", "decade": "1980s", "price": 50, "frame": "black-letter", "drawing": ["wide", 2]},
  {"id": "PH-002", "status": "placeholder", "type": "diptych", "categories": ["diptychs"], "title": "Morning set, matched pair", "description": "A centerfold split at the staples into two matching frames that hang side by side.", "decade": "2000s", "price": 50, "frame": "black-letter", "drawing": ["wide", 3]},
  {"id": "PH-003", "status": "placeholder", "type": "single", "categories": ["covers"], "title": "Summer cover", "description": "Original front cover, cut by hand and framed.", "decade": "1970s", "price": 28, "frame": "black-letter", "drawing": ["cover", 0, "SUMMER ’78", "peak"]},
  {"id": "PH-004", "status": "placeholder", "type": "single", "categories": ["covers", "shortboards"], "title": "Winter cover", "description": "Original front cover, cut by hand and framed.", "decade": "1980s", "price": 28, "frame": "black-letter", "drawing": ["cover", 1, "WINTER ’86", "barrel"]},
  {"id": "PH-005", "status": "placeholder", "type": "single", "categories": ["shortboards"], "title": "Off the top", "description": "Original page, cut by hand and framed.", "decade": "1980s", "price": 28, "frame": "black-letter", "drawing": ["short", 1]},
  {"id": "PH-006", "status": "placeholder", "type": "single", "categories": ["shortboards"], "title": "Purple barrel", "description": "Original page, cut by hand and framed.", "decade": "1990s", "price": 28, "frame": "black-letter", "drawing": ["barrel", 2]},
  {"id": "PH-007", "status": "placeholder", "type": "single", "categories": ["longboards"], "title": "Hanging ten", "description": "Original page, cut by hand and framed.", "decade": "1970s", "price": 28, "frame": "black-letter", "drawing": ["long", 0]},
  {"id": "PH-008", "status": "placeholder", "type": "single", "categories": ["longboards"], "title": "Evening glass", "description": "Original page, cut by hand and framed.", "decade": "1990s", "price": 28, "frame": "black-letter", "drawing": ["long", 2]},
  {"id": "PH-009", "status": "placeholder", "type": "single", "categories": ["black-and-white", "longboards"], "title": "Longboard trim", "description": "Original page, cut by hand and framed.", "decade": "1980s", "price": 28, "frame": "black-letter", "drawing": ["long", 4]},
  {"id": "PH-010", "status": "placeholder", "type": "single", "categories": ["black-and-white"], "title": "Outer reef lines", "description": "Original page, cut by hand and framed.", "decade": "1990s", "price": 28, "frame": "black-letter", "drawing": ["lines", 4]},
  {"id": "PH-011", "status": "placeholder", "type": "single", "categories": ["articles"], "title": "Surf trip story", "description": "Original page, cut by hand and framed.", "decade": "1970s", "price": 28, "frame": "black-letter", "drawing": ["text", 0]},
  {"id": "PH-012", "status": "placeholder", "type": "single", "categories": ["articles"], "title": "Letters page", "description": "Original page, cut by hand and framed.", "decade": "1980s", "price": 28, "frame": "black-letter", "drawing": ["text", 1]},
  {"id": "PH-013", "status": "placeholder", "type": "single", "categories": ["ads"], "title": "Loud eighties ad", "description": "Original page, cut by hand and framed.", "decade": "1980s", "price": 28, "frame": "black-letter", "drawing": ["stripes", 1, "STAY LOUD"]},
  {"id": "PH-014", "status": "placeholder", "type": "single", "categories": ["ads"], "title": "Seventies stripe ad", "description": "Original page, cut by hand and framed.", "decade": "1970s", "price": 28, "frame": "black-letter", "drawing": ["stripes", 0, "GO SLOW"]}
];
