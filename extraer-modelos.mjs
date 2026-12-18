// Restaura los modelos .glb desde modelos-b64/ (texto base64) a models/.
// Uso: node extraer-modelos.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const base = new URL('.', import.meta.url).pathname;
const srcDir = join(base, 'modelos-b64');
const outDir = join(base, 'models');
mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(srcDir).filter((x) => x.endsWith('.glb.b64'))) {
  const raw = Buffer.from(readFileSync(join(srcDir, f), 'utf8').trim(), 'base64');
  if (raw.subarray(0, 4).toString('ascii') !== 'glTF') throw new Error('Modelo corrupto: ' + f);
  writeFileSync(join(outDir, f.slice(0, -4)), raw);
  console.log('OK', f.slice(0, -4), raw.length, 'bytes');
}
console.log('Modelos restaurados en models/. Ya puedes ejecutar: node build-single.mjs . Isla-Perseo-doble-clic.html');
