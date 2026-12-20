# Princesaisco Global Service Limited website

Next.js (App Router, JavaScript) with Tailwind CSS v4. Animations are CSS only.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Where to change things

| What | File |
| --- | --- |
| Phone numbers, addresses, email, general WhatsApp number, branch WhatsApp numbers | `lib/site.js` |
| Products, specifications | `lib/products.js` |
| Logo | `public/logo.png` (roof icon; the company name is typed text beside it) |
| Colours | top of `app/globals.css` |
| Button style and corner radius | `lib/ui.js` (`rounded-md`) |

## Branch quotes

The quote form asks the visitor to pick a branch (Lagos head office, Osogbo or Ejigbo).
The WhatsApp message opens addressed to that branch's `whatsapp` number in `lib/site.js`.
The contact form works the same way and also offers "Any branch" (the general number
+234 803 378 6437).

Please check these in `lib/site.js` before launch:
- `792223699` (Lagos) has 9 digits and `81554223171` (Osogbo) has 11. Nigerian mobile numbers
  have 10 digits after +234, so one of each may have a typo. They are shown as written but are
  not tap-to-call links until corrected.
- Each branch `whatsapp` value is its first phone number. Change it to the number that is
  actually on WhatsApp.

## Photos

Put your own photos in `public/products/` (names are listed in
`public/products/PUT-PHOTOS-HERE.txt`).

- `hero.jpg`: the full-width background of the home page hero. Use a wide landscape photo,
  about 1920 x 1080 px, with the subject towards the right because the text sits on the left.
  Until it exists, a blue background with a flange drawing is shown.
- `<product-slug>.jpg`: the photo for that product. Products without one keep an illustration.

After adding photos restart `npm run dev` (or run `npm run images`).

## Footer year

The footer year comes from the visitor's browser clock (`components/Year.js`), so it changes
from 2026 to 2027 on 1 January with no edit.

## Structure

```
app/            pages: home, products, products/[slug], quote, about, contact
components/     Header, Footer, BranchCard, BranchPicker, forms, Catalog, FlangeHero ...
lib/            site.js (company and branches), products.js, ui.js
scripts/        scan-images.mjs (finds photos in public/products)
```
