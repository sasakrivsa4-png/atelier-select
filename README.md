# ATELIER SELECT

Responsive fashion storefront and editorial catalog.

## Live site

- Homepage: https://headless-cgntqtiygtw-sasakrivsa4-140b.wix-site-host.com/
- Curated catalog: https://headless-cgntqtiygtw-sasakrivsa4-140b.wix-site-host.com/catalog.html

## Catalog source

The catalog directory links to the official MD Fashion sections:
- Women: https://md-fashion.ua/store/women
- Men: https://md-fashion.ua/store/man
- Kids: https://md-fashion.ua/store/children
- Full catalog: https://md-fashion.ua/store

ATELIER SELECT provides its own editorial navigation and visual presentation. Product names, product photography, prices, sizes, availability, delivery, payment and checkout remain on MD Fashion. The site does not mirror MD Fashion inventory or claim that MD Fashion is the seller of ATELIER SELECT.

## Project structure

- `index.html`, `styles.css`, `home.js`: published homepage and interactions.
- `catalog.html`, `catalog.css`, `catalog.js`: MD Fashion directory, audience filters and local category search.
- `shop.html`, `shop.js`, `js/wix/`: existing Wix Stores V3 storefront integration.
- `game.html`, `raffles.html`: existing game and raffle pages.
- `login.html`, `account.html` and related scripts: existing member/account flows.
- `ANIMATION_CATALOG.md`: animation inventory and QA notes.

## Local preview

Serve the repository root with any static HTTP server. Do not open HTML files directly from disk if browser module imports are needed.

## Important integration notes

The MD Fashion catalog is linked as an external live assortment. A product feed/API, permission to reuse product photography and descriptions, and a commercial agreement or affiliate arrangement are required before importing their inventory into ATELIER SELECT or processing purchases locally.

The existing Wix Stores integration is preserved. Its catalog is separate from MD Fashion and can be used for products owned or licensed by ATELIER SELECT.
