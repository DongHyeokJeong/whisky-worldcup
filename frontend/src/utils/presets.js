// Auto-lineup preset generators ported from legacy-prototype/public/index.html
// All functions take the flattened `items` array + `brands` array (from useWhiskies)
// so they stay pure and testable instead of reaching into module-level globals.
import { shuffle } from './tournament';

export const CAT_ICON = {
  'Scotch Single Malt': '🥃',
  'Peated Islay': '🔥',
  'Blended Scotch': '🍾',
  Bourbon: '🌽',
  Tennessee: '🎸',
  Rye: '🌾',
  Japanese: '🎎',
  Irish: '☘️',
  Canadian: '🍁',
  World: '🌏',
};

function categories(brands) {
  const seen = [];
  brands.forEach((b) => {
    if (!seen.includes(b.cat)) seen.push(b.cat);
  });
  return seen;
}

function poolFor(items, cat) {
  return cat ? items.filter((x) => x.cat === cat) : items;
}

function brandsFor(brands, cat) {
  return brands.map((b, i) => i).filter((i) => !cat || brands[i].cat === cat);
}

export function pickRandom(items, brands, n, cat) {
  return shuffle(poolFor(items, cat)).slice(0, n).map((x) => x.id);
}

export function pickBalanced(items, brands, n) {
  const cats = categories(brands);
  const perCat = {};
  cats.forEach((c) => {
    perCat[c] = shuffle(items.filter((x) => x.cat === c));
  });
  cats.forEach((c) => {
    const seenBrand = new Set();
    const uniq = [];
    perCat[c].forEach((x) => {
      if (!seenBrand.has(x.brandIdx)) {
        seenBrand.add(x.brandIdx);
        uniq.push(x);
      }
    });
    perCat[c] = uniq;
  });
  const result = [];
  let idx = 0;
  while (result.length < n) {
    let added = false;
    for (const c of cats) {
      if (perCat[c][idx]) {
        result.push(perCat[c][idx].id);
        added = true;
        if (result.length >= n) break;
      }
    }
    if (!added) break;
    idx++;
  }
  return result.slice(0, n);
}

export function pickByBand(items, brands, n, bandsAllowed, cat) {
  const byBrand = shuffle(brandsFor(brands, cat));
  const result = [];
  for (const bi of byBrand) {
    const cands = items.filter((x) => x.brandIdx === bi && bandsAllowed.includes(x.p));
    if (cands.length) {
      result.push(shuffle(cands)[0].id);
      if (result.length >= n) break;
    }
  }
  if (result.length < n) {
    for (const bi of byBrand) {
      if (result.length >= n) break;
      if (result.some((id) => id.startsWith(bi + '-'))) continue;
      const cands = items.filter((x) => x.brandIdx === bi);
      if (cands.length) result.push(shuffle(cands)[0].id);
    }
  }
  return result.slice(0, n);
}

export function pickVariety(items, brands, n, cat) {
  const byBrand = shuffle(brandsFor(brands, cat));
  const result = [];
  for (const bi of byBrand) {
    const cands = items.filter((x) => x.brandIdx === bi);
    if (cands.length) {
      result.push(shuffle(cands)[0].id);
      if (result.length >= n) break;
    }
  }
  if (result.length < n) {
    const rest = shuffle(poolFor(items, cat)).filter((x) => !result.includes(x.id));
    for (const x of rest) {
      if (result.length >= n) break;
      result.push(x.id);
    }
  }
  return result.slice(0, n);
}

export function pickClassic(items, brands, n, cat) {
  return shuffle(brandsFor(brands, cat))
    .slice(0, n)
    .map((bi) => `${bi}-0`);
}

const STARTER_BRANDS = [
  'Glenfiddich', 'Glenlivet', 'Macallan', 'Balvenie', 'Glenmorangie', 'Highland Park',
  'Aberlour', 'Ardbeg', 'Laphroaig', 'Lagavulin', 'Talisker', 'Bowmore',
  'Johnnie Walker', 'Chivas Regal', 'Ballantine’s', 'Monkey Shoulder',
  'Buffalo Trace', 'Maker’s Mark', 'Wild Turkey', 'Woodford Reserve', 'Jim Beam',
  'Jack Daniel’s', 'Bulleit', 'Yamazaki', 'Hibiki', 'Nikka', 'Suntory',
  'Jameson', 'Redbreast', 'Bushmills', 'Kavalan', 'Crown Royal',
];

export function pickStarter(items, brands, n) {
  const ids = [];
  STARTER_BRANDS.forEach((name) => {
    const bi = brands.findIndex((b) => b.brand === name);
    if (bi < 0) return;
    const cands = items.filter((x) => x.brandIdx === bi).sort((a, b) => a.p - b.p);
    if (cands.length) ids.push(cands[0].id);
  });
  return shuffle(ids).slice(0, n);
}

// General presets (across all categories). fn signature: (items, brands, n) => id[]
export const PRESETS = {
  random: { label: '🎲 완전 랜덤', desc: '전체에서 무작위', fn: (items, brands, n) => pickRandom(items, brands, n) },
  balanced: { label: '🌍 밸런스', desc: '카테고리 골고루', fn: (items, brands, n) => pickBalanced(items, brands, n) },
  value: { label: '💰 가성비', desc: '10만원 이하 위주', fn: (items, brands, n) => pickByBand(items, brands, n, [1, 2]) },
  premium: { label: '🏆 프리미엄', desc: '20만원 이상 명작', fn: (items, brands, n) => pickByBand(items, brands, n, [4, 5]) },
  starter: { label: '🥃 입문자', desc: '유명·접근성 좋은 것', fn: (items, brands, n) => pickStarter(items, brands, n) },
  classic: { label: '👑 클래식', desc: '각 브랜드 대표 표현', fn: (items, brands, n) => pickClassic(items, brands, n) },
};

export function categoryList(brands) {
  return categories(brands);
}
