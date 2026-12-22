import { M } from "./master.mjs?v=0.4.0";
import { tau, clamp, swept } from "./geometry.mjs?v=0.4.0";
const { cos, sin, abs, min, max, PI } = Math;
const { width: W, step: dt, radius: R } = M;
export function time(seconds) {
  const n = Math.floor(seconds),
    pad = (v) => String(v).padStart(2, "0");
  return (
    (n >= 3600 ? Math.floor(n / 3600) + ":" : "") +
    pad(Math.floor(n / 60) % 60) +
    ":" +
    pad(n % 60)
  );
}
// Draw from each family without replacement. Always start with the signature spiral.
function deck(first, random) {
  const groups = M.patterns.map((list, family) =>
    list.map(([name, mode, kind, lobes = 1]) => ({
      name,
      mode,
      kind,
      lobes,
      family,
    })),
  );
  const order = [];
  for (let i = 0; i < M.patterns[0].length; i++) {
    for (const group of groups) {
      const index =
        first && !order.length ? 0 : Math.floor(random() * group.length);
      order.push(group.splice(index, 1)[0]);
    }
  }
  return order;
}
export function bullet(x, y, a, speed, kind, tint = 0) {
  return {
    x,
    y,
    a,
    vx: speed * cos(a),
    vy: speed * sin(a),
    kind,
    age: 0,
    tint,
    spin: [6, 7, 9, 10].includes(kind) ? 1.7 : 0,
  };
}
// The angular offset bends the lanes. The speed profile gives each ring its silhouette.
export function ringAngle(mode, j) {
  const a = j * 0.012;
  switch (mode) {
    case "spiral":
      return a;
    case "reverse":
      return -a;
    case "double":
      return a * 0.85;
    case "swing":
      return 0.17 * sin(j * 0.075);
    case "turn":
      return ((0.24 * 2) / PI) * Math.asin(sin(j * 0.09));
    case "whirl":
      return a + 0.09 * sin(j * 0.095);
    case "galaxy":
      return -0.008 * j + 0.065 * cos(j * 0.12);
    case "willow":
      return -0.12 * cos(j * 0.093);
    case "snake":
      return 0.09 * sin(j * 0.135) + 0.05 * sin(j * 0.055);
    case "twins":
      return 0.09 * sin(j * 0.085);
    case "stagger":
      return ((j % 2) * PI) / M.rays;
    case "switch":
      return 0.045 * sin((j * PI) / 6);
    case "size":
    case "density":
      return a * 0.45;
    case "dna":
      return 0.08 * sin(j * 0.14);
    case "kaleido":
    case "wind":
    case "sun":
    case "lace":
      return a * 0.7;
    default:
      return 0;
  }
}
export function ringPoint(pattern, j, i, n, sign) {
  const { mode, lobes: l } = pattern;
  const base = (tau * i) / n,
    z = base * l,
    t = j * 0.16;
  let a = base + sign * ringAngle(mode, j),
    v = 1,
    size = M.scale;
  switch (mode) {
    case "double":
      a += (i % 2 ? 1 : -1) * 0.027;
      break;
    case "wind":
      v += 0.13 * sin(z);
      break;
    case "galaxy":
      v += 0.09 * cos(base * 3);
      break;
    case "twins":
      a += 0.036 * cos(base * 2 + t);
      break;
    case "kaleido":
      v += 0.13 * abs(cos(z)) + 0.045 * cos(z * 2);
      break;
    case "size":
      size *= j % 2 ? 0.68 : 1.22;
      break;
    case "pace":
      v += j % 2 ? 0.1 : -0.1;
      break;
    case "invert":
      v += (j % 2 ? 1 : -1) * 0.075 * sin(z);
      break;
    case "breath":
      v += 0.1 * sin(t);
      break;
    case "sine":
      v += 0.09 * sin(z + t);
      break;
    case "polygon":
      v = cos(PI / l) / cos(((base + PI / l) % (tau / l)) - PI / l);
      break;
    case "cluster":
      a += 0.054 * sin(z);
      v += 0.06 * cos(z);
      break;
    case "flower":
      v += 0.14 * cos(z);
      break;
    case "sun":
      v += 0.11 * cos(z) + 0.045 * sin(z * 2);
      break;
    case "lotus":
      v += 0.18 * abs(sin(z / 2)) - 0.09;
      break;
    case "doubleFlower":
      v += 0.11 * cos(z) + 0.07 * cos(2 * z);
      break;
    case "star":
      v += ((0.19 * 2) / PI) * Math.asin(cos(z));
      break;
    case "snow":
      v += 0.2 * cos(z / 2) ** 8 - 0.05;
      break;
    case "open":
      v += 0.14 * cos(z) * sin(t * 0.6);
      break;
    case "lace":
      v += 0.07 * cos(z) * cos(t);
      break;
    case "dna":
      a += 0.032 * (i % 2 ? 1 : -1) * cos(t);
      break;
    case "bloom":
      v += 0.13 * cos(z + t * 0.65);
      break;
    case "butterfly":
      v += 0.1 * cos(z) - 0.13 * cos(base * 2);
      break;
  }
  return { a, v, size };
}
export function speedAt(t) {
  let speed = M.speed[0][1];
  for (const [from, v] of M.speed) if (t >= from) speed = v;
  return speed;
}
export class Game {
  constructor(h, offset, sound = () => {}, random = Math.random) {
    this.h = h;
    this.sound = sound;
    this.random = random;
    this.x = this.oldX = W / 2;
    this.y = this.oldY = max(h * 0.55, h - offset - 58);
    this.ticks = this.t = this.shield = 0;
    this.life = M.lives;
    this.queue = [];
    this.wave = -1;
    this.begin();
  }
  get resting() {
    return this.elapsed >= M.fireSeconds;
  }
  begin() {
    this.wave++;
    if (!this.queue.length) this.queue = deck(this.wave === 0, this.random);
    this.pattern = this.queue.shift();
    if (!this.queue.length) this.queue = deck(false, this.random);
    this.elapsed = this.fire = this.row = 0;
    if (this.wave === 0) {
      this.bullets = [];
      // Seed the opening spiral, keeping reaction space on short displays.
      const rings = min(
        M.warmRings,
        Math.floor((this.y - this.originY - 115) / M.spacing),
      );
      for (let i = max(0, rings); i > 0; i--)
        this.emit((i * M.spacing) / speedAt(0));
    }
    if (this.wave && this.wave % M.healEvery === 0 && this.life < M.lives) {
      this.life++;
      this.sound("heal");
    } else this.sound("wave");
  }
  get originY() {
    return min(120, this.h * 0.2);
  }
  move(dx, dy) {
    this.x = clamp(this.x + dx, R, W - R);
    this.y = clamp(this.y + dy, R, this.h - R);
  }
  emit(age = 0) {
    const j = this.row++,
      p = this.pattern;
    const speed = speedAt(this.t);
    const n = p.mode === "density" && j % 2 ? M.rays / 2 : M.rays;
    const x = W / 2 + (p.mode === "willow" ? 36 * sin(j * 0.065) : 0),
      y = this.originY;
    for (let i = 0; i < n; i++) {
      let { a, v, size } = ringPoint(p, j, i, n, 1);
      // Open a gently moving lane by nudging nearby rays toward its edges.
      const lane = PI / 2 + 0.16 * sin(j * 0.065 + this.wave);
      const diff = Math.atan2(sin(a - lane), cos(a - lane));
      if (abs(diff) < 0.18)
        a += (diff < 0 ? -1 : 1) * 0.067 * (1 - abs(diff) / 0.18);
      const b = bullet(x, y, a, speed * v, p.kind, i);
      b.size = size;
      b.family = p.family;
      b.age = age;
      b.x += age * b.vx;
      b.y += age * b.vy;
      if ((b.x - this.x) ** 2 + (b.y - this.y) ** 2 < M.safeSpawn ** 2) {
        // Never create a bullet on the player, even near the source.
        if (age > 0) continue;
        const shift = this.x < W / 2 ? 95 : -95;
        b.x += shift;
      }
      this.bullets.push(b);
    }
  }
  step() {
    if (!this.life) return;
    this.t = ++this.ticks * dt;
    this.elapsed += dt;
    if (this.elapsed >= M.fireSeconds + M.pauseSeconds - 1e-8) this.begin();
    this.shield = max(0, this.shield - dt);
    if (!this.resting && (this.fire -= dt) <= 1e-9) {
      this.emit();
      this.fire += M.spacing / speedAt(this.t);
    }
    let count = 0;
    for (const b of this.bullets) {
      b.x += b.dx = b.vx * dt;
      b.y += b.dy = b.vy * dt;
      b.a += b.turn = b.spin * dt;
      b.age += dt;
      if (this.shield < 1e-8 && swept(b, this, R)) {
        this.life--;
        this.shield = M.shield;
        this.sound("hit");
        continue;
      }
      if (b.x >= -12 && b.x < W + 12 && b.y >= -12 && b.y < this.h + 12)
        this.bullets[count++] = b;
    }
    this.bullets.length = count;
    this.oldX = this.x;
    this.oldY = this.y;
  }
}
