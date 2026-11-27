import { W, H, FLOOR, COLORS } from "./config.js";

const ctx = document.querySelector("#game").getContext("2d");
const rnd = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;

function line(x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function label(text, x, y, size, color = COLORS.ink, align = "left", weight = 800) {
  ctx.font = `${weight} ${size}px system-ui, sans-serif`; ctx.textAlign = align;
  ctx.fillStyle = color; ctx.fillText(text, x, y);
}
function ellipse(x, y, rx, ry, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}
function polygon(points, color) {
  ctx.fillStyle = color; ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill();
}

function sky(distance) {
  const dusk = Math.max(0, Math.min(1, (distance - 570) / 430));
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, dusk ? "#72527f" : "#73c9d4");
  grad.addColorStop(0.57, dusk ? "#e98a69" : "#ffe09a");
  grad.addColorStop(1, dusk ? "#ffc078" : "#f6d47e");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  ellipse(1030, 118 + dusk * 60, 58, 58, dusk ? "#ffcf78" : "#fff2b4");
  for (let i = 0; i < 5; i++) {
    const x = ((i * 300 - distance * 4) % 1500 + 1500) % 1500 - 90;
    ellipse(x, 120 + i % 3 * 36, 42, 16, "rgba(255,255,255,.36)");
    ellipse(x + 29, 115 + i % 3 * 36, 35, 22, "rgba(255,255,255,.36)");
  }
  polygon([[0, 407], [140, 291], [290, 403], [465, 279], [660, 416], [860, 300], [1060, 407], [1200, 278], [1280, 340], [1280, 570], [0, 570]], dusk ? "#8a6570" : "#91b785");
  polygon([[0, 455], [180, 346], [370, 452], [570, 334], [770, 465], [960, 354], [1130, 452], [1280, 360], [1280, 579], [0, 579]], dusk ? "#65735d" : "#729d69");
  for (let i = 0; i < 18; i++) {
    const x = ((i * 121 - distance * 8) % 1500 + 1500) % 1500 - 90;
    tree(x, 414 + (i % 3) * 17, 0.55 + (i % 4) * 0.07, dusk ? "#526553" : "#54794c");
  }
  ctx.fillStyle = dusk ? "#4c6946" : "#6a9a51"; ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = "#416345"; ctx.fillRect(0, FLOOR + 13, W, 10);
  for (let i = 0; i < 27; i++) {
    const x = ((i * 73 - distance * 15) % 1400 + 1400) % 1400 - 60;
    line(x, FLOOR + 24, x - 12, FLOOR + 39, "#83a857", 3);
    line(x + 20, FLOOR + 30, x + 28, FLOOR + 42, "#83a857", 3);
  }
  return dusk;
}

function tree(x, y, scale, color) {
  ctx.fillStyle = "#694b36"; ctx.fillRect(x - 5 * scale, y - 49 * scale, 10 * scale, 58 * scale);
  polygon([[x, y - 132 * scale], [x - 45 * scale, y - 47 * scale], [x + 43 * scale, y - 47 * scale]], color);
  polygon([[x, y - 102 * scale], [x - 38 * scale, y - 28 * scale], [x + 38 * scale, y - 28 * scale]], color);
}

function farmhouse(x, y, barn = false) {
  const width = barn ? 190 : 168;
  ctx.fillStyle = barn ? "#a7493c" : "#f4e5bd"; ctx.fillRect(x, y - 110, width, 110);
  polygon([[x - 17, y - 108], [x + width / 2, y - 200], [x + width + 17, y - 108]], barn ? "#6d302e" : "#925940");
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = barn ? "#f1c67c" : "#688b78"; ctx.fillRect(x + 20 + i * 43, y - 78, 25, 29);
    ctx.strokeStyle = "#fff0cd"; ctx.lineWidth = 3; ctx.strokeRect(x + 20 + i * 43, y - 78, 25, 29);
  }
  ctx.fillStyle = "#724534"; ctx.fillRect(x + width - 47, y - 68, 31, 68);
  if (!barn) {
    ellipse(x + width + 12, y - 25, 57, 36, "rgba(255,108,35,.27)");
    ctx.fillStyle = "#ff9737"; ctx.fillRect(x + width - 42, y - 39, 23, 39);
    polygon([[x + width - 30, y - 39], [x + width - 44, y - 70], [x + width - 32, y - 90], [x + width - 20, y - 60], [x + width - 18, y - 39]], "#ef5b31");
  }
}

export function drawTurkey(x, feet, jumping = false, sliding = false, scale = 1) {
  ctx.save(); ctx.translate(x, feet); ctx.scale(scale, scale);
  const bodyY = sliding ? -34 : -60;
  for (let i = 0; i < 5; i++) {
    ctx.save(); ctx.translate(-31 - i * 5, bodyY + 13); ctx.rotate((-0.78 + i * 0.32));
    ellipse(0, -22, 15, 34, ["#d88436", "#e6a446", "#f0c45c", "#cf6940", "#a94736"][i]); ctx.restore();
  }
  ellipse(0, bodyY, 39, 33, "#8b4b2c");
  ellipse(20, bodyY - 27, 20, 22, "#a75d32");
  ellipse(26, bodyY - 31, 3.5, 3.5, "#fff8dc"); ellipse(27, bodyY - 31, 1.7, 1.7, "#292521");
  polygon([[38, bodyY - 28], [57, bodyY - 22], [38, bodyY - 16]], "#e7a82f");
  ellipse(40, bodyY - 7, 6, 11, "#c8433a");
  line(-9, bodyY + 25, -14, sliding ? 0 : 0, "#e2a633", 4);
  line(13, bodyY + 26, 17, sliding ? 0 : 0, "#e2a633", 4);
  if (!jumping) { line(-14, 0, -27, 0, "#e2a633", 4); line(17, 0, 5, 0, "#e2a633", 4); }
  ctx.restore();
}

function drawFarmer(x, feet, knife = false, caught = false) {
  const s = caught ? 1.12 : 0.86;
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s);
  ellipse(0, -66, 17, 19, "#d89b62");
  ctx.fillStyle = "#4c4134"; ctx.fillRect(-19, -86, 39, 10);
  ctx.fillStyle = "#50735a"; ctx.fillRect(-24, -48, 47, 42);
  line(-15, -10, -22, 0, "#403b32", 8); line(14, -10, 23, 0, "#403b32", 8);
  line(19, -43, 35, -62, "#d89b62", 7);
  if (knife) { line(35, -64, 48, -97, "#dce8e6", 5); line(33, -63, 41, -61, "#704335", 5); }
  ctx.restore();
}

function drawFence(x, y) {
  ctx.fillStyle = "#8b5635"; ctx.fillRect(x, y - 45, 12, 45); ctx.fillRect(x + 78, y - 45, 12, 45);
  ctx.fillRect(x - 5, y - 40, 100, 12); ctx.fillRect(x - 5, y - 17, 100, 12);
  line(x + 15, y - 11, x + 34, y - 34, "#d09a5d", 4);
  line(x + 60, y - 11, x + 42, y - 34, "#d09a5d", 4);
}

function drawOven(x, y, flame) {
  ctx.fillStyle = "rgba(255,102,27,.24)"; ctx.beginPath(); ctx.ellipse(x + 72, y - 16, 130, 64, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#bd543a"; ctx.fillRect(x, y - 102, 96, 102);
  ctx.fillStyle = "#793d36"; ctx.fillRect(x + 17, y - 66, 62, 62);
  ctx.strokeStyle = "#efba77"; ctx.lineWidth = 5; ctx.strokeRect(x + 17, y - 66, 62, 62);
  if (flame) {
    polygon([[x + 93, y - 48], [x + 163, y - 72], [x + 241, y - 41], [x + 318, y - 68], [x + 395, y - 43], [x + 318, y - 15], [x + 235, y - 33], [x + 160, y - 12], [x + 93, y - 24]], "#ed572b");
    polygon([[x + 93, y - 42], [x + 174, y - 53], [x + 249, y - 35], [x + 332, y - 51], [x + 394, y - 43], [x + 320, y - 29], [x + 244, y - 36], [x + 165, y - 25], [x + 93, y - 30]], "#ffd05a");
  }
}

function drawObject(object, x, flame = false) {
  const y = object.y ?? FLOOR;
  if (object.type === "fence") drawFence(x, y);
  if (object.type === "hay") { ctx.fillStyle = "#e3b648"; ctx.fillRect(x, y - 37, 58, 37); line(x + 9, y - 28, x + 48, y - 10, "#a77c31", 2); }
  if (object.type === "mud") { ellipse(x + 27, y - 3, 36, 10, "#543f3a"); ellipse(x + 20, y - 6, 12, 4, "#82705a"); }
  if (object.type === "branch") { line(x, y - 93, x + 118, y - 74, "#714936", 13); for (let i = 0; i < 4; i++) ellipse(x + 30 + i * 22, y - 97 + i * 4, 24, 10, "#397047"); }
  if (object.type === "corn") { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.34); ctx.fillStyle = "#f2c345"; ctx.beginPath(); ctx.ellipse(0, 0, 10, 19, 0, 0, Math.PI * 2); ctx.fill(); line(-4, 0, 4, 0, "#fff0a5", 2); line(-4, 15, -15, 24, "#5f9850", 4); ctx.restore(); }
  if (object.type === "feather") { ctx.save(); ctx.translate(x, y - 38); ctx.rotate(-0.5); ellipse(0, 0, 9, 24, "#ffe77c"); line(0, -17, 0, 18, "#fff7c9", 2); ctx.restore(); }
  if (object.type === "oven") drawOven(x, y, flame);
}

function hud(state, dusk) {
  ctx.fillStyle = "rgba(255,248,226,.93)"; ctx.fillRect(28, 24, 1224, 98);
  ctx.strokeStyle = "#483b32"; ctx.lineWidth = 3; ctx.strokeRect(28, 24, 1224, 98);
  label("SCORE", 54, 53, 14, "#76604b"); label(String(state.score).padStart(5, "0"), 54, 89, 27);
  label("DISTANCE", 245, 53, 14, "#76604b"); label(`${Math.floor(state.distance)}m`, 245, 89, 28);
  ctx.fillStyle = "#d3c9a9"; ctx.fillRect(405, 65, 300, 13);
  ctx.fillStyle = dusk ? "#e87149" : "#53975b"; ctx.fillRect(405, 65, 300 * Math.min(1, state.distance / 1000), 13);
  for (let i = 0; i < 3; i++) {
    ctx.save(); ctx.translate(754 + i * 33, 73); ctx.rotate(-0.55);
    ctx.fillStyle = i < state.lives ? "#b84b40" : "#d1c8b5";
    ctx.beginPath(); ctx.moveTo(0, 20); ctx.bezierCurveTo(-22, 3, -9, -19, 0, -7); ctx.bezierCurveTo(10, -19, 22, 3, 0, 20); ctx.fill(); ctx.restore();
  }
  label("SPEED", 880, 53, 13, "#76604b"); label(`${Math.round(state.speed)} km/h`, 880, 88, 20);
  label("FARMER GAP", 1030, 51, 13, "#76604b");
  const gap = Math.max(0, Math.min(100, state.gap * 6));
  ctx.fillStyle = "#d3c9a9"; ctx.fillRect(1030, 65, 160, 14);
  ctx.fillStyle = state.gap < 5 ? "#ca4238" : "#639258"; ctx.fillRect(1030, 65, gap * 1.6, 14);
  label(`${state.gap.toFixed(1)}m behind`, 1030, 101, 16, state.gap < 5 ? "#a42e2a" : COLORS.ink);
  label("GOLDEN FEATHERS", 54, 111, 10, "#8e7659", "left", 700);
  for (let i = 0; i < state.shield; i++) label("✦", 164 + i * 17, 111, 13, "#b98b20");
}

function drawKnife(x, y, angle) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  line(-14, 0, 8, 0, "#674334", 7); polygon([[7, -4], [31, 0], [7, 4]], "#eef0df"); ctx.restore();
}

function titleScreen(distance, best) {
  sky(distance); farmhouse(827, FLOOR, true); farmhouse(1020, FLOOR);
  ctx.fillStyle = "rgba(47,43,39,.16)"; ctx.fillRect(0, 0, W, H);
  ellipse(619, 407, 181, 151, "#8b4b2c");
  for (let i = 0; i < 7; i++) {
    ctx.save(); ctx.translate(500 + i * 25, 402); ctx.rotate(-0.86 + i * 0.29);
    ellipse(0, -57, 23, 70, ["#bb5238", "#d47c38", "#e9ab42", "#f3cf68", "#d48b3d", "#a94a36", "#8b4232"][i]); ctx.restore();
  }
  ellipse(640, 378, 119, 112, "#95502e"); ellipse(688, 289, 56, 61, "#ad6235");
  ellipse(705, 276, 8, 8, "white"); ellipse(707, 277, 4, 4, "#272320");
  polygon([[736, 292], [793, 304], [738, 313]], "#ecad39"); ellipse(738, 329, 13, 26, "#cb4039");
  drawFarmer(372, 525, true);
  label("THANKSGIVING MORNING", 640, 89, 16, "#583f33", "center", 800);
  label("GOBBLE DASH", 640, 161, 58, "#342c27", "center", 950);
  label("TURKEY RUN", 640, 198, 23, "#a64637", "center", 850);
  ctx.fillStyle = "rgba(255,245,216,.94)"; ctx.fillRect(270, 549, 740, 136);
  ctx.strokeStyle = "#49372e"; ctx.lineWidth = 3; ctx.strokeRect(270, 549, 740, 136);
  label("SPACE / ↑  JUMP", 312, 588, 17); label("↓  SLIDE", 550, 588, 17); label("P  PAUSE", 712, 588, 17); label("M  SOUND", 858, 588, 17);
  label("Fences, branches, knives and fire. Forest gate: 1000m.", 640, 623, 16, "#604b3b", "center", 600);
  label("CLICK OR PRESS ENTER TO RUN", 640, 659, 21, "#a94336", "center", 900);
  label(`BEST RUN  ${best}m`, 640, 681, 13, "#765f46", "center", 700);
}

function endScreen(state, escaped, dusk) {
  sky(state.distance); farmhouse(1020, FLOOR);
  for (let i = 0; i < 42; i++) {
    const x = (rnd(i + 2) * W + Math.sin(state.time * 2 + i) * 50) % W;
    const y = (rnd(i + 72) * 410 + state.time * (26 + i % 19)) % 450;
    ellipse(x, y, 5, 9, i % 2 ? "#e6a943" : "#b44c3c");
  }
  if (escaped) {
    ctx.fillStyle = "#375945"; ctx.fillRect(954, 309, 234, 257);
    ctx.fillStyle = "#f5d072"; ctx.fillRect(985, 340, 171, 226);
    label("FOREST GATE", 1070, 390, 14, "#fff3d4", "center");
    drawTurkey(830, FLOOR, false, false, 1.55);
  } else {
    drawFarmer(778, FLOOR, true, true); drawTurkey(850, FLOOR, false, true, 1.2);
  }
  ctx.fillStyle = "rgba(41,37,39,.79)"; ctx.fillRect(247, 110, 786, 254);
  ctx.strokeStyle = escaped ? "#f1cc70" : "#ef9b57"; ctx.lineWidth = 4; ctx.strokeRect(247, 110, 786, 254);
  label(escaped ? "ESCAPED!" : "CAUGHT", 640, 188, 56, "#fff0c5", "center", 950);
  label(escaped ? "FREE!  Happy Thanksgiving" : "Thanksgiving dinner...", 640, 237, 25, "#ffcf71", "center", 800);
  label(`SCORE  ${state.score}     DISTANCE  ${Math.floor(state.distance)}m`, 640, 288, 21, "#fff5df", "center", 750);
  label("PRESS R TO RUN AGAIN", 640, 336, 17, "#ffffff", "center", 800);
}

export function render(state, world, mode, best) {
  if (mode === "title") { titleScreen(state.distance, best); return; }
  if (mode === "escaped" || mode === "caught") { endScreen(state, mode === "escaped", state.distance > 570); return; }
  const dusk = sky(state.distance);
  const scroll = state.distance * 11;
  const houseX = ((780 - scroll * 0.35) % 1700 + 1700) % 1700 - 180;
  farmhouse(houseX, FLOOR, true);
  farmhouse(houseX + 210, FLOOR, false);
  const scenery = [245, 510, 865, 1160].map((v, i) => ({ type: "fence", distance: state.distance + ((v - state.playerX + 1500) % 1500) / 11, y: FLOOR }));
  for (const obj of scenery) drawObject(obj, ((obj.distance - state.distance) * 11 + 1230) % 1450 - 100);
  for (const object of world.objects) {
    if (object.hit && object.type !== "oven") continue;
    const x = 342 + (object.distance - state.distance) * 11;
    if (x > -450 && x < 1450) drawObject(object, x, object.type === "oven" && (object.staged || state.oven || Math.sin(state.time * 4 + object.distance) > 0.05));
  }
  for (const knife of world.knives) drawKnife(342 + (knife.distance - state.distance) * 11, knife.y, knife.angle);
  const slide = state.sliding;
  drawFarmer(342 - Math.min(190, state.gap * 8), FLOOR, Math.floor(state.time * 5) % 2 === 0);
  const feet = FLOOR - state.jumpHeight;
  drawTurkey(342, feet, state.jumpHeight > 2, slide);
  if (dusk) {
    for (let i = 0; i < 35; i++) {
      const x = rnd(i + 35) * W;
      const y = 180 + rnd(i + 79) * 310;
      ellipse(x, y, 2.2, 2.2, `rgba(255,233,139,${0.25 + 0.4 * Math.sin(state.time * 2 + i)})`);
    }
  }
  hud(state, dusk);
  if (mode === "paused") {
    ctx.fillStyle = "rgba(44,40,37,.55)"; ctx.fillRect(0, 0, W, H);
    label("PAUSED", 640, 345, 52, "#fff2d2", "center"); label("P TO RESUME", 640, 389, 18, "#fff2d2", "center");
  }
}
