// Affiche chaque question et son explication, et mesure tout ce qui déborde.  node questions.mjs js
import {open,page,setup,sleep} from './lib.mjs';
const b=await open(); const res=[]; const errs=[];
const L=process.argv[2]; const jobs=[]; for(let z=1;z<=8;z++) for(const n of ['1','2','3','4','B']) jobs.push([L,z+'-'+n]);
const mk=async()=>{ const p=await page(b); await setup(p,L);
 await p.evaluate(()=>{const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,(t||0)/12,...a)});
 return p}; const one=async(p,[l,id])=>{ {const r=await p.evaluate(async(id)=>{ const wait=t=>new Promise(r=>requestAnimationFrame(()=>r())); const key=(k,c)=>{for(const T of ['keydown','keyup'])(document.activeElement||window).dispatchEvent(new KeyboardEvent(T,{key:k,code:c,bubbles:true}))};
   const old=dq.director.current; dq.battle(id); const t0=performance.now(); while(dq.director.current===old||!document.querySelector('.battle')){await wait(); if(performance.now()-t0>4000)return [{id,err:'pas de combat'}]}
   const s=dq.director.current; while(!s.level){await wait()} const out=[],seen=new Set(),ids=s.level.questions.map(q=>q.id); dq.game.save.maxHp=1e6;
   const H=e=>{const bad=[];for(const sel of ['.q-host .win','.qchoices','.qexplain','.code-body']){const x=document.querySelector(sel);if(x&&(x.scrollHeight>x.clientHeight+2||x.scrollWidth>x.clientWidth+2))bad.push(sel+' '+(x.scrollHeight-x.clientHeight)+'/'+(x.scrollWidth-x.clientWidth))}
     const m=document.querySelector('.mon'),qb=document.querySelector('.q-host').getBoundingClientRect(); return {bad,cls:document.querySelector('.q-host').className,mode:s.root.dataset.mode,fs:document.querySelector('.codewin .code-body')&&parseFloat(getComputedStyle(document.querySelector('.code-body')).fontSize)}};
   let last=null,ph='',tick=0; const T=performance.now();
   while(seen.size<ids.length*2&&performance.now()-T<20000){ await wait(); dq.game.save.hp=1e6; tick++;
     const ex=document.querySelector('.qexplain'), q=s.curQ, qc=!ex&&s.qui&&document.querySelector('.q-host .qfoot');
     if(ex&&q&&!seen.has(q.id+'E')){await wait();await wait();if(document.querySelector('.qexplain')){seen.add(q.id+'E');out.push({id:q.id,ph:'E',...H()})}}
     else if(qc&&q&&!seen.has(q.id+'Q')){await wait();seen.add(q.id+'Q');out.push({id:q.id,ph:'Q',type:q.type,blank:q.type==='fill'?!!document.querySelector('.blank'):true,...H()})}
     else if(tick%3===0){ const i=document.querySelector('.qinput'); if(i&&!i.value){i.value='zz';i.dispatchEvent(new Event('input',{bubbles:true}))} if(qc&&q.type==='order'){const v=[...document.querySelectorAll('.qfoot button,.q-host button')].find(x=>/VALIDER/.test(x.textContent));v?.click()} else key('Enter','Enter'); }
   } if(seen.size<ids.length*2)out.push({id,err:'vues '+seen.size+'/'+ids.length*2}); return out},id); res.push(...r.map(x=>({l,...x}))); }
 };
let k=0; const t=Date.now(); await Promise.all(Array.from({length:5},async()=>{const p=await mk();while(k<jobs.length){const j=jobs[k++];try{await one(p,j)}catch(e){errs.push(j+' '+e.message)}}errs.push(...p.errs)})); await b.close();
const Q=res.filter(r=>r.ph==='Q'); console.log('questions',new Set(Q.map(r=>r.l+r.id)).size,'explications',res.filter(r=>r.ph==='E').length,'erreurs JS',errs.length,errs.slice(0,3),(Date.now()-t)/1000+'s');
console.log('débordements',res.filter(r=>r.bad?.length).length); res.filter(r=>r.bad?.length).slice(0,25).forEach(r=>console.log(r.l,r.id,r.ph,r.cls,r.mode,r.fs,r.bad.join(' ; ')));
console.log('incomplets',res.filter(r=>r.err)); console.log('sans trou visible',Q.filter(r=>!r.blank).map(r=>r.id));
const c={}; for(const r of res.filter(r=>r.cls)) {const key=r.ph+' '+r.mode+' '+r.cls.replace('q-host','').trim()+' '+r.fs; c[key]=(c[key]||0)+1} console.log(Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x.join(': ')).join('\n')); 
import fs from 'fs'; fs.writeFileSync(`sorties/questions-${L}.json`,JSON.stringify(res));
