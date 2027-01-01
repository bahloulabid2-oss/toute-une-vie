/* La série : une année est un épisode. L'image prend tout l'écran, on joue la scène, puis le générique tombe. */
const pti18=()=>innerWidth<720,sai18=a=>Math.floor(a/10)+1,epi18=a=>a%10+1,JAU='#ffc531';
/* une couleur par décennie : l'âge sculpté change de teinte tous les dix ans */
const DEC21=['#ffb81f','#ff4f86','#2f7bff','#17b978','#ff7a2b','#8a5cff','#12b3c7','#f0483e','#e8a417','#5a6cff','#ff4f86','#17b978'];
/* ---------- le noir de la salle : sombre par défaut, clair si on le demande */
const appR18=appR;appR=function(){appR18();document.documentElement.dataset.theme=REG.th==='light'?'light':'dark'};appR();
const regl18=FEU.reglages;FEU.reglages=()=>regl18().replace(/<button data-a="rg:th:"[^>]*>[^<]*<\/button>/,'').replace(/(data-a="rg:th:dark"[^>]*aria-pressed=")false/,(m,a)=>REG.th==='light'?m:a+'true').replace('<h3 class="sec">Animations</h3>',`<h3 class="sec">Générique de fin d'année</h3>${seg('rg:gen',[[1,'Oui'],[0,'Non']],REG.gen??1)}<h3 class="sec">Animations</h3>`);
/* ---------- le titre de l'épisode */
const tag18=q=>{try{const k=DLG[q.d](q).k;const t=(k||'').replace(/^Il y a \d+ ans : /,'').replace(/,? chapitre \d.*$/i,'').trim();return t&&t.length<42?t[0].toUpperCase()+t.slice(1):''}catch{return''}},cle18=q=>!q?'':q.d==='ev'?q.id:['arc','dest','epoq','objr','rvok'].includes(q.d)&&tag18(q)?'='+tag18(q):q.d==='imp'?'!'+q.id:'!'+q.d,nomT=k=>!k?'':k[0]==='='?k.slice(1):k[0]==='!'?TIE18[k.slice(1)]||'':TIT18[k]||'';
const titre18=a=>nomT(S.tit?.[a]);
function range18(){const Q=S.q,g=Q.find(q=>q.d==='deces')||Q.find(q=>['ev','imp','dest','arc'].includes(q.d)&&nomT(cle18(q)))||Q.find(q=>nomT(cle18(q)));if(g)(S.tit??={})[S.age]=cle18(g);if(!S.fin&&Q.length){S.att=Q;S.q=[]}else S.att=null}
const photo18=()=>({e:S.e,m:S.m,s:S.s,c:S.c,r:S.r,p:Object.fromEntries(S.P.filter(p=>p.v).map(p=>[p.i,p.rel]))});
/* vieillir : l'année se prépare, on la lancera d'ici un instant */
const an18=A.an;A.an=()=>{const a=S.age,d=photo18(),r=an18();if(S.age!==a){flash=0;S.deb=d;S.jo=0;S.vg=null;S.cas=[];S.nD=0;range18()}return r};
/* un événement prévu peut ne plus tenir debout si tu as changé ta vie entre-temps */
const bon18=q=>{try{if(q.d==='ev'){const e=EV.find(x=>x.id===q.id);if(!e||!CLES[q.id]&&!lies(e))return false}const D=DLG[q.d](q);return!!(D&&D.c&&D.c.length)}catch{return false}};
Object.assign(A,{lance18(){const L=(S.att||[]).filter(bon18);S.att=null;S.q=L.concat(S.q);S.nD=0;S.jo=L.length?1:0;bip(330,494);if(!L.length)fin18()},fin18(){fin18()},suiv18(){page='';return A.an()},reste18(){page='';S.vg=S.age}});
const gen18=()=>(REG.gen??1)&&S.age>0&&S.deb&&!S.prs?.gu&&S.vg!==S.age;
function fin18(){if(gen18()){page='gen18';S.jo=0}else{page='';A.an()}}
const fait18=A.fait;A.fait=(i,z)=>{const r=fait18(i,z);if(S.jo){S.nD=(S.nD||0)+1;if(S.resP!=null&&!(S.cas??=[]).includes(S.resP))S.cas.push(S.resP)}return r};
/* ---------- l'accueil */
const cla18=t=>{const m=Math.max(0,...t.split(/[\s'-]/).map(x=>x.length));return t.length>17||m>12?' l':t.length>12||m>10?' n':''};
const CAL18=['Une année tranquille','Rien à signaler','Le calme plat','Un an de plus','Hors saison','Petit bonheur','Mode avion','Le temps long','Entre deux tempêtes','La vie, quoi'];
/* le début du texte, coupé à une phrase finie, guillemets fermés */
const court18=t=>{if(t.length<135)return t;const P=t.match(/[^.!?…]+[.!?…]+(?:\s*»)?\s*/g)||[t];let o='';for(const p of P){if(o.length>45&&(o.match(/«/g)||[]).length===(o.match(/»/g)||[]).length)break;o+=p}return o.trim()};
VUE.vie=()=>{const a=S.age,att=S.att?.length,t=titre18(a),d=derN(),pre=att?'':d?.[1]||'',lab=`Saison ${sai18(a)}, épisode ${epi18(a)}`;
 const D=att?S.att.find(q=>cle18(q)===S.tit?.[a])||S.att[0]:null;let tx=pre;if(D)try{tx=court18(mots(DLG[D.d](D).t||''))}catch{}
 return`<div class="ep18${cla18(t||'')}"><button class="lab18" data-a="page:histoire">${lab}<svg viewBox="0 0 8 14" aria-hidden="true"><path d="M1 1l6 6-6 6"/></svg></button><h1>${esc(t||(a?CAL18[(a*5+(S.gr||0)%89)%CAL18.length]:'Le premier jour'))}</h1>${tx?`<p>${esc(tx)}</p>`:''}</div><div class="jau18">${Object.entries(ST).map(([k,n])=>`<div class="${S[k]<25?'peu':''}"><i style="width:${S[k]}%"></i><span>${n} <b>${S[k]}</b></span></div>`).join('')}</div>`+une19()};
/* une seule chose à faire, la plus pressée, avec le même dessin que les réponses d'une discussion ; le reste est dans « Agir » */
const une19=()=>{const m=afaire().match(/<button[^>]*data-a="([^"]*)"[^>]*>[\s\S]*?<b>([\s\S]*?)<\/b>(?:<small>([\s\S]*?)<\/small>)?/);return m?`<div class="ch un19"><button data-a="${m[1]}">${m[2]}${m[3]?`<small>${m[3]}</small>`:''}</button></div>`:''};
/* ---------- le générique */
const MEN18=[[()=>S.e<0,"Le banquier a demandé à ne pas figurer au générique."],[()=>S.age<4,"Les siestes ont été réalisées sans trucage."],[()=>S.age<4,"Aucun légume n'a été terminé cette année."],[()=>S.age>5&&S.age<12,"Les genoux écorchés sont d'origine."],[()=>S.age>5&&S.age<12,"Aucun devoir n'a été fait le vendredi soir."],[()=>S.age>11&&S.age<18,"Les portes claquées ont été ajoutées au montage."],[()=>S.age>11&&S.age<18,"Toutes les cascades ont été filmées par un ami."],[()=>S.job,"Le café a été pris sur le temps de travail."],[()=>S.job,"Toute ressemblance avec ton chef est voulue."],[()=>S.age>17&&S.age<30,"Les pâtes ont joué dans toutes les scènes."],[()=>viv('animal').length,"Tous les animaux ont été payés en croquettes."],[()=>viv('enfant').some(p=>p.a<8),"Les heures de sommeil ont été coupées au montage."],[()=>S.age>60,"Le dos a refusé de tourner une scène."],[()=>S.age>60,"Les histoires racontées deux fois comptent double."],[()=>S.age>75,"Aucun petit gâteau n'a été sauvé."],[()=>un('couple'),"Le dernier morceau a été partagé. Presque."],[()=>S.pris>0,"Décor unique, budget réduit."],[()=>1,"Aucun huissier n'a été maltraité pendant cette année."],[()=>1,"Les mauvaises décisions sont signées par leur auteur."],[()=>1,"Le temps qui passe n'a pas été ralenti."],[()=>1,"Météo sous réserve de disponibilité."],[()=>1,"Merci au voisin, qui ne sait pas qu'il joue dedans."]];
const hum18=(p,x)=>p.dec===S.age?masc(p)?'parti cette année':'partie cette année':x===null?'fait son entrée':x>=12?'aux anges':x>=4?'de bonne humeur':x<=-14?'en froid avec toi':x<=-8?'un peu loin':'';
FEU.gen18=()=>{const d=S.deb||photo18(),a=S.age,li=(l,v)=>`<dt>${l}</dt><dd>${v}</dd>`;
 const C=S.P.filter(p=>p.k!=='ex'&&(p.v||p.dec===a)).map(p=>({p,x:d.p[p.i]==null?null:p.rel-d.p[p.i],s:(S.cas||[]).includes(p.i)?1:0})).map(o=>({...o,w:(o.p.dec===a?99:0)+(o.x===null?60:Math.abs(o.x+3))+o.s*40+(o.p.k==='couple'?8:0)})).sort((x,y)=>y.w-x.w).slice(0,3);
 const G=Object.entries(ST).map(([k,n])=>[n,d[k],S[k]]).filter(x=>Math.abs(x[2]-x[1])>2).sort((x,y)=>Math.abs(y[2]-y[1])-Math.abs(x[2]-x[1])).slice(0,3),dE_=S.e-d.e,M=MEN18.filter(x=>{try{return x[0]()}catch{return 0}}),m=M[(a*7+(S.gr||0)%97)%M.length][1];
 return`<div class="g18"><h2>${a} an${a>1?'s':''}, c'est fini</h2><dl>${li('Dans ton rôle',esc(S.nom))}${C.map(({p,x})=>li(`${relP(p)||REL[p.k]||''}${hum18(p,x)?', '+hum18(p,x):''}`,esc(p.n))).join('')}</dl>${a>10||S.e?`<dl>${li('Au début',eur(d.e))}${li(dE_<0?'Dépensé':'Gagné',(dE_<0?'−':'+')+eur(Math.abs(dE_)).replace(/^[-−]/,''))}${li('À la fin',eur(S.e))}</dl>`:''}${G.length?`<dl>${G.map(x=>li(x[0],`${x[1]}, puis ${x[2]}`)).join('')}</dl>`:''}<p>${esc(m)}</p></div><div class="bas18"><button class="suiv" data-a="suiv18"><i></i><span><svg viewBox="0 0 18 20" aria-hidden="true"><path d="M1 1.200v17.600L17 10z"/></svg>Épisode suivant</span><b>${a+1} ans</b></button><button class="reste" data-a="reste18">Rester encore un peu</button></div>`};
/* ---------- ta vie, rangée par saisons */
let sa18=0;const COL18=['#7fe0a8','#ff9cc4','#8db8ff','#ffc531','#ff9a6b','#c9a6ff','#7fd8e0','#f2d8a0','#d8dbe0','#ffffff','#ffffff','#ffffff'],NS18=["L'enfance","L'adolescence",'La vingtaine','La trentaine','La quarantaine','La cinquantaine','La soixantaine','Les années 70','Les années 80','Les années 90','Le siècle','Le siècle'];
Object.assign(A,{sa18(n){sa18=+n;bip(440)}});
FEU.histoire=()=>{const mx=sai18(S.age);if(!sa18||sa18>mx)sa18=mx;const g={};for(const x of S.log)(g[x[0]]??=[]).push(x);const L=[];for(let y=Math.min(S.age,sa18*10-1);y>=sa18*10-10;y--){const l=g[y];if(!l&&y!==S.age)continue;const im=(S.ph||[]).filter(p=>p.a===y).at(-1),r=(l||[]).filter(x=>x[2]!=='eur'),k=r.filter(x=>x[2]==='cle').at(-1)||r.filter(x=>x[2]==='').at(-1)||r.at(-1),t=titre18(y);
  L.push(`<details class="e18"><summary><span class="v18" style="--c:${COL18[sa18-1]}">${im?photoSVG(im):`<b>${y}</b>`}</span><span><b>${y} an${y>1?'s':''}${t?', '+esc(t[0].toLowerCase()===t[0]||/^[A-ZÉÀ][a-zéèêàâîôû']/.test(t)&&!/^(Théo|Pépito|Nils|Jean|René|Gérard|Didier|Princesse|Lisbonne|Bertrand|Doudou|Pipo|Monsieur|RacletteCoin|Papa|Mamie|Halloween)/.test(t)?t[0].toLowerCase()+t.slice(1):t):''}</b><small>${esc(k?.[1]||'En cours.')}</small></span></summary>${(l||[]).map(x=>`<p class="${x[2]}">${esc(x[1])}</p>`).join('')}</details>`)}
 return`<div class="vt18"><h2>Ta vie</h2><button data-a="fermer" aria-label="Fermer"><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M4 4l14 14M18 4L4 18"/></svg></button></div><div class="on18" role="tablist">${[...Array(mx)].map((_,i)=>mx-i).map(n=>`<button role="tab" data-a="sa18:${n}" aria-selected="${n===sa18}" style="--c:${COL18[n-1]}">Saison ${n}</button>`).join('')}</div><h3 class="sec">${NS18[sa18-1]}</h3>${L.join('')}<div class="bts" style="margin-top:18px">${bt('album2',`Album, ${(S.ph||[]).length} photo${(S.ph||[]).length>1?'s':''}`)}${bt('album','Succès')}</div>`};
/* ---------- les proches deviennent le casting */
const cou18=['#1f6f5c','#d9532c','#dfa52f','#2c5f9e','#b5467c','#6d5bb8'],tetB=tete;
const port18=(l,a,k)=>{if(!D3.ok||k)return tetB(l,a,k);const p=S.P.find(p=>p.look===l);if(!p)return tetB(l,a,k);const c=cfgP(p),key='P'+grn(JSON.stringify(c));return imgP(key,()=>T3.photo(c,{px:300,h:410,cadre:'carte',hum:T3.humDe(p.rel+12),pose:a<2?'bebe':'photo'}),'por18')};
const pro18=VUE.proches;VUE.proches=()=>{const t=tete;tete=port18;try{return pro18()}finally{tete=t}};
TIT.proches='Le casting';TIT.agir='Que faire ?';
/* ---------- onglets : des mots, pas d'icônes */
for(const k of Object.keys(TABS)){const n={vie:'Épisode',agir:'Agir',travail:'Parcours',proches:'Proches',monde:'Monde'}[k];if(n)TABS[k][0]=n}
{const o=['vie','proches','agir','travail','monde'],c={...TABS};for(const k of Object.keys(TABS))delete TABS[k];for(const k of o)TABS[k]=c[k]}
let AF19=false;
const choc19=i=>bip(i?82:98);
/* l'affiche de l'année : toi, ton âge sculpté, ton décor. L'angle change chaque année. */
function affiche19(o,g,b){const m=g[0],a=S.age,r=((a*37+(S.gr||0)%101)%100)/100,un1=a<10;o.cadre='affiche';o.serre=0;o.trav=0;const h=a<2?.55:a<13?.85+a*.055:1.7,c=r<.5?-1:1;m.z=.10;m.x=un1?(a<2?.17:h*.36)*c:0;m.ry=a<2?-.18*c:0;{const p=un('animal');if(a<4)b.length=0;else if(p&&!b.length&&p.look.esp!=='cheval')b.push({id:p.i,e:p.look.esp,x:0,z:.34})}for(const x of b)x.x=Math.max(x.x,h*.36)*(un1?-c:1)*(x.e==='cheval'?1:.92);T3.S.H={a:(un1?-.12*c:0)+(r-.5)*(un1?.2:.46),nx:un1?-(a<2?.06:h*.17)*c:0,...(a<2?{b:-.17}:{})}}
/* ---------- la scène : plein écran, l'âge derrière la personne, la lumière d'un film */
const dess18=dessine;dessine=function(){const g=page==='gen18',e=document.body.dataset.e,ac=e==='acc'&&S&&!page&&S.tab==='vie'&&!S.fin;if(D3.ok){T3.S.cin=1;T3.S.nb=ac&&!vol9&&!enMonde()?`${S.age}|${DEC21[Math.min(11,Math.floor(S.age/10))]}`:'';window.solo18=ac;AF19=ac;T3.S.auChoc=choc19}
 if(g)page='';try{dess18()}finally{if(g)page='gen18'}
 if(D3.ok&&pti18()&&(ac||g||e==='ev'))T3.S.bas=Math.max(30,$('panel').offsetHeight-(g||S?.fin?40:ac?96:78))};
/* ---------- habillage de l'écran */
/* une grosse somme s'écrit court en haut de l'écran ; le détail au centime est dans le budget */
const eurH=v=>{if(window.mon9)return mon9(v,innerWidth<350&&Math.abs(v)>=1e4?1:2);const x=Math.abs(v),f=(n,u)=>(v<0?'−':'')+(n>=100?Math.floor(n):Math.floor(n*10)/10).toLocaleString('fr-FR')+' '+u;return x>=1e9?f(x/1e9,'Md €'):x>=1e7?f(x/1e6,'M €'):eur(v)};
compte=function(v){const e=$('cash'),d=cashVu??v;cashVu=v;clearInterval(compte.t);if(d===v||matchMedia('(prefers-reduced-motion:reduce)').matches){e.textContent=eurH(v);return}const t0=performance.now();compte.t=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/650);e.textContent=eurH(d+(v-d)*(1-(1-k)**3));if(k>=1)clearInterval(compte.t)},33)};
const titr18=titre9;titre9=function(){titr18();if(document.body.dataset.e==='acc')$('titre')?.remove()};
function barre18(){let b=$('sc18');const on=S&&!page&&S.jo&&(S.q.length||S.res)&&!S.fin;if(!on){b?.remove();return}if(!b){b=document.createElement('div');b.id='sc18';b.setAttribute('role','img');$('haut').prepend(b)}const n=S.nD||0,t=n+S.q.length,i=S.res?n-1:n;b.setAttribute('aria-label',`Scène ${i+1} sur ${t}`);b.innerHTML=[...Array(t)].map((_,k)=>`<i><i style="width:${k<i?100:k===i?S.res?100:45:0}%"></i></i>`).join('')}
const vue18=vue;vue=function(){
 /* la dernière scène est jouée : le générique */
 if(S&&S.jo&&!page&&!S.q.length&&!S.res&&!S.fin){S.jo=0;if(gen18())page='gen18'}
 vue18();if(!S)return;const b=document.body;b.dataset.e=page==='gen18'?'gen':b.dataset.e;b.toggleAttribute('data-fin',!!S.fin&&!page);
 if(!page&&S.res&&!S.fin){const f=document.querySelector('#sheet .fx');if(f)f.innerHTML=S.res.d.filter(x=>x[1]).slice(0,6).map(([n,v,u])=>`<span class="${v<0?'no':''}"><b>${esc(sg(v)+u)}</b>${n==='Argent'?'sur ton compte':esc(/^(Moral|Santé|Cerveau|Charme|Réputation|Salaire)$/.test(n)?n.toLowerCase():n)}</span>`).join('');const g=document.querySelector('#sheet .go');if(g)g.textContent='La suite'}
 const g=$('go');if(g){g.id='go18';const at=S.att?.length;if(S.prs?.gu)g.textContent="La guerre d'abord";else{g.dataset.a=at?'lance18':'fin18';g.innerHTML=(at?'<svg viewBox="0 0 18 20" aria-hidden="true"><path d="M1 1.200v17.600L17 10z"/></svg>':'')+(at?"Lancer l'épisode":S.age?"Finir l'année":'Grandir')}}
 {/* un texte trop long s'arrête à une phrase entière, jamais au milieu */const p=document.querySelector('.ep18 p');if(p&&p.scrollHeight>p.clientHeight+2){const L=p.textContent.match(/[^.!?…]+[.!?…]+(?:\s*»)?\s*/g)||[];while(L.length>1&&p.scrollHeight>p.clientHeight+2){L.pop();const t=L.join('').trim();if((t.match(/«/g)||[]).length===(t.match(/»/g)||[]).length)p.textContent=t}}}
 barre18();typo9();b.toggleAttribute('data-plat',!D3.ok);if(!D3.ok)b.style.setProperty('--hp',$('panel').offsetHeight+'px');if(D3.ok&&pti18()&&['acc','ev','gen'].includes(b.dataset.e))T3.S.bas=Math.max(30,$('panel').offsetHeight-(b.dataset.e==='gen'||S.fin?40:b.dataset.e==='acc'?96:78))};
/* l'état « générique » doit être connu avant de dessiner */
const etat18=etat9;etat9=function(){etat18();if(page==='gen18')document.body.dataset.e='gen'};
if(S||page)vue();
