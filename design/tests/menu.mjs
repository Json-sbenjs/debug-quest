// Menu des cartouches : capture, et vérifie que tout tient dans l'écran.  node menu.mjs [nom]
import {open,page,sleep} from './lib.mjs';
const b=await open(); const p=await page(b); const K=k=>p.keyboard.press(k); const nom=process.argv[2]??'menu';
await p.evaluate(()=>{dq.game.save.name='Benj';dq.game.persist()});await p.reload();await p.waitForSelector('.title-wrap');await sleep(1200);await K('Enter');await sleep(600);
const m=await p.$$eval('.title-menu .opt',o=>o.map(x=>x.textContent)); const c=m.findIndex(x=>/CONTINUER/.test(x)); for(let k=await p.evaluate(()=>[...document.querySelectorAll('.title-menu .opt')].findIndex(x=>x.classList.contains('sel')));k<c;k++){await K('ArrowDown');await sleep(150)}
await K('Enter');await p.waitForSelector('.cart');await sleep(900);
for(let k=0;k<5;k++){ const r=await p.evaluate(()=>{const e=document.querySelector('.cart-row').parentElement.getBoundingClientRect(),q=e.width/1280,i=document.querySelector('.cart-info').getBoundingClientRect();return [...document.querySelectorAll('.cart canvas,.cart-name')].map(x=>x.getBoundingClientRect()).filter(a=>a.left<e.left+8*q||a.right>e.right-8*q||(a.bottom>i.top&&!0)).length}); console.log('choix',k+1,'éléments qui dépassent :',r); if(k===0||k===4)await p.screenshot({path:`/tmp/dq-test/${nom}-${k+1}.png`}); await K('ArrowRight');await sleep(400)}
console.log(p.errs);await b.close();
