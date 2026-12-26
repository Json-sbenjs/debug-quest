import {open,page,sleep} from './lib.mjs';
const b=await open(); const shot=(p,n)=>p.screenshot({path:`/tmp/dq-test/zp-${n}.png`});
const start=async(l)=>{const p=await page(b);await p.evaluate(l=>{dq.game.lang=l;dq.game.save.name='Benj';dq.unlockAll()},l);return p};
const Q=async(l,id,name,frames)=>{const p=await start(l);await p.evaluate(id=>dq.battle(id),id);await p.waitForSelector('.battle');await sleep(1800);if(frames)await shot(p,name+'-a');
 for(let i=0;i<60&&!await p.$('.qfoot');i++){await p.keyboard.press('Enter');await sleep(250)}await sleep(500);await shot(p,name);if(p.errs.length)console.log(name,p.errs)};
const M=async z=>{const p=await start('cpp');await p.evaluate(()=>dq.map());await sleep(900);const i=await p.evaluate(z=>dq.director.current.nodes.findIndex(n=>n.zone===z-1&&n.boss),z);const q=await page(b);await q.evaluate((i)=>{dq.game.lang='cpp';dq.unlockAll();dq.game.progress().pos=i-1;dq.map()},i);await sleep(3000);await shot(q,z+'-carte');if(q.errs.length)console.log(z,q.errs)};
const Z=process.argv.slice(2).map(Number),J=[];for(const z of Z){for(const n of [1,2,3,4])J.push(()=>Q('cpp',z+'-'+n,z+'-'+n));J.push(()=>Q('cpp',z+'-B',z+'-B',1),()=>M(z))}
let k=0;await Promise.all(Array.from({length:5},async()=>{while(k<J.length){try{await J[k++]()}catch(e){console.log(e.message)}}}));await b.close();
