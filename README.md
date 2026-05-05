# Tajawwal — Salla Twilight Theme

Tajawwal (تجول — "to roam") is a digital eSIM data-roaming brand for young Saudi travelers. This repo holds the brand design references and the in-progress Salla Twilight theme.

```
.
├── design/          # Static HTML/JSX prototypes — source of truth for visuals
│   ├── home-page.html
│   ├── product-turkey.html
│   ├── brand-system.html
│   ├── brand-identity.html
│   ├── styles.css
│   └── jsx/
└── theme/           # Salla Twilight theme (Twig + assets)
    ├── twilight.json
    ├── package.json
    └── src/
        ├── views/
        │   ├── layouts/master.twig
        │   ├── pages/home/index.twig
        │   ├── pages/product/index.twig
        │   └── components/{header, footer, home, product}/
        ├── assets/{styles, scripts, images, fonts}/
        └── locales/{ar, en}.json
```

The HTML files in `/design` are **design references** — not production code. The theme in `/theme` is what gets pushed to Salla.

---

## 1. Get your Salla credentials (one-time)

You haven't created the theme in the Salla Partners Portal yet, so do this first:

1. Go to **https://salla.partners** and sign in.
2. Create a partner account if you don't have one.
3. From the dashboard, go to **My Apps & Themes → Themes → Create New Theme**.
4. Fill in the metadata (name "Tajawwal", short description, etc.).
5. Salla will give you a **Theme ID** and **Client Secret**. Keep them — the CLI needs them.

Reference: https://docs.salla.dev/421877m0.md

## 2. Install the Salla CLI

```bash
npm install -g @salla.sa/cli
salla --version
salla login        # opens a browser to authorize the CLI
```

Reference: https://docs.salla.dev/429774m0.md

## 3. Push to GitHub

```bash
cd tajawwal-salla-theme
git init
git add .
git commit -m "Initial commit: design refs + Twilight theme scaffold"

# create the repo on GitHub first (gh CLI shortcut shown), then:
gh repo create tajawwal-salla-theme --private --source=. --push

# OR, if you created the repo manually on github.com:
git branch -M main
git remote add origin git@github.com:<your-username>/tajawwal-salla-theme.git
git push -u origin main
```

## 4. Run the theme locally

```bash
cd theme
npm install
salla theme start         # links theme to your Salla store + serves it
```

The CLI opens a tunnel and gives you a preview URL on your dev store. Edit Twig/CSS — it hot-reloads.

When the scaffold is ready to publish:

```bash
salla theme publish
```

Reference: https://docs.salla.dev/421878m0.md

---

## What's already wired

- **Tokens.** OKLCH palette + 4-font stack defined in `master.twig` and `assets/styles/app.css`.
- **Master layout.** RTL, fonts, hooks (`salla.hook('head')`, `body_start`, `body_end`), header/footer includes.
- **Home page.** All 9 sections from the design, each as its own component partial.
- **Product page.** Salla web components (`salla-add-product-button`, `salla-quantity-input`, `salla-rating`), tabs, coverage, related.
- **Locales.** Arabic + English.
- **twilight.json.** Color settings, font config, section flags, RTL feature.

## What still needs work (in order)

1. **Register theme in Partners Portal** → get Theme ID → drop it into `twilight.json` and `salla theme start`.
2. **Per-country illustrations.** Build `views/components/product/scenes/turkey.twig`, `japan.twig`, etc. by porting each SVG from `/design/home-page.html` (and the Cappadocia scene from `/design/product-turkey.html`).
3. **Wire data.** Replace `|default(...)` placeholders in section partials with real Salla data once you've added products in the dashboard.
4. **Custom fields.** Define `country_code`, `allowance`, `days`, `is_5g`, `cities`, `carriers`, `scene` on the Tajawwal product type in Salla.
5. **Coupon.** Bind `TAJAWWAL25` to a real Salla coupon.

## Brand notes

See `design/home-page.html` for the canonical look. The OKLCH tokens in `master.twig` are locked. Buttons use **hard offset shadows** (e.g. `4px 4px 0 var(--ink)`) and **99px pill radius**. Illustrations use **stroke-width 2.5–3.5** with **stroke-linejoin: round**.
