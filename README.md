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
- `portrait.jpg`: original portrait.
- `favicon.svg` and `social-card.png`: browser icon and social sharing image.

Fonts load from Google Fonts with system fallbacks. All projects and primary links remain accessible without JavaScript. The demos use fixed sample data; they do not upload files, connect to Shopify, or save progress.

ArticleFlow is marked **In development** until a public app URL is available. The CSV Change Guard beta and its synthetic online demo are linked separately. Product features were checked against the current repositories; avoid hard-coded test counts or installer sizes in product copy.

## Checks

```sh
node --check script.js
git diff --check
```

Before publishing, check 320px, 390px, 768px, 1024px, and 1440px layouts, keyboard navigation, all three demos, project filtering, JavaScript-disabled rendering, and reduced-motion preferences. There is no bundling step; the site can be served directly by GitHub Pages.
