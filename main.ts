// Lantern Hollow — the hand-in program: it copies the game and its screenshots
// into the output directory and writes the dossier the kit library builds.
//
// Run it from the repository root with MAKEFUN_OUTPUT_DIR set to the target
// directory (the grader uses /output). It refuses when the screenshots folder
// is empty, because an entry needs its three real renders.
import { buildDossier } from './vendor/makefun-game.ts';
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const root = new URL('.', import.meta.url).pathname;

function mustHaveShots(dir: string): void {
  const shots = join(dir, 'screenshots');
  if (!existsSync(shots)) throw new Error('screenshots/ is missing');
  const images = readdirSync(shots).filter((f) => /\.(png|jpe?g)$/i.test(f));
  if (images.length < 3) {
    throw new Error(`screenshots/ holds ${images.length} images, need at least 3`);
  }
}

function handIn(): void {
  mustHaveShots(root);
  mkdirSync(outDir, { recursive: true });
  cpSync(join(root, 'game'), join(outDir, 'game'), { recursive: true });
  cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  const shots = readdirSync(join(outDir, 'screenshots')).length;
  console.log(`handed in Lantern Hollow to ${outDir} (${shots} screenshots)`);
}

handIn();
