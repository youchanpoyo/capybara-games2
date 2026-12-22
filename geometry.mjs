const { sin, cos, PI } = Math;
export const tau = 2 * PI;
function polar(n, fn) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i * tau) / n;
    return fn(a, i);
  });
}
const oval = (x, y) => polar(40, (a) => [x * cos(a), y * sin(a)]);
const polygon = (n, r) => polar(n, (a) => [r * cos(a), r * sin(a)]);
export const shapes = [
  oval(5, 5),
  oval(8, 4),
  polar(40, (a) => [8 * cos(a), 3.5 * sin(a) * (1 - 0.35 * cos(a) ** 2)]),
  polar(40, (a) => [8 * cos(a), 4.5 * sin(a) * (1 - 0.6 * cos(a))]),
  polar(40, (a) => [9 * cos(a), 4 * sin(a) * Math.abs(sin(a))]),
  [
    [-8, 0],
    [-5, -3],
    [0, -5],
    [5, -5],
    [8, -3],
    [4, 0],
    [8, 3],
    [5, 5],
    [0, 5],
    [-5, 3],
  ],
  polygon(3, 7),
  [
    [-5, -5],
    [5, -5],
    [5, 5],
    [-5, 5],
  ],
  [
    [8, 0],
    [0, 5],
    [-8, 0],
    [0, -5],
  ],
  polar(10, (a, i) => [(i % 2 ? 3 : 7) * cos(a), (i % 2 ? 3 : 7) * sin(a)]),
  polygon(6, 6),
  [
    [11, 0],
    [-8, 2],
    [-5, 0],
    [-8, -2],
  ],
];
export const bounds = shapes.map((p) =>
  Math.max(...p.map(([x, y]) => Math.hypot(x, y))),
);
export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export function touches(b, x, y, r) {
  const dx = x - b.x,
    dy = y - b.y;
  const size = b.size ?? 1;
  if (dx * dx + dy * dy > (bounds[b.kind] * size + r) ** 2) return false;
  r /= size;
  const c = cos(b.a),
    s = sin(b.a),
    u = (dx * c + dy * s) / size,
    v = (dy * c - dx * s) / size;
  const poly = shapes[b.kind];
  let inside = false,
    [ax, ay] = poly.at(-1);
  for (const [bx, by] of poly) {
    const X = bx - ax,
      Y = by - ay;
    const t = clamp(((u - ax) * X + (v - ay) * Y) / (X * X + Y * Y), 0, 1);
    if ((ax + t * X - u) ** 2 + (ay + t * Y - v) ** 2 <= r * r) return true;
    if (ay > v != by > v && u < ax + ((v - ay) * X) / Y) inside = !inside;
    ax = bx;
    ay = by;
  }
  return inside;
}
// Sample relative motion, including drags and rotation.
export function swept(b, p, r) {
  const dx = p.x - p.oldX - b.dx,
    dy = p.y - p.oldY - b.dy;
  const limit = r + bounds[b.kind] * (b.size ?? 1);
  if (
    Math.abs(p.x - b.x) > limit + Math.abs(dx) ||
    Math.abs(p.y - b.y) > limit + Math.abs(dy)
  )
    return false;
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dy)));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    if (touches({ ...b, a: b.a - b.turn * t }, p.x - t * dx, p.y - t * dy, r))
      return true;
  }
  return false;
}
