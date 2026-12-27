# Weapons, quickbar, chests (observations, own words)

Sources checked 2026-12-27: Fortnite Wiki (Fandom) weapons/loot/chest
pages and a Fortnite Mobile HUD screenshot reference.
https://fortnite.fandom.com/wiki/Weapons_(Battle_Royale)
https://fortnite.fandom.com/wiki/Chests

Observed mechanics, implemented with original paw names/assets:

- Quickbar bottom-centre: pickaxe slot + 5 item slots. Active slot is
  raised/outlined. Tap or keys 1-5 switch; swap cycles filled slots.
- Slot background colour = rarity: Common grey, Uncommon green, Rare
  blue, Epic purple, Legendary orange, Mythic gold/red. Ammo count sits
  in the slot.
- Ammo is shared per type, not per gun: light (SMG/pistol), medium
  (rifle), heavy (sniper/bow), shells (shotgun). Reload draws the
  magazine from that pool; empty pool blocks reload.
- Chests are opened deliberately (interact prompt/button), glow so they
  read at distance, lid flips open, and weapon + ammo + heal spill out
  as floor loot. Walking over a chest does nothing.
- Floor weapons carry a rarity-coloured beam. Picking one up with a
  full quickbar swaps the held slot and drops the old weapon on the
  ground; with a free slot it just fills it.
- Ammo/heal/shield floor items auto-collect on walk-over.

Pawverse implementation: `modes/battle-royale-3d.js` WEAPONS /
AMMO_TYPES / QUICKBAR_SLOTS / openChest / interact / spawnWeaponLoot.
Demo: `modes/battle-royale.html?demo=weapons`.

Gaps: consumables do not occupy quickbar slots yet, no weapon mods /
attachments, chest loot table is flat (no per-POI tiers), no drop-key
for a chosen slot.
