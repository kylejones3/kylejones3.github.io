// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 140, width: 100, height: 280, speedX: -4 },
      { x: 400, width: 100, height: 300, speedX: -4 },
      { x: 600, width: 100, height: 330, speedX: -4 },
      { x: 800, width: 100, height: 290, speedX: -4 },
      { x: 1000, width: 100, height: 360, speedX: -4 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 250, width: 50, height: 150, speedX: -6 },
      { x: 530, width: 50, height: 180, speedX: -6 },
      { x: 700, width: 50, height: 210, speedX: -6 },
      { x: 925, width: 50, height: 230, speedX: -6 },
      { x: 1300, width: 50, height: 270, speedX: -6 },
    ],
  },
};
