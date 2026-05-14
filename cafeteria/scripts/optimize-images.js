// Run from inside cafeteria/: node scripts/optimize-images.js
// Pass --force to re-download images that already exist locally.

const sharp = require('sharp');
const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public', 'images');
const FORCE = process.argv.includes('--force');

const IMAGES = [
  // ── Products (800×600) ───────────────────────────────────────────────────
  { id: 'espresso-solo',     url: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800',    out: 'products/espresso-solo.webp',     w: 800, h: 600 },
  { id: 'americano',         url: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',    out: 'products/americano.webp',         w: 800, h: 600 },
  { id: 'cappuccino',        url: 'https://images.pexels.com/photos/585750/pexels-photo-585750.jpeg?auto=compress&cs=tinysrgb&w=800',    out: 'products/cappuccino.webp',        w: 800, h: 600 },
  { id: 'latte-vainilla',    url: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/latte-vainilla.webp',    w: 800, h: 600 },
  { id: 'cortado',           url: 'https://images.pexels.com/photos/3879495/pexels-photo-3879495.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/cortado.webp',           w: 800, h: 600 },
  { id: 'flat-white',        url: 'https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/flat-white.webp',        w: 800, h: 600 },
  { id: 'cold-brew',         url: 'https://images.pexels.com/photos/1233528/pexels-photo-1233528.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/cold-brew.webp',         w: 800, h: 600 },
  { id: 'latte-helado',      url: 'https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/latte-helado.webp',      w: 800, h: 600 },
  { id: 'matcha-latte',      url: 'https://images.pexels.com/photos/3735208/pexels-photo-3735208.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/matcha-latte.webp',      w: 800, h: 600 },
  { id: 'frappe-moka',       url: 'https://images.pexels.com/photos/2396220/pexels-photo-2396220.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/frappe-moka.webp',       w: 800, h: 600 },
  { id: 'limonada-jengibre', url: 'https://images.pexels.com/photos/1346347/pexels-photo-1346347.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/limonada-jengibre.webp', w: 800, h: 600 },
  { id: 'croissant',         url: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/croissant.webp',         w: 800, h: 600 },
  { id: 'banana-bread',      url: 'https://images.pexels.com/photos/2280545/pexels-photo-2280545.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/banana-bread.webp',      w: 800, h: 600 },
  { id: 'tarta-queso',       url: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/tarta-queso.webp',       w: 800, h: 600 },
  { id: 'muffin-arandanos',  url: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/muffin-arandanos.webp',  w: 800, h: 600 },
  { id: 'brownie',           url: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/brownie.webp',           w: 800, h: 600 },
  { id: 'club-clasico',      url: 'https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/club-clasico.webp',      w: 800, h: 600 },
  { id: 'veggie-hummus',     url: 'https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/veggie-hummus.webp',     w: 800, h: 600 },
  { id: 'caprese-caliente',  url: 'https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/caprese-caliente.webp',  w: 800, h: 600 },
  { id: 'sandwich-salmon',   url: 'https://images.pexels.com/photos/3655916/pexels-photo-3655916.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'products/sandwich-salmon.webp',   w: 800, h: 600 },

  { id: 'menu-hero',         url: 'https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=1920', out: 'hero/menu-hero.webp',             w: 1920, h: 900 },

  // ── Events (1200×600) ────────────────────────────────────────────────────
  { id: 'karaoke-viernes',   url: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1200', out: 'events/karaoke-viernes.webp',     w: 1200, h: 600 },
  { id: 'brunch-sabado',     url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200', out: 'events/brunch-sabado.webp',       w: 1200, h: 600 },

  // ── Hero (1920×900) ──────────────────────────────────────────────────────
  { id: 'home-hero',         url: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=1920', out: 'hero/home-hero.webp',             w: 1920, h: 900 },
  { id: 'nosotros-hero',     url: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=1920',   out: 'hero/nosotros-hero.webp',         w: 1920, h: 900 },

  // ── Team (800×1000) ──────────────────────────────────────────────────────
  { id: 'founders',          url: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'team/founders.webp',              w: 800, h: 1000 },

  // ── Gallery (800×800) ────────────────────────────────────────────────────
  { id: 'gallery-1',         url: 'https://images.pexels.com/photos/374757/pexels-photo-374757.jpeg?auto=compress&cs=tinysrgb&w=800',    out: 'gallery/gallery-1.webp',          w: 800, h: 800 },
  { id: 'gallery-2',         url: 'https://images.pexels.com/photos/585750/pexels-photo-585750.jpeg?auto=compress&cs=tinysrgb&w=800',    out: 'gallery/gallery-2.webp',          w: 800, h: 800 },
  { id: 'gallery-3',         url: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'gallery/gallery-3.webp',          w: 800, h: 800 },
  { id: 'gallery-4',         url: 'https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=800',  out: 'gallery/gallery-4.webp',          w: 800, h: 800 },
];

function download(url) {
  return new Promise((resolve, reject) => {
    const get = url.startsWith('https') ? https : http;
    const chunks = [];
    get.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        download(res.headers.location).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    }).on('error', reject);
  });
}

async function processImage(entry) {
  const outPath = path.join(PUBLIC_DIR, entry.out);

  if (!FORCE && fs.existsSync(outPath)) {
    const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(`[skip] ${entry.id} (${kb} KB, already exists — use --force to re-download)`);
    return;
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  process.stdout.write(`[→]   ${entry.id}: downloading... `);
  const buffer = await download(entry.url);
  process.stdout.write(`resizing ${entry.w}×${entry.h}... `);

  await sharp(buffer)
    .resize(entry.w, entry.h, { fit: 'cover', position: 'centre' })
    .webp({ quality: 82 })
    .toFile(outPath);

  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`done (${kb} KB)`);
}

async function main() {
  console.log(`Image Optimizer — ${IMAGES.length} images${FORCE ? ' (--force: re-downloading all)' : ''}\n`);
  const errors = [];

  for (const entry of IMAGES) {
    try {
      await processImage(entry);
    } catch (err) {
      console.error(`[✗]   ${entry.id}: FAILED — ${err.message}`);
      errors.push({ id: entry.id, error: err.message });
    }
  }

  const succeeded = IMAGES.length - errors.length;
  console.log(`\n─── Summary ───────────────────────────────`);
  console.log(`Success: ${succeeded}/${IMAGES.length}`);
  if (errors.length > 0) {
    console.log('Failures:');
    errors.forEach(e => console.log(`  • ${e.id}: ${e.error}`));
    process.exitCode = 1;
  } else {
    console.log('All images processed successfully.');
  }
}

main();
