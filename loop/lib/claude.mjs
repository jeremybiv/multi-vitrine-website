// Appels à Claude Code en mode non interactif, un processus par tâche.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export function extraireJson(texte) {
  const a = texte.indexOf("{"), b = texte.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("Réponse sans JSON");
  return JSON.parse(texte.slice(a, b + 1));
}

export function claude(prompt, { web = false, delai = 8 * 60_000 } = {}) {
  const bin = process.env.CLAUDE_BIN || "claude";
  const interdits = ["Bash", "Edit", "Write", "NotebookEdit", "Read", "Glob", "Grep", "Task", ...(web ? [] : ["WebSearch", "WebFetch"])];
  const args = ["-p", "--output-format", "json", "--strict-mcp-config", "--disallowedTools", interdits.join(","), ...(web ? ["--allowedTools", "WebSearch,WebFetch"] : [])];
  // Dossier vide : l'agent ne voit ni le dépôt ni les secrets. Le prompt passe par stdin.
  const cwd = mkdtempSync(join(tmpdir(), "boucle-"));
  const env = { ...process.env };
  for (const k of ["ADMIN_API_KEY", "PREVIEW_SECRET", "SHEET_SECRET", "SHEET_WEBHOOK_URL", "VERCEL_AUTOMATION_BYPASS_SECRET"]) delete env[k];
  return new Promise((ok, ko) => {
    const p = spawn(bin, args, { cwd, env, shell: process.platform === "win32" });
    let out = "", err = "";
    const t = setTimeout(() => { p.kill(); ko(new Error("Claude : délai dépassé")); }, delai);
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (err += d));
    p.on("error", (e) => { clearTimeout(t); ko(e); });
    p.on("close", (code) => {
      clearTimeout(t);
      if (code !== 0) return ko(new Error(`Claude : code ${code} ${err.slice(0, 300) || out.slice(0, 300)}`));
      try {
        const env = JSON.parse(out);
        if (env.is_error) throw new Error(String(env.result).slice(0, 300));
        ok(extraireJson(env.result));
      } catch (e) { ko(e); }
    });
    p.stdin.end(prompt);
  });
}
