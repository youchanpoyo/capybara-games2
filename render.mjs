import { ringAngle, fan } from "./game.mjs?v=0.2.3";
import { M } from "./master.mjs?v=0.2.3";
import { shapes, tau } from "./geometry.mjs?v=0.2.3";
const { sin, cos, min, PI } = Math;
export function fit(canvas, w = M.width) {
  const box = canvas.getBoundingClientRect(),
    scale = min(devicePixelRatio, 2);
  canvas.width = Math.round(box.width * scale);
  canvas.height = Math.round(box.height * scale);
  const c = canvas.getContext("2d");
  c.scale(canvas.width / w, canvas.width / w);
  c.h = (w * box.height) / box.width;
  c.w = w;
  return c;
}
function dot(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
function ring(c, x, y, r, color, line = 1, a = 0, b = tau) {
  c.strokeStyle = color;
  c.lineWidth = line;
  c.beginPath();
  c.arc(x, y, r, a, b);
  c.stroke();
}
const paths = shapes.map((points) => {
  const path = new Path2D();
  for (const [x, y] of points) path.lineTo(x, y);
  path.closePath();
  return path;
});
function draw(c, x, y, a, kind, color, core = false) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.fillStyle = color;
  c.fill(paths[kind]);
  if (core) {
    c.clip(paths[kind]);
    c.scale(0.64, 0.64);
    c.fillStyle = "#ffffffcb";
    c.fill(paths[kind]);
  }
  c.restore();
}
const icons = [
  "M0 7V-8M-2 7L-8 -5M2 7L8 -5",
  "M-2 0a3 3 0 1 1-6 0a3 3 0 1 1 6 0M8 0a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
  "M-4 6L-1 -7M0 7L3 -6M4 7L7 -6",
  "M-8 7Q-6 -4 7 -5L2 -8M7 -5L4 0",
  "M-6 6L0 1L6 6M-6 -2L0 -7L6 -2",
  "M1 -8L-6 2H0L-1 8L6 -2H0Z",
].map((d) => new Path2D(d));
const heart = new Path2D("M0 7C-18 -4 -5 -11 0 -5C5 -11 18 -4 0 7");
export function icon(c, k, x, y, lv) {
  c.save();
  c.translate(x, y);
  const hud = lv !== undefined,
    col = M.palette[[13, 19, 1, 4, 7, 10][k]] || "#ff6892";
  dot(c, 0, 0, 14, "#091118");
  if (hud)
    for (let j = 0; j < 5; j++) {
      const a = -PI / 2 + (j * tau) / 5;
      ring(
        c,
        0,
        0,
        15,
        j < lv ? col : "#333942",
        3,
        a + 0.06,
        a + tau / 5 - 0.06,
      );
    }
  else ring(c, 0, 0, M.drop.r - 1, col, 2);
  c.lineJoin = c.lineCap = "round";
  c.strokeStyle = col;
  c.lineWidth = 2;
  if (icons[k]) c.stroke(icons[k]);
  else {
    c.fillStyle = col;
    c.fill(heart);
    if (k === "max") {
      c.fillStyle = "white";
      c.fillRect(-5, -2, 10, 2);
      c.fillRect(-1, -6, 2, 10);
    }
  }
  c.restore();
}
const grad = M.palette.slice(0, 22).map((col) =>
  Array.from(
    { length: 61 },
    (_, j) =>
      "#" +
      col
        .slice(1)
        .match(/../g)
        .map((v) =>
          Math.round(255 + ((parseInt(v, 16) - 255) * j) / 60)
            .toString(16)
            .padStart(2, "0"),
        )
        .join(""),
  ),
);
function color(i, t, n = 0, age = 1) {
  if (i === 22)
    return "hsl(" + t * 70 + " 98% " + (95 - 30 * min(1, age)) + "%)";
  return grad[i === 23 ? 1 + 3 * (n % 7) : i][min(60, Math.floor(age * 60))];
}
function enemyBullet(c, b, colors, t, i) {
  draw(
    c,
    b.x,
    b.y,
    b.a,
    b.kind,
    color(colors[b.boss ? 3 : 2], t, b.tint ?? i, b.boss ? b.age * 0.6 : 1),
    b.boss,
  );
}
function player(c, x, y, t, shield, index) {
  if (shield > 0) {
    ring(c, x, y, 10, "#fff9");
    c.globalAlpha = 0.68 + 0.31 * cos(t * 26);
  }
  dot(c, x, y, M.radius, color(index, t, Math.floor(t * 4)));
  c.globalAlpha = 1;
}
function shot(c, s, col) {
  c.fillStyle = col;
  if (s.seek) ring(c, s.x, s.y, 3, col, 1.4);
  else c.fillRect(s.x - 1, s.y - 5, s.small ? 1.3 : 2, 10);
}
export function render(c, g, colors) {
  c.clearRect(0, 0, c.w, c.h);
  const ink = color(colors[1], g.t);
  if (g.lv[2]) {
    c.fillStyle = ink;
    c.globalAlpha = 0.36;
    c.fillRect(g.x - g.lv[2], 0, g.lv[2] * 2, g.y);
    c.globalAlpha = 1;
  }
  for (const s of g.shots) {
    c.globalAlpha = s.small ? 0.38 : 0.8;
    shot(
      c,
      s,
      colors[1] === 23 ? color(23, g.t, Math.floor(Math.abs(s.vx) / 38)) : ink,
    );
  }
  c.globalAlpha = 1;
  for (const p of g.options()) ring(c, p.x, p.y, 4, ink, 2);
  for (const f of g.foes) {
    const { x, y, r, boss } = f,
      col = boss ? "#ae9bff" : "#ff6f9c";
    dot(c, x, y, r, boss ? "#190e37" : "#320e20");
    ring(c, x, y, r, col, 2);
    if (boss) {
      ring(
        c,
        x,
        y,
        r + 5,
        "#67ffde",
        3,
        -PI / 2,
        (tau * f.hp) / f.total - PI / 2,
      );
      for (let i = 0; i < 12; i++) {
        const a = g.t + (i * tau) / 12;
        draw(c, x + 22 * cos(a), y + 22 * sin(a), a, 8, col);
      }
    }
    ring(c, x, y, r * 0.32, col, 2);
  }
  for (const p of g.fx) {
    c.globalAlpha = min(1, p.ttl * 4);
    dot(c, p.x, p.y, 1.6, "#ffacca");
  }
  c.globalAlpha = 1;
  for (const d of g.items) icon(c, d.type, d.x, d.y);
  g.bullets.forEach((b, i) => enemyBullet(c, b, colors, g.t, i));
  player(c, g.x, g.y, g.t, g.shield, colors[0]);
}
export function preview(c, t, colors) {
  c.clearRect(0, 0, c.w, c.h);
  const y = c.h - 16;
  for (let i = 0; i < 7; i++)
    shot(
      c,
      { x: 195, y: y - ((t * 170 + i * 36) % 252) },
      color(colors[1], t, i),
    );
  const { shots, interval, rest } = M.boss.burst;
  const cycle = (shots - 1) * interval + rest;

  for (let j = 0; j < shots; j++) {
    const elapsed = t - j * interval;
    if (elapsed < 0) continue;
    const age = elapsed % cycle;
    const round = Math.floor(elapsed / cycle) * shots + j;
    const angles = fan(0, ringAngle(0, round));
    for (const [i, a] of angles.entries()) {
      enemyBullet(
        c,
        {
          x: 195 + M.boss.speed * age * cos(a),
          y: M.boss.speed * age * sin(a),
          a,
          kind: 4,
          age,
          boss: true,
        },
        colors,
        t,
        i,
      );
    }
  }
  for (let j = 0; j < 4; j++) {
    for (const x of [33, 357])
      enemyBullet(
        c,
        { x, y: (75 * t + j * 53) % 212, a: 0, kind: 0 },
        colors,
        t,
        j,
      );
  }
  player(c, 195, y, t, 0, colors[0]);
}
// Title artwork, composed of curved trains of the game's petal and needle paths.
export function bloom(c, t) {
  c.clearRect(0, 0, c.w, c.h);
  c.save();
  c.translate(195, c.h / 2);
  const scale = min(1.04, c.h / 374);
  c.scale(scale, scale);
  c.rotate(t * 0.046);
  for (let i = 0; i < 88; i++) {
    const a = i * 2.4,
      r = 102 + 82 * (0.5 + 0.5 * sin(i * 173));
    c.globalAlpha = 0.6 + 0.36 * sin(t * 2 + i);
    dot(
      c,
      r * cos(a),
      r * sin(a),
      0.6 + (i % 3) * 0.45,
      i % 2 ? "#79fbea" : "#afaaff",
    );
  }
  c.globalAlpha = 1;
  for (let k = 0; k < 12; k++) {
    c.rotate(tau / 12);
    for (const side of [-1, 1]) {
      for (let j = 0; j < 10; j++) {
        const u = j / 9,
          r = 48 + u * 106 + 4 * cos(t * 1.4),
          a = side * (0.247 * sin(u * PI) + 0.023) + u * 0.2;
        c.save();
        c.translate(r * cos(a), r * sin(a));
        c.rotate(a + side * 0.45 * cos(u * PI));
        const size = 0.36 + 0.62 * sin(PI * u);
        c.scale(size, size);
        draw(
          c,
          0,
          0,
          0,
          4,
          [
            "#fff",
            "#c4fff9",
            "#73ffdf",
            "#2cffe4",
            "#38dafb",
            "#60baff",
            "#958aff",
            "#ba7aff",
            "#f899fb",
            "#ffd4ff",
          ][j],
        );
        c.restore();
      }
    }
    for (let j = 0; j < 7; j++) {
      const a = 0.262 + j * 0.012,
        r = 24 + j * 8;
      dot(
        c,
        cos(a) * r,
        sin(a) * r,
        2.8 - j * 0.28,
        j < 3 ? "#fff6a4" : "#ff93ab",
      );
    }
    for (let j = 0; j < 5; j++) {
      const a = 0.02 + j * 0.038,
        r = 90 + 16 * j + 6 * sin(t);
      draw(c, r * cos(a), r * sin(a), a, 11, j < 2 ? "#b4abff" : "#fa85cf");
    }
    draw(c, 34, 0, 0, 3, "#96fff3");
    draw(c, 169 * cos(0.2), 169 * sin(0.2), 0.2, 8, "#ffe58c");
  }
  ring(c, 0, 0, 16, "#6bffe0", 1.5);
  dot(c, 0, 0, 7, "white");
  c.restore();
}
