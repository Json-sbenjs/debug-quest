// Outils communs : ouvre le jeu dans Chrome sans fenêtre. Captures dans sorties/.
import puppeteer from 'puppeteer-core';
import fs from 'fs';
process.chdir(import.meta.dirname);
fs.mkdirSync('sorties',{recursive:true});
export const GAME=process.env.GAME??new URL('../../dist-single/index.html',import.meta.url).href;
export const sleep=(t)=>new Promise(r=>setTimeout(r,t));
export async function open(){ const b=await puppeteer.launch({executablePath:process.env.CHROME??'/usr/bin/google-chrome',headless:'new',args:['--mute-audio','--allow-file-access-from-files']}); return b; }
export async function page(b){ const c=await b.createBrowserContext(); const p=await c.newPage(); await p.setViewport({width:1280,height:720}); p.errs=[]; p.on('pageerror',e=>p.errs.push('PAGE '+e.message)); p.on('console',m=>{if(m.type()==='error')p.errs.push('CONSOLE '+m.text())}); await p.goto(GAME); await p.waitForFunction('window.dq && dq.director.scene || document.querySelector(".title-wrap")',{timeout:20000}); await sleep(1200); return p; }
export const setup=(p,lang,o={})=>p.evaluate((lang,o)=>{ dq.game.lang=lang; dq.game.save.name='Benj'; const pr=dq.game.progress(); for(const l of o.cleared??[]) pr.cleared[l]=3; for(const z of [1,2,3,4,5,6,7,8]) pr.lessons.push(...(o.noLesson?['z'+z]:[])); },lang,o);
/** Entre dans une cartouche par le vrai chemin : titre, CONTINUER, choix de la cartouche, carte. `prep(L, arg)` prépare la sauvegarde. */
export async function entrer(b,L,prep,arg){ const p=await page(b); const K=k=>p.keyboard.press(k);
 await p.evaluate((L)=>{dq.game.lang=L;dq.game.save.name='Benj';dq.unlockAll();const g=dq.game.progress();for(let i=0;i<9;i++)g.lessons.push('zone:'+i);g.pos=0},L); if(prep)await p.evaluate(prep,L,arg); await p.evaluate(()=>dq.game.persist());
 await p.reload(); await p.waitForSelector('.title-wrap'); await sleep(1100); await K('Enter'); await sleep(600);
 for(let i=0;i<6&&!await p.evaluate(()=>/CONTINUER/.test(document.querySelector('.title-menu .opt.sel')?.textContent??''));i++){await K('ArrowDown');await sleep(150)} await K('Enter'); await p.waitForSelector('.cart'); await sleep(800);
 const M={cpp:'C++',c:' C ',rs:'RUST',py:'PYTHON',js:'JAVASCRIPT'}; const rang=['cpp','c','rs','py','js'].indexOf(L);
 for(let i=0;i<8;i++){const s=await p.evaluate(()=>[...document.querySelectorAll('.cart')].findIndex(e=>e.classList.contains('sel')));if(s===rang)break;await K(s<rang?'ArrowRight':'ArrowLeft');await sleep(350)} await K('Enter'); await p.waitForSelector('.map-info',{timeout:9000}); await sleep(900);
 if(await p.evaluate(()=>dq.game.lang)!==L)throw new Error('mauvaise cartouche : '+L); return p; }
