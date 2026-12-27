# ATELIER SELECT — Animation Catalog

Stage 2 · Homepage and shared visual system · QA revision

All effects use native CSS and browser JavaScript. No GSAP, Lottie, Rive or other animation runtime is loaded.

| Name | Page | Appearance and trigger | Library | File / component | QA notes |
|---|---|---|---|---|---|
| Editorial image zoom | Homepage | Subtle image scale on pointer hover; disabled for touch-only devices | Native CSS transitions | styles.css — .as-hero-photo, .as-category, .as-editorial-image | Uses transform only; no layout shift. |
| Section reveal | Homepage | Sections fade in and rise slightly when entering viewport | IntersectionObserver + CSS | home.js and styles.css — [data-reveal], .as-reveal | Runs once per section; disabled when reduced motion is requested. |
| Infinite editorial ticker | Homepage | Brand phrase ribbon scrolls continuously | CSS keyframes | styles.css — .as-marquee-track, @keyframes as-marquee | Reduced-motion mode stops the ticker. |
| Navigation underline | Homepage | Underline extends on hover/focus within navigation | CSS transitions | styles.css — .as-nav | Keyboard focus remains visible. |
| Mega-menu reveal | Homepage | Dropdown fades and rises on hover/focus | CSS transitions | styles.css — .as-mega | Desktop only; mobile uses vertical navigation. |
| Mobile menu icon | Homepage | Two lines rotate into close icon | CSS transitions + vanilla JS | home.js and styles.css — .as-menu-toggle | aria-expanded updated; menu actions close the menu. |
| Search dialog | Homepage | Dialog fades/rises; opens from search and closes by backdrop, close button or Escape | CSS transitions + vanilla JS | index.html and home.js — .as-overlay | Filters navigation suggestions only, not product inventory. |
| Favorites drawer | Homepage | Right panel slides in from header or mobile menu | CSS transform + vanilla JS | index.html and home.js — .as-drawer | Empty demo state; no persistence or product binding. |
| Cart drawer | Homepage | Right panel slides in from header | CSS transform + vanilla JS | index.html and home.js — .as-drawer | Empty demo state; no checkout/payment. |
| Button and icon feedback | Homepage | Contrast, hover lift/color and keyboard focus ring | CSS transitions | styles.css — .as-button, .as-icon-btn, :focus-visible | Focus styles visible for keyboard navigation. |
| Reduced-motion mode | Homepage | Stops ticker and minimizes non-essential transitions/animations | prefers-reduced-motion media query | styles.css | Reveal sections remain visible without motion. |

## Hero behavior
The hero is a single editorial image, not a carousel. There are no slide controls, pagination dots or slide transitions to test. The counter was corrected to a static editorial label so it no longer implies a four-slide slider.

## Responsive image delivery
The hero uses srcset/sizes so mobile devices can select a smaller image source. Editorial image quality parameters were reduced slightly while preserving the same photography and crop intent. Remaining image crops use object-fit: cover with section-specific object-position rules.

## Dependencies
- JavaScript: browser-native ES2015+; no package manager required.
- Animation runtime libraries: none.
- Fonts: Google Fonts CSS — DM Sans and Playfair Display.
- Images: existing Unsplash editorial photography.

## Scope and limitations
- Search is navigation/category suggestion filtering, not product search.
- Favorites and cart are visual empty-state prototypes; no persistence, checkout or backend.
- Profile and catalog destinations are links to existing pages; their page workflows are not implemented by homepage UI.
