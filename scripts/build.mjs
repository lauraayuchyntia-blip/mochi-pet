import { build } from "esbuild";
import { mkdirSync, copyFileSync } from "node:fs";
mkdirSync("www", { recursive: true });
await build({ entryPoints: ["src/main.ts"], bundle: true, minify: true, target: "es2020", outfile: "www/main.js" });
copyFileSync("public/index.html", "www/index.html");
console.log("built -> www/");
