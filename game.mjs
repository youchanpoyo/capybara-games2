import { M } from "./master.mjs";
import { tau, clamp, swept } from "./geometry.mjs";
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
export function fan(level, axis) {
  const span = B.arc[level],
    n = B.count[level];
  return Array.from(
    { length: n },
    (_, i) =>
      axis + ((tau * span) / 360) * (i / (span === 360 ? n : n - 1) - 0.5),
  );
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
    return min(this.wave, B.arc.length - 1);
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
    if (!this.boss && (this.spawn -= dt) <= 0) {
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
      if (f.boss) {
        f.y = min(B.y, f.y + dt * B.approach);
        if (f.y < B.y) continue;
        f.life += dt;
        f.x = W / 2 + B.sway * sin(f.life * B.frequency);
        if ((f.fire -= dt) <= 0) {
          const pattern = Math.max(l, B.initialBarrage);
          f.fire += B.period[pattern];
          if (distance(this, f) < M.safeSpawn) continue;
          const axis =
            B.arc[pattern] === 360
              ? f.round * B.rotation
              : atan2(this.y - f.y, this.x - f.x);
          for (const a of fan(pattern, axis))
            this.bullets.push(
              bullet(f.x, f.y, a, B.speed[pattern], this.wave % 12, true),
            );
          f.round++;
        }
      } else {
        f.y += dt * f.v;
        if ((f.fire -= dt) <= 0) {
          f.fire += E.fire;
          if (distance(this, f) < M.safeSpawn) continue;
          this.bullets.push(
            bullet(
              f.x,
              f.y,
              f.aim ? atan2(this.y - f.y, this.x - f.x) : tau / 4,
              E.bullet + l * E.bulletStep,
              0,
            ),
          );
        }
      }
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
