// NusaData entry program (Node 22, standard library only).
// It hands the site in: copies this repo's app/ and screenshots/ into the
// output directory and writes dossier.json there with the vendored make.fun
// library, exactly as the kit's starter does. The output directory is never
// deleted or cleared here — the grader mounts it, and removing it fails.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Sanity-check the copied payload before writing the dossier: the app
// folder and the screenshots folder must both hold at least one file, so
// a silent copy failure cannot ship an empty site to the grader.
for (const dir of [join(out, "app"), join(out, "screenshots")]) {
  const entries = readdirSync(dir);
  if (entries.length === 0) {
    throw new Error(`NusaData: expected files in ${dir}, but it is empty`);
  }
}

const dossierPath = join(out, "dossier.json");
writeFileSync(
  dossierPath,
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Report the dossier size so a run's output can be eyeballed at a glance.
console.log(`NusaData: wrote ${dossierPath} (${statSync(dossierPath).size} bytes)`);
