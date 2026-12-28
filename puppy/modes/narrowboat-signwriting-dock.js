// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "narrowboat-signwriting-dock",
  "name": "🛶 Narrowboat Signwriting Dock",
  "desc": "Roses and castles bloom on the narrowboat cabin while the herd argues about the lettering. Collect 15 bones while 7 deer charge past the roses stencil sheet.",
  "family": "narrowboat-signwriting-dock",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.09,
    "playerSpeed": 1.03,
    "deerSpeed": 0.96,
    "chargeEvery": 0.87,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 15 bones in the narrowboat-signwriting-dock arena while 7 deer defend the meadow and the special system below keeps changing the route. Roses and castles bloom on the narrowboat cabin while the herd argues about the lettering. Collect 15 bones while 7 deer charge past the roses stencil sheet.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D narrowboat signwriting dock: roses stencil sheets, cabin side panels, signwriter paint pots. 7 bones on the field, dash cooldown 1.09 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Rose shaded: every eight seconds a painted rose on the cabin side loses its highlight stroke, stand in a stencil ring to lay the shade and dot the castle turret back in before the enamel skins over, your dash returns and the herd admires the lettering.",
    "phases": [
      "rose shaded",
      "rose shaded",
      "herd calmed"
    ],
    "props": [
      "roses stencil sheets",
      "cabin side panels",
      "signwriter paint pots"
    ]
  },
  "system": {
    "kind": "narrowboat-signwriting-dock",
    "interval": 8,
    "label": "🛶 Narrowboat Signwriting Dock"
  }
};
