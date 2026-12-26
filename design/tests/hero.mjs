// chaque combat en duo, pendant l'élan, et chaque boss en large ; vérifie aussi que le héros ne monte pas
import {open,page,sleep} from './lib.mjs'; const b=await open(); const J=[]; for(const l of ['cpp','c'])for(let z=1;z<=8;z++)for(const n of ['1','B'])J.push([l,z,n]);
let k=0; await Promise.all(Array.from({length:6},async()=>{while(k<J.length){const [l,z,n]=J[k++]; const p=await page(b); await p.evaluate(([l,z,n])=>{dq.game.lang=l;dq.unlockAll();dq.battle(z+'-'+n)},[l,z,n]); await p.waitForSelector('.battle'); await sleep(1500);
 for(let i=0;i<60&&!await p.$('.qfoot');i++){await p.keyboard.press('Enter');await sleep(250)}
 await sleep(500); const wide=await p.evaluate(()=>document.querySelector('.battle').dataset.mode);
 await p.screenshot({path:`/tmp/dq-test/he-${l}-${z}-${n}-w.png`});
 await p.evaluate(()=>{document.querySelector('.battle').dataset.mode='duo';document.querySelector('.mon-area').style.height='';document.querySelector('.mon-area').style.setProperty('--mon-scale','1');for(const s of ['.q-host','.code-host'])document.querySelector(s).style.opacity=0});
 await sleep(200); const y=()=>p.evaluate(()=>{const r=document.querySelector('.figurants canvas:not(.sol)').getBoundingClientRect();return [r.x,r.bottom].map(Math.round)}); const a=await y(); await p.evaluate(()=>document.querySelector('.figurants').classList.add('go')); await sleep(200); const c=await y();
 await p.screenshot({path:`/tmp/dq-test/he-${l}-${z}-${n}-d.png`,clip:{x:0,y:80,width:680,height:640}}); console.log(l,z,n,wide,a,c,a[1]===c[1]?'':'MONTE',p.errs.join()); await p.close()}})); await b.close();
