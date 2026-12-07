import { readdir, rm, stat } from "node:fs/promises";
import path from "node:path";

const nm = path.join(process.cwd(), "node_modules");
let totalBytes = 0;

async function hapus(target) {
  try {
    const s = await stat(target);
    totalBytes += s.size;
    await rm(target, { recursive: true, force: true });
    console.log(`[prune-prisma-cli] dihapus: ${path.relative(process.cwd(), target)}`);
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
  }
}

const buildDir = path.join(nm, "prisma", "build");
try {
  for (const f of await readdir(buildDir)) {
    if (f.endsWith(".wasm")) await hapus(path.join(buildDir, f));
  }
} catch (e) {
  if (e.code !== "ENOENT") throw e;
}

await hapus(path.join(nm, "@prisma", "dev"));
await hapus(path.join(nm, "@electric-sql", "pglite"));
await hapus(path.join(nm, "@electric-sql", "pglite-tools"));

console.log(`[prune-prisma-cli] selesai (ukuran entri langsung: ${(totalBytes / 1048576).toFixed(1)} MB, belum termasuk isi folder)`);