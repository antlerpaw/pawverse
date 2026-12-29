// New era handcrafted per-mode rules file, swarm batch 52 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011440-snake-camera-obscura-dark-room",
  "label": "✨ Snake Camera Obscura Dark Room",
  "family": "cameraobscura",
  "desc": "Darken the room, open the pinhole, catch the picture, trace it true.",
  "tempo": 0.96,
  "rules": {
    "objective": "A camera obscura is a darkened room with one small hole in the wall: light from the bright scene outside crosses at the hole and paints the scene upside down on the opposite wall, moving as the world moves. The room must be truly dark or the picture washes out, the hole must stay small or the image blurs, and the tracing hand must remember the picture is inverted, because tracing it as seen flips the drawing.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D cameraobscura map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "CAMERA OBSCURA: DARKEN seals the room twice, PINHOLE opens the aperture, SCREEN only catches a picture in a sealed room, TRACE banks the drawing, two rounds bank 3 bonus points. Opening the hole in a lit room resets the darkening, tracing without a screen draws from memory.",
    "study": "New mechanic, no variant and no reskin, swarm batch 52 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Room darkened",
      "hint": "Room darkened - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Pinhole open",
      "hint": "Pinhole open - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Picture caught",
      "hint": "Picture caught - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Scene traced",
      "hint": "Scene traced - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "cameraobscura",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011440-snake-camera-obscura-dark-room",
    "✨ Snake Camera Obscura Dark Room",
    "Darken the room, open the pinhole, catch the picture, trace it true.",
    102,
    5,
    2,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
