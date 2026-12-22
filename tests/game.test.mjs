import test from "node:test";
import assert from "node:assert/strict";
import { Game, bullet, ringAngle, time } from "../game.mjs?v=0.4.1";
import { M } from "../master.mjs?v=0.4.1";
import { touches, shapes, tau, clamp } from "../geometry.mjs?v=0.4.1";
const run = (g, n) => {
  for (let i = 0; i < n; i++) g.step();
};
function quiet() {
  const g = new Game(720, 68);
  g.fire = Infinity;
  g.bullets = [];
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
test("five second shield, death and frozen clock", () => {
  const g = quiet();
  hit(g);
  hit(g);
  g.step();
  assert.equal(g.life, 2);
  run(g, 599);
  assert.equal(g.life, 2);
  g.step();
  assert.equal(g.life, 1);
  g.shield = 0;
  hit(g);
  g.step();
  const t = g.t;
  run(g, 50);
  assert.equal(g.life, 0);
  assert.equal(g.t, t);
});
test("all patterns without repeats and one shape per wave", () => {
  for (const random of [() => 0, () => 0.999]) {
    const g = new Game(720, 68, () => {}, random);
    assert.equal(g.pattern.mode, "spiral");
    for (let cycle = 0; cycle < 2; cycle++) {
      const modes = new Set(),
        kinds = new Set();
      for (let i = 0; i < 18; i++) {
        assert.equal(g.pattern.family, i % 3);
        modes.add(g.pattern.mode);
        kinds.add(g.pattern.kind);
        assert(!("foes" in g || "shots" in g || "boss" in g || "lv" in g));
        run(g, 180);
        assert(g.bullets.length > 0, g.pattern.name);
        assert(g.bullets.every((b) => b.kind === g.pattern.kind));
        g.life = M.lives;
        g.begin();
      }
      assert.equal(modes.size, 18);
      assert.equal(kinds.size, 12);
    }
  }
});
test("wave transition removes old hazards and heals every fifth wave", () => {
  const g = quiet();
  g.life = 1;
  g.wave = 4;
  g.elapsed = M.waveSeconds - M.step;
  hit(g);
  g.step();
  assert.equal(g.wave, 5);
  assert.equal(g.life, 2);
  g.life = 3;
  g.wave = 9;
  g.begin();
  assert.equal(g.life, 3);
});
test("safe transitions at edges and centre with no initial hits", () => {
  for (const h of [490, 790, 950])
    for (const x of [5, 195, 385])
      for (const y of [5, h * 0.5, h - 5]) {
        const g = new Game(
          h,
          68,
          () => {},
          () => 0,
        );
        g.x = g.oldX = x;
        g.y = g.oldY = y;
        for (let i = 0; i < 36; i++) {
          g.begin();
          run(g, 30);
          assert.equal(g.life, 3, g.pattern.name);
        }
      }
});
test("diagonal escape through the spiral at max density", () => {
  const g = new Game(
    720,
    68,
    () => {},
    () => 0.999,
  );
  g.wave = 18;
  g.fire = g.row = 0;
  g.bullets = [];
  g.sign = 1;
  const gap = tau / M.rays[g.level],
    speed = M.speed[g.level];
  for (let tick = 0; tick < 480; tick++) {
    const t = tick * M.step;
    const r = 450 - 45 * clamp(t - 450 / speed, 0, 1.3);
    const j = clamp((t - r / speed) / M.radial.interval, 0, 17);
    const angle = tau / 4 - gap / 2 + ringAngle("spiral", j);
    g.move(195 + Math.cos(angle) * r - g.x, 110 + Math.sin(angle) * r - g.y);
    g.step();
  }
  assert.equal(g.life, 3);
});
test("endless play, bounded difficulty and entity count", () => {
  const g = new Game(
    800,
    68,
    () => {},
    () => 0,
  );
  g.shield = Infinity;
  let peak = 0;
  for (let i = 0; i < 72000; i++) {
    g.step();
    peak = Math.max(peak, g.bullets.length);
  }
  assert.equal(g.t, 600);
  assert.equal(g.wave, 66);
  assert.equal(g.level, 6);
  assert(peak > 300 && peak < 1500);
  console.log({ peak });
});
