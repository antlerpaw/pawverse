// New era handcrafted per-mode rules file (rewrite batch 16, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "apothecary-herb-shop",
  "name": "🌿 Apothecary Herb Shop",
  "desc": "Bundles of herbs, brass scales and a bell over the door. Bones expire in 10s, collect 14.",
  "family": "apothecary-herb-shop",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.06,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "boneLifetime": 10
  },
  "rules": {
    "objective": "Collect bones in the apothecary-herb-shop arena while 6 deer defend the meadow and the special system below keeps changing the route. Bundles of herbs, brass scales and a bell over the door. Bones expire in 10s, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D apothecary-herb-shop map geometry stands in the three.js meadow: shop counter with brass balance scales, hanging herb bundles under the beam, labelled drawer wall and green bottles, mortar rings on the shop floor. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Every prescription here expires in ten seconds, bones included, so the apothecary weighs fast and never chats. Fourteen bones, six deer nosing the herb bundles and a bell over the door that rings every nine seconds. Be at a mortar ring when it rings and she tips the ground remedy into your paws: dash back, herd calmed by the bitter smell. Linger by the drawer wall reading labels and the herd writes its own prescription on you.",
    "phases": [
      "weighing: grab bones before they expire",
      "bell: return to a mortar ring",
      "dispensing: cross the calmed herd"
    ],
    "props": [
      "shop counter with brass balance scales",
      "hanging herb bundles under the beam",
      "labelled drawer wall and green bottles",
      "mortar rings on the shop floor"
    ]
  },
  "system": {
    "kind": "apothecary-herb-shop",
    "interval": 9,
    "label": "🌿 Apothecary Herb Shop"
  }
};
