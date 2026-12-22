// Keep static imports compatible with Safari without relying on import maps.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { M } from "../master.mjs";

const root = new URL("../", import.meta.url);
const files = [
  "index.html",
  ...readdirSync(root).filter((name) => name.endsWith(".mjs")),
  "tests/game.test.mjs",
  "tests/pace.mjs",
  "tests/routes.mjs",
];
for (const file of files) {
  const url = new URL(file, root);
  const source = readFileSync(url, "utf8");
  const stamped = source.replace(
    /(["']\.\.?\/[\w.-]+\.(?:mjs|css))(?:\?v=[\w.-]+)?(?=["'])/g,
    "$1?v=" + M.version,
  );
  if (stamped === source) continue;
  if (process.argv.includes("--check"))
    throw Error("Run node scripts/version.mjs to update " + file);
  writeFileSync(url, stamped);
}
