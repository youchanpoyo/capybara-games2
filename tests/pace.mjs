// Reproducible collection benchmark, isolated from the live game.
let seed = 1;
Math.random = () =>
  (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32;
const { Game } = await import("../game.mjs?v=0.2.2");
const samples = [30, 60, 120];
const levels = samples.map(() => []);
for (let i = 1; i <= 100; i++) {
  seed = i;
  const g = new Game(720, 68);
  g.shield = Infinity;
  for (const [index, until] of samples.entries()) {
    while (g.t < until) {
      const target = g.items[0] || g.foes[0];
      if (target) g.move(Math.max(-3, Math.min(3, target.x - g.x)), 0);
      g.step();
    }
    levels[index].push(g.lv.reduce((a, b) => a + b, 0));
  }
}
levels.forEach((values, i) =>
  console.log(samples[i], {
    mean: values.reduce((a, b) => a + b) / values.length,
    min: Math.min(...values),
    max: Math.max(...values),
  }),
);
