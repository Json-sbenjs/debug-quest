// Marche au clavier d'un bout à l'autre de chaque carte : position, musique, bandeau de zone, boutiques atteintes, retour bloqué hors du chemin.
import {open,page,sleep} from './lib.mjs'; const b=await open();
await Promise.all((process.argv[2]??'cpp,c,rs,py,js').split(',').map(async L=>{const p=await page(b);await p.mouse.click(5,5);await p.keyboard.press('Shift');
 await p.evaluate(L=>{dq.game.lang=L;dq.game.save.name='Benj';dq.unlockAll();const g=dq.game.progress();for(let i=0;i<9;i++)g.lessons.push('zone:'+i);g.pos=0;dq.map()},L);await sleep(2200);
 const E=()=>p.evaluate(()=>{const s=dq.director.current,n=s.nodes,c=s.cur,a=n[c],d=n[c+1];return {c,N:n.length,z:a.zone,ok:Math.abs(s.hx-(a.x*16+8))<.01&&Math.abs(s.hy-(a.y*16+8))<.01,m:dq.audio.fileKey,mv:!!s.mv,dir:!d?null:d.x>a.x?'ArrowRight':d.x<a.x?'ArrowLeft':d.y>a.y?'ArrowDown':'ArrowUp'}});
 const mus={};let pb=[],last=-1;const t0=Date.now();
 while(Date.now()-t0<100000){const e=await E();if(e.mv){await sleep(60);continue}if(!e.ok)pb.push('position '+e.c);if(e.c===last){await sleep(80);await p.keyboard.press(e.dir);await sleep(60);continue}last=e.c;await sleep(60);(mus[e.z+1]??=new Set()).add((await E()).m);if(!e.dir)break;await p.keyboard.press(e.dir);await sleep(60)}
 const f=await E();console.log(L,'arrivé',f.c+1+'/'+f.N,Math.round((Date.now()-t0)/1000)+'s',Object.entries(mus).map(([z,s])=>z+':'+[...s].join('+')).join(' '),pb.length?pb:'positions ok',p.errs.length?p.errs:'0 erreur');await p.close()}));await b.close();
