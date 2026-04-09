# Saw Saw Theme — Q/A Test Plan

This plan drives the Playwright MCP server (configured in `~/.claude.json`) to
verify every bug the recent refactor fixed and guard against regressions. Every
check is scoped to the saw‑saw theme being active on the storefront.

## Prerequisites

1. **Restart Claude Code** so the MCP client picks up the new `playwright`
   server. After restart, `/mcp` should list `playwright` with status
   `connected`.
2. The storefront dev server must be running:
   ```bash
   cd numu-egyptian-bazaar
   bun dev
   ```
   (default: `http://localhost:8081`)
3. The store database entry must have saw-saw as its active external theme.
   Check `theme_settings.external_theme.theme_id === "saw-saw"`.
4. Saw-saw theme must have been rebuilt at least once after the recent
   refactor so the new bundles are current:
   ```bash
   cd saw-saw-theme && npm run build
   ```

## Base URLs to test

| Alias | URL | Expected override |
|---|---|---|
| `HOME` | `http://localhost:8081/` | saw-saw HomePage |
| `PRODUCTS` | `http://localhost:8081/products` | saw-saw ProductsPage |
| `PRODUCT` | `http://localhost:8081/product/<first product id>` | saw-saw ProductDetailPage |
| `CONTACT` | `http://localhost:8081/contact` | saw-saw ContactPage |
| `PROFILE` | `http://localhost:8081/profile` | default (no override) |

---

## Test Suite

### T1 — LTR document direction

**Bug this catches:** [`app/layout.tsx`](../numu-egyptian-bazaar/app/layout.tsx) used to hardcode `<html lang="ar" dir="rtl">`, so the storefront was RTL Arabic regardless of the active theme.

**Steps (on every URL in the table above):**
1. `browser_navigate` → URL
2. `browser_evaluate` → `document.documentElement.getAttribute('dir')`
3. `browser_evaluate` → `document.documentElement.getAttribute('lang')`
4. `browser_evaluate` → `document.documentElement.getAttribute('data-theme')`

**Pass criteria:** all three equal `ltr`, `en`, `saw-saw` respectively, **on the first HTML response** (not after a delay).

**Fails if:** any page returns `rtl` / `ar` / `modern`. That would mean the bootstrap script in `<head>` didn't run or the store config isn't resolving the external theme server-side.

---

### T2 — Zero-flash theme boot

**Bug this catches:** the old storefront put the modern palette in plain `:root`, so every page showed the modern theme for ~100ms before `data-theme="saw-saw"` got applied by a useEffect. Users perceived this as a brief Skeuomorphic / modern flash.

**Steps:**
1. `browser_navigate` → `HOME` with a cold cache (use an incognito/private context via `browser_new_tab`)
2. Immediately `browser_evaluate` → read `getComputedStyle(document.body).backgroundColor` as fast as possible
3. Repeat 5 times with `browser_wait_for` 50ms between reads
4. `browser_navigate` → `CONTACT` (the original "Skeu flashes → Saw Saw" reproducer)
5. Take a `browser_screenshot` within the first 200ms of the click
6. Read `getComputedStyle(document.body).backgroundColor` again

**Pass criteria:** every background-color sample is within ±5 per RGB channel of `rgb(253, 249, 242)` (the saw-saw `--background` `#fdf9f2`). Screenshot of the contact-page navigation shows **only** the saw-saw palette — no dark teal (modern), no cream/brown (Skeu), no blue (tech-wave).

**Fails if:** any sample is outside tolerance, or the screenshot contains non-saw-saw colors. Root cause would be the `:root` leakage I moved into `:root:not([data-theme])` — revert means the CSS scope is wrong again.

---

### T3 — No hydration mismatch warnings

**Bug this catches:** [`src/views/ProductsPage.tsx:16`](../numu-egyptian-bazaar/src/views/ProductsPage.tsx#L16) and six sibling views called `resolveComponent("PageName")` at render time. SSR returned null (no theme registered yet), the client returned the override. Every page logged _"Hydration failed because the server rendered HTML didn't match the client"_.

**Steps (for each URL):**
1. Open `browser_new_tab` with an empty console collector
2. `browser_navigate` → URL
3. `browser_console_messages` → collect everything emitted during navigation + the first 2 seconds after load
4. Filter for messages containing any of:
   - `Hydration failed`
   - `did not match`
   - `Text content does not match`
   - `Warning: Expected server HTML`

**Pass criteria:** zero matches on **every** URL.

**Fails if:** any hydration warning fires. That means `usePageOverride` isn't gating the override with `mounted`, or one of the view files still calls `resolveComponent` directly.

---

### T4 — No "missing key prop" warnings

**Bug this catches:** the broken JSX shim in `@numu/theme-sdk`'s Vite plugin used to drop positional `key` args on every `jsxs` call, making React log missing-key warnings for every static sibling group (every `.map()`, every SVG with multiple `<path>` children). The fix is in [`saw-saw-theme/vite.config.ts`](./vite.config.ts).

**Steps:**
1. `browser_navigate` → `HOME`
2. `browser_console_messages` → collect
3. Filter for `Each child in a list should have a unique "key" prop`
4. Repeat on `PRODUCTS`, `PRODUCT`, `CONTACT`

**Pass criteria:** zero matches.

**Fails if:** any match. Root cause would be the dist bundles are stale (rerun `npm run build`) or the corrected shim in `vite.config.ts` got overwritten.

---

### T5 — No Arabic characters visible on any saw-saw page

**Bug this catches:** several hardcoded Arabic strings used to leak through. The saw-saw theme override components are meant to render 100% English.

**Steps:**
1. `browser_navigate` → each URL in the table
2. `browser_evaluate` → `document.body.innerText`
3. Match against regex `/[\u0600-\u06FF]/`

**Pass criteria:** zero matches on `HOME`, `PRODUCTS`, `PRODUCT`, `CONTACT` (the four pages with saw-saw overrides).

**Acceptable failures (document in notes, not bugs):**
- `PROFILE`, `/checkout`, `/returns`, `/shipping` etc. still render Arabic because they fall back to the default templates. These pages should still have `<html dir="ltr" lang="en" data-theme="saw-saw">` — only the page body content is Arabic.

---

### T6 — Visual regression snapshots

**Bug this catches:** subtle design drift across future refactors.

**Steps:**
1. For each of `HOME`, `PRODUCTS`, `PRODUCT`, `CONTACT`:
   - `browser_navigate` → URL
   - `browser_wait_for` images to load (check `document.images` network idle)
   - `browser_screenshot` to `QA-baselines/<page>.png` at 1440×900
2. On re-runs, diff against baseline and fail if > 1.0% of pixels changed.

**Pass criteria:** first run establishes baselines. Subsequent runs ≤ 1% diff.

---

### T7 — Functional smoke tests

**Goal:** the overrides aren't just visually correct — they actually work.

#### 7a — HomePage hover interactions
1. `browser_navigate` → `HOME`
2. `browser_mouse_move` over a category card in the Curated Verticals section
3. Wait 300ms for the slide-up overlay
4. `browser_screenshot` the card — the italic serif category label should be visible
5. Verify gold ghost overlay exists via `browser_evaluate`: find a category card, read its first child's backdrop — should include `hsl(var(--primary) / 0.3)` or equivalent

#### 7b — ProductsPage category filter
1. `browser_navigate` → `PRODUCTS`
2. `browser_evaluate` → count `a[href^="/product/"]`, save as `N1`
3. `browser_click` on a sidebar category link (one that isn't "All Apparel")
4. Wait 500ms
5. `browser_evaluate` → count again, save as `N2`
6. Assert `N2 < N1` AND URL contains `?category=`
7. `browser_click` "All Apparel" → count should return to `N1`

#### 7c — ProductDetailPage sticky image
1. `browser_navigate` → `PRODUCT`
2. `browser_evaluate` → read `getBoundingClientRect()` of the product image container, save `y1`
3. Scroll page down 500px via `browser_evaluate`: `window.scrollTo(0, 500)`
4. Read the same rect → `y2.top` should be ≈ `96` (the sticky offset — `top-24`)
5. Scroll down to 1500px → image should still be pinned at ~96px from top until the right column scrolls past its bottom

#### 7d — ContactPage form validation
1. `browser_navigate` → `CONTACT`
2. `browser_click` the "Submit Inquiry" button without filling anything
3. Expect browser form validation (required fields) — `browser_evaluate` → check that the first empty required input is `document.activeElement`

#### 7e — CartDrawer open/close + add/remove
1. `browser_navigate` → `PRODUCT`
2. `browser_click` "Add to Bag"
3. Button text should flip to "Added to Bag" for 2 seconds, then back
4. The header cart icon should show a badge > 0 (checked via the storefront's [`src/components/store/StoreHeader.tsx`](../numu-egyptian-bazaar/src/components/store/StoreHeader.tsx))
5. `browser_click` the header cart icon
6. Cart drawer should slide in from the right (`aside[aria-label="Shopping bag"]`)
7. The added product name should appear in italic gold serif
8. `browser_click` "Remove" → the row should disappear

---

### T8 — No external theme CSS leak after navigation

**Bug this catches:** when navigating between routes, the theme id should stay `saw-saw` the whole time (no brief swap back to `modern` via stale useEffect cleanup).

**Steps:**
1. `browser_navigate` → `HOME`
2. `browser_evaluate` → `document.documentElement.getAttribute('data-theme')` → assert `saw-saw`
3. `browser_click` header "SHOP" link → should go to `/products`
4. `browser_evaluate` → `data-theme` → still `saw-saw`
5. Click header "CONTACT" → `/contact`
6. `browser_evaluate` → `data-theme` → still `saw-saw`
7. Browser back button twice → `HOME` → still `saw-saw`

**Pass criteria:** `data-theme` is exactly `saw-saw` at **every sample**, including during transitions. Combined with T2 this proves the flash is dead.

---

## Running the Suite

Once the MCP is live, invoke me with:

> "Run QA-TEST-PLAN.md against http://localhost:8081"

and I'll walk through T1 → T8 using the Playwright MCP's `browser_*` tools,
collect all assertions into a final report, and file bug entries for anything
that fails.

## Troubleshooting

- **`/mcp` doesn't show `playwright`** → restart Claude Code. MCP servers are loaded on startup.
- **`playwright` shows `failed`** → run `npx @playwright/mcp@latest --version` manually. If that fails, install with `npx playwright install chromium` to pre-download the browser binary.
- **T2 fails but T1 passes** → the bootstrap script in [`app/layout.tsx`](../numu-egyptian-bazaar/app/layout.tsx) is running, but the CSS scoping in [`src/index.css`](../numu-egyptian-bazaar/src/index.css) regressed — verify the `:root:not([data-theme])` selector is still in place.
- **T3 fails on a specific page** → check that view file uses `usePageOverride` (not `resolveComponent`) — see [`src/themes/usePageOverride.ts`](../numu-egyptian-bazaar/src/themes/usePageOverride.ts).
- **T4 fails with `Each child in a list`** → dist is stale. `cd saw-saw-theme && rm -rf dist && npm run build`.
- **T7c sticky image fails** → browser viewport is too short. Set viewport to 1440×900 before running.

## File Inventory (where each fix lives)

| Fix | File |
|---|---|
| Root `<html dir lang data-theme>` bootstrap | [`numu-egyptian-bazaar/app/layout.tsx`](../numu-egyptian-bazaar/app/layout.tsx) |
| Modern palette scoped to `:root:not([data-theme])` | [`numu-egyptian-bazaar/src/index.css`](../numu-egyptian-bazaar/src/index.css) |
| `data-theme` + `dir` + `lang` sync in ThemeContext | [`numu-egyptian-bazaar/src/contexts/ThemeContext.tsx`](../numu-egyptian-bazaar/src/contexts/ThemeContext.tsx) |
| SSR-safe override hook | [`numu-egyptian-bazaar/src/themes/usePageOverride.ts`](../numu-egyptian-bazaar/src/themes/usePageOverride.ts) |
| `mounted` guard on all 7 view files | `numu-egyptian-bazaar/src/views/{Index,ProductsPage,ContactPage,ProductDetailPage,CheckoutPage,OrderConfirmationPage,ProfilePage}.tsx` |
| BYOT data-prop shells | same 7 files, plus [`StoreLayout.tsx`](../numu-egyptian-bazaar/src/components/store/StoreLayout.tsx) for CartOverride |
| LTR-aware StoreLayout error text | [`numu-egyptian-bazaar/src/components/store/StoreLayout.tsx`](../numu-egyptian-bazaar/src/components/store/StoreLayout.tsx) |
| Corrected JSX shim (keys + array-spread) | [`saw-saw-theme/vite.config.ts`](./vite.config.ts), [`node_modules/@numu/theme-sdk/**/numu-theme-plugin.{ts,js}`](./node_modules/@numu/theme-sdk/src/vite-plugin/numu-theme-plugin.ts) |
| Saw-saw overrides | [`saw-saw-theme/components/HomePage.tsx`](./components/HomePage.tsx), [`StoreHeader.tsx`](./components/StoreHeader.tsx), [`StoreFooter.tsx`](./components/StoreFooter.tsx), [`ProductCard.tsx`](./components/ProductCard.tsx), [`ContactPage.tsx`](./components/ContactPage.tsx), [`ProductsPage.tsx`](./components/ProductsPage.tsx), [`ProductDetailPage.tsx`](./components/ProductDetailPage.tsx), [`CartDrawer.tsx`](./components/CartDrawer.tsx) |
