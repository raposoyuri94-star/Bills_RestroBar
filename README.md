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
- Menu navigation groups food, cocktails and gin, wine and sparkling, beer and spirits, and coffee; mobile visitors choose categories from a dropdown
- Menu dish names and descriptions switch between Portuguese and English; product and wine names retain their original spelling
- Dietary guidance invites guests to check ingredients and preparation with the team; individual dietary or allergen labels need confirmation from the kitchen
- Restaurant structured data (schema.org) in `index.html` for search engines

Content, such as hours, reviews and links, is in `src/main.tsx`. English menu translations are in `src/menu-translations.ts`, and menu navigation styles are in `src/menu.css`. Keep translations updated when adding dishes or changing their descriptions. The opening hours appear in two places: `HOURS` in `src/main.tsx`, and the JSON-LD in `index.html`. Update both together.

The displayed photos, logo, and favicon are served from `public/images/`. The original restaurant images have been copied without visual changes. Fonts load from Google Fonts. The social preview image URLs in `index.html` still point to the original public site; update them to absolute URLs on the final production domain when deploying.
