# Dzmitry Salavei — personal portfolio

Static portfolio for https://demonazgh.github.io/. No build step or runtime dependencies.

## Local preview

From the repository root:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Open `http://localhost:3000` on the same machine.

## Editing

- `index.html`: copy, product links, accessible markup, and illustrative product previews.
- `styles.css`: responsive layout, colors, typography, and reduced-motion support.
- `script.js`: category filters and the three small interactive examples.
- `bnr-map.svg`: physical map for the BNR Digital Archive preview. The city selector uses native radio buttons and CSS. Each story links directly to the bilingual archive.
- `portrait.jpg`: original portrait.
- `favicon.svg` and `social-card.png`: browser icon and social sharing image.

Fonts load from Google Fonts with system fallbacks. All projects and primary links remain accessible without JavaScript. The demos do not upload files, connect to Shopify, or save progress.

The map uses the archive’s [Natural Earth 5.1.2 extracts and city coordinates](https://github.com/DemonazGH/bnr-archive/blob/main/data/europe.md) and its [shield](https://github.com/DemonazGH/bnr-archive/blob/main/public/mark.svg). The SVG uses a D3 conic conformal projection with parallels 44° and 56°, rotation −15.6°, centre [0°, 50.7°], scale 970 and translation [220, 113] on a 440 × 226 canvas. Update the three marker positions in CSS if the projection changes.

ArticleFlow is marked **In development** until a public app URL is available. The CSV Change Guard beta and its synthetic online demo are linked separately. Product features were checked against the current repositories; avoid hard-coded test counts or installer sizes in product copy.

## Checks

```sh
node --check script.js
git diff --check
```

Before publishing, check 320px, 390px, 768px, 1024px, and 1440px layouts, keyboard navigation, all four demos, project filtering, JavaScript-disabled rendering, and reduced-motion preferences. On the archive map, use the arrow keys to switch cities and Tab to reach the selected story. GitHub Pages serves the files directly.
