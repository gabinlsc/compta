// Génère l'image de partage (1200×630) dans src/assets/ : la boîte à outils ouverte et ses huit objets, avec le logo GLSC.fr. À relancer si le nom ou le slogan change.
//   node tools/build-brand.mjs   (puis node tools/build.mjs)
import { writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import CFG from './site.config.json' with { type: 'json' };
import { ROOT } from './lib/regles.mjs';
import { OUTILS } from '../src/content/outils.mjs';
import { objet, CHAT } from '../src/content/objets.mjs';

const A = join(ROOT, 'src/assets');
const logo = readFileSync(join(A, 'favicon.svg'), 'utf8').replace('<svg ', '<svg width="60" height="60" ');
const police = `data:font/woff2;base64,${readFileSync(join(A, 'fonts/onest-latin-variable.woff2')).toString('base64')}`;
const og = `<style>@font-face{font-family:O;font-weight:400 800;src:url(${police})}*{box-sizing:border-box}
body{margin:0;width:1200px;height:630px;background:#DCE5EF;color:#FFF;font-family:O;padding:92px 80px 0}
.c{position:relative;background:#B4452C;height:262px;padding:44px 52px;display:flex;gap:30px;align-items:center}.logo{position:absolute;left:0;bottom:calc(100% + 16px);height:60px}
.chat{position:absolute;right:70px;bottom:100%;width:86px;height:92px}.t{font:800 78px/1 O;letter-spacing:-.04em}.s{font:500 33px/1.3 O;margin-top:14px}
.casier{background:#8E3A27;height:276px;padding:16px;display:grid;grid-template-columns:repeat(8,1fr);gap:10px;align-content:stretch}.casier div{background:#EDF2F7;display:grid;place-items:center}.objet{width:104px;height:auto}.s{fill:#16213F}.k{fill:#8C9AB3}</style>
<div class="c"><div class="logo">${logo}</div><div><div class="t">${CFG.nom}</div><div class="s">${CFG.slogan}</div></div>${CHAT}</div><div class="casier">${OUTILS.map((o) => `<div>${objet(o.slug)}</div>`).join('')}</div>`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(og); await p.evaluate(() => document.fonts.ready);
writeFileSync(join(A, 'og.png'), await p.screenshot());
await browser.close();
console.log('og.png généré (logo, icône tactile et police : ceux de glsc.fr)');
