// Search a single horizontal or vertical track, then replay the path
// with the real collision code, with no invulnerability.
import { Game } from "../game.mjs?v=0.3.0";
import { M } from "../master.mjs?v=0.3.0";
import { bounds } from "../geometry.mjs?v=0.3.0";
const height = 800;
function setup(index, sign) {
  const g = new Game(
    height,
    68,
    () => {},
    () => 0,
  );
  for (let i = 0; i < 18 + index; i++) g.begin();
  g.queue.unshift(g.pattern);
  g.wave--;
  g.random = () => (sign > 0 ? 0.9 : 0);
  g.begin();
  return g;
}
function route(index, track, sign) {
  const g = setup(index, sign);
  const side = g.pattern.family === 2;
  const max = side ? height : M.width;
  let pos = new Set([side ? g.y : g.x]);
  const frames = [];
  g.shield = Infinity;
  for (let frame = 0; frame < M.waveSeconds * 60 - 1; frame++) {
    g.step();
    g.step();
    const blocked = new Uint8Array(max + 1);
    for (const b of g.bullets) {
      const across = side ? b.x : b.y,
        along = side ? b.y : b.x;
      const r = M.radius + bounds[b.kind] + 1.5;
      if (Math.abs(across - track) > r) continue;
      const half = Math.sqrt(r * r - (across - track) ** 2);
      blocked.fill(
        1,
        Math.max(0, Math.ceil(along - half)),
        Math.max(0, Math.floor(along + half) + 1),
      );
    }
    const reach = new Map();
    for (const x of pos)
      for (const dx of [0, -3, 3]) {
        const p = x + dx;
        if (p >= 5 && p <= max - 5 && !blocked[p] && !reach.has(p))
          reach.set(p, x);
      }
    if (!reach.size) {
      console.log("dead", frame);
      return false;
    }
    pos = reach.keys();
    frames.push(reach);
  }
  let p = pos.next().value;
  const path = [];
  for (const reach of frames.reverse()) {
    path.push(p);
    p = reach.get(p);
  }
  const replay = setup(index, sign);
  for (const x of path.reverse()) {
    replay.move((side ? track : x) - replay.x, (side ? x : track) - replay.y);
    replay.step();
    replay.step();
  }
  return replay.life === M.lives;
}
for (const sign of [-1, 1])
  for (let i = 0; i < 18; i++) {
    const g = setup(i, sign);
    const track = g.pattern.family === 2 ? g.x : g.y;
    const result = route(i, track, sign);
    console.log(g.pattern.name, result);
    if (!result) process.exitCode = 1;
  }
