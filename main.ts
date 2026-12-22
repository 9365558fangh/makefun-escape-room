// The Cartographer's Study — hand-in program (Node 22, standard library only).
// The game lives in game/ as plain static files a desktop browser loads
// offline; screenshots of it live in screenshots/. This program copies both
// into the output directory and writes dossier.json there using the make.fun
// dossier library vendored under vendor/, so the judge can read the game from
// its pictures and its source outline.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps as enforced for game hand-ins (same values fang's previous game entry
// used): dossier text 160 KiB, at most four screenshots of 256 KiB each, at
// most 993 files and 48 MiB under game/, no game path over 1,000 bytes.
// Refusing locally with the same caps catches a bad hand-in before submission.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written (${Buffer.byteLength(dossier)} bytes) to ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  process.exitCode = 1;
}

export { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, GAME_PATH_MAX_BYTES };
