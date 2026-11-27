export function randomFrom(seed = 1) {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function choose(random, values) {
  return values[Math.floor(random() * values.length)];
}
