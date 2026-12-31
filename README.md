# A-Framed

Framed original vintage surf magazine pages, 1970 to 2010. Plain HTML, CSS and JavaScript. Nothing to install. Netlify makes a ready-made page for every item each time it publishes, so you never create those by hand.

**Look at it now:** double-click `index.html`.

## Put it online (once)

1. **GitHub.** Make an account, press New repository, name it `aframed`, pick Private, tick "Add a README", press Create.
2. **Upload.** Unzip this project. In the repository press Add file, then Upload files. Open the unzipped folder, select everything *inside* it, drag it in, and press Commit changes. `index.html` must sit at the top level, not inside a folder.
3. **Check it.** You should see `netlify.toml` and the folders `css`, `data`, `images`, `js` and `tools`. If `.github` didn't upload, that's fine: Netlify runs the same check.
4. **Netlify.** Sign up with your GitHub account, import the `aframed` repository, leave every setting alone, press Deploy. You get a free web address.
5. **Domain.** Buy aframedsurf.com, then add it in Netlify under Domain management.

Don't host the shop on GitHub Pages. GitHub's rules don't allow online stores there.

After this, every change you commit on GitHub goes live by itself. If an item is broken, the update stops and the old site stays up.

## Add items

1. Put photos in `images/items/`, named `AF-001-framed.webp` (the frame with no background), `AF-001-front.jpg`, `AF-001-back.jpg`. Capital letters matter.
2. Add an entry in `data/items.js`. The top of that file shows a full example.
3. Open `check.html`. Fix anything red.
4. Upload both to GitHub. Drag new files on top of the old ones. Never delete a folder first, because `data` and `images` hold other files the site needs.

Categories, filters, All pages, item pages and previous/next update by themselves.

Anything in `data/items.js` can be read by a curious visitor, drafts included. Don't put costs or private notes in it.

## When something sells

**On the site:** nothing to do. Stripe locks that page after one payment, and the Sold stamp shows up within a minute or two.

**On Depop or in person:** in `data/items.js`, find the id and change `"available"` to `"sold"`. Do it the same day. Until you do, someone can still buy it here.

**Refunded and back up for sale:** add `"round": 2` to that item. Use 3 the next time, and so on.

## Turn on buying

1. In Stripe, switch to test mode. Make a **restricted key** called `A-Framed` with **Write** on Products, Prices, Payment Links and Shipping Rates. Leave everything else on None.
2. In Netlify, open Environment variables and add `STRIPE_KEY` with that key as the value. Mark it as secret. Then redeploy, because Netlify only picks up a new key on the next deploy. Open `/check.html` on the live site to see if checkout is on, and if not, why. Never put a key in GitHub, a chat or an email.
3. Deploy. The site shows a yellow "Test mode" tag. Buy something with Stripe's test card, 4242 4242 4242 4242.
4. When it works, make the same key in live mode, replace the value in Netlify, and deploy again.

If Stripe refuses something, the reason is in Netlify under Logs, Functions.

Shipping prices and countries are in `data/shop.js`. Item prices are in `data/items.js`. Change either one and checkout picks it up on the next deploy.

## Turn on the forms

1. In Netlify, turn on form detection under Forms, then redeploy.
2. In `js/config.js` change `forms: "off"` to `forms: "netlify"`.
3. Send yourself a test from both forms, check they show up in Netlify, and set up email alerts.

Until then both forms say they aren't connected and can't be sent.

## What's where

| Page | File |
| --- | --- |
| Cover | `index.html`, `css/landing.css` |
| Shop front | `journey.html`, `js/journey.js` |
| Categories | `diptychs.html`, `covers.html`, `shortboards.html`, `longboards.html`, `black-and-white.html`, `articles.html`, `ads.html`. Words and colors are in each file. Cards come from `js/category.js` |
| All pages | `all.html`, `js/all.js` |
| One item | `item.html`, `js/item-view.js`, `js/item.js`, `css/item.css` |
| Zoom | `js/zoom.js` |
| Ready-made item pages and sitemap | `tools/build-pages.js` |
| Shipping and help page | `shipping.html`. Returns are in `data/shop.js`, email is in `js/config.js` |
| Saved | `saved.html`, `js/saved-page.js` |
| Philosophy and Drop 01 list | `about.html` |
| Requests | `request.html` |
| Stock | `data/items.js` |
| Frame sizes and materials | `data/frames.js` |
| Shipping price and countries | `data/shop.js` |
| Checkout and sold tracking | `netlify/`, `js/shop.js` |
| Forms on or off | `js/config.js`, `js/forms.js` |
| Page flip | `css/base.css`, `js/flip.js` |
| Card design | `js/cards.js`, `css/shop.css` |
| Placeholder drawings | `js/drawings.js` |
| Item checker | `check.html`, `tools/` |

## Before launch

- Replace the photos in the cover wave (`images/wave-wide.webp`, `images/wave-tall.webp`). They're cut from other people's photos. Use shots you own or have licensed.
- Add your returns policy and a contact email somewhere buyers will see them.
