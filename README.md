# Bucătarul copiilor: website

An Astro static site built around one idea, "Meniul săptămânii": the weekly menu every Romanian kindergarten pins on its door, turned into the interactive centrepiece of the home page.

## Run

```bash
npm install
cp .env.example .env      # PUBLIC_DRAFT=true shows shot IDs in photo placeholders
npm run dev               # http://localhost:4321
npm run build && npm run preview
```

## Structure

| Path | What it is |
|---|---|
| `src/styles/tokens.css` | Colours (milk, parsley, tomato, yolk, mint), type scale, radii, motion tokens |
| `src/data/site.ts` | Contacts and navigation, defined once |
| `src/data/menu.ts` | The 4-week menu cycle (sample dishes) and `cycleStart`. **Replace with Marius's real A4 sheet** |
| `src/data/faq.ts` | FAQ. `confirmed: false` answers appear only in draft mode |
| `src/components/MenuBoard.astro` | The signature interactive weekly menu (4-week cycle: week buttons + day tabs, "acum"/"azi" tags once `cycleStart` is set) |
| `src/components/Photo.astro` | Photo slot: a placeholder until the real image is passed as `src` |
| `src/components/OfferForm.astro` | Offer form, posts to `public/trimite-oferta.php` (PHP mail on the cPanel host), with variants `full` / `short` / `event` |
| `src/assets/logo/*.svg` | Official logo traced to vector: horizontal, mark and stacked versions |
| `tools/` | Logo trace, favicon/OG generator, screenshot, overflow, axe and functional scripts |

## Restructure (Dec 2026, client brief)
- Menu as in the client's mockups: `/catering-gradinite`, `/evenimente` (hub for `/evenimente-sportive`, `/evenimente-private`,
  `/meniul-zilei`), `/meniu`, `/despre`. `/contact`: one form, four kinds (`?tip=copii|birou|privat|sport`).
- Photos are never shown above their own pixel size; when originals arrive, replace the files and enlarge the layouts.
- Client documents of Dec 2026 (nutritionist, separate pans for allergies, prices, story) are published as written.
  Child photos stay out until the parents' written consent exists.
- `public/photos/reale`: real photos; most are small crops from the client's mockups, to be replaced by originals.
- Office menu: fill `src/data/menu-birou.ts`; until then the page shows "menu coming soon".
- Event galleries: `node tools/galerii.mjs <private|sportive> "<folder cu poze>" "Titlu"` → resized webp in
  `public/poze-galerii/...`; albums appear automatically (`src/data/galleries.ts`). The live site shows the
  "Galerii foto" card only once a category has albums.

## Online orders (/comenzi)
- Catalog, packages and the current promotion live in `src/data/comenzi.ts`. Orders go by email to Marius
  (same PHP handler, kind `comanda`); no online payment, he confirms by phone.
- `example = true` keeps the page on "orders open soon" on the live site until real products and prices are in.
- `campaign` (now Christmas 2026) puts a promotion on top until its deadline; after it the page switches to
  the regular shop in the browser by itself. Next promotion: copy the block, change texts, dates, products.

## Before launch

1. **Form:** handled by `public/trimite-oferta.php` on the cPanel host: emails marius@bucatarulcopiilor.ro and keeps a copy in `~/oferte-site.log` (outside public_html). Send a test request after every upload. In cPanel, *Email Deliverability* should show SPF/DKIM as valid.
2. **Photos:** pass `src="/photos/xx.jpg"` to each `<Photo shot="…">`. Shot IDs are in the plan's shot list (menu plates M1-1 … M4-5, i.e. week-day; P1–P4, A1–A3, C1, E1–E8, K1–K3).
3. **Draft mode:** set `PUBLIC_DRAFT=false` for production. This hides shot labels, unconfirmed FAQ answers and editor notes.
4. **Logo:** replace the trace with the vector original if the client has one.
5. **Legal:** have the privacy text reviewed. Add an analytics/consent banner if GA4 is kept.
6. **Menu cycle:** set `cycleStart` in `src/data/menu.ts` to the Monday a "Săptămâna 1" began.
7. **Domain:** deploy to Cloudflare (Workers static assets or Pages). `/landing` already redirects to `/`.

## Copy that still needs the client's confirmation
- The 4-week menu (dish names) and the cycle start date.
- Different portions per age group (creșă / grădiniță / afterschool).
- The chef quote on the home page and the story on `/despre`.
- Thermal containers for delivery.
- "Ajustăm împreună" (adjusting the menu based on feedback).
- Allergens being marked on every menu.
- FAQ answers flagged "de confirmat": delivery area, minimum number of children, menu changes, DSVSA authorisation.
- Response time in the form's success message ("in at most one working day").
- Partner names and quotes. The testimonials section stays out until real, approved quotes exist.
