// New era handcrafted per-mode rules file (rewrite batch 16, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pack-twenty-three-ribbon-finale",
  "name": "🎀 Pack Twenty-Three Ribbon Finale",
  "desc": "Ribbons on the telescope, the narrowboat and the cable car. Golden bones, fast dash, collect 16.",
  "family": "pack-twenty-three-ribbon-finale",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.75,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.45
  },
  "rules": {
    "objective": "Collect bones in the pack-twenty-three-ribbon-finale arena while 7 deer defend the meadow and the special system below keeps changing the route. Ribbons on the telescope, the narrowboat and the cable car. Golden bones, fast dash, collect 16.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pack-twenty-three-ribbon-finale map geometry stands in the three.js meadow: ribbon arch over the parade line, telescope, narrowboat prow and cable car with bows, banner poles in pack colours, finale rings along the parade route. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Pack twenty-three closes the way every pack should: ribbons on the telescope, the narrowboat and the cable car, golden bones everywhere and seven deer charging to the parade drum. Sixteen bones at a fast dash. Every ten seconds the finale bell rings over the arch: be in a ribbon ring on the parade line and the whole pack returns your dash, calms the herd and wraps you in brief invulnerability. Wander off the route and the parade marches over you.",
    "phases": [
      "parade: sweep golden bones on the route",
      "finale bell: hold a ribbon ring",
      "encore: cross the herd under the arch"
    ],
    "props": [
      "ribbon arch over the parade line",
      "telescope, narrowboat prow and cable car with bows",
      "banner poles in pack colours",
      "finale rings along the parade route"
    ]
  },
  "system": {
    "kind": "pack-twenty-three-ribbon-finale",
    "interval": 10,
    "label": "🎀 Pack Twenty-Three Ribbon Finale"
  }
};
