// Récupère la skill UI d'open-expert-packs (dépôt privé) à un commit figé, dans loop/data/ (jamais commité).
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { config } from "./lib/util.mjs";

const { depot, commit, skill } = config.pack;
const dir = fileURLToPath(new URL("./data/open-expert-packs", import.meta.url));
const git = (...a) => execFileSync("git", a, { cwd: existsSync(dir) ? dir : undefined, stdio: ["ignore", "pipe", "inherit"] }).toString().trim();

if (!existsSync(dir)) execFileSync("git", ["init", "-q", dir]);
try { execFileSync("git", ["cat-file", "-e", `${commit}^{commit}`], { cwd: dir, stdio: "ignore" }); } catch { git("fetch", "-q", "--depth", "1", depot, commit); }
git("checkout", "-q", "--detach", commit);
console.log(`${dir}/${skill}/SKILL.md`);
