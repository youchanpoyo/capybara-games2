import test from "node:test";
import assert from "node:assert/strict";
import { Game, bullet, fan, time } from "../game.mjs";
import { M } from "../master.mjs";
import { touches, shapes, tau } from "../geometry.mjs";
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
  assert.equal(g.bullets.length, 71);
  assert.equal(g.boss.total, M.boss.hp[0]);
  assert(Math.abs(Math.hypot(g.bullets[0].vx, g.bullets[0].vy) - 150) < 1e-8);
  assert(g.bullets.some((b) => b.vy < 0) && g.bullets.some((b) => b.vy > 0));
  run(g, 62);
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
  let density = 0;
  M.boss.arc.forEach((arc, i) => {
    const a = fan(i, 0);
    assert(a.length / arc >= density - 0.04);
    density = a.length / arc;
    assert(
      Math.abs(
        a.at(-1) -
          a[0] -
          ((tau * arc) / 360) * (arc === 360 ? 1 - 1 / a.length : 1),
      ) < 1e-8,
    );
  });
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
