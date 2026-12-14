import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const buildPath = resolve(root, "dist/index.html");
const outputPath = resolve(root, "readme/index.html");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

console.log("Building SHIROMANI ENERGY...");
execFileSync(npm, ["run", "build"], { cwd: root, stdio: "inherit" });

if (!statSync(buildPath).isFile()) {
  throw new Error("Build did not produce dist/index.html.");
}

mkdirSync(dirname(outputPath), { recursive: true });
copyFileSync(buildPath, outputPath);
console.log("Standalone HTML ready: readme/index.html");
console.log("Open it in a browser or upload it as index.html to static hosting.");
