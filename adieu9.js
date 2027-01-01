/* Le dernier jour, vu du même endroit que le premier : des têtes penchées, un vieux mobile, un mot à dire, et les yeux qui se ferment.
   Puis ce qu'il en reste : une image à envoyer, et le défi du jour, le même pour tout le monde. */
let AD9=null;
(()=>{
const nomP=p=>p.k==='mere'?'maman':p.k==='pere'?'papa':p.n,d3=()=>D3.ok,L9=()=>AD9?.g||[],nb=(n,m)=>`${n} ${m}${n>1?'s':''}`;
const RG={couple:0,enfant:1,petit:2,frat:3,ami:4,mere:5,pere:5};
/* ceux qui viennent : les liens encore chauds, le couple d'abord, puis les enfants */
const proches=()=>{const P=S.P.filter(p=>p.v&&RG[p.k]!=null&&p.a>=4&&(p.rel>=28||p.k==='couple'));return P.sort((a,b)=>RG[a.k]-RG[b.k]||b.rel-a.rel).slice(0,3)};
const noms=L=>L.map(p=>nomP(p)).reduce((t,n,i)=>i?t+(i===L.length-1?' et ':', ')+n:n,'');
const voix=()=>{const p=L9()[0];return p?nomP(p):''};
/* ce qui repasse derrière les paupières */
const loin=()=>{const x=S.f.pas9;return x==='T'?'Un tapis. Une télécommande. Des grands qui rient.':x==='D'?'Un tapis. Papa, à genoux, les bras ouverts. « Allez. »':x?'Un tapis. Maman, à genoux, les bras ouverts. « Viens. »':'Un tapis. Une lumière de dimanche. Quelqu\'un te tend les bras.'};
const beau=()=>{const e=S.P.find(p=>p.k==='enfant'&&p.pas9&&p.v)||S.P.find(p=>p.k==='enfant'&&p.v),c=S.P.find(p=>p.k==='couple'&&p.v);
 if(e)return`Un autre tapis. ${maj(e.n)} qui lâche le canapé. Cette fois, les bras ouverts, ce sont les tiens.`;
 if(c?.mar)return`${maj(c.n)} qui rit, le jour du mariage. Tu n'as jamais su pourquoi. Tu n'as jamais oublié.`;
 if(c)return`${maj(c.n)}, un matin, devant un café trop chaud. Rien d'autre. C'était ça.`;
 if((S.carnet||[]).length>2)return'Un hublot. Un pays dont tu ne savais rien le matin même.';
 if(S.apF?.length)return`${maj(S.apF[0].n)}, le premier jour, une heure trop tôt.`;
 return'Un mardi, sans rien de spécial. Il faisait beau. C\'était le meilleur.'};
const mo0=mourir;mourir=globalThis.mourir=function(){mo0();try{if(S.age>=30&&!(S.pris>0)&&!S.motF){const g=proches();AD9={e:'la',y:3,g,re:''};page='adieu9'}}catch(e){AD9=null}};
const pet=()=>S.P.find(p=>p.k==='animal'&&p.v);
const bou=(a,ic,t)=>`<button data-a="${a}"><i class="ic">${px(ic)}</i><span>${t}</span></button>`;
FEU.adieu9=()=>{if(!AD9)return FEU.fin();const e=AD9.e,g=L9(),n=g.length;
 if(e==='la'){const b=pet();return`<span class="tag">Le dernier soir</span><p class="q">${n?`Il fait doux. ${n>1?`${['','','Deux','Trois'][n]} grandes têtes se penchent`:'Une grande tête se penche'} sur toi. Cette fois, tu connais ${n>1?'tous les noms':'son nom'} : ${esc(noms(g))}. ${S.f.pas9||S.mot?'Quelqu\'un a retrouvé ton vieux mobile. Il tourne encore.':'Quelqu\'un a laissé la fenêtre ouverte.'}`:`Il fait doux. La fenêtre est ouverte, et le ciel prend toute la place.${b?` ${esc(maj(b.n))} vient se coucher contre toi.`:' C\'est très calme. C\'est très beau.'}`}</p><div class="ch"><button class="go" data-a="ad9:dire">Dire quelque chose</button></div>`}
 if(e==='dire'){if(AD9.libre)return`<p class="q">Tu prends ta respiration.</p><div class="nln"><input id="adi9" maxlength="36" autocomplete="off" enterkeyhint="done" placeholder="Ton dernier mot" aria-label="Ton dernier mot"><button class="go" data-a="ad9ok">Le dire</button></div>`;
  return`<p class="q">${n?'Tu prends ta respiration. Tout le monde se penche. Tu connais ce silence.':'Tu prends ta respiration. Autant finir sur quelque chose de bien.'}</p><div class="ch">${S.mot?bou('ad9m:0','@quotes.y',`« ${esc(S.mot)} », comme la première fois`):''}${bou('ad9m:1','@hand-heart.r','« Merci »')}${bou('ad9m:2','@heart.r',n>1?'« Je vous aime »':n?'« Je t\'aime »':'« C\'était bien »')}${bou('ad9m:3','@pencil-simple.g','Autre chose')}</div>`}
 if(e==='dit')return`<p class="q">${esc(AD9.re)}</p><div class="ch"><button class="go" data-a="ad9y">Fermer les yeux</button></div>`;
 return`<p class="q">${[ 'Il fait noir. Il fait chaud. Un cœur bat, tout près.',esc(beau()),esc(loin())][AD9.y]}</p><div class="ch"><button class="go" data-a="${AD9.y?'ad9y':'ad9z'}">${['Toute une vie','Encore','Encore'][AD9.y]}</button></div>`};
const acte=L=>{if(d3()&&!REG.calme&&L9().length)setTimeout(()=>{try{T3.joue(L)}catch{}},120)};
const dit=(m,re)=>{S.motF=m;AD9.re=re;AD9.e='dit';AD9.libre=0;note(`Ton dernier mot : « ${m} ».`,'cle');bip(392,494,587);acte([{q:'moi',n:'coeur',t:.3},...(L9()[1]?[{q:'b1',n:'oui',t:.9}]:[])])};
Object.assign(A,{
 ad9(e){AD9.e=e;bip(330,415)},
 ad9m(i){i=+i;const n=L9().length,v=maj(voix());if(i===3){AD9.libre=1;setTimeout(()=>$('adi9')?.focus(),60);return}
  if(i===0)return dit(S.mot,n?`« ${S.mot}. » Un silence. Puis ${n>1?'tout le monde rit':v+' rit'}. Et puis plus personne ne rit. Le même mot, au début et à la fin.`:`« ${S.mot}. » Le même mot, au début et à la fin. Tu trouves ça parfait.`);
  if(i===1)return dit('Merci',n?`« Merci. » « De rien », répond ${v}. C'est sorti tout seul. C'est exactement ce qu'il fallait dire.`:'« Merci. » Il n\'y a personne pour l\'entendre. Ce n\'est pas grave. C\'était pour la vie, en général.');
  dit(n>1?'Je vous aime':n?'Je t\'aime':'C\'était bien',n?`« ${n>1?'Je vous aime':'Je t\'aime'}. » « On sait », dit ${v}. « On a toujours su. »`.replace('On sait',n>1?'On sait':'Je sais').replace('On a toujours su',n>1?'On a toujours su':'J\'ai toujours su'):'« C\'était bien. » Le ciel change de couleur, juste un peu. Comme pour répondre.')},
 ad9ok(){let m=($('adi9')?.value||'').trim().replace(/[<>"«»]/g,'').replace(/[.\s]+$/,'').slice(0,36);if(!m){$('adi9')?.focus();return 1}m=m[0].toUpperCase()+m.slice(1);dit(m,L9().length?`« ${m}. » ${maj(voix())} le répète tout bas, pour ne jamais l'oublier.`:`« ${m}. » La fenêtre l'emporte. C'est bien, comme endroit, pour un dernier mot.`)},
 ad9y(){AD9.e='yeux';AD9.y=Math.max(0,AD9.y-1);SON9.bruit('coeur',AD9.y?.45:.7)},
 ad9z(){AD9=null;page='';bip(262,330,392,523)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target?.id==='adi9'){e.preventDefault();e.stopPropagation();if(A.ad9ok()!==1)vue()}});
/* ---------- la scène : le berceau, à l'envers */
const MOB='<svg viewBox="0 0 390 190" aria-hidden="true"><path d="M195-10v52M80 60q115-46 230 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><g class="m1"><path d="M82 58v50" stroke="currentColor" stroke-width="3"/><circle cx="82" cy="128" r="22" fill="#e0b458"/></g><g class="m2"><path d="M195 42v66" stroke="currentColor" stroke-width="3"/><path d="M195 106l9 19 21 3-15 14 4 21-19-10-19 10 4-21-15-14 21-3z" fill="#d98a9c"/></g><g class="m3"><path d="M308 58v44" stroke="currentColor" stroke-width="3"/><path d="M322 104a22 22 0 1 0 8 33 18 18 0 0 1-8-33z" fill="#8fb0dc"/></g></svg>';
/* personne : il reste la fenêtre, et un ciel immense */
const FEN='<svg viewBox="0 0 390 560" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><linearGradient id="fe9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a86"/><stop offset=".42" stop-color="#8f6fae"/><stop offset=".68" stop-color="#f0906f"/><stop offset="1" stop-color="#ffd596"/></linearGradient></defs><rect width="390" height="560" fill="url(#fe9)"/><g fill="#fff"><circle cx="74" cy="60" r="1.8"/><circle cx="152" cy="34" r="1.3"/><circle cx="246" cy="74" r="2"/><circle cx="322" cy="40" r="1.4"/><circle cx="206" cy="118" r="1.2"/><circle cx="110" cy="132" r="1.2"/></g><g class="nu1" fill="#ffd9c0" opacity=".85"><path d="M40 250q10-26 40-20 14-26 46-14 30-12 44 14 30 0 28 20z"/></g><g class="nu2" fill="#ffc3ae" opacity=".7"><path d="M210 190q8-20 32-15 12-20 38-10 24-8 34 11 24 0 22 14z"/></g><g class="ois" fill="none" stroke="#3a2f5e" stroke-width="3" stroke-linecap="round"><path d="M120 176q8-9 15 0 8-9 15 0M160 156q6-7 12 0 6-7 12 0"/></g><path d="M0 420q90-46 190-22t200-26v188H0z" fill="#6b4a78"/><path d="M0 470q120-36 220-10t170-20v120H0z" fill="#3f3260"/><g fill="#1b1a3a"><path d="M0 0h26v560H0zM364 0h26v560h-26zM0 0h390v18H0zM188 0h14v560h-14zM0 268h390v12H0z"/></g><path d="M0 0h70q14 190-26 360T10 560H0z" fill="#f3e6da" opacity=".93"/><path d="M390 0h-70q-14 190 26 360t34 200h10z" fill="#f3e6da" opacity=".93"/><path d="M34 0q10 200-16 380M56 0q12 170-18 330M356 0q-10 200 16 380M334 0q-12 170 18 330" stroke="#cdb9ad" stroke-width="3" fill="none" opacity=".7"/></svg>';
const vue0=vue;vue=function(){if(page==='adieu9'&&(!AD9||!S?.fin)){page='';AD9=null}vue0();const on=page==='adieu9'&&AD9,sc=$('scene');document.body.classList.toggle('adi9',!!on);let p=$('ad9v');if(!on){if(p){p.remove();if(page!=='nais9')delete sc.dataset.y9}return}
 if(!p){p=document.createElement('div');p.id='ad9v';p.className='pau';const seul=!L9().length;p.classList.toggle('seul',seul);p.innerHTML=`${seul?`<em>${FEN}</em>`:S.f.pas9||S.mot?`<div class="nmo">${MOB}</div>`:''}<b></b><i></i><i></i>`;sc.append(p)}requestAnimationFrame(()=>{p.dataset.y=AD9?.y??3;sc.dataset.y9=AD9?.y??3})};
const eta0=etat9;etat9=function(){eta0();if(page==='adieu9')document.body.dataset.e='ev'};
let der='';const des0=dessine;dessine=function(){if(page!=='adieu9'||!AD9||!S)return des0();if(!d3()||!L9().length)return des0();
 const g=L9(),n=g.length,k='A9'+S.gr+n,ht=p=>p.a<18?.74+.054*p.a:masc(p)?1.77:1.65,X=n>2?[-.27,.29,.01]:n>1?[-.21,.21]:[0],Z=n>2?[.05,.02,-.30]:[.02,-.03];
 T3.monte($('scene'));T3.surPeau(null);T3.S.haut=0;T3.S.cin=1;T3.S.nb='';T3.S.retour=1;T3.S.plein=1;T3.S.rap=1;T3.S.bas=innerWidth<720?Math.max(120,Math.min($('scene').clientHeight*.62,$('panel').offsetHeight-60)):20;$('art').innerHTML='';$('pins')?.remove();$('equ')?.remove();$('meteo').innerHTML='';$('meteo').dataset.s='';
 T3.decor({lieu:'maison',piece:pieceD('chambre'),cadre:'berceau',gens:g.map((p,i)=>({id:i?'b'+i:'moi',c:cfgP(p),pose:'penche',hum:i%2?'bien':'gai',x:X[i],z:Z[i],y:(n>2&&i===2?1.80:1.68+(i?-.03:.02))-ht(p),ry:-X[i]*.55})),betes:[],vif:false,net:der!==k});der=k;cle3=k};
/* ---------- la page de fin garde les deux mots, et l'image à envoyer ---------- */
const AGE5=a=>a<8?[a]:a<40?[.12,.34,.56,.78,1].map(f=>Math.max(1,Math.round(f*a))):[5,17,Math.round(17+(a-17)*.36),Math.round(17+(a-17)*.68),a];
const CIEL=[['#ffc9a3','#ff9f8f'],['#a9dcff','#62b2f5'],['#5aa8ff','#2456f5'],['#ff9a5a','#d9457a'],['#2a2f73','#0a1030']];
const im=u=>new Promise((o,n)=>{const i=new Image;i.onload=()=>o(i);i.onerror=n;i.src=u});
const V5=new Map;
async function image5(){const A5=AGE5(S.age),N=A5.length,W=1080,H=1350,B=748,w=W/N,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const vt=app(S.look,{n:S.nom}),HB=[['tee','#2f6fb5','teef'],['sweat','#f1b93b','sweat'],['chemise','#f1efe9','chemf'],['teel','#1f6f5b','sweat'],['sweat','#c9302c','sweat']];
 const ph=[];for(const[j,a]of A5.entries())ph.push(await im(await T3.photo(moi3(a,j<N-1||N===1?{t:{...vt.vt,ens:undefined,haut:{i:HB[j][vt.s?0:2],c:HB[j][1]}}}:{}),{px:420,h:640,cadre:'carte',hum:a<3?'bien':'gai',pose:a<2?'bebe':'photo'})));
 await document.fonts?.ready;const F=(p,t)=>`${p} ${t}px Archivo, sans-serif`;
 A5.forEach((a,i)=>{const C=CIEL[N===1?1:i],g=x.createLinearGradient(0,0,0,B);g.addColorStop(0,C[0]);g.addColorStop(1,C[1]);x.fillStyle=g;x.fillRect(Math.floor(i*w),0,Math.ceil(w)+1,B);
  if(i===4){x.fillStyle='rgba(255,255,255,.85)';for(let k=0;k<26;k++){const r=(k*7919%97)/97,q=(k*104729%89)/89;x.beginPath();x.arc(i*w+r*w,q*330,1.4+(k%3)*.9,0,7);x.fill()}}
  x.save();x.beginPath();x.rect(i*w,0,w,B);x.clip();const p=ph[i],h=p.height*(w*1.62/p.width)*[.80,.94,1,1,1][N===1?2:i],l=p.width*h/p.height;x.drawImage(p,i*w+w/2-l/2,B-h,l,h);
  const o=x.createLinearGradient(0,B-150,0,B);o.addColorStop(0,'rgba(10,16,48,0)');o.addColorStop(1,'rgba(10,16,48,.72)');x.fillStyle=o;x.fillRect(i*w,B-150,w,150);x.restore();
  x.fillStyle='#fff';x.textAlign='center';x.font=F(800,44);x.fillText(a+(a>1?' ans':' an'),i*w+w/2,B-32)});
 x.fillStyle='#0a1030';x.fillRect(0,B,W,H-B);x.textAlign='left';x.fillStyle='#fff';let t=128;x.font=F(850,t);try{x.fontStretch='expanded'}catch{}while(x.measureText(S.nom).width>960&&t>60)x.font=F(850,t-=6);x.fillText(S.nom,60,B+142);
 try{x.fontStretch='normal'}catch{}x.fillStyle='#9fb4ff';x.font=F(650,38);const an=S.an0||2026;x.fillText(`${an} à ${an+S.age}. ${ruban()[0]}.`.slice(0,54),62,B+204);
 const bloc=(X,l,v)=>{x.fillStyle='#9fb4ff';x.font=F(600,30);x.fillText(l,X,B+300);x.fillStyle='#fff';let z=58;x.font=F(800,z);while(x.measureText(v).width>450&&z>26)x.font=F(800,z-=2);x.fillText(v,X,B+364)};
 if(S.mot&&S.motF){bloc(62,'Premier mot',`« ${S.mot} »`);bloc(560,'Dernier mot',`« ${S.motF} »`)}else if(S.motF)bloc(62,'Dernier mot',`« ${S.motF} »`);
 const q=f=>S.P.filter(f).length,ks=q(p=>p.k==='enfant'),li=q(p=>p.v&&p.k!=='ex'&&p.k!=='animal'&&p.rel>55),pt=q(p=>p.k==='petit'),pa=(S.carnet||[]).length,fo=fortune(S),K=[[scoreDe(S).t,'points de vie'],[ks,ks>1?'enfants':'enfant'],[li,li>1?'vrais liens':'vrai lien'],[fo>0?mini(fo):0,'laissés'],[pa,'pays'],[pt,pt>1?'petits-enfants':'petit-enfant'],[(S.edu?.d||[]).length,'diplômes'],[(S.ach||[]).length,'succès'],[S.log.length,'souvenirs']].filter(x=>x[0]).slice(0,4);K.forEach(([v,l],i)=>{const X=62+i*250;x.fillStyle='#ffd45e';x.font=F(800,48);x.fillText(String(v),X,B+458);x.fillStyle='#c5d0f5';x.font=F(550,27);x.fillText(l,X,B+496)});
 x.fillStyle='#fff';x.font=F(800,32);x.fillText('Toute une vie',62,H-34);x.textAlign='right';x.fillStyle='#9fb4ff';x.font=F(600,28);x.fillText('Et la tienne ?',W-62,H-34);return c}
globalThis.image5=image5;
const vois=async()=>{const k=S.gr+'|'+S.age,i=$('vie5');if(!i)return;if(!V5.has(k)){V5.clear();V5.set(k,image5())}try{const c=await V5.get(k),e=$('vie5');if(e){e.src=c.toDataURL('image/jpeg',.86);e.classList.add('ok')}}catch(e){console.warn('image5',e);$('vie5')?.closest('.v5x')?.remove()}};
const fin0=FEU.fin;FEU.fin=()=>{const h=fin0();const mots=S.motF?`<div class="mo5">${S.mot?`<p><small>Ton premier mot</small><b>« ${esc(S.mot)} »</b></p>`:''}<p><small>Ton dernier mot</small><b>« ${esc(S.motF)} »</b></p></div>`:'';
 const img=d3()&&S.age>7?`<div class="v5x"><img id="vie5" src="${VID}" alt="${esc(S.nom)}, une vie en cinq visages" width="1080" height="1350"><button class="go" data-a="part5">Envoyer ma vie</button></div>`:'';
 const k=h.indexOf('</p>',h.indexOf('class="q"'))+4;return h.slice(0,k)+mots+jourFin()+img+h.slice(k)};
const vue1=vue;vue=function(){vue1();if(S?.fin&&!page&&$('vie5')&&!$('vie5').classList.contains('ok'))vois()};
A.part5=()=>{const k=S.gr+'|'+S.age,n=S.nom,txt=`${n}, ${S.age} ans. ${S.mot?`Premier mot : « ${S.mot} ». `:''}${S.motF?`Dernier mot : « ${S.motF} ». `:''}Et toi, tu vivrais quoi ? ${LIEN_JEU}`;(V5.get(k)||image5()).then(c=>c.toBlob(async b=>{const f=new File([b],`${n.replace(/[^\p{L}\d]+/gu,'-')}-une-vie.jpg`,{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]})&&/Mobi|Android|iPhone|iPad/.test(navigator.userAgent)){await navigator.share({files:[f],text:txt});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);pop('Image enregistrée')},'image/jpeg',.92)).catch(()=>pop('Image impossible ici : fais une capture d\'écran'));return 1};
/* ---------- le défi du jour : mêmes cartes et même but pour tout le monde ---------- */
const jj=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,MO=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],beauJ=k=>{const[,m,d]=k.split('-').map(Number);return`${d===1?'1er':d} ${MO[m-1]}`};
const BUT=[
 ['a90','Vivre au moins jusqu\'à 90 ans','@cake.r',s=>s.age>=90,s=>`${s.age} ans`],
 ['k3','Avoir trois enfants','@baby.b',s=>s.P.filter(p=>p.k==='enfant').length>=3,s=>nb(s.P.filter(p=>p.k==='enfant').length,'enfant')],
 ['pet','Connaître un petit-enfant','@baby-carriage.p',s=>s.P.some(p=>p.k==='petit'),s=>s.P.some(p=>p.k==='petit')?'C\'est fait':'Pas cette fois'],
 ['f300','Laisser plus de 300 000 €','@coins.y',s=>fortune(s)>=3e5,s=>mini(fortune(s))],
 ['bo62','Finir avec 62 de bonheur moyen','@smiley.y',s=>moyM(s)>=62,s=>`${Math.round(moyM(s))} de moyenne`],
 ['li6','Garder six vrais liens jusqu\'au bout','@hand-heart.r',s=>s.P.filter(p=>p.v&&p.k!=='ex'&&p.rel>55).length>=6,s=>nb(s.P.filter(p=>p.v&&p.k!=='ex'&&p.rel>55).length,'vrai lien').replace('vrai liens','vrais liens')],
 ['vo5','Visiter cinq pays','@airplane-tilt.b',s=>(s.carnet||[]).length>=5,s=>nb((s.carnet||[]).length,'pays').replace('payss','pays')],
 ['mar','Être en couple à la dernière page','@heart.r',s=>s.P.some(p=>p.k==='couple'&&p.v),s=>s.P.some(p=>p.k==='couple'&&p.v)?'C\'est fait':'Pas cette fois'],
 ['di2','Obtenir deux diplômes','@graduation-cap.b',s=>(s.edu?.d||[]).length>=2,s=>nb((s.edu?.d||[]).length,'diplôme')],
 ['s700','Dépasser 700 points de vie','@trophy.y',s=>scoreDe(s).t>=700,s=>`${scoreDe(s).t} points`],
 ['ani','Avoir eu un animal','@paw-print.n',s=>s.P.some(p=>p.k==='animal'),s=>s.P.some(p=>p.k==='animal')?'C\'est fait':'Pas cette fois']];
const hashJ=k=>{let h=2166136261;for(const c of'tuv'+k)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return((h^h>>>15)>>>0)%2147483647||7},butJ=k=>{const[y,m,d]=k.split('-').map(Number);return BUT[Math.floor(Date.UTC(y,m-1,d)/864e5)%BUT.length]};
const etJ=()=>ls('tuv-dj')||{h:{},s:0,m:0};
const etoiles=(s,b)=>1+(b?1:0)+(scoreDe(s).t>=600?1:0),ET=n=>`<span class="etf9" role="img" aria-label="${n} étoile${n>1?'s':''} sur 3">${[0,1,2].map(i=>`<i class="${i<n?'ok':''}">${px('@star.y')}</i>`).join('')}</span>`;
FEU.jour9=()=>{const k=jj(),b=butJ(k),g=hashJ(k),s={gr:g,age:0};tirage(s);const E=etJ(),f=E.h[k];return`<button class="bt ret" data-a="fermer">Retour</button><h2>Le défi du ${beauJ(k)}</h2><p>Aujourd'hui, tout le monde naît avec les mêmes cartes et le même but.</p><div class="bu9">${px(b[2])}<p><small>Le but du jour</small><b>${b[1]}</b></p></div>${f?`<div class="bu9 fait">${ET(f.e)}<p><small>Ton résultat</small><b>${f.x} points. ${f.b?'But atteint.':'But manqué.'}</b></p></div>`:''}${cartesDe(s).map(([t,x])=>`<div class="cr r-${x[2]}"><b>${x[1]}</b><em>${nomR(x[2])}</em><small>${x[3]}</small></div>`).join('')}<div class="ch" style="margin-top:16px"><button class="go" data-a="jr9">${f?'Rejouer pour le plaisir':'Vivre la vie du jour'}</button>${f?'<button data-a="jr9p">Envoyer mon résultat</button>':''}</div>${E.s>1?`<p class="sm">${E.s} jours d'affilée. Ton record : ${E.m}.</p>`:''}${S&&!S.fin?`<p class="sm">La vie ${dE(S.nom)} est gardée dans Mes vies.</p>`:''}`};
Object.assign(A,{jr9(){const k=jj();neo.defi={g:hashJ(k),j:k};A.creer();},
 jr9p(){const k=S?.fin&&S.jr9||jj(),f=etJ().h[k];if(!f)return 1;const t=`Toute une vie, défi du ${beauJ(k)}\n${'★'.repeat(f.e)}${'☆'.repeat(3-f.e)} ${f.x} points\n${butJ(k)[1]} : ${f.b?'réussi':'manqué'} (${f.r})\n${LIEN_JEU}`,cop=()=>Promise.resolve().then(()=>navigator.clipboard.writeText(t)).then(()=>pop('Résultat copié : colle-le dans un message'),()=>pop('Copie impossible ici'));if(navigator.share&&/Mobi|Android|iPhone|iPad/.test(navigator.userAgent))navigator.share({text:t}).catch(e=>{if(e.name!=='AbortError')cop()});else cop();return 1}});
const go0=A.go;A.go=o=>{const j=neo.defi?.j,r=go0(o);if(j&&S){S.defi=null;S.jr9=j}return r};
/* le résultat ne compte qu'une fois : la première vie du jour */
const clot=()=>{const k=S.jr9;if(!k)return null;const E=etJ(),b=butJ(k);if(!E.h[k]){const ok=b[3](S),hier=new Date(k+'T12:00');hier.setDate(hier.getDate()-1);E.s=E.h[jj(hier)]?(E.s||0)+1:1;E.m=Math.max(E.m||0,E.s);E.h[k]={x:scoreDe(S).t,b:ok?1:0,e:etoiles(S,ok),r:b[4](S),n:S.nom,g:S.gr+S.nom};const K=Object.keys(E.h).sort();while(K.length>60)delete E.h[K.shift()];ls('tuv-dj',E)}return E.h[k]};
const jourFin=()=>{const f=clot();if(!f)return'';const k=S.jr9,b=butJ(k),moi=f.g===S.gr+S.nom,ok=b[3](S);return`<div class="bu9 fait">${ET(moi?f.e:etoiles(S,ok))}<p><small>Défi du ${beauJ(k)}. ${b[1]}</small><b>${ok?'But atteint':'But manqué'} : ${b[4](S)}</b></p></div>${moi?'<div class="ch"><button data-a="jr9p">Envoyer mon résultat du jour</button></div>':''}`};
/* l'écran titre : le défi à la place du bouton « Au hasard », puisque naître l'est déjà */
const acc0=FEU.accueil;FEU.accueil=()=>acc0().replace('<button data-a="hasard">Au hasard</button>',`<button data-a="page:jour9"${etJ().h[jj()]?'':' class="nou9"'}>Défi du jour</button>`);
/* une année ne déborde jamais : quatre scènes au plus, les imprévus de trop passent leur tour */
const anQ=annee;annee=function(...z){const r=anQ.apply(this,z);try{if(S&&!S.fin&&S.q.length>4)for(let i=S.q.length-1;i>0&&S.q.length>4;i--)if(S.q[i].d==='ev')S.q.splice(i,1)}catch{}return r};
if(S||page)vue();
})();
