// Questions jamais affichées par questions.mjs : on les ouvre une à une par le vrai chemin (carte → combat) et on mesure la question puis l'explication.
import {open,entrer,sleep} from './lib.mjs'; import fs from 'fs'; const b=await open();
await Promise.all(['cpp','c','rs','py','js'].map(async L=>{const vu=new Set(JSON.parse(fs.readFileSync(`sorties/questions-${L}.json`)).filter(r=>r.ph).map(r=>r.id+r.ph));
 const p=await entrer(b,L); const tout=await p.evaluate(()=>dq.director.current.nodes.filter(n=>n.level).flatMap(n=>n.level.questions.map(q=>[n.level.id,q.id])));
 const T=tout.filter(([,q])=>!vu.has(q+'Q')||!vu.has(q+'E')); let k=0,mal=[],n=0; const errs=[];
 const w=async(p)=>{await p.evaluate(()=>{const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,(t||0)/8,...a)});while(k<T.length){const [id,q]=T[k++];
  const H=()=>p.evaluate(()=>['.q-host .win','.qchoices','.qexplain','.code-body'].map(s=>{const x=document.querySelector(s);return x&&(x.scrollHeight>x.clientHeight+2||x.scrollWidth>x.clientWidth+2)?s:null}).filter(Boolean));
  await p.evaluate(async(id,q)=>{dq.game.save.maxHp=1e6;dq.game.save.hp=1e6;const o=dq.director.current;dq.battle(id,q);while(dq.director.current===o)await new Promise(r=>setTimeout(r,50))},id,q);
  for(let i=0;i<120&&await p.evaluate(q=>!(dq.director.current.curQ?.id===q&&document.querySelector('.qfoot')),q);i++){await p.keyboard.press('Enter');await sleep(40)}
  await sleep(120);const a=await H();await p.evaluate(()=>{const s=dq.director.current,t=s.curQ.type;const i=document.querySelector('.qinput');if(i){i.value='zz';i.dispatchEvent(new Event('input',{bubbles:true}))}if(t==='order')[...document.querySelectorAll('.q-host button')].find(x=>/VALIDER/.test(x.textContent))?.click()});if(await p.evaluate(()=>dq.director.current.curQ.type!=='order'))await p.keyboard.press('Enter');
  let e=null;for(let i=0;i<60;i++){if(await p.$('.qexplain')){await sleep(80);e=await H();break}await sleep(50)} n++;if(a.length||!e||e.length)mal.push([id,q,a,e])}errs.push(...p.errs)};
 const ps=[p,await entrer(b,L)];await Promise.all(ps.map(w));console.log(L,'restantes',T.length,'vues',n,'à revoir',JSON.stringify(mal),errs.length?errs:'0 erreur')}));await b.close();
