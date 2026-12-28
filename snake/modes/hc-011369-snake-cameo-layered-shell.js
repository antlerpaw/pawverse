// New era handcrafted per-mode rules file, swarm batch 40 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011369-snake-cameo-layered-shell",
  "label": "✨ Snake Cameo Layered Shell",
  "family": "cameo",
  "desc": "Pick the shell, block the profile, undercut the hair, matte the ground.",
  "tempo": 0.96,
  "rules": {
    "objective": "A sardonyx shell with a white layer over brown waits and the snake head is the burin. Pick a shell whose layers sit even, block the profile in the white, undercut three passages so hair and drapery lift off the ground, then matte the brown background so the figure glows. Blocking before picking wastes the figure on a thin layer, and matting early dulls the white.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D cameo map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "CAMEO: PICK chooses one even shell, BLOCK raises one passage of the profile. UNDERCUT needs three blocked passages or the figure collapses into the ground. MATTE banks an undercut cameo and dulls a flat one grey.",
    "study": "New mechanic, no variant and no reskin, swarm batch 40 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Shell picked",
      "hint": "Shell picked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Profile blocked",
      "hint": "Profile blocked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Hair undercut",
      "hint": "Hair undercut - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Ground matted",
      "hint": "Ground matted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "cameo",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011369-snake-cameo-layered-shell",
    "✨ Snake Cameo Layered Shell",
    "Pick the shell, block the profile, undercut the hair, matte the ground.",
    104,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
