// DealBeacon hand-in: copies the static site and its screenshots into the
// output directory, then writes the dossier buildDossier derives from them.
// Node 22 standard library only; no network, no build step.
//
// Usage in the grader:   node main.ts            (writes /output)
// Usage locally:         MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = new URL(".", import.meta.url).pathname;

mkdirSync(outDir, { recursive: true });

// The site and its screenshots are the whole hand-in.
for (const dir of ["app", "screenshots"]) {
  const from = join(here, dir);
  if (existsSync(from)) cpSync(from, join(outDir, dir), { recursive: true });
}

// The dossier must be byte-for-byte what buildDossier writes from the
// handed-in files, so it is built last, from the output directory itself.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`DealBeacon hand-in written to ${outDir} (${dossier.length} byte dossier).`);
