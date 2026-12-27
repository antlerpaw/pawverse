// New era handcrafted per-mode rules file, swarm 2026-12-27 15:15.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011213-snake-darkroom-enlarger-exposure",
  "label": "🎞️ Snake Darkroom Enlarger Exposure",
  "family": "darkroom",
  "desc": "Expose the print, dodge the bright corner, stop before it burns.",
  "tempo": 0.94,
  "rules": {
    "objective": "An enlarger projects a negative onto photo paper. Exposure builds density over time; one corner is too bright and must be dodged with a hand card for part of the exposure, and stopping too early leaves a grey print while too late burns the shadows. Make two good prints, the second negative denser, to bank the layer. Reach 13 points before the 130 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D darkroom map geometry in the three.js scene, 3 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 130 s.",
    "special": "Timed accumulation with partial shielding: total dose and dodged fraction both judged.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:15. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011213-snake-darkroom-enlarger-exposure",
    "🎞️ Snake Darkroom Enlarger Exposure",
    "Expose the print, dodge the bright corner, stop before it burns.",
    110,
    3,
    0,
    1,
    1,
    0,
    130,
    13,
    0
  ]
};
