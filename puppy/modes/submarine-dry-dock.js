// New era handcrafted per-mode rules file (rewrite batch 23, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "submarine-dry-dock",
  "name": "⚓ Submarine Dry Dock",
  "desc": "Scrape the hull on blocks while a deer inspects the propeller. Mirror controls, collect 13, long invulnerability.",
  "family": "submarine-dry-dock",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1.05,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.8,
    "goldenValue": 3,
    "goldenChance": 0,
    "mirror": true
  },
  "rules": {
    "objective": "Collect bones in the submarine-dry-dock arena while 6 deer defend the meadow and the special system below keeps changing the route. Scrape the hull on blocks while a deer inspects the propeller. Mirror controls, collect 13, long invulnerability.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D dry dock: submarine hull on keel blocks, scaffold towers, propeller and rudder aft, dock gate and puddled concrete. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds, mirror controls, long invulnerability.",
    "special": "Scrape the hull: every ten seconds the dock crane swings a staging platform over the keel blocks, stand in a scaffold ring and your dash returns with the paint smell. Controls are mirrored the whole shift, so plan the route backwards. Thirteen bones, six deer, long invulnerability after a hit.",
    "phases": [
      "dock drained",
      "hull scraping",
      "propeller check"
    ],
    "props": [
      "submarine hull",
      "keel blocks",
      "scaffolds",
      "propeller"
    ]
  },
  "system": {
    "kind": "submarine-dry-dock",
    "interval": 10,
    "label": "⚓ Submarine Dry Dock"
  }
};
