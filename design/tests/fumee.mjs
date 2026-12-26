// Contrôle rapide : dans chaque cartouche, un combat, un boss et la carte s'affichent sans erreur.
import {open,page,sleep} from './lib.mjs';
const b=await open();
await Promise.all(['cpp','c','rs','py'].map(async L=>{const p=await page(b);await p.evaluate(L=>{dq.game.lang=L;dq.game.save.name='Benj';dq.unlockAll();const g=dq.game.progress();for(let z=0;z<9;z++)g.lessons.push('zone:'+z);dq.map()},L);await sleep(1500);await p.screenshot({path:`/tmp/dq-test/f-${L}-carte.png`});
 await p.evaluate(()=>dq.battle('1-B'));await p.waitForSelector('.battle');await sleep(2500);await p.screenshot({path:`/tmp/dq-test/f-${L}-boss.png`});console.log(L,p.errs.length?p.errs:'ok')}));await b.close();
