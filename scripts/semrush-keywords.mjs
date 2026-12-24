// Looks up search volume, difficulty and intent for product keywords through the
// official Semrush API (v3 "phrase_these": up to 100 keywords a request, 10 units
// per line returned). Covers products whose primary keyword is still their name.
//
//   node scripts/semrush-keywords.mjs                        dry run, spends nothing
//   node scripts/semrush-keywords.mjs --run --max-units 1000 real run, capped
//   options: --db us|au   --cats guitars-basses,amps-effects
//
// Needs SEMRUSH_API_KEY in .env.local for --run. Results go to .cache/semrush/
// (git-ignored: Semrush allows API data to be cached for one month at most).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(ROOT, ...p);
const UNITS_PER_LINE = 10;
const BATCH = 100;
const INTENT = { 0: 'C', 1: 'I', 2: 'N', 3: 'T' };

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? def : args[i + 1];
};
const fail = (msg) => {
  console.error(msg);
  process.exit(1);
};

const run = args.includes('--run');
const db = opt('db', 'us');
const cats = opt('cats', 'guitars-basses,music-audio,drums-percussion,amps-effects').split(',');
const maxUnits = Number(opt('max-units', NaN));
if (!/^[a-z]{2}$/.test(db || '')) fail('--db must be a two-letter database code, such as us or au.');
if (run && !(maxUnits >= UNITS_PER_LINE)) fail('--run needs --max-units, for example --max-units 1000.');

const { PRODUCTS } = await import(pathToFileURL(at('config', 'products.js')));
const known = new Set(PRODUCTS.map((p) => p.category));
for (const c of cats) if (!known.has(c)) fail(`Unknown category: ${c}`);

// Registry: which products are still on their name, and which keywords are taken.
const onName = new Set();
const taken = new Set();
for (const line of fs.readFileSync(at('docs', 'keyword-map.md'), 'utf8').split('\n')) {
  const c = line.split('|').map((s) => s.trim());
  if (c.length < 5) continue;
  if (c[1].startsWith('Product: ') && c[3] === 'Name') onName.add(c[1].slice(9));
  else taken.add(c[2].toLowerCase());
}

const tok = (s) => s.toLowerCase().replace(/ø/g, 'o').replace(/[^a-z0-9.-]+/g, ' ').split(' ')
  .map((t) => t.replace(/^[.-]+|[.-]+$/g, '')).filter(Boolean);

function candidates(p) {
  const brand = /^theatricalz/i.test(p.brand || '') ? [] : tok(p.brand || '');
  const strip = (s) => tok(s).filter((t) => !brand.includes(t));
  // Drop colours, bundles and notes: keep what comes before " - ", "(", "w/", "with", "+".
  const core = strip(p.name.split(/\s[-–—]\s|\(|\sw\/|\swith\s|\s\+\s/i)[0]);
  const lists = [core.slice(0, 2), core.slice(0, 3), core.slice(0, 6)];
  if (core[0] && /\d/.test(core[0])) lists.push(core.slice(0, 1));
  for (const m of p.name.matchAll(/\(([^)]+)\)/g)) {
    const code = strip(m[1]);
    if (code.length === 1 && /\d/.test(code[0])) lists.push(code);
  }
  return lists.filter((l) => l.length).map((l) => [...brand, ...l].join(' ')).filter((k) => k.includes(' '));
}

const outDir = at('.cache', 'semrush');
const outFile = path.join(outDir, `${db}.jsonl`);
const askedFile = path.join(outDir, `${db}-asked.txt`);
const lines = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean) : []);
const asked = new Set(lines(askedFile));

const products = PRODUCTS.filter((p) => onName.has(p.slug) && cats.includes(p.category));
const todo = [...new Set(products.flatMap(candidates))].filter((k) => !taken.has(k) && !asked.has(k));

console.log(`Database ${db}: ${products.length} products on their name, ${todo.length} keywords to look up.`);
console.log(`At most ${(todo.length * UNITS_PER_LINE).toLocaleString('en-AU')} API units in ${Math.ceil(todo.length / BATCH)} requests.`);
if (!run) {
  console.log(`Examples: ${todo.slice(0, 8).join(' | ')}`);
  console.log('Dry run: nothing was sent and no units were spent.');
  process.exit(0);
}

if (fs.existsSync(at('.env.local'))) process.loadEnvFile(at('.env.local'));
const key = process.env.SEMRUSH_API_KEY;
if (!key) fail('SEMRUSH_API_KEY is not set. Add it to .env.local.');
const hide = (s) => String(s).replaceAll(key, '[key]').slice(0, 200);

async function get(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
    return { status: res.status, body: (await res.text()).trim() };
  } catch (e) {
    return fail(`Request failed: ${hide(e.message)}. Run again to carry on from here.`);
  }
}

const bal = await get(`https://www.semrush.com/users/countapiunits.html?${new URLSearchParams({ key })}`);
const balance = /^[\d,]+$/.test(bal.body) ? Number(bal.body.replaceAll(',', '')) : NaN;
if (bal.status !== 200 || Number.isNaN(balance)) fail(`Could not read the unit balance (HTTP ${bal.status}): ${hide(bal.body)}`);
console.log(`Balance: ${balance.toLocaleString('en-AU')} units.`);

const budget = Math.min(maxUnits, balance);
fs.mkdirSync(outDir, { recursive: true });
let spent = 0;
let found = 0;
let i = 0;
while (i < todo.length) {
  // Size each batch so that even a full answer stays inside the budget.
  const size = Math.min(BATCH, Math.floor((budget - spent) / UNITS_PER_LINE));
  if (size < 1) break;
  const batch = todo.slice(i, i + size);
  const q = new URLSearchParams({ type: 'phrase_these', key, phrase: batch.join(';'), database: db, export_columns: 'Ph,Nq,Kd,In' });
  const { status, body } = await get(`https://api.semrush.com/?${q}`);
  const empty = /^ERROR 50\b/.test(body); // "NOTHING FOUND"
  // Any other error (bad key, no units, rate limit, blocked) stops the run.
  if (!empty && (status !== 200 || !/^Keyword;/i.test(body))) fail(`Semrush refused the request (HTTP ${status}): ${hide(body)}`);
  const rows = empty ? [] : body.split(/\r?\n/).slice(1).filter(Boolean).map((l) => {
    const [k, v, d, n] = l.replaceAll('"', '').split(';');
    return {
      seed: k, k, v: Number(v) || 0,
      d: d && !Number.isNaN(Number(d)) ? Number(d) : null,
      i: (n || '').split(',').map((x) => INTENT[x.trim()] || '').join(''),
    };
  });
  if (rows.length) fs.appendFileSync(outFile, rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  fs.appendFileSync(askedFile, batch.join('\n') + '\n');
  spent += rows.length * UNITS_PER_LINE;
  found += rows.length;
  i += batch.length;
  await new Promise((r) => setTimeout(r, 500)); // well under the 10 requests a second limit
}
console.log(`Looked up ${i} of ${todo.length}, found ${found}, about ${spent} units used.`);
if (i < todo.length) console.log('Stopped at the unit limit. Run again to carry on from here.');
