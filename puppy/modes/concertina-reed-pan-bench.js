// New era handcrafted per-mode rules file (rewrite batch 50, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "concertina-reed-pan-bench",
  "name": "🪗 Concertina Reed Pan Bench",
  "desc": "The concertina bench wheezes a sea shanty each time the herd squeezes past. Collect 16 bones while 8 deer charge past the reed tongue file.",
  "family": "concertina-reed-pan-bench",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.09,
    "playerSpeed": 1.06,
    "deerSpeed": 0.97,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.03,
    "telegraph": 0.88,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 16 bones in the concertina-reed-pan-bench arena while 8 deer defend the meadow and the special system below keeps changing the route. The concertina bench wheezes a sea shanty each time the herd squeezes past. Collect 16 bones while 8 deer charge past the reed tongue file.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D concertina reed pan bench: bellows frames, reed pans, tuning files and end boxes in a row. 7 bones on the field, dash cooldown 1.09 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Reed voiced: every eight seconds the bellows wheeze flat and reeds buzz off pitch, stand in a reed ring to voice the tongue, the shanty rings true, your dash returns and the bench breathes easy.",
    "phases": [
      "bellows wheezing",
      "reed voiced",
      "shanty ringing"
    ],
    "props": [
      "bellows frames",
      "reed pans",
      "tuning files",
      "end boxes"
    ]
  },
  "system": {
    "kind": "concertina-reed-pan-bench",
    "interval": 8,
    "label": "🪗 Concertina Reed Pan Bench"
  }
};
