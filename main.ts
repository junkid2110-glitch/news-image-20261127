// Entry for make.fun's news-image-20261127: copies the committed picture of Friday 27 November 2026's
// world news (entry.png, drawn by draw/draw.ts and render.sh) to /output/entry.png.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
