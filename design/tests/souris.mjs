// Fuite au clavier (ÉCHAP), réponses et menus à la souris, mode large de chaque zone (corniche).
import {open,entrer,sleep} from './lib.mjs'; const b=await open();
await Promise.all(['cpp','c','rs','py','js'].map(async L=>{const p=await entrer(b,L,()=>{for(const z of ['1-1','1-2'])dq.game.progress().lessons.push(z)});const K=k=>p.keyboard.press(k);const r=[];const V=f=>p.evaluate(f);
 const pret=async()=>{for(let i=0;i<70&&!await p.$('.qfoot');i++){await K('Enter');await sleep(180)}await sleep(300)};
 // carte -> niveau à la souris
 await K('Enter');await sleep(600);const btn=await p.$('.level-menu .opt');await btn.click();await p.waitForSelector('.battle',{timeout:9000}).catch(()=>r.push('ECHEC clic COMBATTRE'));await sleep(1200);await pret();
 // une bonne réponse à la souris
 let ok=false;for(let n=0;n<6&&!ok;n++){const k=await V(()=>{const s=dq.director.current;return s.qui?.order&&s.curQ.type!=='order'?s.qui.order.indexOf(s.curQ.answer):-1});const o=k>=0?(await p.$$('.qchoices .opt'))[k]:null;if(!o){await V(()=>{const s=dq.director.current;s.level.questions});await K('Escape');await sleep(500);await K('ArrowLeft');await sleep(120);await K('Enter');await p.waitForSelector('.map-info',{timeout:9000});await sleep(1200);await V(()=>dq.battle('1-1'));await sleep(1200);await pret();continue}
  await o.click();await sleep(900);ok=await V(()=>!!document.querySelector('.verdict.ok'))}
 r.push((ok?'ok':'ECHEC')+' réponse à la souris');await pret();
 await K('Escape');await sleep(500);r.push((await V(()=>/Fuir/.test(document.body.innerText))?'ok':'ECHEC')+' question fuite');await K('ArrowLeft');await sleep(150);if(!await V(()=>/FUIR/.test([...document.querySelectorAll('.opt.sel')].pop()?.textContent??'')))await K('ArrowUp');await sleep(100);await K('Enter');await sleep(2000);r.push((await p.$('.map-info')?'ok':'ECHEC')+' fuite '+await V(()=>dq.audio.fileKey));
 // mode large : une question à long programme par zone
 for(let z=1;z<9;z++){await p.evaluate(z=>dq.battle(z+'-2'),z);await sleep(1100);await pret();await V(()=>{const s=dq.director.current;s.root.dataset.mode==='wide'||s.mode(true,'wide','',336);s.fitMon()});await sleep(200);await p.screenshot({path:`sorties/w-${L}-${z}.png`})}
 console.log(L,r.join(' | '),p.errs.length?p.errs:'0 erreur');await p.close()}));await b.close();
