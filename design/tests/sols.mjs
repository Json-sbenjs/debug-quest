// Photographie chaque bug et chaque boss de chaque cartouche sur son sol.
import {open,page,sleep} from './lib.mjs'; import fs from 'fs';
const langs=(process.argv[2]??'cpp,c,rs,py,js').split(','); const b=await open(); const out={};
await Promise.all(langs.map(async L=>{
  const p0=await page(b);
  const liste=await p0.evaluate(async L=>{dq.game.lang=L;dq.game.save.name='Benj';dq.unlockAll();dq.battle('1-1');for(let i=0;i<60&&!dq.director.current?.p?.pack;i++)await new Promise(r=>setTimeout(r,200));
    const z=dq.director.current.p.pack.zones, vu=new Set(), l=[]; z.forEach((Z,i)=>Z.levels.forEach(v=>v.monsters.forEach(m=>{const k=i+m; if(!vu.has(k)){vu.add(k);l.push([v.id,m,i+1,!!v.boss])}})));return l},L);
  out[L]=[]; let k=0;
  const w=async(p)=>{ while(k<liste.length){const n=k++; const [id,m,z,boss]=liste[n];
    await p.evaluate(async(L,id,m)=>{dq.game.lang=L;dq.game.save.name='Benj';dq.unlockAll();for(let i=0;i<60&&!dq.director.current?.p?.pack;i++)await new Promise(r=>setTimeout(r,100));for(const Z of dq.director.current.p.pack.zones)for(const v of Z.levels)if(v.id===id)v.monsters=[m];dq.battle(id)},L,id,m);
    await sleep(1900);
    const g=await p.evaluate(()=>{const G=document.querySelector('.battle').getBoundingClientRect();const r=q=>{const e=document.querySelector(q);if(!e)return null;const a=e.getBoundingClientRect();return [a.left-G.left,a.top-G.top,a.right-G.left,a.bottom-G.top].map(Math.round)};return {mode:document.querySelector('.battle').dataset.mode,mon:r('.mon canvas, .mon img'),fig:r('.figurants'),sol:r('.figurants .sol')}});
    await p.screenshot({path:`sorties/${L}-${String(n).padStart(2,'0')}.png`}); out[L][n]={id,m,z,boss,...g}; }};
  const p1=await page(b); await p1.evaluate(async L=>{dq.game.lang=L;dq.game.save.name='Benj';dq.battle('1-1');for(let i=0;i<60&&!dq.director.current?.p?.pack;i++)await new Promise(r=>setTimeout(r,200))},L); await Promise.all([w(p0),w(p1)]); if(p0.errs.length+p1.errs.length)console.log(L,p0.errs,p1.errs);
  console.log(L,liste.length,'photos'); }));
fs.writeFileSync('sorties/liste.json',JSON.stringify(out)); await b.close();
