// New era handcrafted per-mode rules file (rewrite batch 45, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "antique-map-conservation-vault",
  "name": "🗺️ Antique Map Conservation Vault",
  "desc": "Every antique map in the conservation vault marks the same spot: where the herd is standing. Collect 15 bones while 7 deer charge past the map flattening press.",
  "family": "antique-map-conservation-vault",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.10,
    "playerSpeed": 1.05,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.89,
    "invuln": 2.0
},
  "rules": {
  "objective": "Collect 15 bones in the antique-map-conservation-vault arena while 7 deer defend the meadow and the special system below keeps changing the route. Every antique map in the conservation vault marks the same spot: where the herd is standing. Collect 15 bones while 7 deer charge past the map flattening press.",
  "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D antique map conservation vault: a map flattening press, flat file drawers, a magnifier lamp and rolled chart tubes. 7 bones on the field, dash cooldown 1.10 seconds and deer charge telegraph 0.89 seconds.",
  "special": "X marks the herd: every nine seconds the vault maps all unfold to the same spot and the herd charges to stand on it, stand in a drawer ring to flatten the loudest map, the charts settle, your dash returns and the treasure is just bones. Fifteen bones, seven hearts, handle with gloves.",
  "phases": [
    "maps unfolding",
    "map flattened",
    "charts settled"
],
  "props": [
    "flattening press",
    "flat drawers",
    "magnifier lamp",
    "chart tubes"
]
},
  "system": {
    "kind": "antique-map-conservation-vault",
    "interval": 9,
    "label": "🗺️ Antique Map Conservation Vault"
  }
};
