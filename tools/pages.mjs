import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
const index = readFileSync("out/index.html", "utf8");
if (
  !index.includes("/gecis/_next/") ||
  !index.includes("Bilet okundu.") ||
  !index.includes("kapak.jpg") ||
  !existsSync("out/film.mp4")
)
  throw Error("Incomplete export");
cpSync("out", "docs", { recursive: true });
writeFileSync("docs/.nojekyll", "");
