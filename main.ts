import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR;
if (!output) throw new Error("MAKEFUN_OUTPUT_DIR must point outside the repository");

await mkdir(output, { recursive: true });
await cp(join(here, "game"), join(output, "game"), { recursive: true });
await cp(join(here, "screenshots"), join(output, "screenshots"), { recursive: true });

const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
await writeFile(join(output, "dossier.json"), dossier);
