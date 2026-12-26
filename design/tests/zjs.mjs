// Cartouche JavaScript : captures de la zone demandée (combats, boss, carte neuve et carte avancée).  node zjs.mjs 1
import {open,page,sleep} from './lib.mjs';
const b=await open(); const shot=(p,n)=>p.screenshot({path:`/tmp/dq-test/zjs-${n}.png`});
const start=async(all=true)=>{const p=await page(b);await p.evaluate(all=>{dq.game.lang='js';dq.game.save.name='Benj';if(all)dq.unlockAll()},all);return p};
const Q=async(id)=>{const p=await start();await p.evaluate(id=>dq.battle(id),id);await p.waitForSelector('.battle');await sleep(1800);await shot(p,id+'-a');
 for(let i=0;i<60&&!await p.$('.qfoot');i++){await p.keyboard.press('Enter');await sleep(250)}await sleep(500);await shot(p,id);console.log(id,p.errs.length?p.errs:'ok')};
const M=async(n,all,pos)=>{const p=await start(all);await p.evaluate((pos)=>{const g=dq.game.progress();g.pos=pos;for(let z=0;z<8;z++)g.lessons.push('zone:'+z)},pos);await p.evaluate(()=>dq.map());await sleep(1500);await shot(p,'carte-'+n);console.log('carte',n,p.errs.length?p.errs:'ok')};
const J=[];for(const z of process.argv.slice(2).map(Number)){for(const n of [1,2,3,4,'B'])J.push(()=>Q(z+'-'+n))}
J.push(()=>M('neuve',false,0),()=>M('boss',true,5),()=>M('zone2',true,8),()=>M('bas',true,26),()=>M('fin',true,42));
// dialogue de Tic-Tac, leçon, boutique, voyage en nacelle
J.push(async()=>{const p=await start(false);await p.evaluate(()=>dq.map());await sleep(3600);await shot(p,'dialogue');console.log('dialogue',p.errs.length?p.errs:'ok')});
J.push(async()=>{const p=await start(true);await p.evaluate(()=>{const g=dq.game.progress();g.pos=5;for(let z=0;z<9;z++)g.lessons.push('zone:'+z)});await p.evaluate(()=>dq.map());await sleep(1200);await p.keyboard.press('ArrowRight');await sleep(120);await shot(p,'nacelle');console.log('nacelle',p.errs.length?p.errs:'ok')});
J.push(async()=>{const p=await start(true);await p.evaluate(()=>{const g=dq.game.progress();g.pos=3;for(let z=0;z<9;z++)g.lessons.push('zone:'+z)});await p.evaluate(()=>dq.map());await sleep(1200);await p.keyboard.press('Enter');await sleep(1500);await shot(p,'boutique');for(let i=0;i<4;i++){await p.keyboard.press('Enter');await sleep(500)}await shot(p,'boutique2');console.log('boutique',p.errs.length?p.errs:'ok')});
J.push(async()=>{const p=await start(false);await p.evaluate(()=>{const g=dq.game.progress();for(let z=0;z<9;z++)g.lessons.push('zone:'+z)});await p.evaluate(()=>dq.map());await sleep(1200);await p.keyboard.press('Enter');await sleep(500);await p.keyboard.press('Enter');await sleep(1500);await shot(p,'lecon');console.log('lecon',p.errs.length?p.errs:'ok')});
let k=0;await Promise.all(Array.from({length:4},async()=>{while(k<J.length){try{await J[k++]()}catch(e){console.log(e.message)}}}));await b.close();
