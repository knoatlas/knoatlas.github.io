// Download the catalogue's image URLs for static hosting.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { promisify } = require('node:util');
const { execFile } = require('node:child_process');
const run = promisify(execFile);
const root = path.resolve(__dirname, '..');
const context = vm.createContext({ window: {} });
for (const file of ['data/atlas.js', 'data/beer.js', 'data/beer-products.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}
const products = context.window.ATLAS_DATA.beer.products.filter(p => p.domestic && p.image);
const dir = path.join(root, 'assets', 'beer-images');
const manifestPath = path.join(root, 'data', 'beer-image-cache.js');
fs.mkdirSync(dir, { recursive: true });
let cache = {};
if (fs.existsSync(manifestPath)) {
  const previous = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(manifestPath, 'utf8'), previous);
  cache = { ...previous.window.BEER_IMAGE_CACHE };
}
const validator = path.join(__dirname, 'check-beer-images.py');
async function photoExtension(filename) {
  const { stdout } = await run('python3', [validator, '--format', filename]);
  return stdout.trim();
}
const downloads = new Map();
async function download(p) {
  const url = p.image.sourceUrl;
  const previous = cache[url];
  if (previous && /^assets\/beer-images\/[a-z0-9-]+\.(?:jpg|png|webp|gif)$/.test(previous)) {
    try {
      const ext = await photoExtension(path.join(root, previous));
      if (previous.endsWith('.' + ext)) return;
    } catch { /* Refresh invalid or missing cache entries. */ }
  }
  delete cache[url];
  const tmp = path.join(dir, p.id + '.' + process.pid + '.tmp');
  try {
    const code = url.match(/worldbeermarket\.kr\/userfiles\/prdimg\/(\d+)_M\./);
    const candidates = [url];
    if (code) candidates.push(`https://drink-it.s3.ap-northeast-2.amazonaws.com/product/wbm_${code[1]}_1024.webp`);
    let lastError;
    for (const candidate of candidates) {
      try {
        await run('curl', ['--fail', '--location', '--silent', '--show-error', '--max-time', '35', '--retry', '1', '--max-filesize', '15000000', '--user-agent', 'Mozilla/5.0', '--output', tmp, candidate], { maxBuffer: 1024 * 1024 });
        const ext = await photoExtension(tmp);
        const local = `assets/beer-images/${p.id}.${ext}`;
        fs.renameSync(tmp, path.join(root, local));
        cache[url] = local;
        console.log('Saved', p.id);
        return;
      } catch (error) {
        lastError = String(error.stderr || error.message).trim().split('\n').pop();
      }
    }
    console.error('Failed', p.id, lastError);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}
async function main() {
  await run('python3', ['-c', 'import PIL']);
  let index = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (index < products.length) {
      const product = products[index++];
      const url = product.image.sourceUrl;
      if (!downloads.has(url)) downloads.set(url, download(product));
      await downloads.get(url);
    }
  }));
  const cached = products.filter(p => cache[p.image.sourceUrl]);
  const active = Object.fromEntries(cached.map(p => [p.image.sourceUrl, cache[p.image.sourceUrl]]));
  const temporaryManifest = manifestPath + '.' + process.pid + '.tmp';
  fs.writeFileSync(temporaryManifest, 'window.BEER_IMAGE_CACHE = ' + JSON.stringify(active, null, 2) + ';\n');
  fs.renameSync(temporaryManifest, manifestPath);
  console.log(`Cached ${cached.length} of ${products.length} product images`);
  if (cached.length !== products.length) process.exitCode = 1;
}
main().catch(error => { console.error(error); process.exitCode = 1; });
