/* Un bouton grisé ne reste pas muet : on le touche, il dit ce qui bloque */
{const pourquoi=b=>{if(b.dataset.no)return b.dataset.no;if(b.title)return b.title;const[k]=b.dataset.a.split(':'),t=(b.closest('.row,.li2,.cb9,.dev')||b).textContent.replace(/[\u00a0\u202f]/g,' '),m=[...t.matchAll(/(\d[\d ]*(?:,\d+)?) ?(k|M)? ?€/g)].map(x=>parseFloat(x[1].replace(/ /g,'').replace(',','.'))*({k:1e3,M:1e6}[x[2]]||1));const c=m.filter(v=>v>S.e);if(c.length)return`Il te manque ${eur(Math.min(...c)-S.e)}`;const n=typeof catDe==='function'?catDe(k,b.dataset.a.split(':').slice(1).join(':')):'';if(n&&nR(n)<1)return`Plus d'énergie : ${NRJ[n][0].toLowerCase()}. Elle revient l'an prochain`;return'Pas possible pour l\'instant'};
let x0=0,y0=0;addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY},{capture:true,passive:true});addEventListener('pointerup',e=>{if(!S||S.fin||Math.hypot(e.clientX-x0,e.clientY-y0)>9)return;const b=document.elementsFromPoint(e.clientX,e.clientY)[0]?.closest?.('button[data-a]:disabled');if(b){pop(pourquoi(b));bip(220)}},{capture:true,passive:true});window.POURQUOI9=pourquoi}
/* Safari lit la couleur d'un élément fixe collé au bord, à condition qu'il fasse plus de 10 pixels ; sinon celle du fond de la page. On donne les deux. */
/* Le haut de l'écran : sous l'heure et la batterie, le téléphone peint une bande. On lui donne la couleur du décor, pour que l'image monte jusqu'en haut. */
(()=>{
const el=(id,c)=>{const d=document.createElement('div');d.id=id;d.setAttribute('aria-hidden','true');document.body.append(d);return d};
const H=el('bh9'),B=el('bb9'),M=document.querySelector('meta[name=theme-color]'),petit=()=>innerWidth<720;
let prec='',att=0;
const pose=(r,g,b)=>{{/* jamais de blanc : l'heure et la batterie doivent se lire */const l=r*.3+g*.6+b*.1;if(l>172){const k=172/l;r*=k*.94;g*=k*.98;b=Math.min(255,b*k*1.06)}}const c=`rgb(${r|0},${g|0},${b|0})`;if(c===prec)return;prec=c;H.style.backgroundColor=c;/* l'iPhone ne relit la couleur que si la bande bouge un peu */H.style.height=(H.offsetHeight>14?14:15)+'px';M?.setAttribute('content',c);document.body.style.backgroundColor=c};
/* l'en-tête assombrit déjà le haut de l'image : on applique le même voile */
let ess=0;const voile=([r,g,b])=>{if(r+g+b<4&&ess<6){ess++;dem(900);return}ess=0;const h=$('haut'),k=!h||getComputedStyle(h).visibility==='hidden'||h.offsetHeight<4?0:.5;pose(r*(1-k)+10*k,g*(1-k)+18*k,b*(1-k)+48*k)};
const lis=()=>{att=0;H.style.display='';if(!petit()){document.body.style.backgroundColor='';return}
 const p=document.querySelector('.pau');if(page==='debut'||p&&p.dataset.y!=null&&+p.dataset.y<2){pose(8,10,20);return}
 if(D3.ok&&T3.S.pret&&T3.teinte&&$('scene')?.querySelector('canvas')&&document.body.dataset.e!=='jeu')T3.teinte(voile);else if(!D3.ok){H.style.display='none';document.body.style.backgroundColor='';return}else pose(58,66,98);
 const e=document.body.dataset.e;B.style.backgroundColor=e==='ev'||e==='gen'?'#0a1030':getComputedStyle(document.body.classList.contains('tph9')?document.documentElement:$('panel')).getPropertyValue('--bg').trim()||'#fff'};
const dem=t=>{clearTimeout(att);att=setTimeout(lis,t)};
const v0=vue;vue=function(){v0();prec='';dem(120);setTimeout(()=>{prec='';lis()},1400)};
addEventListener('resize',()=>dem(300));/* pendant un match, la caméra bouge : on relit de temps en temps */setInterval(()=>{if(document.body.classList.contains('mat9')&&!document.hidden)lis()},2600);dem(600);
})();
