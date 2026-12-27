// New era handcrafted per-mode rules file (rewrite batch 22, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "botanical-glasshouse-round",
  "name": "🌿 Botanical Glasshouse Round",
  "desc": "Water the ferns under warm glass while deer browse the labels. Fog, slow deer, collect 12, extra hearts.",
  "family": "botanical-glasshouse-round",
  "params": {
    "deer": 6,
    "hearts": 8,
    "bonesToWin": 12,
    "boneCount": 6,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 0.86,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "fog": [
      14478040,
      7,
      34
    ],
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the botanical-glasshouse-round arena while 6 deer defend the meadow and the special system below keeps changing the route. Water the ferns under warm glass while deer browse the labels. Fog, slow deer, collect 12, extra hearts.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D botanical glasshouse in warm fog: glass arch ribs over fern benches, watering cans, label stakes and a central palm. 6 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds, deer slow among the benches, extra hearts.",
    "special": "Water the ferns: every ten seconds the misters sigh on, stand in a bench ring under the spray and your dash returns as the fronds drip. Skip the misting and the labels curl while the herd browses them. Twelve bones, six on the field, slow deer, eight hearts to spend.",
    "phases": [
      "misters on",
      "fern benches",
      "label round"
    ],
    "props": [
      "glass arches",
      "fern benches",
      "watering cans",
      "central palm"
    ]
  },
  "system": {
    "kind": "botanical-glasshouse-round",
    "interval": 10,
    "label": "🌿 Botanical Glasshouse Round"
  }
};
