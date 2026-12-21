# Lap Store

An online storefront for imported laptops, in Arabic, built with React and Vite.

Customers browse the catalogue, read the specs that matter for a used machine (condition, processor, RAM, storage, screen), add laptops to a cart and finish the order through WhatsApp.

**Live:** https://lap-store-two.vercel.app

## What is in it

- A product catalogue with a card per laptop: price, processor, RAM, storage, screen size, condition and warranty
- A cart and a checkout page
- An Arabic interface that reads right to left
- Deployed on Vercel

## Run it

```bash
npm install
npm run dev
```

Build for production with `npm run build`; the output goes to `dist/`.

## Stack

React 18, Vite, React Router, plain CSS.

## Note on the data

The catalogue is sample data (seven laptops) and the product photos are placeholders from Unsplash. The storefront is real and deployed; the inventory is not a live stock list.
