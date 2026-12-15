# Bills Restrobar

Website for Bills Restrobar, a restaurant and bar in Braga. Built with React, TypeScript and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

## What's on the page

- Portuguese and English (PT/EN switch in the header, remembered between visits)
- A live "open now / closed" badge based on the opening hours, in Lisbon time
- About, house suggestions (Arroz Caramelizado, Imperium Gin), guest reviews, hours with today highlighted, address, map and contacts
- Reservations go to the restaurant's TheFork page; the phone number is a tap-to-call link
- Restaurant structured data (schema.org) in `index.html` for search engines

Content, such as hours, reviews and links, is in `src/main.tsx`. The opening hours appear in two places: `HOURS` in `src/main.tsx`, and the JSON-LD in `index.html`. Update both together.

Photos and the logo load from `https://bills-restrobar.netlify.app/assets/img/`. If that site goes away, copy the images into `public/` and change the `img()` helper. Fonts load from Google Fonts.
