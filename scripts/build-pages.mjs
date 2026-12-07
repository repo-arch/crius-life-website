import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const html = await readFile('dist/source-index.html');
await writeFile('index.html', html);
await mkdir('about-us', { recursive: true });
await writeFile('about-us/index.html', html);
await cp('dist/assets', 'assets', { recursive: true, force: true });
await cp('dist/images', 'images', { recursive: true, force: true });
console.log('GitHub Pages files written to index.html, about-us/, assets/, and images/');
