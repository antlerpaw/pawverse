# Loot pickup (observed 2026-12-27)

Own-words observation notes, original paw implementation. Sources:
Fortnite Wiki (Fandom) loot/chest pages and general Fortnite guides
checked 2026-12-27. No copied art, text, names or code.

## How collecting works in Fortnite

- Floor loot sits on the ground with a rarity-coloured glow. Walking
  close shows an interact prompt with the item name and rarity.
- Interact key (PC) / face button (console) / tap (mobile) picks the
  item up. Free inventory slot: it goes there. Full inventory: it
  swaps with the equipped item and the old one drops on the ground.
- Ammo and building materials auto-collect on walk-over: they fly to
  the player and a small "+N" toast confirms the amount. No prompt.
- Consumables (shield, healing) are manual: prompt first, and a full
  HP/shield bar means you leave them on the ground for later.
- Chests are searched, not walked over: interact starts a short
  search (about 0.45s, tap-to-search setting makes one tap enough),
  the lid pops and loot spills onto the floor around the chest:
  a weapon, ammo, materials and a consumable. Search gives XP.
- The supply drop works the same way: land, then interact to open,
  high-rarity loot spills out.
- When several items are close, the prompt targets the nearest /
  most usable one; full stacks are skipped by auto-collect.

## Pawverse implementation

- `AUTO_LOOT` in `modes/battle-royale-3d.js`: ammo/wood/brick/metal
  auto-collect (fly-to-player + toast, material cap 500 respected).
  Weapons auto-pickup into a free quickbar slot; full quickbar prompts.
- Weapon/shield/med/chest/supply show the `#pickup` prompt card:
  icon, rarity-coloured name, swap warning, `T / TAP` button (E also works), pulsing
  ring under the targeted item.
- Chest search 0.45s with progress bar, then `openChest` spills
  weapon + ammo + material + consumable as floor loot.
- Weapon pickup with full slots drops the old weapon (`spawnLoot`
  with a short delay so it is not re-targeted instantly).
- Shield/med at MAX stay on the ground.
- Demo: `modes/battle-royale.html?demo=loot`.

## Gaps

- No hold-to-swap / auto-pickup-weapons settings toggles yet.
- Consumables are used instantly instead of going to inventory slots.
- Ammo pools are per type (light/medium/heavy/shells).
