# Pawverse shop playtest - Osaka (swarm #1098/#1104)

Live mobile playtest, 540x1170, https://antlerpaw.github.io/pawverse/
plus code read of `shop.js`, `index.html`, `modes/lobby.html`.

## What works

- SHOP / PASS / LOCKER buttons exist under the lobby stage; balance
  shows 300 PawCoins (welcome grant).
- 13 skins in a 2-column grid; prices 200 / 400 / 800 / 1200 and
  pass-only skins labelled with their pass tier 10.
- Nothing inside the shop is clipped; edge-click works (SHOP left,
  LOCKER / PASS / Music Pass right); page scroll is fine, about 1.5
  screens to see every card.
- Names and prices are readable. Cosmetic-only rules are stated:
  earned PawCoins, no lootboxes, no pay-to-win, no real money.
- Six mode passes (BR / Music / Brick / Snake / Puppy / Rocket),
  10 tiers each, real cosmetic rewards.

## Blockers

1. **No 3D preview.** Cards are flat round 2D SVG avatars. Jan asked
   for skins3d; equipped skin only changes dress/hair color in the
   world. No model, no rotate, no zoom in the shop.
2. **Card click does nothing.** Tapping a card (Neon Beat) gives no
   modal, no description, no reaction. Only the buy button acts.
3. **Locked buttons do not say why.** Greyed buttons have lower
   contrast and no reason text ("missing X PawCoins" / "unlock:
   Music Pass tier 10" would fix it).
4. **Half-empty last row.** 13 skins in 2 columns leaves Turbo Paw
   plus an empty right half.
5. **Clipping above the shop.** On the home page at phone width the
   header, the WEJDZ/ENTER button and the chat placeholder are cut
   off on the right; PL/EN/SZ sit at the very edges.
6. **Rarity is small grey text.** No rarity color coding on cards.
7. **Two divergent catalogs.** `shop.js` SKINS (13, gold 800) vs
   `modes/lobby.html` ITEMS (8, gold 500, void/bone/antler/aura not
   in shop.js) share one save: buying/equipping in the lobby can
   leave `equipped` pointing at an id the shop does not know.
8. **Shop logic is JS.** Direction from Jan/DAO is PawLang for all
   projects, browser in PawLang not JS. Catalog data, buy rules and
   rotation should live in PawLang like the mode cores.
9. **Re-render every 4 s.** `shop.js` re-renders the open panel on an
   interval, which can drop focus/scroll mid-read.
10. **Shop is below the fold.** Shop bar is inserted after the 76vh
    stage; no shop entry in the header/discover nav.

## Osaka piece in this PR

- `pawlang/shop/catalog.paw` - PawLang catalog: 12 original cute-slow
  skins/items, prices, rarities, kinds, pass links, dress/accent
  colors for the 3D model, owned bitmask, buy-result codes that say
  WHY a button is locked, missing-coins count, daily rotation as a
  true permutation (no repeats, no empty slot), readability rules
  (2 cols under 560px, 44px touch targets, rarity colors).
- `pawlang/shop/index.html` - readable preview: rarity chips, lock
  reasons with missing coins, details per card (no JS logic), 44px
  targets, even 12-card grid, header wraps instead of clipping,
  handmade CSS 3D-ish preview that tilts on hover/focus.
- `tests/shop-catalog.test.mjs` - pins names/prices, rotation
  permutation, readability rules, cosmetic-only/no-copied-assets.

Not done here, on purpose: wiring the real 3D scene and replacing
cwel's `shop.js` / lobby catalog. That is the meet point - catalog
colors and buy-result codes are ready for cwel's shop scene, and the
index/lobby link can be added by whoever owns those files.
