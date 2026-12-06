import fs from 'fs';
import path from 'path';

const FILES = [
  // Unit 1
  { unit: 'unit-01', title: 'File:Chordate_features.png' },
  { unit: 'unit-01', title: 'File:Acorn_worm_anatomy.jpg' },
  { unit: 'unit-01', title: 'File:Balanoglossus_2.png' },
  { unit: 'unit-01', title: 'File:Tornaria_late_stage_in_the_development_embryo.jpg' },
  { unit: 'unit-01', title: 'File:NIE_1905_Ascidians_and_balanoglossus.png' },
  // Unit 2
  { unit: 'unit-02', title: 'File:Branchiostoma_anatomy.jpg', fetchWikitext: true },
  { unit: 'unit-02', title: 'File:Amphioxus_whole_L.jpg' },
  { unit: 'unit-02', title: 'File:1911_Britannica_-_Transverse_sections_of_Amphioxus.png' },
  { unit: 'unit-02', title: 'File:Amphioxus_pharyngeal.jpg' },
  { unit: 'unit-02', title: 'File:Amphioxus_bottom_pharyngeal_zoom_CS_L.jpg' },
  { unit: 'unit-02', title: 'File:Amphioxus_pharyngeal_top_CS.jpg' },
  { unit: 'unit-02', title: 'File:1911_Britannica_-_Amphioxus_lauceolatus.png' },
  // Unit 3
  { unit: 'unit-03', title: 'File:Axolotl.jpg' },
  { unit: 'unit-03', title: 'File:Desarrollo_de_huevo_de_axolote_Ambystoma_Mexicanum.jpg' },
  { unit: 'unit-03', title: 'File:Snake_fang_types.jpg' },
  // Unit 4
  { unit: 'unit-04', title: 'File:Fishscales.png' },
  { unit: 'unit-04', title: 'File:NIE_1905_Fish_-_scales.jpg' },
  { unit: 'unit-04', title: 'File:Autodiastyly_diagram.png' },
  // Unit 8
  { unit: 'unit-08', title: 'File:Vertebrate-brain-regions.png' },
  { unit: 'unit-08', title: 'File:Fundamental_morphological_units_in_the_vertebrate_brain.jpg' },
  { unit: 'unit-08', title: 'File:Encephalon.png' },
];

const UA = 'ZooAtlas/1.0 (https://abhijeetm96.github.io/ZooAtlas/; educational BSc Zoology project)';

function stripHtml(html) {
  return (html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

const results = [];

for (const item of FILES) {
  const params = new URLSearchParams({
    action: 'query',
    titles: item.title,
    prop: item.fetchWikitext ? 'imageinfo|revisions' : 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    ...(item.fetchWikitext ? { rvprop: 'content', rvslots: 'main' } : {}),
    format: 'json',
    origin: '*',
  });

  const apiUrl = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
  const res = await fetch(apiUrl, { headers: { 'User-Agent': UA } });
  const data = await res.json();
  const pages = Object.values(data.query?.pages || {});
  const page = pages[0];
  const ii = page?.imageinfo?.[0];

  if (!ii) {
    console.warn('NOT FOUND:', item.title);
    results.push({ ...item, error: 'Not found on Commons' });
    continue;
  }

  const ext = ii.extmetadata || {};
  const fileName = item.title.replace(/^File:/, '');
  const dir = path.join('public', 'illustrations', item.unit);
  fs.mkdirSync(dir, { recursive: true });
  const localFile = path.join(dir, fileName);

  let downloaded = false;
  if (!fs.existsSync(localFile)) {
    try {
      const imgRes = await fetch(ii.url, { headers: { 'User-Agent': UA } });
      if (imgRes.ok) {
        const buf = Buffer.from(await imgRes.arrayBuffer());
        fs.writeFileSync(localFile, buf);
        downloaded = true;
      } else {
        console.warn('Download failed', imgRes.status, item.title);
      }
    } catch (e) {
      console.warn('Download error', e.message, item.title);
    }
  } else {
    downloaded = true;
  }

  const wikitext = page?.revisions?.[0]?.slots?.main?.['*'] || null;

  results.push({
    unit: item.unit,
    title: item.title,
    fileName,
    localImagePath: `illustrations/${item.unit}/${fileName}`,
    downloaded,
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
    wikitext,
  });

  console.log(`OK: ${fileName} (${ii.width}x${ii.height}, ${stripHtml(ext.LicenseShortName?.value)})`);
  await new Promise((r) => setTimeout(r, 250));
}

fs.mkdirSync('scripts/cache', { recursive: true });
fs.writeFileSync('scripts/cache/wikimedia_metadata.json', JSON.stringify(results, null, 2));
console.log('Saved scripts/cache/wikimedia_metadata.json with', results.length, 'entries');
