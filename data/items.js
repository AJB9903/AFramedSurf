/* ALL THE STOCK. This one file feeds every page on the site.

   Sales through the site mark themselves sold. For a sale anywhere else (Depop, in person):
   find its id and change  "status": "available"  to  "status": "sold"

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
      { "src": "images/items/AF-001-framed.webp", "alt": "Surfer cover in a black frame" },
      { "src": "images/items/AF-001-front.jpg",  "alt": "The page out of the frame" }
    ],
    "round": 2,                        only if a sale was refunded and it is back up for sale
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
    "conditionNotes": ["The page is a little smaller than the frame opening, so a thin strip shows at the edges", "White marks on the glossy areas in the photos are light reflections"],
    "photos": [
      { "src": "images/items/AF-001-framed.webp", "alt": "Rusty surf ad with Serena Brooke riding a blue wave, in a black frame" },
      { "src": "images/items/AF-001-front.jpg", "alt": "The Rusty ad straight on, showing the Road to Cabo story and the Rusty logo" }
    ]
  },
  {
    "id": "AF-002",
    "round": 2,
    "status": "available",
    "type": "single",
    "categories": ["ads"],
    "title": "Rip Curl World Cup ad, Sunset Beach, 1997",
    "description": "Original Rip Curl World Cup of Surfing ad from Sunset Beach, Hawaii. Vibrant tropical art, a Hawaiian lei border and classic ASP qualifying tour branding.",
    "year": 1997,
    "decade": "1990s",
    "yearSource": "printed",
    "price": 39.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good, with wear along the top edge",
    "conditionNotes": ["Small chip in the top left corner", "Short tear at the top edge, above the P in Rip", "Blue and white patches on the dark areas in the photos are light reflections"],
    "photos": [
      { "src": "images/items/AF-002-framed.webp", "alt": "Rip Curl World Cup of Surfing ad with palm trees, a lifeguard tower and a lei border, in a black frame" },
      { "src": "images/items/AF-002-front.jpg", "alt": "The Rip Curl ad without the frame" },
      { "src": "images/items/AF-002-wear.jpg", "alt": "Close-up of the chip and short tear along the top edge" }
    ],
    "alsoOn": ["depop"]
  },
  {
    "id": "AF-003",
    "status": "available",
    "type": "single",
    "categories": [
      "ads",
      "shortboards"
    ],
    "title": "Destination Surf ad, Mikala Jones",
    "description": "Original Destination Surf ad with Hawaiian pro surfer Mikala Jones, known for his deep tube riding and barrel photography. Old map artwork and one big word: Reliable. The ad spells his name Makala.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 17.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Excellent",
    "photos": [
      {
        "src": "images/items/AF-003-framed.webp",
        "alt": "Destination Surf ad with a surfer in a round photo over a map, in a black frame"
      },
      {
        "src": "images/items/AF-003-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-004",
    "status": "available",
    "type": "single",
    "categories": [
      "ads",
      "shortboards"
    ],
    "title": "Triple Crown of Surfing ad, 1997",
    "description": "A surfer in silhouette, tucked under a huge blue wave. Shot by Brian Bielmann, with the Hawaiian Pro, World Cup of Surfing and Pipe Masters listed down the side.",
    "year": 1997,
    "decade": "1990s",
    "yearSource": "printed",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "landscape",
    "condition": "Good",
    "conditionNotes": [
      "Light creasing near the top left corner"
    ],
    "photos": [
      {
        "src": "images/items/AF-004-framed.webp",
        "alt": "Blue Triple Crown of Surfing ad with a surfer silhouetted in a wave, in a black frame"
      },
      {
        "src": "images/items/AF-004-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-005",
    "status": "available",
    "type": "single",
    "categories": [
      "ads",
      "shortboards"
    ],
    "title": "Quiksilver ad, Tom Carroll",
    "description": "Two-time world champion Tom Carroll in his surf helmet, standing tall in a clear blue barrel. Giant CARROLL lettering up top and the red Quiksilver bar across the bottom.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "photos": [
      {
        "src": "images/items/AF-005-framed.webp",
        "alt": "Quiksilver ad with Tom Carroll in a barrel wearing a helmet, in a black frame"
      },
      {
        "src": "images/items/AF-005-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-006",
    "status": "available",
    "type": "single",
    "categories": [
      "longboards",
      "ads"
    ],
    "title": "Body Glove ad, Wingnut, Longboarding Today",
    "description": "Robert \"Wingnut\" Weaver on the nose in a Body Glove suit with the yellow hand logo. Shot by Bob Barbour. A clean piece of logging history.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "photos": [
      {
        "src": "images/items/AF-006-framed.webp",
        "alt": "Body Glove ad reading longboarding today, with Wingnut riding the nose, in a black frame"
      },
      {
        "src": "images/items/AF-006-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-007",
    "status": "available",
    "type": "single",
    "categories": [
      "shortboards",
      "articles"
    ],
    "title": "Jun Jo at Off the Wall, Surfer Magazine",
    "description": "A full-page Surfer Magazine photo of Jun Jo leaning into a bottom turn at Off the Wall, with the North Shore hills behind him.",
    "magazine": "Surfer",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "conditionNotes": [
      "Bright spots in the photos are light reflecting off the plexiglass"
    ],
    "photos": [
      {
        "src": "images/items/AF-007-framed.webp",
        "alt": "Surfer Magazine page of Jun Jo on a blue wave on the North Shore, in a black frame"
      },
      {
        "src": "images/items/AF-007-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-008",
    "status": "available",
    "type": "single",
    "categories": [
      "ads",
      "shortboards"
    ],
    "title": "Volcom ad, Shawn \"Barney\" Barron",
    "description": "Santa Cruz aerial pioneer Shawn \"Barney\" Barron in a raw, cut-and-paste Volcom ad with that anti-establishment punk feel.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "photos": [
      {
        "src": "images/items/AF-008-framed.webp",
        "alt": "Volcom collage ad with Barney Barron surfing inside a yellow border, in a black frame"
      },
      {
        "src": "images/items/AF-008-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-009",
    "status": "available",
    "type": "single",
    "categories": [
      "ads",
      "shortboards"
    ],
    "title": "Katin ad, Jason Bogle collage",
    "description": "A multi-photo collage of Jason Bogle for Katin surf trunks, with the bright green Katin logo at the bottom.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "conditionNotes": [
      "Light creasing along the left edge"
    ],
    "photos": [
      {
        "src": "images/items/AF-009-framed.webp",
        "alt": "Katin ad with a grid of Jason Bogle surf photos, in a black frame"
      },
      {
        "src": "images/items/AF-009-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-010",
    "status": "available",
    "type": "single",
    "categories": [
      "ads"
    ],
    "title": "Sector Santa, Phil Stanhope cartoon",
    "description": "A funny one. Phil Stanhope's cartoon of Santa outside a surf shop, a kid bombing the hill on a longboard and a Sector 9 shirt in the crowd.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 27.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Excellent",
    "photos": [
      {
        "src": "images/items/AF-010-framed.webp",
        "alt": "Cartoon of Santa outside a boarding shop with a line of kids, in a black frame"
      },
      {
        "src": "images/items/AF-010-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-011",
    "round": 2,
    "status": "available",
    "type": "single",
    "categories": [
      "ads",
      "shortboards"
    ],
    "title": "Rip Curl wetsuits ad, Damien Hardman",
    "description": "World champion Damien Hardman going straight up in a neon yellow Rip Curl springsuit. Zigzag stripes, purple waves, as nineties as it gets.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 27.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "conditionNotes": [
      "Light scuffs and scratches in the black strip at the bottom"
    ],
    "photos": [
      {
        "src": "images/items/AF-011-framed.webp",
        "alt": "Rip Curl ad with Damien Hardman in a yellow wetsuit, in a black frame"
      },
      {
        "src": "images/items/AF-011-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-012",
    "status": "available",
    "type": "diptych",
    "categories": [
      "diptychs",
      "ads",
      "shortboards"
    ],
    "title": "Billabong wetsuits spread, Sunny Garcia, 1991",
    "description": "A two-page Billabong ad split into two frames, with Sunny Garcia flying across both. Hand-drawn roses run all the way around the border.",
    "year": 1991,
    "decade": "1990s",
    "yearSource": "printed",
    "price": 47.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "conditionNotes": [
      "The two frames overlap in the main photo, so a strip of the right page is hidden. You get both full pages",
      "Bright spots in the photos are light reflecting off the plexiglass"
    ],
    "photos": [
      {
        "src": "images/items/AF-012-framed.webp",
        "alt": "Two-page Billabong ad with Sunny Garcia and a rose border, in two black frames"
      },
      {
        "src": "images/items/AF-012-left.jpg",
        "alt": "The left page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-013",
    "status": "available",
    "type": "diptych",
    "categories": [
      "diptychs",
      "articles",
      "shortboards"
    ],
    "title": "Tom Curren in Hawaii, two-page spread",
    "description": "Three-time world champion Tom Curren on a big Hawaiian wave, shot by Art Brewer. The right page tells the story of the 1991-92 winter on the North Shore.",
    "decade": "1990s",
    "yearSource": "printed",
    "price": 32.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "conditionNotes": [
      "Bright spots in the photos are light reflecting off the plexiglass"
    ],
    "photos": [
      {
        "src": "images/items/AF-013-framed.webp",
        "alt": "Tom Curren in a red jersey on a Hawaiian wave, with a page of text beside it, in two black frames"
      },
      {
        "src": "images/items/AF-013-left.jpg",
        "alt": "The left page without the frame"
      },
      {
        "src": "images/items/AF-013-right.jpg",
        "alt": "The right page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-014",
    "status": "available",
    "type": "single",
    "categories": [
      "articles",
      "shortboards"
    ],
    "title": "Ross Williams interview, Surfer Magazine",
    "description": "Ross Williams snapping hard at Off the Wall, above the opening of an interview by Brock Little about his grom days on the North Shore.",
    "magazine": "Surfer",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "conditionNotes": [
      "Bright spots in the photos are light reflecting off the plexiglass"
    ],
    "photos": [
      {
        "src": "images/items/AF-014-framed.webp",
        "alt": "Ross Williams on a green and yellow board above interview text, in a black frame"
      },
      {
        "src": "images/items/AF-014-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-015",
    "status": "available",
    "type": "single",
    "categories": [
      "articles",
      "shortboards"
    ],
    "title": "Aaron Lambert at Off the Wall, North Shore",
    "description": "Aaron Lambert locked inside a perfect blue tube, shot by Bilderback. The caption in the corner is all about inertia.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "conditionNotes": [
      "A thin strip of the next photo shows along the left edge, as printed",
      "Bright spots in the photos are light reflecting off the plexiglass"
    ],
    "photos": [
      {
        "src": "images/items/AF-015-framed.webp",
        "alt": "Aaron Lambert crouched inside a blue barrel, in a black frame"
      },
      {
        "src": "images/items/AF-015-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-016",
    "status": "available",
    "type": "single",
    "categories": [
      "articles",
      "shortboards"
    ],
    "title": "Chris Malloy and Garrett McNamara, Surfer Magazine",
    "description": "Two riders on one page. Chris Malloy at Rocky Point, shot by Balzer, and Garrett McNamara inside a Sunset Beach tube, shot by Kin Kimoto. Handwritten notes in the margin.",
    "magazine": "Surfer",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "photos": [
      {
        "src": "images/items/AF-016-framed.webp",
        "alt": "Page with two surf photos, Chris Malloy above and Garrett McNamara below, in a black frame"
      },
      {
        "src": "images/items/AF-016-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-017",
    "status": "available",
    "type": "single",
    "categories": [
      "longboards",
      "articles"
    ],
    "title": "Maureen Drummy at San Onofre, Sweet September",
    "description": "Maureen Drummy on the nose at San Onofre, from a story called Sweet September about a run of south swell. Shot by Ron Brazil.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 24.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Excellent",
    "conditionNotes": [
      "The Sweet September lettering runs off the bottom of the page"
    ],
    "photos": [
      {
        "src": "images/items/AF-017-framed.webp",
        "alt": "Maureen Drummy riding the nose of a red longboard under a blue sky, in a black frame"
      },
      {
        "src": "images/items/AF-017-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-018",
    "status": "available",
    "type": "single",
    "categories": [
      "black-and-white",
      "ads",
      "shortboards"
    ],
    "title": "Local Motion Hawaii ad, Kolohe Bloomfield",
    "description": "Grainy black and white of Kolohe Bloomfield for Local Motion Hawaii, with the old shop addresses running up the side.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "photos": [
      {
        "src": "images/items/AF-018-framed.webp",
        "alt": "Black and white Local Motion ad with Kolohe Bloomfield, in a black frame"
      },
      {
        "src": "images/items/AF-018-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-019",
    "status": "available",
    "type": "single",
    "categories": [
      "black-and-white",
      "ads",
      "shortboards"
    ],
    "title": "Body Glove ad, Ted Robinson",
    "description": "A striking black and white of Ted Robinson going vertical, with BODY GLOVE in letters you can read from across the room.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "conditionNotes": [
      "A short white scratch near the top right"
    ],
    "photos": [
      {
        "src": "images/items/AF-019-framed.webp",
        "alt": "Black and white Body Glove ad with Ted Robinson, in a black frame"
      },
      {
        "src": "images/items/AF-019-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-020",
    "status": "available",
    "type": "single",
    "categories": [
      "black-and-white",
      "ads",
      "shortboards"
    ],
    "title": "Life's a Beach ad",
    "description": "A gritty black and white barrel for Life's a Beach Surfgear, with that scowling face and big beat-up lettering.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "photos": [
      {
        "src": "images/items/AF-020-framed.webp",
        "alt": "Black and white Life's a Beach ad with a surfer under a heavy wave, in a black frame"
      },
      {
        "src": "images/items/AF-020-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-021",
    "status": "available",
    "type": "single",
    "categories": [
      "black-and-white",
      "ads",
      "shortboards"
    ],
    "title": "Spyder Surfboards ad, Billy Oswald",
    "description": "Billy Oswald smashing the lip for Spyder Surfboards. Choice of the New Generation.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "portrait",
    "condition": "Good",
    "photos": [
      {
        "src": "images/items/AF-021-framed.webp",
        "alt": "Black and white Spyder Surfboards ad with Billy Oswald, in a black frame"
      },
      {
        "src": "images/items/AF-021-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  {
    "id": "AF-022",
    "status": "available",
    "type": "single",
    "categories": [
      "black-and-white",
      "ads",
      "shortboards"
    ],
    "title": "Channel Islands Surfboards ad, Kelly Slater",
    "description": "Kelly Slater racing under a big dark wall of water for Channel Islands Surfboards.",
    "decade": "1990s",
    "yearSource": "estimate",
    "price": 22.99,
    "frame": "black-letter",
    "orientation": "landscape",
    "condition": "Good",
    "conditionNotes": [
      "Photographed through a photo mat, so the outer edges of the page may show a little more in person"
    ],
    "photos": [
      {
        "src": "images/items/AF-022-framed.webp",
        "alt": "Black and white Channel Islands ad with a surfer under a big wave, in a black frame"
      },
      {
        "src": "images/items/AF-022-front.jpg",
        "alt": "The page without the frame"
      }
    ],
    "alsoOn": [
      "depop"
    ]
  },
  /* TEST ITEM. Change "status" to "draft" to hide it. To buy it again, add "round": 2 */
  {
    "id": "AF-999",
    "status": "available",
    "test": true,
    "type": "single",
    "categories": [],
    "title": "Test",
    "description": "This is only here to check that checkout works. It isn’t a magazine page, and nothing ships.",
    "price": 1,
    "shipping": 1,
    "frame": "black-letter",
    "orientation": "portrait",
    "photos": [
      {
        "src": "images/items/AF-999-test.webp",
        "alt": "A blank test page in a black frame"
      }
    ]
  }
];
