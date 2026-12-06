import fs from 'fs';

const UA = 'ZooAtlas/1.0 (https://abhijeetm96.github.io/ZooAtlas/; educational BSc Zoology project)';

const QUERIES = [
  // Unit V: Digestive
  { id: 'u5-ruminant', unit: 'unit-05', q: 'ruminant stomach anatomy diagram' },
  { id: 'u5-avian-gut', unit: 'unit-05', q: 'bird digestive system crop gizzard' },
  { id: 'u5-liver-pancreas', unit: 'unit-05', q: 'liver gallbladder pancreas duodenum diagram' },
  { id: 'u5-villi', unit: 'unit-05', q: 'intestinal villi anatomy diagram' },
  { id: 'u5-mammal-teeth', unit: 'unit-05', q: 'mammal teeth skull dentition carnassial' },

  // Unit VI: Respiratory
  { id: 'u6-gills-countercurrent', unit: 'unit-06', q: 'countercurrent exchange fish gills' },
  { id: 'u6-alveoli', unit: 'unit-06', q: 'alveoli gas exchange lung diagram' },
  { id: 'u6-labyrinth', unit: 'unit-06', q: 'labyrinth organ Anabas fish' },
  { id: 'u6-swim-bladder', unit: 'unit-06', q: 'swim bladder physostomous physoclistous' },

  // Unit VII: Circulatory & Urinogenital
  { id: 'u7-hearts', unit: 'unit-07', q: 'vertebrate heart evolution fish amphibian reptile mammal' },
  { id: 'u7-aortic-arches', unit: 'unit-07', q: 'aortic arches vertebrate evolution diagram' },
  { id: 'u7-hepatic-portal', unit: 'unit-07', q: 'hepatic portal system diagram' },
  { id: 'u7-kidney-pronephros', unit: 'unit-07', q: 'pronephros mesonephros metanephros' },
  { id: 'u7-uterus-types', unit: 'unit-07', q: 'duplex bipartite bicornuate simplex uterus' },

  // Replacements & Extras (Units I, III, IV, VIII)
  { id: 'u1-chordate-svg', unit: 'unit-01', q: 'Chordate features diagram svg' },
  { id: 'u3-axolotl-hires', unit: 'unit-03', q: 'Ambystoma mexicanum axolotl gills' },
  { id: 'u3-bird-migration', unit: 'unit-03', q: 'bird migration flyway map' },
  { id: 'u4-skeleton', unit: 'unit-04', q: 'comparative vertebrate skeleton anatomy' },
  { id: 'u8-brains-comp', unit: 'unit-08', q: 'comparative vertebrate brain fish amphibian reptile bird mammal' },
];

function stripHtml(html) {
  return (html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

const out = {};

for (const item of QUERIES) {
  const searchUrl = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: `${item.q} filetype:bitmap|drawing`,
    srnamespace: '6',
    srlimit: '5',
    format: 'json',
    origin: '*',
  })}`;

  const sRes = await fetch(searchUrl, { headers: { 'User-Agent': UA } });
  const sData = await sRes.json();
  const titles = (sData.query?.search || []).map((r) => r.title);
  if (titles.length === 0) {
    out[item.id] = [];
    continue;
  }

  const infoUrl = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({
    action: 'query',
    titles: titles.join('|'),
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    format: 'json',
    origin: '*',
  })}`;

  const iRes = await fetch(infoUrl, { headers: { 'User-Agent': UA } });
  const iData = await iRes.json();
  const pages = Object.values(iData.query?.pages || {});

  const candidates = pages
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
        description: stripHtml(ext.ImageDescription?.value).slice(0, 180),
      };
    })
    .filter((c) => c && (c.width >= 700 || c.mime === 'image/svg+xml') && /CC|Public domain|CC0/i.test(c.license));

  out[item.id] = candidates;
  console.log(item.id, '->', candidates.length, 'candidates | top:', candidates[0]?.title || 'NONE', candidates[0] ? `(${candidates[0].width}x${candidates[0].height}, ${candidates[0].license})` : '');
  await new Promise((r) => setTimeout(r, 200));
}

fs.mkdirSync('scripts/cache', { recursive: true });
fs.writeFileSync('scripts/cache/wikimedia_search_v10.json', JSON.stringify(out, null, 2));
console.log('Saved scripts/cache/wikimedia_search_v10.json');
