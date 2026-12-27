// New era handcrafted per-mode rules file (rewrite batch 19, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "millstone-dressing",
  "name": "🪨 Millstone Dressing",
  "desc": "Chisel the furrows back into the stone, dust in every ear. Survival with 6 deer to start and fog over the mill yard.",
  "family": "millstone-dressing",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "fog": [
      14209732,
      6,
      34
    ],
    "survival": true,
    "goldenChance": 0.3
  },
  "rules": {
    "objective": "Collect bones in the millstone-dressing arena while 6 deer defend the meadow and the special system below keeps changing the route. Chisel the furrows back into the stone, dust in every ear. Survival with 6 deer to start and fog over the mill yard.",
    "win": "Survive as long as hearts last while another deer joins every 30 seconds. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mill yard in fog with a lifted runner stone, furrow patterns and dressing picks stands in the three.js meadow. 6 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A millstone grinds with its furrows: the harp pattern shears grain outward, and when the lands polish smooth the flour heats and the stone must be dressed pick by pick. Every ten seconds the miller taps the stone true: stand in a furrow ring and your dash returns while dust hangs in the fog. Survival rules, another deer joins every thirty seconds. No finish line, only sharp furrows and hearts.",
    "phases": [
      "lift: runner stone raised",
      "dress: furrows recut",
      "grind: furrow rings in fog"
    ],
    "props": [
      "lifted runner millstone",
      "bedstone with harp furrows",
      "dressing picks and thrift",
      "flour sacks"
    ]
  },
  "system": {
    "kind": "millstone-dressing",
    "interval": 10,
    "label": "🪨 Millstone Dressing"
  }
};
