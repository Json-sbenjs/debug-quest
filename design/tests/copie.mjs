import {open,page,sleep} from './lib.mjs';
const b=await open();
await Promise.all(process.argv.slice(2).map(a=>a.split(':')).map(async([id,m])=>{const p=await page(b);await p.evaluate(()=>{dq.game.lang='rs';dq.game.save.name='Benj';dq.unlockAll();dq.map()});await sleep(900);
 await p.evaluate((id,m)=>{const l=dq.director.current.nodes.find(n=>n.level?.id===id).level;if(m)l.monsters=[m];dq.battle(id)},id,m);await p.waitForSelector('.battle');await sleep(1500);for(let i=0;i<60&&!await p.$('.qfoot');i++){await p.keyboard.press('Enter');await sleep(200)}await sleep(600);await p.screenshot({path:`/tmp/dq-test/k-${m??'boss'}.png`});if(p.errs.length)console.log(id,p.errs)}));await b.close();
