// New era handcrafted per-mode rules file (rewrite batch 42, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "penguin-rehabilitation-centre",
  "name": "🐧 Penguin Rehabilitation Centre",
  "desc": "The penguins have adopted the herd at the penguin rehabilitation centre, and nobody can stop them. Collect endless bones while 8 deer charge past the pool filter valve.",
  "family": "penguin-rehabilitation-centre",
  "params": {
      "deer": 8,
      "hearts": 9,
      "bonesToWin": Infinity,
      "boneCount": 8,
      "dashCd": 1.1,
      "playerSpeed": 1.07,
      "deerSpeed": 0.98,
      "chargeEvery": 0.83,
      "chargeSpeed": 1.04,
      "telegraph": 0.88,
      "invuln": 2.1,
      "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the penguin-rehabilitation-centre arena while 8 deer defend the meadow and the special system below keeps changing the route. The penguins have adopted the herd at the penguin rehabilitation centre, and nobody can stop them. Collect endless bones while 8 deer charge past the pool filter valve.",
    "win": "Survive the endless herd and keep collecting bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D penguin rehabilitation centre: A tiled rehabilitation pool with a ramp, a fish fridge with a clipboard, penguin pens with numbered gates and a pool filter valve wheel. 8 bones on the field, dash cooldown 1.1 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Feeding bucket parade: every eight seconds the fish bucket rattles and the penguins lead the whole herd in a waddling charge to the pool ramp, stand in a pen ring to open the right gate, the parade files into the pool, your dash returns and the herd is adopted all over again. Endless bones, nine hearts, survival adds a deer every thirty seconds and the penguins approve.",
    "phases": ["bucket rattling", "gate opened", "parade swimming"],
    "props": ["rehabilitation pool", "fish fridge", "penguin pens", "filter valve"]
  },
  "system": {
    "kind": "penguin-rehabilitation-centre",
    "interval": 8,
    "label": "🐧 Penguin Rehabilitation Centre"
  }
};
