// recherche une question en disposition « duo » pour voir chaque boss en grand
import {open,page,sleep} from './lib.mjs';
const b=await open(); await Promise.all(process.argv.slice(2).map(async z=>{for(let e=0;e<14;e++){const p=await page(b);await p.evaluate(()=>{dq.game.lang='rs';dq.game.save.name='Benj';dq.unlockAll()});await p.evaluate(id=>dq.battle(id),z+'-B');await p.waitForSelector('.battle');await sleep(1200);for(let i=0;i<60&&!await p.$('.qfoot');i++){await p.keyboard.press('Enter');await sleep(200)}await sleep(500);
const m=await p.evaluate(()=>dq.director.current.root.dataset.mode);if(m==='duo'||e===13){await p.screenshot({path:`/tmp/dq-test/bd-${z}.png`});console.log(z,m,p.errs);break}await p.close()}}));await b.close();
