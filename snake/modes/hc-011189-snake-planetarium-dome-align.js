// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011189-snake-planetarium-dome-align",
  "label": "🔭 Snake Planetarium Dome Align",
  "family": "planetarium",
  "desc": "Set azimuth and tilt so the projector throws the constellation onto its ghost.",
  "tempo": 0.96,
  "rules": {
    "objective": "A star projector sits under a great 3D dome with a ghost constellation painted on one patch of it. Two pads drive the projector: AZIMUTH swings the throw left and right around the dome, TILT raises and lowers it. The projected stars drift as you adjust, and only when azimuth and tilt both match the ghost does the constellation lock and flare. The readouts give signed error on both axes, so this is a two-axis nulling problem: overshoot on one axis while fixing the other and the pattern slides off again. Lock two constellations to bank the layer; each new ghost sits at a different azimuth and tilt. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D planetarium map geometry in the three.js scene, 3 obstacles, tick 102 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 110 s.",
    "special": "Two-axis angular alignment with signed error feedback: independent controls, coupled visual result, both must null at once.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011189-snake-planetarium-dome-align",
    "🔭 Snake Planetarium Dome Align",
    "Set azimuth and tilt so the projector throws the constellation onto its ghost.",
    102,
    3,
    2,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
