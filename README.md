# Lap Store

An Arabic storefront for imported laptops, built with React and Vite. Customers
browse a catalogue of used machines, add laptops to a cart and send the order
to the shop on WhatsApp.

**Live:** https://lap-store-two.vercel.app

## What this is

A **frontend only** application. There is no backend anywhere in this repository
or behind the live site: no server, no database, no API calls, no accounts and no
payment provider.

Everything the page shows comes from two places:

- the catalogue, a plain JavaScript array in `src/products.js`
- the cart, which lives in React state inside `src/App.jsx`

Because of that, the cart is empty again after a page reload. The checkout page
lists every line with its quantity and the running total, and its button opens a
WhatsApp chat with the whole order written out. Nothing leaves the browser until
the customer presses send in WhatsApp, and there is no payment anywhere in the
app.

## The data is demo data

The seven laptops, their prices and their specifications are **sample data**,
not a stock list. The product photos are placeholder images from Unsplash, and
the phone number, WhatsApp number and email address on the contact page are
placeholders too. Nothing in this repository is for sale, and the prices are not
real prices.

## Features

- A catalogue of seven laptops, each card showing price, processor, RAM, storage,
  screen size and a photo
- A cart: add a laptop, raise or lower its quantity, remove the line, and see the
  running total
- A checkout page that lists each line with its quantity and line total, and a
  button that opens WhatsApp with the order as the message text
- Pages for home, the catalogue, about and contact
- An Arabic, right to left interface
- A production build served by Vercel

## Technologies

| What | Used for |
| --- | --- |
| React 18 | the interface and the cart state |
| Vite 6 | the dev server and the production build |
| React Router 7 | the page routes |
| Plain CSS | the styles, one stylesheet per component or page |
| Vitest, jsdom, React Testing Library | the tests |
| Vercel | hosting |

## Screenshots

All of these are real screenshots of the built app running locally with
`npm run build && npm run preview`, taken at 1440 by 900 and, for the mobile
views, at 390 by 844.

| Home | Catalogue |
| --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Catalogue page](docs/screenshots/products.png) |

| Cart with two laptops | Empty cart |
| --- | --- |
| ![Cart with two laptops](docs/screenshots/cart.png) | ![Empty cart](docs/screenshots/cart-empty.png) |

| Checkout with the same order |
| --- |
| ![Checkout page with two lines, their quantities and the WhatsApp order button](docs/screenshots/checkout.png) |

| Home on a phone | Catalogue on a phone | Cart on a phone |
| --- | --- | --- |
| ![Home page at 390 pixels wide](docs/screenshots/home-mobile.png) | ![Catalogue at 390 pixels wide](docs/screenshots/products-mobile.png) | ![Cart at 390 pixels wide](docs/screenshots/cart-mobile.png) |

## Empty and error states

What the code actually does today:

- **Empty cart.** `Cart` shows `السلة فارغة` and nothing else. See the empty cart
  screenshot above.
- **Empty checkout.** `Checkout` shows `السلة فارغة`.
- **No products.** There is no such state. `ProductList` maps over the array it is
  given, so an empty catalogue would render the heading over an empty grid with no
  message. The catalogue is a hard coded array, so this does not happen in practice.
- **A failed load.** There is no load to fail: the catalogue is imported, not
  fetched, so there is no loading state, no retry and no error message. The one
  thing that can fail is a product photo, which comes from Unsplash over the
  network. If a photo fails, the browser shows a broken image; there is no
  fallback image and no `onError` handler.
- **An unknown route.** There is no catch-all route, so an unknown URL renders the
  navigation bar and an empty page below it. There is no error boundary either.

## Tests

The cart logic lives in `src/cart.js` and the order message in `src/whatsapp.js`,
separate from the components, so both can be tested on their own. `src/cart.test.js`
covers adding a laptop, adding the same laptop twice, removing a line, changing a
quantity, dropping a line when its quantity goes to zero, and the total.
`src/whatsapp.test.js` checks the order text and the WhatsApp link it builds.
`src/Cart.test.jsx` and `src/Checkout.test.jsx` cover the empty states, the
buttons, the quantities on the checkout page and its WhatsApp link. `src/App.test.jsx`
walks the real path a customer takes: add a laptop, open the cart, press the
checkout button and land on a checkout page that still has the laptop in it.

```bash
npm install
npx vitest run     # 25 tests, 5 files
npm test           # the same suite in watch mode
```

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Build for production with `npm run build`; the output goes to `dist/` and
`npm run preview` serves it.

## Technical decisions

- **React with Vite, no backend.** The storefront is static, so it deploys anywhere and costs nothing to keep up; there is nothing to run or secure.
- **The catalogue is a plain array in `src/products.js` rather than a CMS.** The stock is demo data, and a CMS would be a service to maintain for data that does not change.
- **The cart is React state, not `localStorage`.** A reload starts clean, which keeps the storefront honest about what it does: it builds an order and hands it to WhatsApp, it does not keep a basket across visits.
- **Right-to-left is set on the document with CSS**, so the layout rules are the same in both directions.

## Problems hit and how they were fixed

- The repository carried a committed build output and the leftovers of the template it started from, which made it look like a build artefact dump. Both were removed, and the build output is ignored.
- The navigation and the cart were unusable on a phone. The layout was reworked so both stay reachable at a small width.
- The dependencies were pinned to versions with known advisories. They were moved to patched versions.

## Known limitations

- **The cart empties when the page is refreshed.** It is held in React state, not
  in the browser's storage, so a reload starts with an empty cart. That is
  deliberate for a demo storefront: nothing is kept between visits.
- **The WhatsApp number is a placeholder.** There is no payment: an order leaves
  the app as a WhatsApp message, and that message goes to the demo number used
  across the site, so the chat opens with the wrong number until the real one is
  put in `src/whatsapp.js`.
- `src/pages/Product.jsx` is an empty file and no route uses it; there is no single
  product page.
- The contact details are placeholders.

## Licence

MIT; see [LICENSE](LICENSE).
