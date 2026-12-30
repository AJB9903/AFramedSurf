# A-Framed

Framed original vintage surf magazine pages, 1970 to 2010. Plain HTML, CSS and JavaScript. Nothing to install and no build step.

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

1. Put photos in `images/items/`, named `AF-001-framed.jpg`, `AF-001-front.jpg`, `AF-001-back.jpg`. Capital letters matter.
2. Add an entry in `data/items.js`. The top of that file shows a full example.
3. Open `check.html`. Fix anything red.
4. Upload both to GitHub. Drag new files on top of the old ones. Never delete a folder first, because `data` and `images` hold other files the site needs.

Categories, filters, All pages, item pages and previous/next update by themselves.

Anything in `data/items.js` can be read by a curious visitor, drafts included. Don't put costs or private notes in it.

## Mark something sold

In `data/items.js`, find the id and change `"available"` to `"sold"`. The buy button disappears and a Sold stamp shows up.

Use the same number (`AF-001`) on the sleeve, on Depop and here. When one sells anywhere, take it down everywhere the same day.

## Turn on buying

For each item, make a Stripe Payment Link. Collect the shipping address, limit the number of payments to 1, and set the closed message to "Sorry, this one just sold. There was only one." Paste the link into that item's `buyLink`. Items without one say "Checkout opening soon".

The site can't see Stripe. When something sells, you still have to mark it sold here.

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
| One item | `item.html`, `js/item.js`, `css/item.css` |
| Saved | `saved.html`, `js/saved-page.js` |
| Philosophy and Drop 01 list | `about.html` |
| Requests | `request.html` |
| Stock | `data/items.js` |
| Frame sizes and materials | `data/frames.js` |
| Forms on or off | `js/config.js`, `js/forms.js` |
| Page flip | `css/base.css`, `js/flip.js` |
| Card design | `js/cards.js`, `css/shop.css` |
| Placeholder drawings | `js/drawings.js` |
| Item checker | `check.html`, `tools/` |

## Before launch

- Replace the photos in the cover wave (`images/wave-wide.webp`, `images/wave-tall.webp`). They're cut from other people's photos. Use shots you own or have licensed.
- Delete the `PH-` drawings from `data/items.js` once real pages are in.
- Add shipping cost, returns and a contact email somewhere buyers will see them.
