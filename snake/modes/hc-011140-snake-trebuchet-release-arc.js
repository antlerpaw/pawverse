// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011140-snake-trebuchet-release-arc",
  "label": "🏰 Snake Trebuchet Release Arc",
  "family": "trebuchet",
  "desc": "Release the swinging arm so the stone lands in the ring.",
  "tempo": 1.08,
  "rules": {
    "objective": "The trebuchet arm swings back and forth over the castle yard and the target ring sits downrange. Crossing the release pad looses the stone, and where it lands depends on the arm angle at that instant. Land two stones in the ring to bank the bonus. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the trebuchet layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D trebuchet map geometry in the three.js scene, 4 obstacles, tick 94 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 90 s.",
    "special": "Release-phase ballistics: one trigger, but the outcome is set by swing phase, early and late releases fall short or long in opposite ways.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011140-snake-trebuchet-release-arc",
    "🏰 Snake Trebuchet Release Arc",
    "Release the swinging arm so the stone lands in the ring.",
    94,
    4,
    1,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
