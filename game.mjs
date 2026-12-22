import { M } from "./master.mjs?v=0.4.1";
import { tau, clamp, swept } from "./geometry.mjs?v=0.4.1";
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
// Shuffle the motifs independently of the fixed nine-part rhythm.
function deck(previous, random) {
  const cards = M.patterns.flatMap((list, family) =>
    list.map(([name, mode, kind, lobes = 1]) => ({
      name,
      mode,
      kind,
      lobes,
      family,
    })),
  );
  shuffle(cards, random);
  if (cards[0].name === previous) cards.push(cards.shift());
  return cards;
}
function shuffle(items, random) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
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
    if (!this.queue.length) this.queue = deck(this.pattern?.name, this.random);
    this.pattern = this.queue.shift();
    this.cadence = M.cadence[this.wave % M.cadence.length];
    this.sign = this.random() < 0.5 ? -1 : 1;
    this.part = 0;
    this.elapsed = this.fire = this.row = 0;
    if (this.wave === 0) {
      this.bullets = [];
      // Seed the opening pattern, keeping reaction space on short displays.
      const rings = min(
        M.warmRings,
        Math.floor((this.y - this.originY - 115) / (M.spacing * 1.23)),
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
    const [mode, , division] = this.cadence;
    const p = this.pattern,
      j = this.row;
    const n = p.mode === "density" && j % 2 ? M.rays / 2 : M.rays;
    const parts = division || n / 2;
    // Every slot completes a whole set of groups before the next rest.
    if (!this.part) {
      const base = M.spacing / speedAt(this.t);
      const factor =
        mode === "beat"
          ? M.beat[j % M.beat.length]
          : mode === "echo"
            ? M.echo[j % 2]
            : 1;
      const duration = max(parts * dt, base * factor);
      if (
        !age &&
        this.elapsed + (duration * (parts - 1)) / parts >= M.fireSeconds
      ) {
        this.fire = M.fireSeconds;
        return;
      }
      this.interval = duration / parts;
      this.groups = Array.from({ length: parts }, (_, i) => i);
      if (mode === "shuffle") shuffle(this.groups, this.random);
      const offset = p.mode === "willow" ? 36 * sin(j * 0.065) : 0;
      this.source = W / 2 + offset;
      if (
        Math.hypot(this.source - this.x, this.originY - this.y) < M.safeSpawn
      ) {
        this.source += this.x < this.source ? 95 : -95;
      }
    }
    const group = this.groups[this.part];
    const speed = speedAt(this.t);
    for (let i = 0; i < n; i++) {
      // Opposite rays share a group. Checkerboard switches adjacent
      // pairs on successive rings, keeping all sectors equally active.
      const slot = mode === "check" ? (Math.floor(i / 2) + j) % 2 : i % parts;
      if (slot !== group) continue;
      const { a, v, size } = ringPoint(p, j, i, n, this.sign);
      const angle = a + (mode === "check" && j % 2 ? PI / n : 0);
      const chase = mode === "echo" && j % 2 ? 1.04 : 1;
      const b = bullet(
        this.source,
        this.originY,
        angle,
        speed * v * chase,
        p.kind,
        i,
      );
      b.size = size;
      b.family = p.family;
      b.age = age;
      b.x += age * b.vx;
      b.y += age * b.vy;
      this.bullets.push(b);
    }
    if (++this.part === parts) {
      this.part = 0;
      this.row++;
    }
    if (!age) this.fire += this.interval;
  }
  step() {
    if (!this.life) return;
    this.t = ++this.ticks * dt;
    this.elapsed += dt;
    if (this.elapsed >= M.fireSeconds + M.pauseSeconds - 1e-8) this.begin();
    this.shield = max(0, this.shield - dt);
    if (!this.resting && (this.fire -= dt) <= 1e-9) {
      this.emit();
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
