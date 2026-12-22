import { M } from "./master.mjs?v=0.2.2";
import { tau, clamp, swept } from "./geometry.mjs?v=0.2.2";
const { cos, sin, atan2, abs, random, min, max } = Math;
const { width: W, gun: G, boss: B, enemy: E, drop: D, step: dt, radius: R } = M;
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
// Rotate successive rings around one stationary origin. Each bullet
// then moves straight, leaving a continuous sloping gap between columns.
export function ringAngle(wave, round) {
  const { shots } = B.burst;
  const burst = Math.floor(round / shots);
  const t = (round % shots) / (shots - 1);
  const pattern = B.patterns[(wave + burst) % B.patterns.length];
  const turn = B.rotation * (shots - 1);
  switch (pattern) {
    case "right":
      return -turn * t;
    case "accelerate":
      return turn * t * (0.5 + 0.5 * t);
    case "brake":
      return -turn * t * (1.5 - 0.5 * t);
    case "bend":
      return turn * t * (1 - t) * 1.5;
    case "reverseBend":
      return -turn * t * (1 - t) * 1.5;
    default:
      return turn * t;
  }
}
export function fan(level, axis) {
  const n = B.count[level];
  return Array.from({ length: n }, (_, i) => axis + (tau * i) / n);
}
export function bullet(x, y, a, speed, kind, boss = false) {
  return {
    x,
    y,
    a,
    vx: speed * cos(a),
    vy: speed * sin(a),
    kind,
    boss,
    age: 0,
    tint: Math.floor(Math.abs(a * 30) + x) % 7,
    spin: [6, 7, 9, 10].includes(kind) ? 1.7 : 0,
  };
}
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export class Game {
  constructor(h, offset, sound = () => {}) {
    this.h = h;
    this.sound = sound;
    this.x = this.oldX = W / 2;
    this.y = this.oldY = max(h * 0.55, h - offset - 58);
    this.t =
      this.ticks =
      this.wave =
      this.fire =
      this.seek =
      this.shield =
      this.kills =
        0;
    this.nextUpgrade = 0;
    this.spawn = 0.25;
    this.next = B.gap;
    this.life = this.maxLife = M.lives;
    this.lv = M.labels.map(() => 0);
    this.foes = [];
    this.shots = [];
    this.items = [];
    this.bullets = [];
    this.fx = [];
  }
  get level() {
    return min(this.wave, B.count.length - 1);
  }
  move(dx, dy) {
    this.x = clamp(this.x + dx, R, W - R);
    this.y = clamp(this.y + dy, R, this.h - R);
  }
  options() {
    const count = G.clones[this.lv[1]];
    return Array.from({ length: count }, (_, i) => ({
      x: clamp(
        this.x + (i % 2 ? -1 : 1) * Math.ceil((i + 1) / 2) * G.spacing,
        4,
        W - 4,
      ),
      y: min(this.h - 5, this.y + 12 + Math.floor(i / 2) * 8),
    }));
  }
  shoot() {
    const [way, , laser, seek, rate, power] = this.lv,
      dmg = G.power[power];
    if ((this.fire -= dt) <= 0) {
      this.fire += G.period[rate];
      this.sound("shot");
      const half = (G.ways[way] - 1) / 2;
      for (const p of [this, ...this.options()]) {
        for (let j = -half; j <= half; j++) {
          const a = j * G.spread;
          this.shots.push({
            x: p.x,
            y: p.y,
            vx: G.speed * sin(a),
            vy: -G.speed * cos(a),
            dmg: dmg * (p === this ? 1 : G.assist),
            small: p !== this,
          });
        }
      }
    }
    if (laser)
      for (const f of this.foes)
        if (abs(f.x - this.x) <= f.r + laser && f.y < this.y)
          f.hp -= G.laser[laser] * dmg * dt * G.laserDps;
    if (seek && (this.seek -= dt) <= 0) {
      this.seek += G.seekDelay;
      for (let i = 0; i < G.seek[seek]; i++)
        this.shots.push({
          x: this.x,
          y: this.y,
          vx: 0,
          vy: -G.seekSpeed,
          seek: true,
          dmg: dmg * G.seekMultiplier,
          target: this.foes[i % this.foes.length],
        });
    }
  }
  attacks() {
    for (const s of this.shots) {
      if (s.seek) {
        if (!s.target || s.target.hp <= 0 || s.target.y > this.h)
          s.target = this.foes[0];
        if (s.target) {
          const a = atan2(s.target.y - s.y, s.target.x - s.x);
          s.vx = cos(a) * G.seekSpeed;
          s.vy = sin(a) * G.seekSpeed;
        }
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      for (const f of this.foes)
        if (f.hp > 0 && abs(s.x - f.x) < f.r + 2 && distance(f, s) <= f.r + 2) {
          f.hp -= s.dmg;
          s.dead = true;
          break;
        }
    }
    this.shots = this.shots.filter(
      (s) => !s.dead && s.y >= 0 && s.y < this.h && s.x >= 0 && s.x <= W,
    );
  }
  enemies() {
    const l = this.level;
    if (!this.boss && this.t >= this.next) {
      this.bullets.length = this.foes.length = 0;
      const [way, clones, laser, seek, rate, power] = this.lv;
      const strength =
        G.power[power] *
        ((min(3, G.ways[way]) * (1 + clones * G.assist)) / G.period[rate] +
          G.laserDps * laser +
          (G.seekMultiplier * seek) / G.seekDelay);
      this.boss = {
        boss: true,
        r: B.r,
        x: W / 2,
        y: -B.r,
        fire: B.firstShot,
        round: 0,
        life: 0,
        hp: max(B.hp[l], B.minFight * strength),
      };
      this.boss.total = this.boss.hp;
      this.foes.push(this.boss);
    }
    // The boss owns the entire firing step, including its approach.
    if (this.boss) return this.updateBoss(this.boss);
    if ((this.spawn -= dt) <= 0) {
      this.spawn = max(E.min, E.interval - l * E.intervalStep);
      const [r, v, hp, aim] =
        E.kinds[this.t < 2 ? 0 : Math.floor(random() * E.kinds.length)];
      this.foes.push({
        r,
        v,
        hp: hp * (1 + l * E.hpScale),
        aim,
        x: this.t < 1 ? W / 2 : r + random() * (W - 2 * r),
        y: -r,
        fire: E.firstShot,
      });
    }
    for (const f of this.foes) {
      f.y += dt * f.v;
      if ((f.fire -= dt) > 0) continue;
      f.fire += E.fire;
      if (distance(this, f) < M.safeSpawn) continue;
      const limit = (E.aimHalfAngle * tau) / 360;
      const offset =
        f.aim && this.y > f.y
          ? clamp(atan2(this.x - f.x, this.y - f.y), -limit, limit)
          : 0;
      this.bullets.push(
        bullet(f.x, f.y, tau / 4 - offset, E.bullet + l * E.bulletStep, 0),
      );
    }
  }
  updateBoss(f) {
    f.y = min(B.y, f.y + dt * B.approach);
    if (f.y < B.y) return;
    // Hold the origin still as each ring rotates to form diagonal lanes.
    const shot = f.round % B.burst.shots;
    if (shot === 0) f.life += dt;
    f.x = W / 2 + B.sway * sin(f.life * B.frequency);
    if ((f.fire -= dt) <= 1e-9) {
      if (distance(this, f) < M.safeSpawn) {
        f.round += (B.burst.shots - shot) % B.burst.shots;
        f.fire += B.burst.rest;
        return;
      }
      f.fire += shot + 1 === B.burst.shots ? B.burst.rest : B.burst.interval;
      const axis = ringAngle(this.wave, f.round);
      for (const a of fan(this.level, axis))
        this.bullets.push(bullet(f.x, f.y, a, B.speed, this.wave % 12, true));
      f.round++;
    }
  }
  reward(f) {
    this.kills++;
    this.sound(f.boss ? "boss" : "kill");
    for (let i = 0; i < (f.boss ? 70 : 12); i++) {
      const a = random() * tau,
        v = 30 + random() * 145;
      this.fx.push({
        x: f.x,
        y: f.y,
        vx: v * cos(a),
        vy: v * sin(a),
        ttl: f.boss ? 0.8 : 0.32,
      });
    }
    let type;
    if (f.boss) {
      this.wave++;
      this.boss = null;
      this.next = this.t + B.gap;
      this.spawn = 0.75;
      this.bullets.length = 0;
      type = "max";
    } else {
      const n = random();
      if (n < D.heal && this.life < this.maxLife) type = "heal";
      else if (
        this.t >= this.nextUpgrade &&
        ((n >= D.heal && n < D.heal + D.upgrade) ||
          (this.nextUpgrade === 0 && this.kills >= D.firstByKill))
      ) {
        const available = this.lv
          .map((v, i) => (v < 5 ? i : null))
          .filter((i) => i !== null && !this.items.some((d) => d.type === i));
        if (available.length) {
          type = available[Math.floor(random() * available.length)];
          const stage = min(this.wave, D.upgradeGap.length - 1);
          this.nextUpgrade = this.t + D.upgradeGap[stage];
        }
      }
    }
    if (type !== undefined)
      this.items.push({ x: clamp(f.x, D.r, W - D.r), y: max(f.y, D.r), type });
  }
  collect(type) {
    this.sound("get");
    if (typeof type === "number") this.lv[type] = min(5, this.lv[type] + 1);
    else {
      if (type === "max") this.maxLife = min(M.cap, this.maxLife + 1);
      this.life = min(this.maxLife, this.life + 1);
    }
  }
  step() {
    if (!this.life) return;
    this.t = ++this.ticks * dt;
    this.shield = max(0, this.shield - dt);
    this.enemies();
    this.shoot();
    this.attacks();
    this.foes = this.foes.filter((f) => {
      if (f.hp <= 0) this.reward(f);
      return f.hp > 0 && f.y < this.h + f.r;
    });
    this.items = this.items.filter((d) => {
      d.y += D.speed * dt;
      const dx = this.x - this.oldX,
        dy = this.y - this.oldY;
      const t = clamp(
        ((d.x - this.oldX) * dx + (d.y - this.oldY) * dy) /
          (dx * dx + dy * dy || 1),
        0,
        1,
      );
      if (
        Math.hypot(d.x - this.oldX - t * dx, d.y - this.oldY - t * dy) <=
        R + D.r
      ) {
        this.collect(d.type);
        return false;
      }
      return d.y < this.h + D.r;
    });
    this.bullets = this.bullets.filter((b) => {
      b.x += b.dx = b.vx * dt;
      b.y += b.dy = b.vy * dt;
      b.a += b.turn = b.spin * dt;
      b.age += dt;
      if (this.shield < 1e-8 && swept(b, this, R)) {
        this.life--;
        this.shield = M.shield;
        this.sound("hit");
        return false;
      }
      return b.x >= -12 && b.x < W + 12 && b.y >= -12 && b.y < this.h + 12;
    });
    this.fx = this.fx.filter((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      return (p.ttl -= dt) > 0;
    });
    this.oldX = this.x;
    this.oldY = this.y;
  }
}
