# ROLEX — A Perpetual Tribute

A fan-made, single-scroll tribute site for Rolex, built with vanilla HTML, CSS, and JavaScript. Not affiliated with or endorsed by Rolex SA.

## Structure

```
.
├── index.html   Markup and page content
├── style.css    All styling (fonts, layout, animations, theme)
├── script.js    Scroll-driven canvas sequence animation + interactions
└── README.md    This file
```

## Features

- **Cinematic scroll intro** — a 150-frame image sequence rendered to a `<canvas>` and scrubbed via scroll position, creating a watch "unveiling" animation.
- **About** — brand story section ("An Icon, Wound by Hand").
- **Timepieces** — featured watch studies ("Four Studies in Time").
- **Brands We Love** — related/complementary brand callouts.
- **Made to Be Worn** — lifestyle/wearer section.
- **What Owners Say** — testimonials/reviews.
- **Get in Touch** — contact section.
- Fully responsive layout with a dark forest-green, gold, and parchment palette, using Cinzel, EB Garamond, and Jost typefaces from Google Fonts.

## Running locally

No build step or dependencies required. Just open `index.html` directly in a browser, or serve the folder with any static server, e.g.:

```bash
npx serve .
```

or

```bash
python3 -m http.server
```

Then visit `http://localhost:<port>`.

## Notes

- `script.js` is large (~4.6 MB) because it embeds the base64-encoded 150-frame image sequence used for the scroll animation. This is expected and not an error.
- Google Fonts are loaded via CDN (`fonts.googleapis.com`), so an internet connection is needed for fonts to load correctly; the layout will still work offline with fallback fonts.
- Keep all three files (`index.html`, `style.css`, `script.js`) in the same directory — `index.html` references the other two by relative path.
- 
