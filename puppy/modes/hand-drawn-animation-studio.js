// New era handcrafted per-mode rules file (rewrite batch 28, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "hand-drawn-animation-studio",
  "name": "✏️ Hand Drawn Animation Studio",
  "desc": "Paper stacks and pencil tests cover the lightboxes in the animation studio. Collect 17 bones before they expire after 14 seconds while the intern teleports a bone every 7 seconds.",
  "family": "hand-drawn-animation-studio",
  "params": {
    "deer": 8,
    "hearts": 7,
    "bonesToWin": 17,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.8,
    "chargeSpeed": 1.05,
    "telegraph": 0.8,
    "invuln": 2,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 14,
    "internEvery": 7
  },
  "rules": {
    "objective": "Collect 17 bones in the hand-drawn-animation-studio arena while 8 deer defend the meadow and the special system below keeps changing the route. Paper stacks and pencil tests cover the lightboxes in the animation studio. Collect 17 bones before they expire after 14 seconds while the intern teleports a bone every 7 seconds.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D animation studio: lightbox desks, paper stacks, pencil test shelves and a rostrum camera. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.8 seconds, bones expire in 14 seconds, intern every 7.",
    "special": "Flip the test: every ten seconds the pencil test flips on the lightbox, stand in a desk ring to peg the next scene and your dash returns. Seventeen bones expiring in fourteen seconds, intern moving one every seven.",
    "phases": [
      "test flipping",
      "scene pegged",
      "drawings stacked"
    ],
    "props": [
      "lightbox desks",
      "paper stacks",
      "pencil shelves",
      "rostrum camera"
    ]
  },
  "system": {
    "kind": "hand-drawn-animation-studio",
    "interval": 10,
    "label": "✏️ Hand Drawn Animation Studio"
  }
};
