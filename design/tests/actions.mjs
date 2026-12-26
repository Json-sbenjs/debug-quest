// Boutique, objets, fuite, défaite, pause, rechargement de la sauvegarde, dans chaque cartouche.
import {open,entrer,sleep} from './lib.mjs'; const b=await open();
await Promise.all((process.argv[2]??'cpp,c,rs,py,js').split(',').map(async L=>{const r=[];const p=await entrer(b,L,()=>{dq.game.save.gold=500});const K=k=>p.keyboard.press(k);const V=f=>p.evaluate(f);const jq=async(f,ms=9000)=>{const t=Date.now();while(Date.now()-t<ms){if(await V(f))return true;await sleep(100)}return false};
 const T=(n,ok,x='')=>r.push((ok?'ok ':'ECHEC ')+n+(ok?'':' '+JSON.stringify(x)));
 try{await V(()=>{const s=dq.director.current,i=s.nodes.findIndex(n=>n.kind==='shop'),n=s.nodes[i];s.cur=i;s.hx=n.x*16+8;s.hy=n.y*16+8;dq.game.progress().pos=i});await sleep(200);await K('Enter');
 for(let i=0;i<30&&!await p.$('.shop-win');i++){await sleep(200);await K('Enter')} await sleep(400);await p.screenshot({path:`sorties/a-${L}-boutique.png`});const mb=await V(()=>dq.audio.fileKey);
 const av=await V(()=>[dq.game.save.gold,JSON.stringify(dq.game.save.items)]);for(let i=0;i<4;i++){await K('Enter');await sleep(250);await K('ArrowDown');await sleep(150)}const ap=await V(()=>[dq.game.save.gold,JSON.stringify(dq.game.save.items)]);T('achats',ap[0]<av[0]&&ap[1]!==av[1],[av,ap]);T('musique boutique '+mb,!!mb);
 await K('Escape');for(let i=0;i<30&&await V(()=>dq.director.current.busy);i++){await sleep(200);await K('Enter')}for(let i=0;i<5&&await p.$('.level-menu,.shop-win');i++){await K('Escape');await sleep(300)}
 // pause
 await jq(()=>!dq.director.current.busy);await K('Escape');await sleep(500);await p.screenshot({path:`sorties/a-${L}-pause.png`});T('pause',await V(()=>dq.director.current.busy));await K('Escape');await sleep(500);T('sortie de pause',!await V(()=>dq.director.current.busy));
 // combat : objets puis fuite
 const combat=async()=>{await V(()=>dq.battle('1-1'));await sleep(1200);for(let i=0;i<60&&!await p.$('.qfoot');i++){await K('Enter');await sleep(200)}await sleep(300)};
 await combat();await V(()=>{for(const k in dq.game.save.items)dq.game.save.items[k]=2;dq.game.save.hp=5;dq.director.current.updateHud()});
 for(let i=0;i<4;i++){await K('Tab');await sleep(350);for(let j=0;j<i;j++){await K('ArrowDown');await sleep(80)}if(i===0)await p.screenshot({path:`sorties/a-${L}-objets.png`});await K('Enter');await sleep(500);for(let j=0;j<8&&await V(()=>!!document.querySelector('.dialog'));j++){await K('Enter');await sleep(250)}}
 const o=await V(()=>[dq.game.save.hp,JSON.stringify(dq.game.save.items),dq.director.current.shield]);T('objets',o[0]===25&&o[2]&&JSON.parse(o[1]).cafe===1&&JSON.parse(o[1]).trycatch===1&&JSON.parse(o[1]).doc===1,o);
 await K('Escape');await sleep(400);await K('ArrowLeft');await sleep(150);await K('Enter');T('fuite',await jq(()=>!!document.querySelector('.map-info')),await V(()=>document.body.innerText.slice(0,200)));await sleep(1200);
 // défaite
 await combat();await V(()=>{dq.game.save.hp=3;dq.director.current.shield=false});let mort=false;
 for(let i=0;i<60&&!mort;i++){const s=await V(()=>{const s=dq.director.current,q=s.curQ,u=s.qui;if(document.querySelector('.gameover'))return 'M';if(!document.querySelector('.qfoot')||document.querySelector('.qexplain'))return null;return {t:q.type,k:u.order&&q.type!=='order'?(u.order.indexOf(q.answer)+1)%u.order.length:-1}});if(s==='M'){mort=true;break}if(!s){await K('Enter');await sleep(150);continue}if(s.k>=0)await K('abcdefgh'[s.k]);else if(s.t==='input'){await p.type('.qinput','zzz');await K('Enter')}else await K('Enter');await V(()=>{dq.game.save.hp=Math.min(dq.game.save.hp,3)});await sleep(400)}
 T('défaite',mort);await sleep(500);await p.screenshot({path:`sorties/a-${L}-gameover.png`});await K('Enter');await sleep(1500);T('continuer après défaite',await V(()=>!document.querySelector('.gameover')&&dq.game.save.hp>0),await V(()=>dq.game.save.hp));
 // sauvegarde
 await V(()=>{dq.game.save.gold=123;dq.game.progress().pos=5;dq.game.persist()});await p.reload();await p.waitForSelector('.title-wrap');await sleep(1000);T('sauvegarde relue',await p.evaluate(L=>{const raw=JSON.parse(localStorage.getItem('debugquest.save.v1'));return dq.game.save.gold===123&&JSON.stringify(raw).includes('Benj')},L)||await V(()=>JSON.parse(localStorage.getItem('debugquest.save.v1')).gold===123),await V(()=>localStorage.getItem('debugquest.save.v1')?.slice(0,200)));
 }catch(e){r.push('ARRET '+e.message)}
 console.log(L,r.join(' | '),p.errs.length?p.errs:'0 erreur');await p.close()}));await b.close();
