// Chaque boss après sa réplique, pendant la première question.
import {open,page,sleep} from './lib.mjs'; const b=await open(); const T=[];for(const L of ['cpp','c','rs','py','js'])for(let z=1;z<9;z++)T.push([L,z]); let k=0;
await Promise.all([0,1,2,3,4,5,6,7].map(async()=>{const p=await page(b);while(k<T.length){const [L,z]=T[k++];await p.evaluate((L,z)=>{dq.game.lang=L;dq.game.save.name='Benj';dq.unlockAll();dq.battle(z+'-B')},L,z);await sleep(1800);
 for(let i=0;i<14&&!(await p.evaluate(()=>!!document.querySelector('.q-host .qchoices, .q-host .rep, .q-host input, .q-host .win')&&!document.querySelector('.dialog')));i++){await p.keyboard.press('Enter');await sleep(250)}
 await sleep(500);await p.screenshot({path:`sorties/boss-${L}-${z}.png`})} if(p.errs.length)console.log(p.errs)}));await b.close();
