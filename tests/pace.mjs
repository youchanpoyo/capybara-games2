// Reproducible maximum difficulty load, including all pattern families.
import { Game } from "../game.mjs?v=0.3.0";
import { M } from "../master.mjs?v=0.3.0";
const game = new Game(
  800,
  68,
  () => {},
  () => 0,
);
game.shield = Infinity;
for (let i = 0; i < 18; i++) game.begin();
for (let i = 0; i < 18; i++) {
  const name = game.pattern.name;
  let peak = 0;
  for (let j = 0; j < Math.round(M.waveSeconds / M.step); j++) {
    game.step();
    peak = Math.max(peak, game.bullets.length);
  }
  console.log(name, peak);
}
