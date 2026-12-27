// New era handcrafted per-mode rules file, hourly swarm 2026-12-27 14:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011198-snake-braille-cell-read",
  "label": "⠿ Snake Braille Cell Read",
  "family": "braille",
  "desc": "Read the raised six-dot cell by touch pattern and stand on the matching letter.",
  "tempo": 0.94,
  "rules": {
    "objective": "A giant braille cell stands in the arena: two columns of three dots, some raised and glowing, some flat. Read the pattern the way fingers do, top to bottom, left column then right, and stand on the letter pad that the cell spells. Three letters are offered and two are near misses differing by a single dot, so guessing by outline fails. A wrong letter buzzes and the cell stays; read three cells in a row, the second word harder, to bank the layer. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D braille map geometry in the three.js scene, 2 obstacles, tick 106 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 115 s.",
    "special": "Tactile code decoding: a six-bit spatial pattern must be read as a letter, with one-dot-off distractors.",
    "study": "New mechanic, no variant and no reskin, hourly swarm batch 2026-12-27 14:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011198-snake-braille-cell-read",
    "⠿ Snake Braille Cell Read",
    "Read the raised six-dot cell by touch pattern and stand on the matching letter.",
    106,
    2,
    2,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
