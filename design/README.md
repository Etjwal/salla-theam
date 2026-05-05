# Design references

These files are the visual source of truth for the Tajawwal theme. They are **not** production code — the production target lives in `/theme`.

| File | Purpose |
|---|---|
| `home-page.html` | Canonical home page — all 9 sections, locked layout/copy |
| `product-turkey.html` | Canonical product detail page — Cappadocia scene, plan selector, tabs, coverage |
| `brand-system.html` | Logo lockups + full type scale |
| `brand-identity.html` | Early identity board — palette + applications |
| `styles.css` | Shared design-token stylesheet |
| `jsx/` | React components used in the prototypes (kept for reference) |

When porting to Twig in `/theme`, match these pixel-perfectly. OKLCH tokens, type stack, and copy are locked.
