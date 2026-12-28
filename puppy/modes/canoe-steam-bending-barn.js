// New era handcrafted per-mode rules file (rewrite batch 37, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "canoe-steam-bending-barn",
  "name": "🛶 Canoe Steam Bending Barn",
  "desc": "Steam, cedar and deer: the canoe steam bending barn is a sauna with antlers now. Collect 15 bones while 7 deer charge past the bending form jig.",
  "family": "canoe-steam-bending-barn",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 1.02,
    "deerSpeed": 0.95,
    "chargeEvery": 0.86,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2,
    "fog": [
      14207152,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 15 bones in the canoe-steam-bending-barn arena while 7 deer defend the meadow and the special system below keeps changing the route. Steam, cedar and deer: the canoe steam bending barn is a sauna with antlers now. Collect 15 bones while 7 deer charge past the bending form jig.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D canoe steam bending barn in fog: a long steam box venting at the seams, cedar ribs clamped over the bending form jig, a boiler with a fat pipe and rib blanks stacked by the door. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Rib pull: every seven seconds a cedar rib comes out of the steam box floppy and must be clamped to the form before it cools straight again, stand in a jig ring to bend it home and your dash returns while the herd calms in the fog. Fifteen bones, seven hearts.",
    "phases": [
      "steam venting",
      "rib clamped",
      "form cooling"
    ],
    "props": [
      "steam box",
      "bending form jig",
      "boiler pipe",
      "cedar rib blanks"
    ]
  },
  "system": {
    "kind": "canoe-steam-bending-barn",
    "interval": 7,
    "label": "🛶 Canoe Steam Bending Barn"
  }
};
