/* Le travail pour de vrai : le cadre des mini-jeux. Un mini-jeu reçoit une mission et rend une note entre 0 et 1. */
const J9=(()=>{
const CO={b:'#5b8cff',g:'#2fcf83',k:'#ff7fae',p:'#a679ff',o:'#ff9d3b',r:'#ff5d5d',y:'#ffc93c',m:'#d79a63',n:'#a9b6d3',t:'#2cc8d8'};
const C={...CO,enc:'#141c3a',fond:'#eff3fb',carte:'#fff',mut:'#566080',lig:'#dbe3f4'};
const nuit=()=>document.documentElement.dataset.theme==='dark';
function teintes(){Object.assign(C,nuit()?{enc:'#fff',fond:'#10152b',carte:'#1d2547',mut:'#aab4d6',lig:'#2a3357'}:{enc:'#141c3a',fond:'#eff3fb',carte:'#fff',mut:'#566080',lig:'#dbe3f4'})}
/* les pictogrammes, dessinés dans le jeu */
const PC={},tra=n=>PC[n]??=[...(document.getElementById('i-'+n)?.querySelectorAll('path')||[])].map(p=>({p:new Path2D(p.getAttribute('d')),f:p.classList.contains('f'),s:p.getAttribute('stroke')}));
function ic(x,e,cx,cy,t,o={}){const n=e.slice(1,-2),c=o.c||CO[e.at(-1)],k=t/256;x.save();x.translate(cx,cy);if(o.r)x.rotate(o.r);if(o.a!=null)x.globalAlpha*=o.a;x.scale(k*(o.sx||1),k*(o.sy||1));x.translate(-128,-128);for(const q of tra(n)){if(q.s){x.strokeStyle=o.enc||C.enc;x.lineWidth=16;x.lineCap=x.lineJoin='round';x.stroke(q.p)}else{x.fillStyle=q.f?c:o.enc||C.enc;x.fill(q.p)}}x.restore()}
const rr=(x,a,b,w,h,r,f,s,l=3)=>{x.beginPath();x.roundRect(a,b,w,h,Math.min(r,w/2,h/2));if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=l;x.stroke()}};
const ro=(x,a,b,r,f,s,l=3)=>{x.beginPath();x.arc(a,b,Math.max(0,r),0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=l;x.stroke()}};
const tx=(x,s,a,b,t=16,c=C.enc,w=750,al='center',mx)=>{x.font=`${w} ${t}px Archivo,sans-serif`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a,b,mx)};
/* une petite tête dessinée : mêmes traits que les pictogrammes */
const PEAU=['#ffe0c7','#f4c7a1','#dba27a','#b57a50','#8a5636','#5d3a26'],CHEV=['#2b211e','#5b3a26','#a8703c','#e4b867','#c9503a','#8d94a8','#3a3f63'];
function tet(x,cx,cy,r,g,h='bien',o={}){if(!o.hal&&o.enc==null&&nuit())tet(x,cx,cy,r,g,h,{...o,hal:1,enc:'#7f8fc4'});const p=PEAU[g%6],c=CHEV[(g>>2)%7],f=(g>>4)%4,l=Math.max(2,r*.11)*(o.hal?2.1:1),e=o.enc||'#141c3a';x.save();x.translate(cx,cy);if(o.r)x.rotate(o.r);x.lineWidth=l;x.lineCap=x.lineJoin='round';x.strokeStyle=e;
 if(f===1){x.beginPath();x.arc(0,-r*.05,r*1.12,Math.PI*.95,Math.PI*2.05);x.lineTo(r*1.02,r*.85);x.lineTo(-r*1.02,r*.85);x.closePath();x.fillStyle=c;x.fill();x.stroke()}
 if(f===3){ro(x,0,-r*1.08,r*.42,c,e,l)}
 ro(x,0,0,r*.9,p,e,l);x.beginPath();if(f===2){x.arc(0,-r*.02,r*.9,Math.PI*1.08,Math.PI*1.92);x.quadraticCurveTo(r*.3,-r*.2,-r*.84,-r*.24)}else if(f===0){x.arc(0,0,r*.9,Math.PI*1.12,Math.PI*1.88);x.quadraticCurveTo(0,-r*.62,-r*.79,-r*.32)}else{x.arc(0,0,r*.9,Math.PI*1.05,Math.PI*1.95);x.quadraticCurveTo(r*.1,-r*.78,-r*.88,-r*.14)}x.closePath();x.fillStyle=c;x.fill();x.stroke();
 const y=r*.06,q=r*.33;x.fillStyle=e;const oe=(d,s)=>{x.beginPath();x.arc(d,y,r*s,0,7);x.fill()},arc=(d,a)=>{x.beginPath();x.arc(d,y+(a?r*.06:-r*.04),r*.13,a?Math.PI*1.1:.1*Math.PI,a?Math.PI*1.9:.9*Math.PI);x.stroke()};
 if(h==='dort'){arc(-q);arc(q)}else if(h==='joie'){arc(-q,1);arc(q,1)}else if(h==='amour'){for(const d of[-q,q])ic(x,'@heart.r',d,y,r*.62,{enc:e})}else if(h==='peur'||h==='hein'){oe(-q,.15);oe(q,.15)}else{oe(-q,.1);oe(q,.1)}
 if(h==='colere'){x.beginPath();x.moveTo(-q-r*.2,y-r*.32);x.lineTo(-q+r*.16,y-r*.16);x.moveTo(q+r*.2,y-r*.32);x.lineTo(q-r*.16,y-r*.16);x.stroke()}if(h==='triste'||h==='peur'){x.beginPath();x.moveTo(-q-r*.18,y-r*.18);x.lineTo(-q+r*.14,y-r*.3);x.moveTo(q+r*.18,y-r*.18);x.lineTo(q-r*.14,y-r*.3);x.stroke()}
 x.beginPath();const b=r*.5;if(h==='joie'||h==='rire'){x.arc(0,b-r*.1,r*.28,0,Math.PI);x.closePath();x.fillStyle='#fff';x.fill()}else if(h==='bien'||h==='amour')x.arc(0,b-r*.16,r*.26,.18*Math.PI,.82*Math.PI);else if(h==='triste'||h==='colere')x.arc(0,b+r*.2,r*.24,1.2*Math.PI,1.8*Math.PI);else if(h==='hein'||h==='peur'){x.ellipse(0,b,r*.12,r*.16,0,0,7);x.fillStyle=e;x.fill()}else if(h==='parle'){x.ellipse(0,b-r*.03,r*.17,r*.12,0,0,7);x.fillStyle='#fff';x.fill()}else{x.moveTo(-r*.2,b);x.lineTo(r*.2,b)}x.stroke();x.restore()}
/* ta tête à toi, dessinée : la couleur de peau et de cheveux la plus proche */
let gK='',gV=0;function gMoi(){if(!S?.look)return 5;const k=JSON.stringify([S.look.t,S.look.h,S.look.c,S.look.d3?.h,S.look.d3?.hc,S.age>64]);if(k===gK)return gV;gK=k;try{const q=moi3(S.age),hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),pr=(L,h)=>{const a=hx(h);return L.map((c,i)=>[hx(c).reduce((s,v,j)=>s+(v-a[j])**2,0),i]).sort((a,b)=>a[0]-b[0])[0][1]},hc=[q.chevC,q.cheveuxC,q.sourcC].find(x=>/^#[0-9a-f]{6}/i.test(x||''))||'#2b211e',P=pr(PEAU,q.peau?.t||'#f4c7a1'),H=pr(CHEV,hc),F=q.s?(/long|bun|chig/.test(q.chev||'')?3:0):/court|short|nu/.test(q.chev||'')?2:1;let b=0,bs=-1;for(let g=0;g<1200;g++){const s=(g%6===P?4:0)+((g>>2)%7===H?3:0)+((g>>4)%4===F?2:0);if(s>bs){bs=s;b=g}}gV=b}catch{gV=5}return gV}
/* ===== Le cadre ===== */
let E=null;const M={};
const se=t=>{const s=Math.max(0,Math.ceil(t));return s};
/* tes records, gardés d'une vie à l'autre : [mot, unité] */
const RE9={rush:'servis',monnaie:'clients',tri:'bien triés',reflexe:'touchés',pile:'étages',panier:'paniers',route:'étoiles',zone:'%',classe:'%'};let recs;try{recs=JSON.parse(localStorage.getItem('tuv-rec9')||'{}')}catch{recs={}}
const recT=j=>recs[j]?`Ton record : ${recs[j]} ${RE9[j]}`:'',noteRec=(j,t)=>{const v=parseInt(t);if(!RE9[j]||!(v>0)||v<=(recs[j]||0))return'';const av=recs[j];recs[j]=v;try{localStorage.setItem('tuv-rec9',JSON.stringify(recs))}catch{}return av?`Nouveau record : ${v} ${RE9[j]}`:''};
/** o : {jeu, titre, ic, aide, d (durée), m (mission), fin(note)} */
function ouvre(o){ferme();teintes();const D=document.createElement('div');D.id='jeu9';D.innerHTML=`<header><button class="fer9" aria-label="Abandonner"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b>${esc(o.titre)}</b><span class="po9"></span></header><div class="tp9"><i></i></div><div class="ar9"><canvas></canvas><div class="dm9"></div></div><div class="db9"><i class="ic">${px(o.ic)}</i><h2>${esc(o.titre)}</h2>${o.lieu?`<small>${esc(o.lieu)}</small>`:''}<p>${esc(o.aide)}</p><button class="go">C'est parti</button>${recT(o.jeu)?`<em>${recT(o.jeu)}</em>`:''}</div>`;document.body.append(D);
 const cv=D.querySelector('canvas'),x=cv.getContext('2d'),q=s=>D.querySelector(s);E={D,o,raf:0,fini:0};const e=E;
 const k={x,cv,W:0,H:0,m:o.m,n:o.m.n,bo:o.m.bo,t:0,T:o.d?o.d*(1+(o.d?o.m.bo.t*.12:0)):0,dom:q('.dm9'),C,ic,rr,ro,tx,tet,fl:[],se:0,ga:0,arret:0,
  pts(t){const p=q('.po9');if(p.textContent!==String(t)){p.textContent=t;p.classList.remove('bm9');void p.offsetWidth;p.classList.add('bm9')}},
  dit(t,a,b,c=C.enc,s=20){k.fl.push({t,a,b,c,s,v:0})},secoue(v=1){k.se=v;tic9?.(2)},bien(a,b,t){SON9.bruit('etoile',.55);tic9?.(1);if(t)k.dit(t,a??k.W/2,b??k.H*.4,C.g)},mal(a,b,t){SON9.bruit('refus',.6);k.secoue(.8);if(t)k.dit(t,a??k.W/2,b??k.H*.4,C.r)},
  fin(n,x2){if(e.fini)return;e.fini=1;e.note=Math.max(0,Math.min(1,+n||0));e.x2=x2;k.arret=1;J9.rec=e.note>=.4?noteRec(o.jeu,q('.po9').textContent):'';D.classList.add('fi9');SON9.bruit(e.note>=.4?'fanion':'refus',.8);setTimeout(()=>{if(E===e){try{J?.ferme?.()}catch{}ferme();o.fin(e.note,x2)}},e.vite?0:900)}};
 let J=null;e.k=k;
 const taille=()=>{const b=q('.ar9').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);k.W=b.width;k.H=b.height;k.d=d;cv.width=Math.round(b.width*d);cv.height=Math.round(b.height*d);J?.taille?.()};e.taille=taille;addEventListener('resize',taille);
 let der=0;const tour=n=>{if(E!==e)return;e.raf=requestAnimationFrame(tour);const dt=Math.min(.05,(n-der)/1000||.016);der=n;if(document.hidden)return;pas(dt)};
 const pas=e.pas=dt=>{if(!k.arret&&J){k.t+=dt;J.pas?.(dt);if(k.T&&!e.fini){const r=1-k.t/k.T,i=q('.tp9 i');i.style.transform=`scaleX(${Math.max(0,r)})`;if(r<.22!==!!e.ur){e.ur=r<.22;i.classList.toggle('ur9',e.ur)}if(r<=0){k.tps=1;k.fin(J.note?.()??0)}}}
  x.setTransform(k.d,0,0,k.d,0,0);x.clearRect(0,0,k.W,k.H);x.save();if(k.se>.01){x.translate((Math.random()-.5)*12*k.se,(Math.random()-.5)*10*k.se);k.se*=.86}J?.dessine?.(x);x.restore();
  for(const f of k.fl){f.v+=dt;x.globalAlpha=Math.max(0,1-f.v*1.1);tx(x,f.t,f.a,f.b-f.v*46,f.s*(1+Math.min(.25,f.v)*.7),f.c,850)}x.globalAlpha=1;k.fl=k.fl.filter(f=>f.v<.9)};
 const pt=(t,v)=>{if(!J||k.arret)return;const b=cv.getBoundingClientRect();J.doigt?.(t,v.clientX-b.left,v.clientY-b.top,v.pointerId)};
 cv.addEventListener('touchstart',v=>{if(v.cancelable)v.preventDefault()},{passive:false});cv.addEventListener('pointerdown',v=>{try{cv.setPointerCapture(v.pointerId)}catch{}pt('d',v)});cv.addEventListener('pointermove',v=>pt('m',v));cv.addEventListener('pointerup',v=>pt('u',v));cv.addEventListener('pointercancel',v=>pt('u',v));
 e.demarre=()=>{if(J)return;q('.db9').remove();D.classList.add('on9');taille();J=M[o.jeu].jeu(k,o.m);e.J=J;if(!k.T)q('.tp9').hidden=true;SON9.bruit('sifflet',.0);SON9.bruit('whoosh',.5)};
 q('.go').onclick=e.demarre;q('.fer9').onclick=()=>{if(J&&!e.fini&&k.t>3&&!e.sur){e.sur=1;pop('Touche encore pour abandonner la mission');setTimeout(()=>e.sur=0,2500);return}J?.ferme?.();ferme();o.fin(null)};
 try{T3?.visible?.(false)}catch{}taille();e.raf=requestAnimationFrame(tour);SON9.bruit('ouvre',.5)}
function ferme(){if(!E)return;const e=E;E=null;cancelAnimationFrame(e.raf);removeEventListener('resize',e.taille);e.D.remove();try{T3?.visible?.(true)}catch{}}
const al=(a,b)=>a+Math.random()*(b-a),ai=(a,b)=>Math.floor(al(a,b+1)),un=l=>l[Math.random()*l.length|0],me=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l},bo=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
return{M,C,CO,ouvre,ferme,get E(){return E},ic,rr,ro,tx,tet,al,ai,un,me,bo,teintes,gMoi}})();
