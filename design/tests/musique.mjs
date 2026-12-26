// Musiques d'une cartouche : chaque fichier demandé se charge et tourne ; le synthé aussi.  node musique.mjs rs
import {open,page,sleep} from './lib.mjs';
const L=process.argv[2]??'rs'; const b=await open(); const p=await page(b); await p.mouse.click(5,5); await p.keyboard.press('Enter'); await sleep(500);
console.log(await p.evaluate(()=>Object.keys(dq).join(' ')));
const essai=async(id)=>{const q=await page(b);await q.mouse.click(5,5);await q.keyboard.press('Shift');await q.evaluate(l=>{dq.game.lang=l;dq.game.save.name='Benj';dq.unlockAll()},L);await q.evaluate(id=>dq.battle(id),id);await q.waitForSelector('.battle');await sleep(4000);
 const r=await q.evaluate(()=>{const a=dq.audio;return a?{voulu:a.current,fichier:a.fileKey,duree:a.fileNode?.src.buffer.duration,boucle:a.fileNode?.src.loop,etat:a.ctx?.state}:'dq.audio absent'});console.log(id,JSON.stringify(r),q.errs.length?q.errs:'ok');await q.close()};
await Promise.all((process.argv[3]??'1-1,2-1,7-1,3-B,8-B').split(',').map(essai)); await b.close();
