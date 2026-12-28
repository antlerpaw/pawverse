// New era handcrafted per-mode rules file (rewrite batch 45, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "snow-leopard-camera-ridge",
  "name": "🐆 Snow Leopard Camera Ridge",
  "desc": "The camera traps on snow leopard camera ridge only ever photograph deer, hundreds of them. Collect 15 bones while 7 deer charge past the camera trap housing.",
  "family": "snow-leopard-camera-ridge",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.87,
    "chargeSpeed": 1.01,
    "telegraph": 0.90,
    "invuln": 2.0,
    "fog": [0xe8eef2,6,30]
},
  "rules": {
  "objective": "Collect 15 bones in the snow-leopard-camera-ridge arena while 7 deer defend the meadow and the special system below keeps changing the route. The camera traps on snow leopard camera ridge only ever photograph deer, hundreds of them. Collect 15 bones while 7 deer charge past the camera trap housing.",
  "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D snow leopard camera ridge: camera trap housings on posts, a ridge cairn, a photo review tent and snow poles. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.90 seconds.",
  "special": "Hundredth deer photo: every eight seconds a camera trap flashes and the herd charges to photobomb the ridge, stand in a cairn ring to swap the memory card, the flashes stop, your dash returns and the snow leopard stays unbothered. Fifteen bones, seven hearts, fog on the ridge.",
  "phases": [
    "traps flashing",
    "card swapped",
    "leopard unbothered"
],
  "props": [
    "camera traps",
    "ridge cairn",
    "review tent",
    "snow poles"
]
},
  "system": {
    "kind": "snow-leopard-camera-ridge",
    "interval": 8,
    "label": "🐆 Snow Leopard Camera Ridge"
  }
};
