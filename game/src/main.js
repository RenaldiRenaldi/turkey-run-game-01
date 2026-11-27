import { W, H, FLOOR, RUN_DISTANCE, START_SPEED, MAX_SPEED } from "./config.js";
import { createWorld } from "./world.js";
import { bindInput } from "./input.js";
import { makeAudio } from "./audio.js";
import { render } from "./render.js";
import { stagedShot } from "./shots.js";

const canvas = document.querySelector("#game");
const audio = makeAudio();
const forced = stagedShot();
const seed = Number(new URLSearchParams(location.search).get("seed") || 1);
let world = createWorld(seed);
if (forced?.mode === "running" && forced.distance === 320) {
  world.objects.push({ type: "oven", distance: 365, y: FLOOR, hit: false, staged: true });
  world.objects.push({ type: "feather", distance: 350, y: FLOOR, hit: false, staged: true });
}
if (forced?.mode === "running" && forced.distance === 780) {
  world.objects = world.objects.filter((object) => !(object.type === "oven" && object.distance === 760));
  world.objects.push({ type: "oven", distance: 790, y: FLOOR, hit: false, staged: true });
}
let mode = forced?.mode ?? "title";
let best = Number(localStorage.getItem("gobble-best") || 0);
let state = freshState();
let last = performance.now();
let featherCount = 0;

function freshState() {
  return { time: 0, distance: 0, score: 0, lives: 3, gap: 14, speed: START_SPEED, playerX: 342, jumpHeight: 0, jumpVelocity: 0, sliding: false, shield: 0, corn: 0, style: 0, hitFlash: 0 };
}
function reset() {
  state = freshState(); world = createWorld(seed); featherCount = 0; mode = "running";
}
function start() { if (mode === "title") reset(); }
function jump() {
  if (mode === "title") { start(); return; }
  if (mode === "running" && state.jumpHeight <= 0 && !state.sliding) {
    state.jumpVelocity = 635; audio.jump();
  }
}
function restart() {
  if (["caught", "escaped", "title"].includes(mode)) reset();
}
function loseLife() {
  if (state.shield > 0) { state.shield--; return; }
  state.lives--; state.gap = Math.max(0, state.gap - 4.8); state.hitFlash = 0.35; audio.hit();
  if (state.lives <= 0) mode = "caught";
}
function actions() {
  return {
    jump,
    start,
    restart,
    pointer: () => mode === "title" ? start() : jump(),
    pause: () => { if (mode === "running") mode = "paused"; else if (mode === "paused") mode = "running"; },
    mute: () => audio.setMuted((state.muted = !state.muted)),
  };
}
const input = bindInput(canvas, actions());

function step(dt) {
  if (mode !== "running") return;
  state.time += dt;
  state.sliding = input.slide() && state.jumpHeight < 2;
  state.speed = Math.min(MAX_SPEED, START_SPEED + state.distance * 0.014);
  state.distance = Math.min(RUN_DISTANCE, state.distance + state.speed * dt);
  state.score = Math.floor(state.distance * 1.2 + state.corn * 100 + state.style);
  state.jumpHeight = Math.max(0, state.jumpHeight + state.jumpVelocity * dt);
  state.jumpVelocity -= 1500 * dt;
  if (state.jumpHeight === 0) state.jumpVelocity = 0;
  state.gap = Math.min(14, state.gap + dt * 0.12);
  if (state.hitFlash > 0) state.hitFlash -= dt;

  if (state.distance >= world.throwAt) {
    world.knives.push({ distance: state.distance + 24, y: FLOOR - 112, velocityY: -30, angle: 0 });
    world.throwAt += 115; audio.throw();
  }
  for (const knife of world.knives) {
    knife.distance -= state.speed * dt * 0.34;
    knife.y += knife.velocityY * dt;
    knife.velocityY += 270 * dt;
    knife.angle += dt * 12;
    if (!knife.hit && Math.abs(knife.distance - state.distance) < 2.4 && Math.abs(knife.y - (FLOOR - state.jumpHeight - 58)) < (state.sliding ? 22 : 48)) {
      knife.hit = true;
      if (state.jumpHeight > 70 || state.sliding) { state.style += 50; audio.corn(); }
      else loseLife();
    }
  }
  world.knives = world.knives.filter((knife) => knife.distance > state.distance - 15);

  for (const object of world.objects) {
    if (object.hit || Math.abs(object.distance - state.distance) > 1.4) continue;
    if (object.type === "corn") { object.hit = true; state.corn++; state.score += 100; audio.corn(); continue; }
    if (object.type === "feather") {
      object.hit = true; featherCount++;
      if (featherCount >= 3) { featherCount = 0; state.shield++; }
      continue;
    }
    if (["fence", "hay"].includes(object.type) && state.jumpHeight < 58) { object.hit = true; loseLife(); }
    if (object.type === "mud" && !state.sliding && state.jumpHeight < 42) { object.hit = true; loseLife(); }
    if (object.type === "branch" && !state.sliding && state.jumpHeight < 50) { object.hit = true; loseLife(); }
    if (object.type === "oven" && Math.sin(state.time * 4 + object.distance) > 0.05 && state.jumpHeight < 63) { loseLife(); object.hit = true; }
  }
  if (state.distance >= RUN_DISTANCE) {
    mode = "escaped"; best = Math.max(best, state.distance); localStorage.setItem("gobble-best", String(Math.floor(best))); audio.escape();
  }
}

function paint(now) {
  const dt = Math.min(0.04, (now - last) / 1000); last = now;
  if (!forced) step(dt);
  else if (forced.mode === "running") {
    state = { ...state, ...forced, time: now / 1000, speed: forced.distance > 570 ? 31 : 25, playerX: 342, sliding: false, jumpHeight: forced.jump ? 84 : 0, jumpVelocity: 0, style: 0, hitFlash: 0 };
    if (forced.knife && !world.knives.length) world.knives.push({ distance: state.distance + 12, y: FLOOR - 172, angle: 0.75 });
  } else state = { ...state, ...forced, time: now / 1000, speed: START_SPEED };
  render(state, world, mode, best);
  requestAnimationFrame(paint);
}

requestAnimationFrame(paint);
window.addEventListener("beforeunload", () => input.destroy());
window.gobbleDash = { get state() { return { ...state, mode, world }; }, reset, start, jump };
