// New era handcrafted per-mode rules file, night swarm 2026-12-27 14:55.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011208-snake-go-ko-capture",
  "label": "⚫ Snake Go Ko Capture",
  "family": "goko",
  "desc": "Capture the stone, respect the ko ban, and play elsewhere before you may recapture.",
  "tempo": 0.94,
  "rules": {
    "objective": "A small go board holds a ko fight: one white stone sits in atari and your head places the capturing black stone. The board then forbids the immediate recapture, exactly as the ko rule does, so you must play a threat elsewhere on the board first and only then return to recapture. Try to recapture at once and the move is refused and the threat clock shrinks. Win two ko fights, the second with a bigger threat, to bank the layer. Reach 13 points before the 125 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D goko map geometry in the three.js scene, 4 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 125 s.",
    "special": "Forbidden immediate reversal: a state rule bans the obvious move and forces a detour threat.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27 14:55. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011208-snake-go-ko-capture",
    "⚫ Snake Go Ko Capture",
    "Capture the stone, respect the ko ban, and play elsewhere before you may recapture.",
    106,
    4,
    0,
    1,
    1,
    0,
    125,
    13,
    0
  ]
};
