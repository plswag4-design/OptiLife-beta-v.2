// คัดลอกไฟล์เว็บของ OptiLife (ที่อยู่ระดับบนสุดของ repo) ไปไว้ใน www/ ให้ Capacitor ใช้
// ไม่แก้ไขเนื้อหาไฟล์ใด ๆ — แค่คัดลอก
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const out = join(root, 'www');
const WEB_EXT = new Set(['.html', '.css', '.js', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico', '.gif', '.webmanifest', '.mp3', '.wav', '.ogg', '.woff', '.woff2', '.ttf']);
const WEB_JSON = new Set(['manifest.json']);
const SKIP = new Set(['package.json', 'package-lock.json', 'capacitor.config.json', 'capacitor.config.ts', 'tsconfig.json']);
const WEB_DIRS = ['assets', 'icons', 'img', 'images', 'fonts', 'sounds', 'media'];

if (!existsSync(join(root, 'index.html'))) {
  console.error('[build-web] ไม่พบ index.html ที่ระดับบนสุดของโปรเจกต์');
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

let n = 0;
for (const name of readdirSync(root)) {
  const p = join(root, name);
  if (!statSync(p).isFile() || SKIP.has(name) || name.startsWith('.')) continue;
  const ext = extname(name).toLowerCase();
  if (WEB_EXT.has(ext) || WEB_JSON.has(name)) { cpSync(p, join(out, name)); n++; }
}
for (const d of WEB_DIRS) {
  const p = join(root, d);
  if (existsSync(p) && statSync(p).isDirectory()) { cpSync(p, join(out, d), { recursive: true }); n++; }
}
console.log(`[build-web] คัดลอก ${n} รายการไปที่ www/`);

// Bundle Capacitor plugin imports for Android WebView (bare ESM imports do not resolve directly).
execFileSync('npx', ['esbuild', 'scripts/native-plugins.js', '--bundle', '--format=esm', '--platform=browser', '--target=es2020', '--outfile=www/native-plugins.js'], { stdio: 'inherit' });
