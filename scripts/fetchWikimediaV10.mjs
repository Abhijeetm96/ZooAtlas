import fs from 'fs';
import path from 'path';

const UA = 'ZooAtlas/1.0 (https://abhijeetm96.github.io/ZooAtlas/; educational BSc Zoology project)';

const DIRECT_FILES = [
  // Unit 5
  { id: 'diag-ruminant-mammal-stomachs', unit: 'unit-05', title: 'File:Mammalian Stomachs remake.png' },
  { id: 'diag-liver-gallbladder', unit: 'unit-05', title: 'File:Diagram showing the position of the liver and the gallbladder CRUK 351.svg' },
  { id: 'diag-intestinal-villi', unit: 'unit-05', title: 'File:Histology of the Small Intestine ku.png' },
  // Unit 6
  { id: 'diag-mammalian-alveoli', unit: 'unit-06', title: 'File:An alveolus, is an anatomical structure that has the form of a hollow cavity. Mainly found in the lung, the pulmonary alveoli are spherical outcroppings of the respiratory bronchioles and are the.png' },
  // Unit 7
  { id: 'diag-foramen-panizza', unit: 'unit-07', title: 'File:Foramen of Panizza-gl.svg' },
  { id: 'diag-embryo-pronephros-metanephros', unit: 'unit-07', title: 'File:Excrementary organs of the embryo, showing genital gland, pronephros, mesonephros, metanephros, aorta, and allantois.jpg' },
  // Unit 3 (High-res Axolotl replacement + Bird migration flyways)
  { id: 'diag-axolotl', unit: 'unit-03', title: "File:Axolot's gills (Ambystoma mexicanum).jpg" },
  { id: 'diag-bird-migration-flyways', unit: 'unit-03', title: 'File:Main international flyways - bird migration-fr.svg' },
  // Unit 4 (Comparative vertebrate skeleton)
  { id: 'diag-comparative-skeleton-1936', unit: 'unit-04', title: 'File:Comparative anatomy (1936) (20049290133).jpg' },
];

const EXTRA_QUERIES = [
  { id: 'diag-gill-countercurrent', unit: 'unit-06', q: 'Countercurrent exchange' },
  { id: 'diag-hepatic-portal-vein', unit: 'unit-07', q: 'Hepatic portal vein' },
  { id: 'diag-mammal-dentition', unit: 'unit-05', q: 'Animalia teeth dentition skull' },
  { id: 'diag-vertebrate-heart-comp', unit: 'unit-07', q: 'Amphibian heart reptilian heart' },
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

for (const item of DIRECT_FILES) {
  const params = new URLSearchParams({
    action: 'query',
    titles: item.title,
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    format: 'json',
    origin: '*',
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { 'User-Agent': UA } });
  const data = await res.json();
  const page = Object.values(data.query?.pages || {})[0];
  const ii = page?.imageinfo?.[0];
  if (!ii) {
    console.warn('MISSING:', item.title);
    continue;
  }
  const ext = ii.extmetadata || {};
  const rawName = item.title.replace(/^File:/, '').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  const extMatch = item.title.match(/\.[a-zA-Z0-9]+$/);
  const fileName = rawName.endsWith(extMatch?.[0] || '') ? rawName : rawName + (extMatch?.[0] || '.png');
  const dir = path.join('public', 'illustrations', item.unit);
  fs.mkdirSync(dir, { recursive: true });
  const localFile = path.join(dir, fileName);

  if (!fs.existsSync(localFile)) {
    const imgRes = await fetch(ii.url, { headers: { 'User-Agent': UA } });
    if (imgRes.ok) {
      fs.writeFileSync(localFile, Buffer.from(await imgRes.arrayBuffer()));
    }
  }

  resolved.push({
    id: item.id,
    unit: item.unit,
    fileName,
    localImagePath: `illustrations/${item.unit}/${fileName}`,
    sourcePageUrl: ii.descriptionurl,
    originalImageUrl: ii.url,
    width: ii.width,
    height: ii.height,
    mime: ii.mime,
    author: stripHtml(ext.Artist?.value),
    license: stripHtml(ext.LicenseShortName?.value),
    licenseUrl: ext.LicenseUrl?.value || '',
    attribution: stripHtml(ext.Attribution?.value) || stripHtml(ext.Credit?.value) || stripHtml(ext.Artist?.value),
    description: stripHtml(ext.ImageDescription?.value),
  });
  console.log('DOWNLOADED:', item.id, '->', fileName, `(${ii.width}x${ii.height}, ${stripHtml(ext.LicenseShortName?.value)})`);
  await new Promise((r) => setTimeout(r, 200));
}

for (const eq of EXTRA_QUERIES) {
  const sUrl = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: eq.q,
    srnamespace: '6',
    srlimit: '3',
    format: 'json',
    origin: '*',
  })}`;
  const sRes = await fetch(sUrl, { headers: { 'User-Agent': UA } });
  const sData = await sRes.json();
  const title = sData.query?.search?.[0]?.title;
  if (!title) continue;
  const iUrl = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({
    action: 'query',
    titles: title,
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    format: 'json',
    origin: '*',
  })}`;
  const iRes = await fetch(iUrl, { headers: { 'User-Agent': UA } });
  const iData = await iRes.json();
  const page = Object.values(iData.query?.pages || {})[0];
  const ii = page?.imageinfo?.[0];
  if (!ii) continue;
  const ext = ii.extmetadata || {};
  const lic = stripHtml(ext.LicenseShortName?.value);
  if (!/CC|Public domain|CC0/i.test(lic)) continue;
  const rawName = title.replace(/^File:/, '').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  const dir = path.join('public', 'illustrations', eq.unit);
  fs.mkdirSync(dir, { recursive: true });
  const localFile = path.join(dir, rawName);
  if (!fs.existsSync(localFile)) {
    const imgRes = await fetch(ii.url, { headers: { 'User-Agent': UA } });
    if (imgRes.ok) fs.writeFileSync(localFile, Buffer.from(await imgRes.arrayBuffer()));
  }
  resolved.push({
    id: eq.id,
    unit: eq.unit,
    fileName: rawName,
    localImagePath: `illustrations/${eq.unit}/${rawName}`,
    sourcePageUrl: ii.descriptionurl,
    originalImageUrl: ii.url,
    width: ii.width,
    height: ii.height,
    mime: ii.mime,
    author: stripHtml(ext.Artist?.value),
    license: lic,
    licenseUrl: ext.LicenseUrl?.value || '',
    attribution: stripHtml(ext.Attribution?.value) || stripHtml(ext.Credit?.value) || stripHtml(ext.Artist?.value),
    description: stripHtml(ext.ImageDescription?.value),
  });
  console.log('EXTRA DOWNLOADED:', eq.id, '->', rawName, `(${ii.width}x${ii.height}, ${lic})`);
  await new Promise((r) => setTimeout(r, 200));
}

fs.writeFileSync('scripts/cache/wikimedia_v10_resolved.json', JSON.stringify(resolved, null, 2));
console.log('Saved scripts/cache/wikimedia_v10_resolved.json with', resolved.length, 'entries.');
