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

function mixColor(day, dusk, amount) {
  const a = day.match(/[\da-f]{2}/gi).map((value) => parseInt(value, 16));
  const b = dusk.match(/[\da-f]{2}/gi).map((value) => parseInt(value, 16));
  return `rgb(${a.map((value, i) => Math.round(value + (b[i] - value) * amount)).join(",")})`;
}

function sky(distance, time = 0) {
  const dusk = Math.max(0, Math.min(1, (distance - 570) / 430));
  const landDusk = Math.max(dusk, Math.max(0, Math.min(1, (distance - 500) / 320)));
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
  polygon([[0, 407], [140, 291], [290, 403], [465, 279], [660, 416], [860, 300], [1060, 407], [1200, 278], [1280, 340], [1280, 570], [0, 570]], mixColor("#b8d0ce", "#927d92", dusk));
  polygon([[0, 455], [180, 346], [370, 452], [570, 334], [770, 465], [960, 354], [1130, 452], [1280, 360], [1280, 579], [0, 579]], mixColor("#83a994", "#686c70", dusk));
  for (let i = 0; i < 18; i++) {
    const x = ((i * 121 - distance * 4) % 1500 + 1500) % 1500 - 90;
    tree(x, 414 + (i % 3) * 17, 0.4 + (i % 4) * 0.055, mixColor("#789c9b", "#665b70", landDusk));
  }
  for (let i = 0; i < 13; i++) {
    const x = ((i * 157 - distance * 8) % 1600 + 1600) % 1600 - 100;
    tree(x, 510 + (i % 3) * 12, 0.64 + (i % 4) * 0.07, mixColor("#527a55", "#34443d", landDusk));
  }
  ctx.fillStyle = mixColor("#6a9a51", "#293832", landDusk); ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = mixColor("#416345", "#242f2c", landDusk); ctx.fillRect(0, FLOOR + 13, W, 10);
  for (let i = 0; i < 27; i++) {
    const x = ((i * 73 - distance * 15 - time * 190) % 1400 + 1400) % 1400 - 60;
    line(x, FLOOR + 24, x - 12, FLOOR + 39, mixColor("#98bd60", "#687467", landDusk), 3);
    line(x + 20, FLOOR + 30, x + 28, FLOOR + 42, mixColor("#83a857", "#59675f", landDusk), 3);
  }
  return dusk;
}

function tree(x, y, scale, color) {
  ctx.fillStyle = "#694b36"; ctx.fillRect(x - 5 * scale, y - 49 * scale, 10 * scale, 58 * scale);
  polygon([[x, y - 132 * scale], [x - 45 * scale, y - 47 * scale], [x + 43 * scale, y - 47 * scale]], color);
  polygon([[x, y - 102 * scale], [x - 38 * scale, y - 28 * scale], [x + 38 * scale, y - 28 * scale]], color);
}

function farmhouse(x, y, barn = false) {
  const width = barn ? 242 : 216;
  ctx.fillStyle = barn ? "#a7493c" : "#f4e5bd"; ctx.fillRect(x, y - 178, width, 178);
  polygon([[x - 24, y - 176], [x + width / 2, y - 303], [x + width + 24, y - 176]], barn ? "#6d302e" : "#925940");
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = barn ? "#f1c67c" : "#688b78"; ctx.fillRect(x + 26 + i * 57, y - 128, 34, 42);
    ctx.strokeStyle = "#fff0cd"; ctx.lineWidth = 4; ctx.strokeRect(x + 26 + i * 57, y - 128, 34, 42);
  }
  ctx.fillStyle = "#724534"; ctx.fillRect(x + width - 60, y - 98, 41, 98);
  if (!barn) {
    ctx.fillStyle = "#684635"; ctx.fillRect(x + 34, y - 220, 28, 75);
    ctx.fillStyle = "#a45b44"; ctx.fillRect(x + 27, y - 228, 42, 12);
    ellipse(x + width - 38, y - 11, 76, 43, "rgba(255,108,35,.32)");
    ctx.fillStyle = "#ff9737"; ctx.fillRect(x + width - 57, y - 58, 38, 58);
    polygon([[x + width - 39, y - 56], [x + width - 59, y - 95], [x + width - 43, y - 126], [x + width - 24, y - 86], [x + width - 19, y - 56]], "#ef5b31");
  }
}

function featherShape(x, y, length, width, color, rotation = 0, glow = false) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rotation);
  if (glow) { ctx.shadowColor = "#ffd456"; ctx.shadowBlur = 18; }
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-width * 0.1, -length * 0.2, -width * 0.72, -length * 0.38, -width * 0.48, -length * 0.67);
  ctx.bezierCurveTo(-width * 0.3, -length * 0.88, -width * 0.05, -length, 0, -length);
  ctx.bezierCurveTo(width * 0.18, -length * 0.83, width * 0.68, -length * 0.57, width * 0.48, -length * 0.35);
  ctx.bezierCurveTo(width * 0.32, -length * 0.16, width * 0.1, -length * 0.08, 0, 0);
  ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0;
  line(0, 0, 0, -length * 0.94, "rgba(255,239,184,.86)", Math.max(1.5, width * 0.075));
  for (let i = 1; i <= 4; i++) {
    const yAt = -length * (0.16 + i * 0.14);
    const span = width * (0.19 + Math.sin(i * 0.6) * 0.06);
    line(0, yAt, -span, yAt - length * 0.075, "rgba(89,47,31,.35)", 1.5);
    line(0, yAt, span, yAt - length * 0.06, "rgba(255,223,148,.45)", 1.5);
  }
  ctx.restore();
}

function drawPickupFeather(x, y) {
  const glow = ctx.createRadialGradient(x, y - 36, 2, x, y - 36, 54);
  glow.addColorStop(0, "rgba(255,214,76,.5)");
  glow.addColorStop(1, "rgba(255,214,76,0)");
  ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(x, y - 36, 54, 54, 0, 0, Math.PI * 2); ctx.fill();

  ctx.save(); ctx.translate(x, y - 12); ctx.rotate(-0.42);
  ctx.shadowColor = "#ffd84d"; ctx.shadowBlur = 18;
  ctx.fillStyle = "#f5c53e"; ctx.strokeStyle = "#ffe778"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 11);
  ctx.bezierCurveTo(-3, 0, -12, -10, -20, -17);
  ctx.lineTo(-12, -20); ctx.lineTo(-29, -29); ctx.lineTo(-17, -31);
  ctx.lineTo(-31, -41); ctx.lineTo(-19, -43); ctx.lineTo(-27, -54);
  ctx.lineTo(-15, -52); ctx.lineTo(-17, -67); ctx.lineTo(-6, -59);
  ctx.lineTo(0, -82); ctx.lineTo(7, -60); ctx.lineTo(18, -69);
  ctx.lineTo(17, -54); ctx.lineTo(29, -57); ctx.lineTo(21, -44);
  ctx.lineTo(32, -41); ctx.lineTo(19, -32); ctx.lineTo(29, -29);
  ctx.lineTo(12, -18); ctx.bezierCurveTo(5, -8, 3, 3, 0, 11);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;

  for (let i = 0; i < 8; i++) {
    const rowY = -12 - i * 8;
    const reach = 6 + Math.sin((i / 7) * Math.PI) * 17;
    line(0, rowY, -reach, rowY - 5, "#fff2a0", 2);
    line(0, rowY, reach, rowY - 5, "#fff2a0", 2);
    line(0, rowY + 2, -reach * 0.72, rowY - 1, "rgba(166,107,17,.78)", 1.2);
    line(0, rowY + 2, reach * 0.72, rowY - 1, "rgba(166,107,17,.78)", 1.2);
  }
  line(0, 12, 0, -79, "#8f621b", 3);
  line(1, 9, 1, -75, "#fff5b8", 1.3);
  ctx.restore();
}

export function drawTurkey(x, feet, jumping = false, sliding = false, scale = 1.24, runTime = 0, lean = 0) {
  const bob = jumping ? 0 : Math.sin(runTime * 15) * 2;
  ctx.save(); ctx.translate(x, feet + bob); ctx.rotate(lean + Math.sin(runTime * 7) * 0.025); ctx.scale(scale, scale);
  const bodyY = sliding ? -43 : -58;
  const tailColors = ["#a84e35", "#ce713b", "#e39b3c", "#efbd50", "#d47b3d", "#b85236", "#873f31"];
  for (let i = 0; i < 7; i++) featherShape(-33, bodyY + 15, 60 + (i % 2) * 8, 21, tailColors[i], -1.12 + i * 0.31);

  ellipse(0, bodyY, 47, 38, "#82452c");
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, bodyY, 46, 37, 0, 0, Math.PI * 2); ctx.clip();
  const plumage = ["#a25a32", "#b96a36", "#8f4a2d", "#c17a3d"];
  for (let row = 0; row < 4; row++) {
    const count = row % 2 ? 5 : 4;
    for (let col = 0; col < count; col++) {
      const px = -34 + col * (68 / (count - 1)) + (row % 2) * 5;
      const py = bodyY - 27 + row * 15;
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.36);
      ellipse(0, 0, 9, 12, plumage[(row + col) % plumage.length]);
      line(0, -8, 1, 7, "rgba(255,220,164,.38)", 1.5); ctx.restore();
    }
  }
  ctx.restore();

  ctx.save(); ctx.translate(-5, bodyY - 3); ctx.rotate(-0.34);
  ellipse(0, 0, 30, 18, "#703c2a");
  for (let i = 0; i < 5; i++) featherShape(-22 + i * 10, 7, 29, 11, ["#bd713c", "#d18b45", "#9f552e"][i % 3], -0.18 + i * 0.12);
  ctx.restore();

  ellipse(25, bodyY - 34, 23, 25, "#a85a31");
  ellipse(34, bodyY - 42, 8, 9, "#fff8e6"); ellipse(36, bodyY - 42, 4, 5, "#292521");
  ellipse(37, bodyY - 44, 1.8, 2, "#ffffff");
  ctx.fillStyle = "#e9a735"; ctx.beginPath(); ctx.moveTo(45, bodyY - 36);
  ctx.quadraticCurveTo(58, bodyY - 39, 68, bodyY - 31); ctx.quadraticCurveTo(59, bodyY - 22, 46, bodyY - 25);
  ctx.quadraticCurveTo(54, bodyY - 29, 45, bodyY - 36); ctx.fill();
  ellipse(53, bodyY - 32, 1.5, 1.5, "#7b4a27");
  ctx.fillStyle = "#bf3832"; ctx.beginPath(); ctx.moveTo(33, bodyY - 17);
  ctx.bezierCurveTo(48, bodyY - 16, 49, bodyY - 3, 41, bodyY + 3);
  ctx.bezierCurveTo(39, bodyY + 13, 28, bodyY + 16, 27, bodyY + 7);
  ctx.bezierCurveTo(24, bodyY, 32, bodyY - 4, 33, bodyY - 17); ctx.fill();

  const legColor = "#d79a31";
  for (const side of [-1, 1]) {
    const hipX = side * 16;
    line(hipX, bodyY + 26, hipX + side * 3, -16, legColor, 6);
    line(hipX + side * 3, -16, hipX + side * 1, -3, legColor, 5);
    line(hipX + side, -3, hipX - 11, 0, legColor, 5);
    line(hipX - 11, 0, hipX - 20, 0, legColor, 4);
    line(hipX - 9, 0, hipX - 12, -5, legColor, 3);
    line(hipX - 8, 0, hipX - 6, -5, legColor, 3);
  }
  ctx.restore();
}

function drawFarmer(x, feet, knife = false, caught = false, runTime = 0, scaleFactor = 0.9) {
  const s = scaleFactor;
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s);
  const stride = Math.sin(runTime * 14) * 8;
  ellipse(0, -137, 22, 24, "#d89b62");
  ctx.fillStyle = "#4c4134"; ctx.fillRect(-27, -169, 54, 14);
  polygon([[-21, -170], [-12, -187], [15, -184], [27, -169]], "#594332");
  ctx.fillStyle = "#50735a"; ctx.fillRect(-31, -112, 62, 66);
  ctx.fillStyle = "#e4cc94"; ctx.fillRect(-31, -112, 62, 10);
  line(-18, -46, -25 + stride, -2, "#403b32", 11); line(18, -46, 26 - stride, -2, "#403b32", 11);
  line(-25 + stride, -2, -39 + stride, 0, "#5d4938", 9); line(26 - stride, -2, 40 - stride, 0, "#5d4938", 9);
  line(28, -105, 45, -137, "#d89b62", 10);
  line(-28, -104, -44, -84, "#d89b62", 9);
  if (knife) { line(45, -137, 62, -172, "#674334", 8); line(60, -174, 76, -208, "#dce8e6", 8); line(57, -178, 66, -174, "#b9c5c0", 2); }
  ctx.restore();
}

function drawFence(x, y) {
  ctx.fillStyle = "#8b5635"; ctx.fillRect(x, y - 45, 12, 45); ctx.fillRect(x + 78, y - 45, 12, 45);
  ctx.fillRect(x - 5, y - 40, 100, 12); ctx.fillRect(x - 5, y - 17, 100, 12);
  line(x + 15, y - 11, x + 34, y - 34, "#d09a5d", 4);
  line(x + 60, y - 11, x + 42, y - 34, "#d09a5d", 4);
}

function drawOven(x, y, flame) {
  ctx.fillStyle = "rgba(255,92,29,.32)"; ctx.beginPath(); ctx.ellipse(x + 72, y - 8, 140, 58, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#683f38"; ctx.fillRect(x + 20, y - 166, 34, 64);
  ctx.fillStyle = "#a94e3a"; ctx.fillRect(x + 13, y - 174, 48, 12);
  ctx.fillStyle = "rgba(92,87,83,.42)";
  ellipse(x + 34, y - 188, 13, 10, "rgba(92,87,83,.42)");
  ellipse(x + 43, y - 204, 17, 12, "rgba(92,87,83,.32)");
  ellipse(x + 29, y - 220, 12, 9, "rgba(92,87,83,.22)");
  ctx.fillStyle = "#a44434"; ctx.fillRect(x, y - 112, 116, 112);
  ctx.strokeStyle = "#d98250"; ctx.lineWidth = 3;
  for (let row = 0; row < 5; row++) {
    const yy = y - 94 + row * 21; line(x + 3, yy, x + 112, yy, "#d98250", 2);
    line(x + (row % 2 ? 26 : 55), yy - 18, x + (row % 2 ? 26 : 55), yy, "#d98250", 2);
    line(x + (row % 2 ? 81 : 105), yy, x + (row % 2 ? 81 : 105), yy + 18, "#d98250", 2);
  }
  ctx.fillStyle = "#452f30"; ctx.beginPath(); ctx.moveTo(x + 20, y); ctx.lineTo(x + 20, y - 53);
  ctx.arcTo(x + 20, y - 98, x + 58, y - 98, 38); ctx.arcTo(x + 96, y - 98, x + 96, y - 53, 38);
  ctx.lineTo(x + 96, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f36b2f"; ctx.beginPath(); ctx.moveTo(x + 28, y - 4);
  ctx.lineTo(x + 33, y - 37); ctx.lineTo(x + 46, y - 22); ctx.lineTo(x + 58, y - 70);
  ctx.lineTo(x + 70, y - 28); ctx.lineTo(x + 83, y - 48); ctx.lineTo(x + 89, y - 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd35d"; ctx.beginPath(); ctx.moveTo(x + 39, y - 3);
  ctx.lineTo(x + 48, y - 31); ctx.lineTo(x + 58, y - 18); ctx.lineTo(x + 69, y - 48);
  ctx.lineTo(x + 78, y - 7); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#eeb982"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 16, y - 1); ctx.lineTo(x + 16, y - 53); ctx.arcTo(x + 16, y - 102, x + 58, y - 102, 42); ctx.arcTo(x + 100, y - 102, x + 100, y - 53, 42); ctx.lineTo(x + 100, y - 1); ctx.stroke();
  if (flame) {
    for (let i = 0; i < 4; i++) {
      const sy = y - 37 + i * 12;
      polygon([[x + 113, sy], [x + 155, sy - 18], [x + 185, sy - 3], [x + 215, sy - 22], [x + 260, sy], [x + 216, sy + 16], [x + 183, sy + 3], [x + 152, sy + 20], [x + 113, sy + 8]], i % 2 ? "#ffd05a" : "#ed572b");
    }
  }
}

function drawObject(object, x, flame = false) {
  const y = object.y ?? FLOOR;
  if (object.type === "fence") drawFence(x, y);
  if (object.type === "hay") { ctx.fillStyle = "#e3b648"; ctx.fillRect(x, y - 37, 58, 37); line(x + 9, y - 28, x + 48, y - 10, "#a77c31", 2); }
  if (object.type === "mud") { ellipse(x + 27, y - 3, 36, 10, "#543f3a"); ellipse(x + 20, y - 6, 12, 4, "#82705a"); }
  if (object.type === "branch") { line(x, y - 93, x + 118, y - 74, "#714936", 13); for (let i = 0; i < 4; i++) ellipse(x + 30 + i * 22, y - 97 + i * 4, 24, 10, "#397047"); }
  if (object.type === "corn") { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.34); ctx.fillStyle = "#f2c345"; ctx.beginPath(); ctx.ellipse(0, 0, 10, 19, 0, 0, Math.PI * 2); ctx.fill(); line(-4, 0, 4, 0, "#fff0a5", 2); line(-4, 15, -15, 24, "#5f9850", 4); ctx.restore(); }
  if (object.type === "feather") drawPickupFeather(x, y);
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
  line(-22, 0, 4, 0, "#633e2d", 9); line(-14, -3, -14, 3, "#ba8a57", 2);
  polygon([[2, -7], [35, 0], [2, 7]], "#d9e3e0"); line(5, -2, 29, 0, "#ffffff", 2); ctx.restore();
}

function titleScreen(distance, best) {
  sky(distance); farmhouse(817, FLOOR, true); farmhouse(1050, FLOOR);
  ctx.fillStyle = "rgba(47,43,39,.16)"; ctx.fillRect(0, 0, W, H);
  drawFarmer(365, 542, true);
  drawTurkey(625, 542, false, false, 1.24);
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
  sky(state.distance, state.time);
  if (!escaped) farmhouse(1020, FLOOR);
  for (let i = 0; i < 42; i++) {
    const x = (rnd(i + 2) * W + Math.sin(state.time * 2 + i) * 50) % W;
    const y = (rnd(i + 72) * 410 + state.time * (26 + i % 19)) % 450;
    if (x < 900) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(i + state.time) * 0.5);
      ellipse(0, 0, 6, 3.5, i % 2 ? "#e6a943" : "#b44c3c");
      line(-4, 0, 4, 0, "rgba(255,235,180,.75)", 1); ctx.restore();
    }
  }
  if (escaped) {
    drawForestGate();
    drawTurkey(1078, FLOOR, false, false, 1.24, state.time, -0.04);
  } else {
    drawFarmer(770, FLOOR, true, true); drawTurkey(920, FLOOR, false, true, 1.24);
  }
  const panel = escaped ? { x: 205, width: 710, center: 560 } : { x: 247, width: 786, center: 640 };
  ctx.fillStyle = "rgba(41,37,39,.83)"; ctx.fillRect(panel.x, 110, panel.width, 254);
  ctx.strokeStyle = escaped ? "#f1cc70" : "#ef9b57"; ctx.lineWidth = 4; ctx.strokeRect(panel.x, 110, panel.width, 254);
  label(escaped ? "ESCAPED!" : "CAUGHT", panel.center, 188, 56, "#fff0c5", "center", 950);
  label(escaped ? "FREE!  Happy Thanksgiving" : "Thanksgiving dinner...", panel.center, 237, 25, "#ffcf71", "center", 800);
  label(`SCORE  ${state.score}     DISTANCE  ${Math.floor(state.distance)}m`, panel.center, 288, 21, "#fff5df", "center", 750);
  label("PRESS R TO RUN AGAIN", panel.center, 336, 17, "#ffffff", "center", 800);
}

function drawForestGate() {
  for (let i = 0; i < 14; i++) {
    const x = 850 + i * 34;
    const scale = 0.76 + (i % 4) * 0.08;
    tree(x, 555, scale, i % 2 ? "#31503d" : "#3a5a42");
  }
  for (let i = 0; i < 5; i++) {
    tree(970 + i * 48, 482 - (i % 2) * 18, 0.48, "#537251");
  }
  ctx.fillStyle = "#71482f"; ctx.fillRect(0, 448, 942, 11); ctx.fillRect(0, 501, 942, 11);
  ctx.fillRect(1212, 448, 68, 11); ctx.fillRect(1212, 501, 68, 11);
  for (let x = 22; x < 932; x += 58) { ctx.fillRect(x, 432, 10, 83); }
  for (let x = 1220; x < 1280; x += 48) { ctx.fillRect(x, 432, 10, 83); }
  ctx.fillStyle = "#774a2e"; ctx.fillRect(930, 350, 25, 216); ctx.fillRect(1200, 350, 25, 216);
  ctx.strokeStyle = "#805232"; ctx.lineWidth = 30; ctx.lineCap = "square";
  ctx.beginPath(); ctx.moveTo(943, 363); ctx.quadraticCurveTo(1077, 270, 1212, 363); ctx.stroke();
  ctx.strokeStyle = "#bd8a51"; ctx.lineWidth = 5;
  line(936, 367, 936, 554, "#bd8a51", 4); line(1218, 367, 1218, 554, "#bd8a51", 4);
  ctx.beginPath(); ctx.moveTo(943, 351); ctx.quadraticCurveTo(1077, 259, 1212, 351); ctx.stroke();
  for (const x of [942, 1212]) {
    ctx.fillStyle = "#bd8a51"; ctx.fillRect(x - 5, 370, 35, 9); ctx.fillRect(x - 5, 534, 35, 9);
    for (let y = 392; y < 525; y += 39) line(x + 4, y, x + 20, y + 10, "#9a6941", 2);
  }
  label("FOREST GATE", 1077, 345, 14, "#fff0c5", "center", 850);
}

export function render(state, world, mode, best) {
  if (mode === "title") { titleScreen(state.distance, best); return; }
  if (mode === "escaped" || mode === "caught") { endScreen(state, mode === "escaped", state.distance > 570); return; }
  const dusk = sky(state.distance, state.time);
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
  ctx.save(); ctx.globalAlpha = 0.42;
  for (let i = 0; i < 8; i++) {
    const x = ((i * 37 - state.time * (310 + state.speed * 8)) % 205 + 205) % 205;
    const y = 250 + i * 35;
    line(x, y, x - 34 - (i % 3) * 16, y, i % 2 ? "#fff1d0" : "#f7ce96", 2);
  }
  ctx.restore();
  const slide = state.sliding;
  const farmerX = 100 + (14 - state.gap) * 8;
  const farmerScale = 0.9 + (14 - state.gap) * 0.015;
  drawFarmer(farmerX, FLOOR, Math.floor(state.time * 5) % 2 === 0, false, state.time, farmerScale);
  const feet = FLOOR - state.jumpHeight;
  drawTurkey(342, feet, state.jumpHeight > 2, slide, 1.24, state.time, -0.08);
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
