import {open,page,sleep} from './lib.mjs';
const L=process.argv[2]; const b=await open(); const p=await page(b); const K=k=>p.keyboard.press(k); const shot=n=>p.screenshot({path:`/tmp/dq-test/t-${L}-${n}.png`});
await p.evaluate(()=>{dq.game.newGame('Benj');dq.game.save.gold=77;dq.game.persist()}); const S=()=>p.evaluate(()=>localStorage.getItem('debugquest.save.v1')); const avant=await S();
await p.reload();await p.waitForSelector('.title-wrap');await sleep(1200);await K('Enter');await sleep(700);await shot('titre');
await K('ArrowDown');await sleep(200);await K('Enter');await p.waitForSelector('.cart');await sleep(900);if(L==='c'){await K('ArrowRight');await sleep(300)}
const info=await p.$eval('.cart-info',e=>e.textContent);await K('Enter');await p.waitForSelector('.map-info',{timeout:9000});await sleep(1000);
const at=()=>p.evaluate(()=>{const s=dq.director.current;return [s.nodes[s.cur].zone+1,s.nodes[s.cur].level?.id,s.reach.every(Boolean)]});
const vus=[];for(let z=1;z<=8;z++){await K(String(z));await sleep(150);vus.push((await at())[1])}
await p.evaluate(()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'é',bubbles:true})));await sleep(200);const azerty=await at();
await K('7');await sleep(1900);await shot('carte');
await K('8');await sleep(300);for(let i=0;i<4;i++){const d=await p.evaluate(()=>{const s=dq.director.current,a=s.nodes[s.cur],n=s.nodes[s.cur+1];return n.x>a.x?'ArrowRight':n.x<a.x?'ArrowLeft':n.y>a.y?'ArrowDown':'ArrowUp'});await K(d);await sleep(1500)}
const boss=await at();await K('Enter');await sleep(500);await K('Enter');await p.waitForSelector('.battle',{timeout:9000});
let win=false,t0=Date.now();while(Date.now()-t0<60000){if(await p.$('.results')){win=true;break}
 const st=await p.evaluate(()=>{const s=dq.director.current,q=s.curQ,u=s.qui;if(!u||!q||document.querySelector('.qexplain')||!document.querySelector('.qfoot'))return null;return {type:q.type,k:u.order&&q.type!=='order'?u.order.indexOf(q.answer):-1,ans:q.answer}});
 if(st){if(st.k>=0)await K('abcdefgh'[st.k]);else if(st.type==='input'){await p.type('.qinput',String(Array.isArray(st.ans)?st.ans[0]:st.ans));await K('Enter')}else if(st.type==='bug')await K('Enter');else await p.evaluate(()=>[...document.querySelectorAll('.q-host button')].find(x=>/VALIDER/.test(x.textContent))?.click());await sleep(400)}else{await K('Enter');await sleep(160)}}
await sleep(2500);await K('Enter');await sleep(1500);const fin=await p.evaluate(()=>[!!document.querySelector('.map-info'),dq.director.current.constructor.name]);
console.log(L,info.match(/progression.*?\d+\/\d+/)?.[0],vus.join(' '),'é→',azerty,'boss',boss,'victoire',win,'carte affichée après:',fin,'vraie sauvegarde intacte',avant===await S(),p.errs);await b.close();
