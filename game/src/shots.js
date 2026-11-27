export function stagedShot() {
  const params = new URLSearchParams(location.search);
  const shot = params.get("shot");
  if (!shot) return null;
  const common = { score: 0, distance: 0, lives: 3, gap: 14, corn: 0, shield: 0 };
  if (shot === "start") return { mode: "title", ...common };
  if (shot === "play") return { mode: "running", ...common, score: 684, distance: 320, lives: 3, gap: 8.4, corn: 3, jump: 0.72, knife: true };
  if (shot === "dusk") return { mode: "running", ...common, score: 1726, distance: 780, lives: 2, gap: 3.8, corn: 7, oven: true, knife: true };
  if (shot === "end") return { mode: "escaped", ...common, score: 2340, distance: 1000, lives: 2, gap: 12.2, corn: 8 };
  return null;
}
