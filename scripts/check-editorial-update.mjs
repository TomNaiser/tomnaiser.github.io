import fs from 'node:fs';
import assert from 'node:assert/strict';
import { groups, themes, regions, panoramas } from '../src/data/catalog.mjs';

const root=process.argv[2] || 'dist';
const read=path=>fs.readFileSync(`${root}/${path}/index.html`,'utf8');
const plain=html=>html.replace(/<!--[\s\S]*?-->/g,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
for(const lang of ['de','en']) {
  const project=lang==='de'?'projekte':'projects';
  const photo=lang==='de'?'fotografie':'photography';
  const gallery=lang==='de'?'panoramen':'panoramas';
  const workflowHtml=read(`${lang}/${project}/workflow`);
  const workflow=plain(workflowHtml);
  const archiveSlug=lang==='de'?'archiv':'archive';
  const archive=plain(read(`${lang}/${project}/workflow/${archiveSlug}`));
  assert.ok(workflowHtml.includes(`href="${archiveSlug}/"`), 'Missing workflow archive link');
  const steps=[...workflowHtml.matchAll(/<h2 id="(0\d)--/g)].map(match=>match[1]);
  assert.deepEqual(steps, ['01','02','03','04','05','06','07']);
  for (const fact of ['1/600','Lumix FZ28','PhotoLab 7','PTGui 12.13','GTX 980','Z390','EFCS']) {
    assert.ok(archive.includes(fact) && !workflow.includes(fact), `Historical detail belongs in archive: ${fact}/${lang}`);
  }
  // Tile size is both a historical upload comparison and a verified setting of the current example.
  assert.ok(archive.includes('2048') && archive.includes('512'));
  const stepText = number => plain(workflowHtml.split(`<h2 id="0${number}--`)[1].split('<h2 id="')[0]);
  const settings = {
    2: lang==='de' ? ['Weißabgleich','ISO-Automatik','Histogramm'] : ['white balance','Auto ISO','histogram'],
    3: lang==='de' ? ['Horizont','Überbelichtung','Wolken','Schatten'] : ['horizon','overexposure','shadows'],
    4: ['ClearView Plus', 'PhotoLab 9', 'PTGui Pro', lang==='de'?'In PhotoLab ausschalten':'Switch it off in PhotoLab'],
    5: ['Keep current','Image Parameters','Exposure Offset','LooseTileAlignment.py'],
    7: ['MAKE PANO (MULTIRES)','multires=true','tilesize=2048','multires.config','512','PackBits','Flattened',lang==='de'?'336.384':'336,384'],
  };
  for (const [step,terms] of Object.entries(settings)) {
    const body=stepText(step);
    for (const term of terms) assert.ok(body.includes(term), `Missing ${term} in workflow step ${step}/${lang}`);
  }
  const software=read(`${lang}/${project}/software`);
  assert.ok(software.includes('windows-grid-27-5-4-fit-en.png') && !software.includes('hardware/15.webp'), 'Use the documented Windows build');
  for (const term of ['Align to Grid', 'Papywizard', 'ClearView Plus', 'krpano Tools', lang==='de'?'373.248':'373,248']) {
    assert.ok(workflow.includes(term), `Missing workflow reference: ${term}/${lang}`);
  }
  assert.match(workflow,/ClearView Plus.{0,30}25\s?%/);
  assert.match(workflow,/orthogonal/i);
  const system=read(`${lang}/${project}/${lang==='de'?'panoramasystem':'panorama-system'}`);
  for (const id of ['C9Zhq59srMo','dKAdZi2JLL8']) assert.ok(system.includes('youtube.com/shorts/'+id));
  assert.ok(!system.includes('<iframe'), 'Do not load video players before activation');
  for(const fact of ['PhotoLab 9','DeepPRIME','1/1000','13900','Z790-Creator','64 GB','RTX 3090','BigTIFF','PackBits','KRO']) assert.ok(workflow.includes(fact),`Missing workflow detail: ${fact}/${lang}`);
  assert.ok(!/private details|private Bild|private Details|unkenntlich/i.test(workflow),'Removed topic must not remain in visitor copy');
  assert.ok(!/Historisches Beispiel|Historische(s|r)? Beispiel|historical 2023 example|Notizen von 2023/i.test(workflow),'Use visitor-facing capture examples');
  const electronicsHtml=read(`${lang}/${project}/${lang==='de'?'elektronik':'electronics'}`);
  const electronics=plain(electronicsHtml);
  const boardStatus=lang==='de'
    ? ['V4 erfolgreich getestet','V5 wurde übersprungen','Praxistest der V6-Platine steht noch aus']
    : ['successfully tested on a modified PanoBoard V4','V5 was skipped','V6 board itself has not yet been tested'];
  for(const fact of ['KiCad','PanoBoard V6','ATmega328P','BlueSMiRF Gold',...boardStatus])
    assert.ok(electronics.includes(fact),`Missing PanoBoard detail: ${fact}/${lang}`);
  assert.doesNotMatch(electronicsHtml,/PanoBoard5KiCad|PanoBoard V5|Bluetooth Low Energy/);
  for(const view of ['schematic','front','back']) {
    const asset=`panoboard-v6-${view}`;
    assert.ok(electronicsHtml.includes(`${asset}.webp`) && electronicsHtml.includes(`${asset}.svg`),`Missing V6 view: ${view}/${lang}`);
  }
  assert.ok(read(`${lang}/${project}/3d-printing`).includes('Prusa i3 MK3'));
  const astronomy=read(`${lang}/${photo}/${lang==='de'?'astronomie':'astronomy'}`);
  assert.ok(astronomy.includes('https://www.youtube.com/watch?v=T7u88pwCMZ4'),'The user-specified ISS video must be linked');
  const overview=read(`${lang}/${photo}`);
  assert.ok(!overview.includes('sites.google.com'),'Photography navigation must stay local');
  for(const [route,folder,count] of [[lang==='de'?'landschaft-reisen':'landscapes-travel','landscapes',9],[lang==='de'?'drohnenfotografie':'aerial-photography','aerial',5]]) {
    const html=read(`${lang}/${photo}/${route}`);
    assert.ok(!html.includes('sites.google.com'),'Imported photo collections must not send visitors back to Google Sites');
    assert.equal((html.match(new RegExp(`<img[^>]+src="[^"]*/images/articles/${folder}/`,'g'))||[]).length,count,`All ${folder} images must be present`);
    assert.ok(html.includes('class="project-navigation photo-navigation"'),'Photo collections need cross-navigation');
  }
  const galleryHtml=read(`${lang}/${gallery}`);
  assert.ok(galleryHtml.indexOf('id="orte"')<galleryHtml.indexOf('class="gigapan-callout"'),'Gigapan callout must follow the primary gallery');
  assert.ok(galleryHtml.indexOf(`label="${lang==='de'?'Panorama-Galerie':'Panorama gallery'}"`)<galleryHtml.indexOf('label="Gigapan"'),'Viewpoint selection must list AWS first');
  for(const [kind,collections] of [['themen',themes],['orte',regions]]) for(const collection of collections) {
    const relevant=groups.filter(g=>kind==='themen'?g.themes.includes(collection.id):g.region===collection.id);
    let seenGigapan=false;
    for(let page=1;page<=Math.ceil(relevant.length/9);page++) {
      const part=kind==='themen' ? `${lang==='de'?'themen':'themes'}/${collection.slug[lang]}` : `${lang==='de'?'orte':'places'}/${collection.id}`;
      const html=read(`${lang}/${gallery}/${part}${page>1?`/${lang==='de'?'seite':'page'}/${page}`:''}`);
      for(const card of html.split('<article class="group-card">').slice(1)) {
        const markup=card.slice(0,card.indexOf('</article>'));
        const external=markup.includes('href="https://gigapan.com');
        if(external) seenGigapan=true;
        else assert.ok(!seenGigapan,`AWS entry follows Gigapan in ${collection.id}/${lang}`);
      }
    }
  }
  for(const theme of ['dark','light']) {
    const svg=fs.readFileSync(`${root}/images/diagrams/workflow-${lang}-${theme}.svg`,'utf8');
    assert.ok(!/private|privat|unkenntlich/i.test(svg),'Removed diagram node must not remain in SVG output');
    assert.ok(plain(svg).includes('PhotoLab 9'),'Workflow diagram must reflect current software');
    const history=plain(fs.readFileSync(`${root}/images/diagrams/history-${lang}-${theme}.svg`,'utf8'));
    assert.match(history,/PanoBoard V6/);
    assert.doesNotMatch(history,/PanoBoard V5/);
  }
}
assert.equal(panoramas.length,50,'Existing gallery entries must be retained');
console.log('Editorial update passed: AWS before Gigapan, current workflow/equipment, PanoBoard V6 and V4 test status, local photo collections and the correct ISS video.');
