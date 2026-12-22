import test from "node:test";
import assert from "node:assert/strict";
import { Game, bullet, fan, ringAngle, time } from "../game.mjs?v=0.2.3";
import { M } from "../master.mjs?v=0.2.3";
import { touches, shapes, tau, clamp } from "../geometry.mjs?v=0.2.3";
const run = (g, n) => {
  for (let i = 0; i < n; i++) g.step();
};
function quiet() {
  const g = new Game(720, 68);
  g.next = g.spawn = Infinity;
  return g;
}
const hit = (g) => g.bullets.push(bullet(g.x, g.y, 0, 0, 0));
test("clock", () =>
  assert.deepEqual([0, 59, 60, 3599, 3600, 36000].map(time), [
    "00:00",
    "00:59",
    "01:00",
    "59:59",
    "1:00:00",
    "10:00:00",
  ]));
test("rotated boundaries, concavities and radius", () => {
  assert.equal(shapes.length, 12);
  for (const [kind, shape] of shapes.entries())
    for (const a of [0, 0.43, 2.3]) {
      const b = { x: 0, y: 0, a, kind };
      assert(touches(b, 0, 0, 0));
      assert(!touches(b, 16.1, 0, 5));
      for (const [x, y] of shape)
        assert(
          touches(
            b,
            x * Math.cos(a) - y * Math.sin(a),
            x * Math.sin(a) + y * Math.cos(a),
            0.001,
          ),
        );
    }
  const b = { x: 0, y: 0, a: tau / 4, kind: 5 };
  assert(!touches(b, 0, 7, 1));
  assert(touches(b, 0, 7, 2));
  assert(!touches({ ...b, kind: 9, a: tau / 10 }, 5, 0, 0.2));
});
test("fast needle and drag cannot skip player", () => {
  const g = quiet();
  g.bullets.push(bullet(g.x - 90, g.y, 0, 22000, 11));
  g.step();
  assert.equal(g.life, 2);
  g.shield = 0;
  g.bullets.push(bullet(g.x + 40, g.y, 0, 0, 0));
  g.move(999, 0);
  g.step();
  assert.equal(g.life, 1);
  assert.equal(g.x, 385);
});
test("shield lasts 600 ticks, items work, death freezes", () => {
  const g = quiet();
  assert.equal(g.life, 3);
  g.collect(1);
  hit(g);
  hit(g);
  g.step();
  assert.equal(g.life, 2);
  assert.equal(g.shield, 5);
  g.items.push({ x: g.x, y: g.y, type: 3 });
  run(g, 599);
  assert.equal(g.life, 2);
  assert.equal(g.lv[1], 1);
  assert.equal(g.lv[3], 1);
  g.step();
  assert.equal(g.life, 1);
  hit(g);
  run(g, 600);
  assert.equal(g.life, 0);
  const t = g.t;
  g.step();
  assert.equal(g.t, t);
});
test("hearts, cap and max level suppression", () => {
  const g = quiet();
  g.life = 2;
  g.collect("heal");
  g.collect("heal");
  assert.equal(g.life, 3);
  for (let i = 0; i < 12; i++) g.collect("max");
  assert.equal(g.maxLife, 10);
  assert.equal(g.life, 10);
  g.life--;
  g.collect("max");
  assert.equal(g.life, 10);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) g.collect(i);
  assert.deepEqual(g.lv, [5, 5, 5, 5, 5, 5]);
  g.reward(g);
  assert.equal(g.items.length, 0);
  g.step();
  assert.equal(g.shots.length, 71);
});
test("ordinary kill, drop, pickup and harmless body overlap", () => {
  const g = quiet();
  g.foes.push({ x: g.x, y: g.y, r: 12, hp: 1, v: 0, fire: 0 });
  const original = M.drop.firstByKill;
  try {
    M.drop.firstByKill = 1;
    g.step();
  } finally {
    M.drop.firstByKill = original;
  }
  assert.equal(g.life, 3);
  assert.equal(g.kills, 1);
  assert.equal(Math.max(...g.lv), 1);
  g.next = 0;
  g.step();
  g.x = g.boss.x;
  g.y = M.boss.y;
  run(g, 200);
  assert.equal(g.life, 3);
});
test("single fan, boss death clears field, ordinary enemies return", () => {
  const g = new Game(720, 68);
  g.next = 0;
  run(g, 270);
  assert(g.boss);
  assert.equal(g.level, 0);
  assert.equal(g.bullets.length, 24);
  assert.equal(g.boss.total, M.boss.hp[0]);
  assert(Math.abs(Math.hypot(g.bullets[0].vx, g.bullets[0].vy) - 150) < 1e-8);
  assert(g.bullets.some((b) => b.vy < 0) && g.bullets.some((b) => b.vy > 0));
  run(g, 12);
  assert.equal(g.boss.round, 2);
  assert(g.bullets.every((b) => b.boss && b.kind === 0));
  g.boss.hp = 0;
  g.step();
  assert.equal(g.wave, 1);
  assert.equal(g.bullets.length, 0);
  assert.equal(g.items[0].type, "max");
  run(g, 100);
  assert(g.foes.some((f) => !f.boss));
});
test("fan spacing, no seam duplication, difficulty cap", () => {
  let previous = Infinity;
  M.boss.count.forEach((n, i) => {
    const a = fan(i, 0);
    assert.equal(a.length, n);
    assert(tau / n < previous);
    previous = tau / n;
    assert(Math.abs(tau - a.at(-1) - tau / n) < 1e-8);
  });
  assert.equal(new Set(M.boss.patterns.map((_, i) => ringAngle(i, 4))).size, 6);
  const g = quiet();
  g.wave = 50;
  assert.equal(g.level, 6);
});
test("10 simulated minutes at max difficulty with persistent boss and invulnerability", () => {
  const g = quiet();
  g.next = 0;
  g.wave = 11;
  g.shield = Infinity;
  g.lv.fill(5);
  g.step();
  g.boss.hp = Infinity;
  let peak = 0,
    shots = 0;
  for (let i = 1; i < 72000; i++) {
    g.step();
    peak = Math.max(peak, g.bullets.length);
    shots = Math.max(shots, g.shots.length);
  }
  assert.equal(g.t, 600);
  assert(peak > 100 && peak < 1000);
  assert(shots < 1300);
  console.log({ peak, shots });
});
test("upgrade cooldown gates even perfect kills without blocking boss hearts", () => {
  const g = quiet();
  for (let i = 0; i < 3; i++) g.reward(g);
  assert.equal(g.items.length, 1);
  assert.equal(g.nextUpgrade, 8);
  for (let i = 0; i < 100; i++) g.reward(g);
  assert.equal(g.items.length, 1);
  g.reward({ x: 100, y: 100, boss: true });
  assert.equal(g.items[1].type, "max");
  assert.equal(g.nextUpgrade, 8);
  const next = quiet();
  next.wave = 2;
  for (let i = 0; i < 3; i++) next.reward(next);
  assert.equal(next.nextUpgrade, 6);
});
test("normal fire stays forward, with aim limited on both sides", () => {
  for (const [x, y, aim, angle] of [
    [0, 220, true, -35],
    [390, 220, true, 35],
    [390, 120, true, 0],
    [390, 220, false, 0],
    [205, 300, true, (Math.atan(0.1) * 360) / tau],
  ]) {
    const g = quiet();
    g.x = x;
    g.y = y;
    g.foes.push({ x: 195, y: 200, v: 0, fire: 0, aim });
    g.enemies();
    const [b] = g.bullets;
    assert(b.vy > 0 && !b.boss);
    assert(Math.abs((Math.atan2(b.vx, b.vy) * 360) / tau - angle) < 1e-8);
  }
});
test("boss phase clears pending hits and exclusively fires for all 12 shapes", () => {
  for (let wave = 0; wave < 12; wave++) {
    const g = quiet();
    g.wave = wave;
    g.next = g.spawn = 0;
    const enemy = { x: 150, y: 100, v: 0, fire: 0, hp: 5, r: 10, aim: true };
    g.foes.push(enemy);
    hit(g);
    g.step();
    assert.equal(g.life, 3);
    assert.equal(g.bullets.length, 0);
    assert.deepEqual(g.foes, [g.boss]);
    // Even a stale enemy reference cannot fire during the boss phase.
    g.foes.push(enemy);
    for (let i = 0; i < 600; i++) {
      g.enemies();
      assert.equal(g.spawn, 0);
      assert.equal(enemy.fire, 0);
    }
    assert(g.boss.round >= 4);
    assert.equal(g.bullets.length, M.boss.count[g.level] * g.boss.round);
    assert(g.bullets.every((b) => b.boss && b.kind === wave));
    assert(g.bullets.some((b) => b.vy < 0) && g.bullets.some((b) => b.vy > 0));
  }
});

test("boss rotates a short wave then pauses for two seconds", () => {
  const g = quiet();
  g.next = 0;
  g.step();
  const f = g.boss;
  f.y = M.boss.y;
  f.fire = M.step;
  const times = [];
  for (let tick = 0; tick <= 446; tick++) {
    const before = f.round;
    g.enemies();
    if (f.round !== before) times.push(tick);
  }
  assert.deepEqual(times, [
    ...Array.from({ length: 18 }, (_, i) => i * 12),
    444,
  ]);
  for (let j = 1; j < 18; j++) {
    assert.equal(g.bullets[0].x, g.bullets[j * 24].x);
    assert(Math.abs(g.bullets[j * 24].a - g.bullets[0].a - j * 0.02) < 1e-8);
  }
});

test("moving diagonally through each pattern avoids all 12 shapes without a shield", () => {
  for (let wave = 0; wave < 12; wave++) {
    for (let pattern = 0; pattern < M.boss.patterns.length; pattern++) {
      const g = quiet();
      g.wave = wave;
      g.next = 0;
      g.step();
      const f = g.boss;
      f.y = M.boss.y;
      f.fire = M.step;
      f.hp = Infinity;
      const first = ((pattern + 6 - (wave % 6)) % 6) * 18;
      f.round = first;
      const gap = tau / M.boss.count[g.level];
      // Move toward the boss and across the gap between two adjacent columns.
      for (let tick = 0; tick < 600; tick++) {
        const time = tick * M.step;
        const r = 450 - 45 * clamp(time - 3, 0, 1.3);
        const position = clamp((time - r / M.boss.speed) / 0.1, 0, 17);
        const angle =
          tau / 4 +
          ((pattern % 2 ? 1 : -1) * gap) / 2 +
          ringAngle(wave, first + position);
        const x = 195 + Math.cos(angle) * r,
          y = M.boss.y + Math.sin(angle) * r;
        g.move(x - g.x, y - g.y);
        g.step();
      }
      assert.equal(g.life, 3, "shape " + wave + " pattern " + pattern);
    }
  }
});
