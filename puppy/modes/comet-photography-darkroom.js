// New era handcrafted per-mode rules file (rewrite batch 46, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "comet-photography-darkroom",
  "name": "☄️ Comet Photography Darkroom",
  "desc": "The comet only visits the comet photography darkroom herd once a century, so they celebrate hard. Collect 16 bones while 7 deer charge past the telescope mount pier.",
  "family": "comet-photography-darkroom",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.03,
    "deerSpeed": 0.95,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.01,
    "telegraph": 0.90,
    "invuln": 2.10,
    "night": true
},
  "rules": {
  "objective": "Collect 16 bones in the comet-photography-darkroom arena while 7 deer defend the meadow and the special system below keeps changing the route. The comet only visits the comet photography darkroom herd once a century, so they celebrate hard. Collect 16 bones while 7 deer charge past the telescope mount pier.",
  "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D comet photography darkroom: telescope mount pier, a red darkroom lamp, comet photo plates and a century party banner. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.90 seconds.",
  "special": "Century comet exposure: every eight seconds the comet tail brightens and the herd charges to photobomb the plate, stand in a tripod ring to cap the lens, the exposure saves, your dash returns and the century party carries on. Sixteen bones, eight hearts, one comet.",
  "phases": [
    "comet brightening",
    "lens capped",
    "plate saved"
],
  "props": [
    "telescope pier",
    "darkroom lamp",
    "photo plates",
    "party banner"
]
},
  "system": {
    "kind": "comet-photography-darkroom",
    "interval": 8,
    "label": "☄️ Comet Photography Darkroom"
  }
};
