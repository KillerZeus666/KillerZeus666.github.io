// Copia el build de producción (dist/proyecto) a la raíz del repositorio,
// que es la carpeta que publica GitHub Pages (sitio de usuario KillerZeus666.github.io).
// Uso: npm run deploy   (desde la carpeta proyecto/)
import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(here, '..', 'dist', 'proyecto');
const siteRoot = resolve(here, '..', '..');

if (!existsSync(join(dist, 'index.html'))) {
  console.error(`No se encontró el build en ${dist}. Ejecuta "ng build" primero.`);
  process.exit(1);
}

// 1. Borra los bundles anteriores con hash para no acumular archivos viejos
const hashed = /^(main|polyfills|runtime|styles|scripts|common|\d+)\.[0-9a-f]{16}\.(js|css)$/;
for (const name of readdirSync(siteRoot)) {
  if (hashed.test(name)) {
    rmSync(join(siteRoot, name));
    console.log(`  - ${name}`);
  }
}
rmSync(join(siteRoot, 'assets'), { recursive: true, force: true });

// 2. Copia el build nuevo
for (const name of readdirSync(dist)) {
  cpSync(join(dist, name), join(siteRoot, name), { recursive: true });
  console.log(`  + ${name}`);
}

console.log(`\nListo: build copiado a ${siteRoot}`);
