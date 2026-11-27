import { FLOOR } from "./config.js";
import { randomFrom, choose } from "./random.js";

export function createWorld(seed = 1) {
  const random = randomFrom(seed);
  const objects = [];
  let cursor = 150;
  while (cursor < 1100) {
    const type = choose(random, ["fence", "hay", "mud", "branch", "corn", "feather"]);
    objects.push({ type, distance: cursor, y: FLOOR, hit: false });
    if (type === "corn") {
      for (let i = 1; i < 5; i++) objects.push({ type, distance: cursor + i * 5, y: FLOOR - 86 - Math.sin(i * 0.7) * 9, hit: false });
    }
    cursor += 42 + random() * 32;
  }
  objects.push({ type: "oven", distance: 410, y: FLOOR, hit: false });
  objects.push({ type: "oven", distance: 760, y: FLOOR, hit: false });
  return {
    objects: objects.sort((a, b) => a.distance - b.distance),
    knives: [],
    throwAt: 175,
    farmerGap: 14,
    floor: FLOOR,
  };
}
