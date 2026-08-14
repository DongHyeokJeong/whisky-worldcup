// Regenerates src/main/resources/data.sql from the whiskies.json snapshot
// (legacy-prototype/public/data/whiskies.json, mirrored at
// frontend/public/data/whiskies.json). Run with:
//   node backend/scripts/generate-data-sql.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC = join(__dirname, '../../legacy-prototype/public/data/whiskies.json');
const OUT = join(__dirname, '../src/main/resources/data.sql');

// Demo login account seeded for local testing (email: demo@whisky.com / password: password123).
const DEMO_USER_BCRYPT_HASH = '$2b$10$yP5eOkBPsSKe5mHo5Rak3uFkSdrYjC/8YXpukYfc2xVM6afSLvRoW';

const data = JSON.parse(readFileSync(SRC, 'utf8'));

function sql(v) {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return String(v);
  return `'${String(v).replace(/'/g, "''")}'`;
}

const lines = [];
lines.push('-- Generated from whiskies.json by backend/scripts/generate-data-sql.mjs — do not hand-edit.');
lines.push('');

lines.push('-- Brands');
for (const b of data.brands) {
  lines.push(
    `INSERT INTO brand (name_en, name_kr, category, country, icon) VALUES (${sql(b.brand)}, ${sql(b.kr)}, ${sql(b.cat)}, ${sql(b.country)}, ${sql(b.icon)});`
  );
}

lines.push('');
lines.push('-- Expressions');
for (const b of data.brands) {
  for (const e of b.exps) {
    lines.push(
      `INSERT INTO expression (brand_id, name_en, name_kr, price_band, note) VALUES ((SELECT id FROM brand WHERE name_en = ${sql(b.brand)}), ${sql(e.en)}, ${sql(e.kr)}, ${sql(e.p)}, ${sql(e.note || '')});`
    );
  }
}

lines.push('');
lines.push('-- Distilleries');
for (const [brandName, d] of Object.entries(data.distillery)) {
  lines.push(
    `INSERT INTO distillery (brand_id, founded, region, character, style, trivia) VALUES ((SELECT id FROM brand WHERE name_en = ${sql(brandName)}), ${sql(d.founded)}, ${sql(d.region)}, ${sql(d.character)}, ${sql(d.style)}, ${sql(d.trivia || null)});`
  );
}

lines.push('');
lines.push('-- Demo user for local login testing — email: demo@whisky.com / password: password123');
lines.push(
  `INSERT INTO app_user (email, password_hash, created_at) VALUES ('demo@whisky.com', '${DEMO_USER_BCRYPT_HASH}', CURRENT_TIMESTAMP);`
);

writeFileSync(OUT, lines.join('\n') + '\n', 'utf8');
console.log(`Wrote ${lines.length} lines to ${OUT}`);
console.log(`brands=${data.brands.length} expressions=${data.brands.reduce((s, b) => s + b.exps.length, 0)} distilleries=${Object.keys(data.distillery).length}`);
