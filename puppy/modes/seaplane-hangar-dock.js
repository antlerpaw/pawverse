// New era handcrafted per-mode rules file (rewrite batch 41, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "seaplane-hangar-dock",
  "name": "🛩️ Seaplane Hangar Dock",
  "desc": "The herd has booked every seat at the seaplane hangar dock and still wants the bones. Collect 15 bones while 7 deer charge past the pontoon mooring cleat.",
  "family": "seaplane-hangar-dock",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.1,
    "playerSpeed": 1.05,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.03,
    "telegraph": 0.88,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 15 bones in the seaplane-hangar-dock arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has booked every seat at the seaplane hangar dock and still wants the bones. Collect 15 bones while 7 deer charge past the pontoon mooring cleat.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D seaplane hangar dock: a floatplane on twin pontoons beside the plank dock, the pontoon mooring cleat with its rope, fuel drums under the hangar awning and a windsock over the slipway. 7 bones on the field, dash cooldown 1.1 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Prop wash gust: every seven seconds the engine turns over and prop wash rolls down the dock, flattening the windsock and pushing the herd into a boarding charge, stand in a mooring ring to haul the lines tight on the cleat, the plane settles on its floats, your dash returns and the herd queues politely with no tickets. Fifteen bones, seven hearts, and the windsock snapping straight is your warning.",
    "phases": [
      "prop wash rising",
      "lines secured",
      "dock calm"
    ],
    "props": [
      "pontoon mooring cleat",
      "twin pontoons",
      "fuel drums",
      "windsock"
    ]
  },
  "system": {
    "kind": "seaplane-hangar-dock",
    "interval": 7,
    "label": "🛩️ Seaplane Hangar Dock"
  }
};
