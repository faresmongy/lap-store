# Lap Store

An Arabic storefront for imported laptops, built with React and Vite. Customers
browse a catalogue of used machines, add laptops to a cart and see the total.

**Live:** https://lap-store-two.vercel.app

## What this is

A **frontend only** application. There is no backend anywhere in this repository
or behind the live site: no server, no database, no API calls, no accounts and no
payment provider.

Everything the page shows comes from two places:

- the catalogue, a plain JavaScript array in `src/products.js`
- the cart, which lives in React state inside `src/App.jsx`

Because of that, the cart is empty again after a page reload, and nothing is
submitted anywhere. The checkout page lists the items and their total and shows
a `Pay Now` button, but that button has no handler: no order is created, no
message is sent, no money moves.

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

| Home on a phone | Catalogue on a phone |
| --- | --- |
| ![Home page at 390 pixels wide](docs/screenshots/home-mobile.png) | ![Catalogue at 390 pixels wide](docs/screenshots/products-mobile.png) |

## Empty and error states

What the code actually does today:

- **Empty cart.** `Cart` shows `السلة فارغة` and nothing else. See the empty cart
  screenshot above.
- **Empty checkout.** `Checkout` shows `Your cart is empty`.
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

The cart logic lives in `src/cart.js`, separate from the components, so it can be
tested on its own. `src/cart.test.js` covers adding a laptop, adding the same
laptop twice, removing a line, changing a quantity, dropping a line when its
quantity goes to zero, and the total. `src/Cart.test.jsx` covers the empty state
and the buttons, and `src/App.test.jsx` checks that the storefront renders with
its catalogue.

```bash
npm install
npx vitest run     # 18 tests, 3 files
npm test           # the same suite in watch mode
```

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Build for production with `npm run build`; the output goes to `dist/` and
`npm run preview` serves it.

## Known limitations

- The navigation bar does not collapse on narrow screens: at 390 pixels the last
  two links are cut off, as the mobile screenshot shows.
- The cart is not saved, so a reload empties it.
- There is no payment and no order: the checkout page only lists the cart.
- `src/pages/Product.jsx` is an empty file and no route uses it; there is no single
  product page.
- The contact details are placeholders.

## Licence

MIT; see [LICENSE](LICENSE).
