// New era handcrafted per-mode rules file (rewrite batch 30, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pilot-boat-night-run",
  "name": "⛴️ Pilot Boat Night Run",
  "desc": "The pilot boat slams through harbour chop to meet the incoming ship. Survive the night with endless bones, 6 deer to start and 7 hearts.",
  "family": "pilot-boat-night-run",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.25,
    "playerSpeed": 1.05,
    "deerSpeed": 0.95,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "survival": true,
    "night": true
  },
  "rules": {
    "objective": "Survive the night in the pilot-boat-night-run arena while 6 deer defend the meadow and the special system below keeps changing the route. The pilot boat slams through harbour chop to meet the incoming ship. Survive the night with endless bones, 6 deer to start and 7 hearts.",
    "win": "Survive the night: endless bones, hearts are the only clock. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pilot boat: orange hull and wheelhouse, harbour chop buoys, the incoming ship riding at anchor and a boarding ladder swinging in the swell. 6 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.9 seconds, endless survival bones through the night.",
    "special": "Board the pilot: every ten seconds the boat comes alongside and the ladder swings low, stand in a deck ring to make the transfer and your dash returns. Endless bones, seven hearts, and six deer riding the chop beside you all night.",
    "phases": [
      "chop rising",
      "ladder swinging",
      "pilot boarded"
],
    "props": [
      "pilot boat hull",
      "wheelhouse",
      "harbour buoys",
      "boarding ladder"
]
  },
  "system": {
    "kind": "pilot-boat-night-run",
    "interval": 10,
    "label": "⛴️ Pilot Boat Night Run"
  }
};
