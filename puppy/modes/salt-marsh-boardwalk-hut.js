// New era handcrafted per-mode rules file (rewrite batch 39, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "salt-marsh-boardwalk-hut",
  "name": "🦀 Salt Marsh Boardwalk Hut",
  "desc": "Mud, crabs and antlers: the salt marsh boardwalk hut herd charges along the planks. Collect 15 bones while 7 deer charge past the heron hide shutter.",
  "family": "salt-marsh-boardwalk-hut",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1.03,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 15 bones in the salt-marsh-boardwalk-hut arena while 7 deer defend the meadow and the special system below keeps changing the route. Mud, crabs and antlers: the salt marsh boardwalk hut herd charges along the planks. Collect 15 bones while 7 deer charge past the heron hide shutter.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D salt marsh boardwalk hut on stilts: plank walkways over reed beds, a heron hide with its shutter half open, crab pots stacked by the rail and a tide staff in the mud. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Tide turn: every nine seconds the creek rises and boardwalk planks start to float and knock, stand in a hide ring to winch the sluice board down and the water settles, your dash returns and the herd picks crabs off its hooves and calms. Fifteen bones, seven hearts, and the tide is a timer you can read on the striped staff in the mud.",
    "phases": [
      "creek rising",
      "sluice winched",
      "marsh settled"
    ],
    "props": [
      "heron hide shutter",
      "plank boardwalk",
      "crab pots",
      "tide staff"
    ]
  },
  "system": {
    "kind": "salt-marsh-boardwalk-hut",
    "interval": 9,
    "label": "🦀 Salt Marsh Boardwalk Hut"
  }
};
