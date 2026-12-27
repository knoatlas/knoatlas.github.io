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
function extension(bytes) {
  // Some image hosts return a tiny blank thumbnail with HTTP 200.
  if (bytes.length < 4096) return null;
  if (bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png';
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return 'jpg';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (bytes.toString('ascii', 0, 3) === 'GIF') return 'gif';
  return null;
}
async function download(p) {
  const url = p.image.url;
  if (cache[url] && fs.existsSync(path.join(root, cache[url]))) return;
  const tmp = path.join(dir, p.id + '.tmp');
  try {
    const code = url.match(/worldbeermarket\.kr\/userfiles\/prdimg\/(\d+)_M\./);
    const candidates = [url];
    if (code) candidates.push(`https://drink-it.s3.ap-northeast-2.amazonaws.com/product/wbm_${code[1]}_1024.webp`);
    let downloaded = false;
    for (const candidate of candidates) {
      try {
        await run('curl', ['--fail', '--location', '--silent', '--show-error', '--max-time', '35', '--retry', '1', '--max-filesize', '15000000', '--user-agent', 'Mozilla/5.0', '--output', tmp, candidate], { maxBuffer: 1024 * 1024 });
        if (extension(fs.readFileSync(tmp))) { downloaded = true; break; }
      } catch { /* Try the next catalogue image address. */ }
    }
    if (!downloaded) throw new Error('image download failed');
    const ext = extension(fs.readFileSync(tmp));
    if (!ext) throw new Error('response is not a supported image');
    const local = `assets/beer-images/${p.id}.${ext}`;
    fs.renameSync(tmp, path.join(root, local));
    cache[url] = local;
    console.log('Saved', p.id);
  } catch (error) {
    fs.rmSync(tmp, { force: true });
    console.error('Failed', p.id, String(error.message).split('\n')[0]);
  }
}
async function main() {
  let index = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (index < products.length) await download(products[index++]);
  }));
  const active = Object.fromEntries(products.filter(p => cache[p.image.url] && fs.existsSync(path.join(root, cache[p.image.url]))).map(p => [p.image.url, cache[p.image.url]]));
  fs.writeFileSync(manifestPath, 'window.BEER_IMAGE_CACHE = ' + JSON.stringify(active, null, 2) + ';\n');
  console.log(`Cached ${Object.keys(active).length} of ${products.length} product images`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
