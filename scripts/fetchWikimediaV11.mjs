import fs from 'fs';
import path from 'path';

const UA = 'ZooAtlas/1.0 (https://abhijeetm96.github.io/ZooAtlas/; educational BSc Zoology project)';

const QUERIES = [
  { id: 'diag-chordate-plan-hires', unit: 'unit-01', q: 'Chordate features svg' },
  { id: 'diag-tunicate-anatomy', unit: 'unit-02', q: 'Ascidian internal anatomy svg' },
  { id: 'diag-lamprey-anatomy', unit: 'unit-03', q: 'Petromyzon anatomy lamprey' },
  { id: 'diag-archaeopteryx-fossil', unit: 'unit-03', q: 'Archaeopteryx lithographica Berlin specimen' },
  { id: 'diag-bird-migration-en', unit: 'unit-03', q: 'Central Asian Flyway bird migration' },
  { id: 'diag-avian-digestive', unit: 'unit-05', q: 'Bird digestive tract crop gizzard' },
  { id: 'diag-fish-gill-anatomy', unit: 'unit-06', q: 'Fish gill anatomy lamellae' },
  { id: 'diag-vertebrate-hearts-en', unit: 'unit-07', q: 'Single and double circulation OpenStax' },
  { id: 'diag-uterus-types', unit: 'unit-07', q: 'Uterus types duplex bicornuate simplex' },
  { id: 'diag-shark-brain', unit: 'unit-08', q: 'Dogfish shark brain dorsal anatomy' },
];

function stripHtml(html) {
  return (html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

const resolved = [];

for (const item of QUERIES) {
  const sUrl = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: item.q,
    srnamespace: '6',
    srlimit: '5',
    format: 'json',
    origin: '*',
  })}`;

  const sRes = await fetch(sUrl, { headers: { 'User-Agent': UA } });
  const sData = await sRes.json();
  const titles = (sData.query?.search || []).map((r) => r.title);
  if (!titles.length) {
    console.log('NO SEARCH HITS:', item.id);
    continue;
  }

  const iUrl = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({
    action: 'query',
    titles: titles.join('|'),
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    format: 'json',
    origin: '*',
  })}`;

  const iRes = await fetch(iUrl, { headers: { 'User-Agent': UA } });
  const iData = await iRes.json();
  const pages = Object.values(iData.query?.pages || {});

  const best = pages
    .map((p) => {
      const ii = p.imageinfo?.[0];
      if (!ii) return null;
      const ext = ii.extmetadata || {};
      const lic = stripHtml(ext.LicenseShortName?.value);
      return {
        title: p.title,
        url: ii.url,
        pageUrl: ii.descriptionurl,
        width: ii.width,
        height: ii.height,
        mime: ii.mime,
        license: lic,
        licenseUrl: ext.LicenseUrl?.value || '',
        author: stripHtml(ext.Artist?.value),
        attribution: stripHtml(ext.Attribution?.value) || stripHtml(ext.Credit?.value) || stripHtml(ext.Artist?.value),
        description: stripHtml(ext.ImageDescription?.value),
      };
    })
    .find((c) => c && (c.width >= 700 || c.mime === 'image/svg+xml') && /CC|Public domain|CC0/i.test(c.license) && c.mime !== 'application/pdf');

  if (!best) {
    console.log('NO VALID LICENSE/RES HIT:', item.id);
    continue;
  }

  const rawName = best.title.replace(/^File:/, '').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  const dir = path.join('public', 'illustrations', item.unit);
  fs.mkdirSync(dir, { recursive: true });
  const localFile = path.join(dir, rawName);

  if (!fs.existsSync(localFile)) {
    const imgRes = await fetch(best.url, { headers: { 'User-Agent': UA } });
    if (imgRes.ok) fs.writeFileSync(localFile, Buffer.from(await imgRes.arrayBuffer()));
  }

  resolved.push({
    id: item.id,
    unit: item.unit,
    fileName: rawName,
    localImagePath: `illustrations/${item.unit}/${rawName}`,
    sourcePageUrl: best.pageUrl,
    originalImageUrl: best.url,
    width: best.width,
    height: best.height,
    mime: best.mime,
    author: best.author || 'See source page',
    license: best.license,
    licenseUrl: best.licenseUrl,
    attribution: best.attribution,
    description: best.description,
  });

  console.log('V11 DOWNLOADED:', item.id, '->', rawName, `(${best.width}x${best.height}, ${best.license})`);
  await new Promise((r) => setTimeout(r, 200));
}

fs.writeFileSync('scripts/cache/wikimedia_v11_resolved.json', JSON.stringify(resolved, null, 2));
console.log('Saved scripts/cache/wikimedia_v11_resolved.json with', resolved.length, 'entries.');
