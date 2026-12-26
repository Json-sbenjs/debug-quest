// Carte entière de chaque cartouche avec le trajet exact du héros (points rouges = pied du héros).
import {open,page,sleep} from './lib.mjs'; import fs from 'fs'; const b=await open();
await Promise.all(['cpp','c','rs','py','js'].map(async L=>{const p=await page(b);
 const r=await p.evaluate(async L=>{dq.game.lang=L;dq.game.save.name='Benj';dq.unlockAll();const g=dq.game.progress();for(let i=0;i<9;i++)g.lessons.push('zone:'+i);dq.map();for(let i=0;i<60&&!dq.director.current?.layer;i++)await new Promise(r=>setTimeout(r,100));const s=dq.director.current;await new Promise(r=>setTimeout(r,500));
  return {png:s.layer.toDataURL(),w:s.layer.width,h:s.layer.height,nodes:s.nodes.map(n=>({x:n.x,y:n.y,z:n.zone,k:n.kind,b:!!n.boss,f:!!n.final}))}},L);
 fs.writeFileSync(`audit/carte-${L}.png`,Buffer.from(r.png.split(',')[1],'base64'));delete r.png;fs.writeFileSync(`audit/carte-${L}.json`,JSON.stringify(r));console.log(L,r.w,r.h,r.nodes.length,p.errs)}));await b.close();
