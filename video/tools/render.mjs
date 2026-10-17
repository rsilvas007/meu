// Renderiza cenas HTML+GSAP em MP4 (30 fps, sem áudio), quadro a quadro.
// Uso: node video/tools/render.mjs [cena-01 cena-02 ...]   (sem args = todas)
// Formato 9:16: RENDER_W=1080 RENDER_H=1920 node video/tools/render.mjs ...
import { spawn, execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { readdirSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Playwright local ou global (o ambiente do estúdio já traz o global).
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require(join(execSync('npm root -g').toString().trim(), 'playwright')); }
const { chromium } = pw;

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const W = +(process.env.RENDER_W || 1920), H = +(process.env.RENDER_H || 1080);
const pastaCenas = join(raiz, process.env.CENAS_DIR || 'cenas');
const saida = join(raiz, process.env.RENDER_DIR || 'render');
mkdirSync(saida, { recursive: true });

const pedidas = process.argv.slice(2);
const cenas = readdirSync(pastaCenas).filter((f) => f.endsWith('.html'))
  .map((f) => f.replace(/\.html$/, ''))
  .filter((c) => !pedidas.length || pedidas.includes(c)).sort();

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });

for (const cena of cenas) {
  await page.goto(pathToFileURL(join(pastaCenas, cena + '.html')).href + '?render=1');
  await page.waitForFunction(() => window.__pronto);
  await page.evaluate(() => window.__pronto);
  const duracao = await page.evaluate(() => window.__duracao);
  const total = Math.round(duracao * FPS);
  const arquivo = join(saida, cena + '.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-movflags', '+faststart', arquivo],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < total; i++) {
    await page.evaluate((t) => window.__seek(t), i / FPS);
    const png = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r, j) => ff.on('close', (c) => (c ? j(new Error('ffmpeg ' + c)) : r())));
  console.log(`${cena}: ${duracao}s, ${total} quadros em ${((Date.now() - t0) / 1000).toFixed(0)}s -> ${arquivo}`);
}
await browser.close();
