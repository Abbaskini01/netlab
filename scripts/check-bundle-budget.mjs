/* global console, process */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const BUDGET_KB = 150;
const BUDGET_BYTES = BUDGET_KB * 1024;
const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error(
    `Bundle budget check failed: ${indexHtmlPath} not found. Run "npm run build" first.`,
  );
  process.exit(1);
}

const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
const scriptMatches = [...indexHtml.matchAll(/<script\b[^>]*\bsrc="([^"]+\.js)"[^>]*>/g)];

if (scriptMatches.length === 0) {
  console.error('Bundle budget check failed: no initial JS entry script found in dist/index.html.');
  process.exit(1);
}

let totalGzipBytes = 0;

for (const match of scriptMatches) {
  const relSrc = match[1].replace(/^\//, '');
  const assetPath = path.join(distDir, relSrc);
  if (!fs.existsSync(assetPath)) {
    console.error(`Bundle budget check failed: referenced entry ${assetPath} does not exist.`);
    process.exit(1);
  }
  const gzipBytes = zlib.gzipSync(fs.readFileSync(assetPath)).length;
  totalGzipBytes += gzipBytes;
  const gzipKb = (gzipBytes / 1024).toFixed(2);
  console.log(`Initial JS entry ${relSrc}: ${gzipKb} kB gzipped`);
}

const totalKb = (totalGzipBytes / 1024).toFixed(2);
if (totalGzipBytes > BUDGET_BYTES) {
  console.error(
    `Bundle budget exceeded: ${totalKb} kB gzipped > ${BUDGET_KB} kB (${BUDGET_BYTES} bytes) limit.`,
  );
  process.exit(1);
}

console.log(`Bundle budget passed: ${totalKb} kB gzipped <= ${BUDGET_KB} kB limit.`);
