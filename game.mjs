import { M } from "./master.mjs?v=0.3.0";
import { tau, clamp, swept } from "./geometry.mjs?v=0.3.0";
const { cos, sin, atan2, abs, random, min, max } = Math;
const { width: W, radial: B, step: dt, radius: R } = M;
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
    list.map(([name, mode, kind]) => ({ name, mode, kind, family })),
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
export function ringAngle(mode, j) {
  const t = j / (B.shots - 1);
  switch (mode) {
    case "bend":
      return B.rotation * j * 1.5 * (1 - t);
    case "accelerate":
      return B.rotation * j * (0.5 + 0.5 * t);
    case "rings":
      return Math.floor(j / 4) * 0.055;
    case "pinwheel":
      return 0.16 * sin(t * 4);
    default:
      return B.rotation * j;
  }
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
  get level() {
    return min(Math.floor(this.wave / M.levelEvery), M.speed.length - 1);
  }
  begin() {
    this.wave++;
    if (!this.queue.length) this.queue = deck(this.wave === 0, this.random);
    this.pattern = this.queue.shift();
    this.elapsed = this.fire = this.row = 0;
    this.bullets = [];
    // Choose an entry edge with room to react and keep it for this wave.
    this.mirror = this.x < W / 2;
    this.fromBottom =
      this.y < this.h * 0.4 ||
      (this.pattern.mode === "rise" && this.h - this.y >= 195);
    this.sign = this.random() < 0.5 ? -1 : 1;
    // Start with the leading rows already visible, leaving reaction space.
    const speed = M.speed[this.level];
    const distance =
      this.pattern.family === 2
        ? this.mirror
          ? W - this.x
          : this.x
        : this.fromBottom
          ? this.h - this.y
          : this.y;
    const ahead = clamp(
      (distance - (this.pattern.family === 0 ? 305 : 210)) / (speed * 1.25),
      0,
      2.3,
    );
    this.fire = -ahead;
    while (this.fire < 0) this.emit();
    if (this.wave && this.wave % M.healEvery === 0 && this.life < M.lives) {
      this.life++;
      this.sound("heal");
    } else this.sound("wave");
  }
  move(dx, dy) {
    this.x = clamp(this.x + dx, R, W - R);
    this.y = clamp(this.y + dy, R, this.h - R);
  }
  add(x, y, a, speed, i) {
    if ((x - this.x) ** 2 + (y - this.y) ** 2 < M.safeSpawn ** 2) return;
    const b = bullet(x, y, a, speed, this.pattern.kind, i);
    b.age = max(0, -this.fire);
    b.x += b.vx * b.age;
    b.y += b.vy * b.age;
    this.bullets.push(b);
  }
  radial(speed) {
    const { mode } = this.pattern;
    const j = this.row % B.shots,
      burst = Math.floor(this.row / B.shots);
    const n = M.rays[this.level];
    const height = min(110, this.h * 0.21);
    const x = W * (0.5 + 0.18 * sin(burst * 2.4)),
      y = this.fromBottom ? this.h - height : height;
    const angle =
      ringAngle(mode, j) * this.sign * (burst % 2 ? -1 : 1) + burst * 0.12;
    for (let i = 0; i < n; i++) {
      const a = (tau * i) / n + angle;
      const factor =
        mode === "petal"
          ? 1 + 0.16 * cos(5 * (a - angle))
          : mode === "pinwheel"
            ? 1 + 0.1 * cos(4 * a)
            : 1;
      this.add(x, y, a, speed * factor, i);
    }
    return j === B.shots - 1
      ? B.cycle - (B.shots - 1) * B.interval
      : B.interval;
  }
  // Emit parallel rows with moving gaps. A row's phase is fixed at release,
  // so players can read the same corridor as it travels across the screen.
  curtain(speed, side) {
    const mode = this.pattern.mode,
      k = this.row,
      span = side ? this.h : W;
    const reverse = side ? this.mirror : this.fromBottom;
    const dir = side ? (reverse ? tau / 2 : 0) : reverse ? -tau / 4 : tau / 4;
    const edge = reverse ? (side ? W : this.h) + 6 : -6;
    const phase = k * 0.14;
    const gap = M.gap[this.level],
      pitch = side ? min(260, span * 0.56) : W;
    let spacing = 19,
      delay = 0.22;
    let center = pitch * (0.5 + this.sign * 0.27 * sin(phase));
    let width = gap;
    switch (mode) {
      case "rain":
        spacing = 65 - this.level * 3;
        delay = 0.36;
        break;
      case "river":
        delay = 0.16;
        break;
      case "tide":
        delay = 0.17;
        break;
      case "rise":
        if (k % 6 >= 4) return delay;
        center = W * (0.5 + 0.29 * cos(phase * 0.75));
        break;
      case "fold":
        center = W * (0.5 + 0.29 * abs(sin(phase)) * this.sign);
        break;
      case "braid":
        center = W * (0.5 + 0.24 * sin(phase));
        break;
      case "hourglass":
        center = W * (0.5 + 0.19 * sin(phase));
        width += 105 * (1 + cos(phase)) * 0.5;
        break;
      case "steps":
        center = pitch * (0.5 + 0.25 * sin(k * 0.85));
        delay = 0.65;
        break;
      case "ripple":
        center = pitch * (0.5 + 0.25 * cos(phase * 1.4));
        break;
      case "moon":
        center = pitch * (0.5 + 0.26 * sin(phase * 0.7));
        break;
      case "curtain":
        center = pitch * (0.5 + 0.25 * sin(phase * 0.55));
        width += 24 * (1 + cos(phase));
        break;
      case "zigzag":
        center =
          pitch * (0.5 + ((0.23 * 2) / Math.PI) * Math.asin(sin(phase * 1.7)));
        break;
    }
    for (let i = 0; i <= Math.ceil(span / spacing); i++) {
      let pos = i * spacing;
      const local = pos % pitch;
      // Leave regular breaks between clusters so these waves can also
      // be crossed between rows rather than following one fixed route.
      if (mode === "ripple" && k % 7 >= 4) continue;
      if (mode === "zigzag" && k % 5 >= 3) continue;
      if (mode === "hourglass" && k % 8 >= 6) continue;
      if (mode === "rain") {
        pos += (k * 17) % spacing;
      } else {
        if (abs(local - center) < width / 2) continue;
        if (mode === "braid" && abs(local - (pitch - center)) < width / 2)
          continue;
        if (mode === "fold" && abs(local - (pitch - center)) < width / 2)
          continue;
      }
      const factor =
        mode === "moon"
          ? 1 + 0.22 * cos((tau * pos) / span)
          : mode === "fold"
            ? 1 - 0.24 * abs((2 * pos) / span - 1)
            : mode === "rain"
              ? 1 + 0.16 * sin(i * 3 + k)
              : 1;
      this.add(side ? edge : pos, side ? pos : edge, dir, speed * factor, i);
    }
    return delay;
  }
  emit() {
    const speed = M.speed[this.level];
    const family = this.pattern.family;
    this.fire +=
      family === 0 ? this.radial(speed) : this.curtain(speed, family === 2);
    this.row++;
  }
  step() {
    if (!this.life) return;
    this.t = ++this.ticks * dt;
    this.elapsed += dt;
    if (this.elapsed >= M.waveSeconds - 1e-8) this.begin();
    this.shield = max(0, this.shield - dt);
    if ((this.fire -= dt) <= 1e-9) this.emit();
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
