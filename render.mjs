import { ringPoint } from "./game.mjs?v=0.4.0";
import { M } from "./master.mjs?v=0.4.0";
import { shapes, tau } from "./geometry.mjs?v=0.4.0";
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
function draw(c, x, y, a, kind, color, core = false, size = 1) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(size, size);
  c.fillStyle = color;
  c.fill(paths[kind]);
  if (core) {
    if (kind === 5 || kind === 11) c.clip(paths[kind]);
    c.scale(0.64, 0.64);
    c.fillStyle = "#ffffffcb";
    c.fill(paths[kind]);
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
function player(c, x, y, t, shield, index) {
  if (shield > 0) {
    ring(c, x, y, 10, "#fff9");
    c.globalAlpha = 0.68 + 0.31 * cos(t * 26);
  }
  dot(c, x, y, M.radius, color(index, t, Math.floor(t * 4)));
  c.globalAlpha = 1;
}
export function render(c, g, colors) {
  c.clearRect(0, 0, c.w, c.h);
  const inks = [colors[3], colors[1], colors[2]];
  for (const b of g.bullets) {
    draw(
      c,
      b.x,
      b.y,
      b.a,
      b.kind,
      color(inks[b.family ?? 0], g.t, b.tint, b.age * 0.32),
      true,
      b.size,
    );
  }
  player(c, g.x, g.y, g.t, g.shield, colors[0]);
}
export function preview(c, t, colors) {
  c.clearRect(0, 0, c.w, c.h);
  for (let family = 0; family < 3; family++) {
    const [, mode, kind, lobes] = M.patterns[family][0];
    const x = 65 + 130 * family;
    const radius = min(61, c.h * 0.37);
    for (let k = 0; k < 6; k++) {
      const age = (t + k * 0.28) % 1.68;
      for (let i = 0; i < 18; i++) {
        const { a, v } = ringPoint(
          { mode, lobes },
          Math.floor((t - age) / 0.28),
          i,
          18,
          1,
        );
        const r = (age * radius * v) / 1.68;
        draw(
          c,
          x + r * cos(a),
          c.h * 0.44 + r * sin(a),
          a,
          kind,
          color(colors[[3, 1, 2][family]], t, i, age * 0.6),
          true,
          0.64,
        );
      }
    }
  }
  player(c, 195, c.h - 10, t, 0, colors[0]);
}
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
