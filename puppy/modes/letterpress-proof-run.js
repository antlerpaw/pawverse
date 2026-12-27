// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "letterpress-proof-run",
  "name": "🖨️ Letterpress Proof Run",
  "desc": "First proof off the press, ink still deciding. Bones everywhere, collect 16, long telegraphs.",
  "family": "letterpress-proof-run",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 1.3,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the letterpress-proof-run arena while 6 deer defend the meadow and the special system below keeps changing the route. First proof off the press, ink still deciding. Bones everywhere, collect 16, long telegraphs.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D letterpress-proof-run map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 1.3 seconds.",
    "special": "First proof off the press, ink still deciding, and the herd wants its name in the colophon. The great press stands north with type cases either side, and proof rings mark the drying rack where sheets hang like flags. Be in a proof ring when the press bell sounds and the printer returns your dash, ink on her paws and pride in her voice. Bones are everywhere, sixteen to collect, telegraphs are long and honest, and every sheet must dry before the deer sit on it."
  },
  "system": {
    "kind": "letterpress-proof-run",
    "interval": 10,
    "label": "🖨️ Letterpress Proof Run"
  }
};
