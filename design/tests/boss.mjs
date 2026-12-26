import {open,page,sleep} from './lib.mjs'; const b=await open(); const J=[]; for(const l of ['cpp','c'])for(let z=1;z<=8;z++)J.push([l,z]);
let k=0; await Promise.all(Array.from({length:5},async()=>{while(k<J.length){const [l,z]=J[k++]; const p=await page(b); await p.evaluate(([l,z])=>{dq.game.lang=l;dq.unlockAll();dq.battle(z+'-B')},[l,z]); await p.waitForSelector('.battle'); await sleep(1800);
 for(let i=0;i<60&&!await p.$('.qfoot');i++){await p.keyboard.press('Enter');await sleep(250)}
 await sleep(500); await p.addStyleTag({content:'.q-host,.code-host{opacity:.0!important}'});
 await p.screenshot({path:`/tmp/dq-test/bo-${l}-${z}.png`});
 console.log(l,z,JSON.stringify(await p.evaluate(()=>{const f=document.querySelector('.figurants'),m=document.querySelector('.mon');const r=e=>{if(!e)return null;const x=e.getBoundingClientRect();return [x.x,x.y,x.right,x.bottom].map(Math.round)};return {f:r(f),cls:f?.className,op:f&&getComputedStyle(f).display+getComputedStyle(f).opacity,m:r(m),mc:m?.className}})))
 await p.close()}})); await b.close();
