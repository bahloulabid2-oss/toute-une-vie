/* L'interface en pictos : on reconnaît avant de lire. Une couleur par domaine, un dessin par chose, un seul gros bouton. */
/* ---------- couleurs : claires par défaut, la nuit en option ---------- */
if(!ls('tuv-coul')){ls('tuv-coul',1);if(REG.th!=='light'){REG.th='light';ls('tuv-reg',REG)}}
const appR21=appR;appR=function(){appR21();const d=REG.th==='dark';document.documentElement.dataset.theme=d?'dark':'light';document.querySelector('meta[name=theme-color]')?.setAttribute('content',d?'#10152b':'#ffffff')};appR();
/* ---------- petits dessins des jauges et des effets ---------- */
const SP={m:'😊',s:'❤️',c:'🧠',r:'✨',e:'💶'},SN={Moral:'😊','Santé':'❤️',Cerveau:'🧠',Charme:'✨',Argent:'💶','Réputation':'📣',Salaire:'💼','Abonnés':'📱',Musique:'🎵',Sport:'🏅','Écriture':'✍️',Cuisine:'🍳',Respect:'🕶️'},SC={m:'#ffb81f',s:'#f0483e',c:'#b06bff',r:'#ff7a2b'};
const picN=(n,v)=>SN[n]||(v<0?'💔':'💛');
ico=(k,c)=>`<i class="ic">${IE[k]?px(IE[k]):`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]||''}"/></svg>`}</i>`;
/* teinte de fond d'une tuile, selon ce qu'elle montre */
const FAM21={vert:'💶💳🐷📈🧾🏦💹🌱🌳🏷️',bleu:'💼🎓🏢🔧🎧🎯🏗️👷🗳️📜🛡️📚📖✈️🚆🗺️🌍💬💻🔍',rose:'👪💘💇👗👒🎂💐🛍️💋🎀💄👜',violet:'🎮🎵🎨🎭🎰🃏🧵🎟️🎉🪩📱🤳🎥✨🔮',orange:'🏠🛋️🚗💪🏋️⚽🏆⭐⚡🔥☕🍽️🍳🔑',gris:'🕶️⚖️⏳⚙️📷🐾♟️✂️🪪📄',cyan:'💎🏖️⛵🛥️🏊🏙️🛩️🏥🩺'};
const cou21=e=>{for(const k in FAM21)if(FAM21[k].includes(e.replace('\ufe0f','')))return k;return'bleu'};
tuiles=l=>`<div class="men">${l.filter(Boolean).map(([n,s,act,i,c])=>{const e=IE[i]||(/^[a-z0-9]+$/i.test(i)?'':i);return`<button data-a="${act}" class="t-${cou21(e||'💼')}${c==='urg'?' urg':''}">${e?`<i class="ic">${px(e)}</i>`:ico(i)}<span><b>${n}</b><small>${s||''}</small></span></button>`}).join('')}</div>`;
/* une ligne de liste montre aussi ce dont elle parle */
const picA=(act='',b='')=>{const[k,a,c]=act.split(':');const M={post:JE,etu:EE,auto:VE,voy:OE,ani:NE,acc:CE,delit:DE_,pra:PE,conc:PE,cours:PE,biz:BE};if(M[k]?.[a])return M[k][a];if(k==='page'){if(a==='creerb')return BE[c];if(a==='exam')return EE[c];if(a==='pays')return DRA[c]}
 return{camp:'🗳️',louer:'🔑',permis:'🚗',perm:{pmoto:'🏍️',pbat:'⛵',pvol:'🛩️'}[a],proces:'⚖️',lng9:'💬',soin:'💊',pretp:'🏦',hypo:'🏠',achT:RE[a],publ:['📸','😂','🌟','😤'][a],coif:'💇',postb:'💼',miss:'💪'}[k]||''},picL=b=>{const t=String(b).replace(/<[^>]*>/g,'');for(const[L,M]of[[()=>JOB,JE],[()=>ETU,EE],[()=>BIZ,BE],[()=>AUTO,VE],[()=>VOYA,OE]]){const x=L().find(x=>x[1]===t);if(x)return M[x[0]]}const p=PAYS.find(p=>p.n===t);return p?DRA[p.id]:''};
row=(b,s,act,lab,dis)=>{const e=picA(act,b)||picL(b);return`<div class="row b${e?' ap':''}">${e?`<i class="ic">${px(e)}</i>`:''}<div><b>${b}</b><small>${s}</small></div>${lab?`<button class="bt" data-a="${act}"${dis?' disabled':''}>${lab}</button>`:''}</div>`};
/* l'énergie : un dessin et ses points */
const NP={etu:'📚',spo:'💪',pas:'🎨',soc:'👪',tra:'💼',lib:'🎈'};
en=(...l)=>{if(!S.nr)nPlein();let L=l.flat().filter(k=>NRJ[k]);/* on ne montre que l'énergie utile ici ; tout, seulement sur la page des activités */if(!L.length){if(page==='ville')return'';const t=page?'':S.tab;if(t==='travail')L=[sub.travail==='etudes'?'etu':'tra'];else if(page||t!=='agir')L=['lib']}const K=L.length?L:Object.keys(NRJ).filter(k=>nMax(k)>0);return`<div class="nrj21${L.length?' un':''}" role="group" aria-label="Ton énergie cette année">${K.map(k=>`<span class="${nR(k)?'':'vide'}" aria-label="${NRJ[k][0]} : ${nR(k)} sur ${nMax(k)}">${px(NP[k])}${L.length?`<b>${NRJ[k][0]}</b>`:''}${pts(nR(k),nMax(k))}</span>`).join('')}</div>`};
/* les activités en tuiles */
lact=ids=>{const l=ids.split(' ').map(i=>ACT.find(a=>a[0]===i)).filter(a=>a&&dispo(a)&&(a[0]!=='ticket'||!(S.stopJeu>S.age)));return l.length?`<div class="gr">${l.map(a=>`<button class="tu" data-a="act:${a[0]}"${!S.en||a[3]>Math.max(0,S.e)?' disabled':''}>${px(AE[a[0]]||'⭐')}<b>${esc(a.nom)}</b><span>${a[3]?eur(a[3]):'Gratuit'}</span></button>`).join('')}</div>`:''};
envol=function(d){d.slice(0,5).forEach(([n,v,u],i)=>{const e=document.createElement('span');e.className='vole'+(v<0?' no':'');e.style.cssText=`left:${[50,30,68,40,60][i]}%;animation-delay:${i*.13}s`;e.innerHTML=`${px(picN(n,v))}<b>${sg(v)}${u}</b>`;$('scene').append(e);setTimeout(()=>e.remove(),2300)})};
/* ---------- tout ce qu'on peut faire, sur une seule page ---------- */
/* [clé, nom, dessin, action, âge, précision, condition] */
const n21=(n,s,p=s+'s')=>`${n} ${n>1?p:s}`,ouvert21=k=>(S.vu21??={})[k];
const TOUT=[
['Toi','violet',[
 ['passions','Passions','🎨','sub:agir:passions',3],['corps','Sport et santé','💪','sub:agir:corps',3],['creer','Apprendre','📚','sub:agir:creer',3],['look','Look','👗','sub:agir:style',3],['chez','Chez moi','🛋️','sub:agir:chez',3],['ecrans','Écrans','📱','sub:agir:ecrans',6],['papiers','Papiers','🪪','sub:agir:papiers',16],['temps','Remonter le temps','⏳','sub:agir:temps',12]]],
['Les autres','rose',[
 ['proches','Proches','👪','tab:proches',0],['sorties','Sorties','🎉','sub:agir:sorties',3],['rencontre','Rencontres','💘','sub:agir:rencontre',3],['animaux','Animaux','🐶','sub:agir:animaux',3],['tel','Messages','💌','tel',12]]],
['Travail','bleu',[
 ['etudes','Études','🎓','sub2:travail:etudes',16],['offres','Emplois','💼','sub2:travail:offres',16],['missions','Missions','🔧','sub2:travail:missions',16],['biz','Entreprises','🏢','sub2:travail:biz',18],['club','Club de foot','⚽',()=>'page:'+(S.club?'club':'clubn'),18],['pol','Politique','🗳️','sub2:travail:pol',18],['milieu','Le Milieu','🕶️','page:milieu',18]]],
['Argent','vert',[
 ['budget','Budget','🧾','sub2:argent:budget',18],['epargne','Épargne','🐷','sub2:argent:epargne',18],['bourse','Bourse','📈','sub2:argent:bourse',18],['immo','Immobilier','🏘️','sub2:argent:immo',18],['credit','Crédits','💳','sub2:argent:credit',18],['trade','Trading','⚡','page:trade',18]]],
['Plaisir','orange',[
 ['voyage','Voyages','✈️','sub2:agir:voyage',18],['boutique','Boutique','🛍️','page:boutique',4],['auto','Garage','🚗','sub2:argent:auto',18],['tresors','Trésors','💎','sub2:argent:tresors',18],['jeu','Jeux et paris','🎰','sub:agir:jeu',12]]],
['Le monde','cyan',[
 ['ville','Ma ville','🏙️','page:ville',3],['planete','La planète','🌍','tab:monde',6],['langues','Langues','💬','page:langues',6]]]];
const act21=x=>typeof x[3]==='function'?x[3]():x[3];
/* ce qui vient de s'ouvrir et n'a jamais été touché */
const neuf21=x=>S.age>=x[4]&&x[4]>3&&S.age-x[4]<4&&!ouvert21(x[0])&&(!x[6]||x[6]());
const case21=(x,c)=>{const no=S.age<x[4]||x[6]&&!x[6](),s=x[5]?.();return`<button class="ca t-${c}${no?' non':''}" data-a="${no?'dit21:'+x[0]:'va21:'+x[0]}"><i class="ic">${px(x[2])}${no?`<em>${px('🔒')}</em>`:neuf21(x)?'<u></u>':s?`<s>${s}</s>`:''}</i><b>${x[1]}</b>${no&&S.age<x[4]?`<small>${x[4]} ans</small>`:''}</button>`};
const tous21=()=>TOUT.flatMap(g=>g[2]),fait21=k=>{const x=tous21().find(x=>x[0]===k);if(x)(S.vu21??={})[k]=1;return x};
Object.assign(A,{va21(k){const x=fait21(k);if(!x)return;const a=act21(x),i=a.indexOf(':'),f=i<0?a:a.slice(0,i);return A[f](i<0?undefined:a.slice(i+1))},dit21(k){const x=tous21().find(x=>x[0]===k);pop(S.age<x[4]?`${x[1]} : à partir de ${x[4]} ans`:x[7]||'Pas encore');bip(240);return 1},sub2:A.sub2||function(x){const[t,k]=x.split(':');page='';S.tab=t;sub[t]=k}});
VUE.agir21=VUE.agir;VUE.agir=()=>{if(S.pris>0||sub.agir||S.age<3)return VUE.agir21();return en()+TOUT.map(([t,c,L])=>`<h3 class="sec">${t}</h3><div class="cas">${L.map(x=>case21(x,c)).join('')}</div>`).join('')};
/* ---------- l'accueil ---------- */
const TR21={m:['sorties','Pour le moral : sors, vois du monde'],s:['corps','Pour la santé : bouge, dors, consulte'],c:['creer','Pour le cerveau : lis, apprends'],r:['look','Pour le charme : ton look, tes sorties']};
A.jau21=k=>{if(S.age<3||S.pris>0){pop(TR21[k][1]);return 1}pop(TR21[k][1]);return A.va21(TR21[k][0])};
const jau21=()=>`<div class="ja21">${Object.entries(ST).map(([k,n])=>{const d=S.deb?Math.round(S[k]-S.deb[k]):0,v=Math.round(S[k]);return`<button data-a="jau21:${k}" class="${v<25?'peu':''}" style="--c:${SC[k]};--v:${v}%" aria-label="${n} : ${v} sur 100"><span>${px(SP[k])}<b>${v}</b>${Math.abs(d)>1?`<em class="${d<0?'ko':'ok'}">${d>0?'+':'−'}${Math.abs(d)}</em>`:''}</span><i><i></i></i><small>${n}</small></button>`}).join('')}</div>`;
/* raccourcis : d'abord ce qui presse, puis ce qui vient de s'ouvrir, puis des idées qui changent chaque année */
function rac21(){if(S.fin||S.age<3)return'';const L=[],vu=new Set,pl=(e,n,a,u)=>{if(!vu.has(a)&&L.length<9){vu.add(a);L.push([e,n,a,u])}};
 const h=document.createElement('div');h.innerHTML=afaire();h.querySelectorAll('button[data-a]').forEach(b=>{const i=b.querySelector('.px'),t=b.querySelector('b')?.textContent||b.textContent;if(!CAL18.includes(t))pl(i?.outerHTML||px('⭐'),t,b.dataset.a,b.classList.contains('urg')?2:1)});
 if(S.pris>0)return ra21(L);const T=tous21().filter(x=>S.age>=x[4]&&(!x[6]||x[6]()));
 for(const x of T.filter(neuf21).slice(0,3))pl(px(x[2]),x[1],'va21:'+x[0],3);
 const n=(S.age*7+(S.gr||0)%53)%Math.max(1,T.length);for(let i=0;i<T.length&&L.length<8;i++){const x=T[(n+i*5)%T.length];if(!['proches','budget','credit'].includes(x[0]))pl(px(x[2]),x[1],'va21:'+x[0],0)}return ra21(L)}
const ra21=L=>L.length?`<div class="ra21">${L.map(([e,n,a,u])=>`<button data-a="${a}" class="${['','info','urg','neuf'][u]}"><i class="ic">${e}${u>1?'<u></u>':''}</i><b>${n}</b></button>`).join('')}</div>`:'';
VUE.vie=()=>{const a=S.age,att=S.att?.length,t=titre18(a),d=derN();let tx=att?'':d?.[1]||'';const D=att?S.att.find(q=>cle18(q)===S.tit?.[a])||S.att[0]:null;if(D)try{tx=court18(mots(DLG[D.d](D).t||''))}catch{}
 return`<button class="ep21" data-a="page:histoire"><b>${esc(t||(a?CAL18[(a*5+(S.gr||0)%89)%CAL18.length]:'Le premier jour'))}</b>${tx?`<span>${esc(tx)}</span>`:''}</button>${jau21()}${rac21()}`};
/* ---------- une seule touche par année : l'âge change, puis l'histoire commence toute seule ---------- */
REG.gen??=0;let au21=null;const stop21=()=>{clearTimeout(au21);au21=null;document.body.classList.remove('auto')};
const an21=A.an;A.an=()=>{const r=an21();if(S&&S.att?.length&&!page){document.body.classList.add('auto');clearTimeout(au21);const N=S;au21=setTimeout(()=>{au21=null;document.body.classList.remove('auto');if(S===N&&!page&&S.tab==='vie'&&S.att?.length&&!occupe){A.lance18();vue()}},D3.ok&&!REG.calme?2100:900)}return r};
document.addEventListener('pointerdown',e=>{if(au21&&!e.target.closest('#go18'))stop21()},true);
const lan21=A.lance18;A.lance18=()=>{stop21();return lan21()};
/* ---------- onglets ---------- */
{const N={vie:['Accueil','🏠'],proches:['Proches','👪'],agir:['Activités','🎯'],travail:['Travail','💼'],monde:['Monde','🌍']};for(const k in N)TABS[k]=[N[k][0],TABS[k]?.[1]||'',N[k][1]]}
IE.plume='💬';TIT.agir='Activités';TIT.travail='Travail';TIT.proches='Tes proches';
const TE21={passions:'🎨',corps:'💪',creer:'📚',style:'👗',chez:'🛋️',ecrans:'📱',papiers:'🪪',temps:'⏳',sorties:'🎉',rencontre:'💘',animaux:'🐶',voyage:'✈️',jeu:'🎰',ombre:'🕶️',offres:'💼',missions:'🔧',chasse:'🎧',etudes:'🎓',biz:'🏢',pol:'🗳️',budget:'🧾',epargne:'🐷',bourse:'📈',immo:'🏘️',tresors:'💎',auto:'🚗',credit:'💳',compo:'🥧'};
tit=(tab,n)=>`<div class="tit"><button data-a="sub:${tab}:" aria-label="Retour"><svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2L2 10l8 8"/></svg></button>${px(TE21[sub[tab]]||'')}<h2>${n}</h2></div>`;
retour=(t='Retour')=>`<button class="bt ret" data-a="fermer">${t}</button>`;
/* ---------- habillage des scènes ---------- */
/* ce que la réponse touche, sans dire si c'est en bien ou en mal */
const enjeu21=c=>{const o=[];const f=s=>{if(typeof s!=='string')return;for(const x of s.split(' ')){const k=/^e-/.test(x)?'💸':x[0]==='e'&&/^e\d/.test(x)?'💶':SP[x[0]]&&/^[a-z]-?\d/.test(x)?SP[x[0]]:/^[A-Z]-?\d/.test(x)?'💞':x[0]==='%'?'🌟':'';if(k&&!o.includes(k))o.push(k)}};if(!c||typeof c[1]==='function')return o;if(c.length>3){f(c[2]);f(c[4])}else f(c[1]);return o.slice(0,3)};
function scene21(){const sh=$('sheet');if(!S||page)return;
 if(S.res&&!S.fin){const f=sh.querySelector('.fx');if(f)f.innerHTML=S.res.d.filter(x=>x[1]).slice(0,6).map(([n,v,u],i)=>`<span class="${v<0?'no':''}" style="--i:${i}">${px(picN(n,v))}<b>${esc(sg(v)+u)}</b><small>${esc(n==='Argent'?'argent':/^(Moral|Santé|Cerveau|Charme|Réputation|Salaire|Abonnés)$/.test(n)?n.toLowerCase():n)}</small></span>`).join('');const g=sh.querySelector('.go');if(g)g.textContent='Continuer';return}
 if(S.q.length){let D;try{D=DLG[S.q[0].d](S.q[0])}catch{}sh.querySelectorAll('.ch button[data-a^="c:"]').forEach(b=>{if(b.querySelector('.ic'))return;const c=D?.c?.[+b.dataset.a.slice(2)],sp=b.querySelector('span'),t=sp?.firstChild?.textContent||b.textContent,E=enjeu21(c);b.insertAdjacentHTML('afterbegin',`<i class="ic">${px(c?.pic||picC(t))}</i>`);const em=b.querySelector('em');if(em){const m=em.textContent.match(/(\d+)\s*%/);if(m){em.innerHTML=`${m[1]} %`;em.setAttribute('aria-label',m[1]+' % de chance')}}const id=[...(sp?.querySelectorAll('.ind')||[])].find(x=>/^[+−-] /.test(x.textContent));if(id){/* le don « sens » : on voit aussi si c'est en bien ou en mal */const R={moral:'😊','santé':'❤️',cerveau:'🧠',charme:'✨',argent:'💶'};id.className='enj sur';id.innerHTML=id.textContent.split(',').map(x=>{const m=x.trim().match(/^([+−-])\s*(.+)$/);return m?`<span class="${m[1]==='+'?'ok':'ko'}">${m[1]==='+'?'+':'−'}${px(R[m[2]]||'💞')}</span>`:''}).join('')}else if(E.length&&sp)sp.insertAdjacentHTML('beforeend',`<small class="enj">${E.map(e=>px(e)).join('')}</small>`)})}}
const vue21=vue;vue=function(){vue21();const b=document.body;if(!S){return}
 /* onglets en dessins */
 document.querySelectorAll('#tabs [data-a^="tab:"]').forEach(t=>{const k=t.dataset.a.slice(4),x=TABS[k],n=t.querySelector('i:last-child')?.outerHTML||'';if(x?.[2])t.innerHTML=px(x[2])+`<span>${x[0]}</span>`+(/<i>\d/.test(n)?n:'')});
 $('alb').innerHTML=px('⚙️');const c=$('cash');if(c&&!c.querySelector('.px'))c.insertAdjacentHTML('afterbegin',px('💶'));
 const g=$('go18');if(g&&!S.prs?.gu){const at=S.att?.length;g.innerHTML=(at?px('🎬')+'<span>C\'est parti</span>':px('🎂')+`<span>Avoir ${S.age+1} an${S.age?'s':''}</span>`)+'<i></i>'}
 scene21();typo9();
 if(D3.ok&&pti18()&&b.dataset.e==='acc')T3.S.bas=$('panel').offsetHeight+6};
/* un résultat se passe aussi en touchant l'image */
$('scene').addEventListener('click',e=>{if(S&&S.res&&!page&&!S.fin&&!occupe&&!e.target.closest('button')){A.ok();vue()}});
/* le compteur d'argent garde son dessin */
const com21=compte;compte=function(v){const e=$('cash');let t=e.querySelector('b');if(!t){e.innerHTML=px('💶')+'<b></b>';t=e.querySelector('b')}const d=cashVu??v;cashVu=v;clearInterval(compte.t);if(d===v||matchMedia('(prefers-reduced-motion:reduce)').matches){t.textContent=eurH(v);return}const t0=performance.now();compte.t=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/650);t.textContent=eurH(d+(v-d)*(1-(1-k)**3));if(k>=1)clearInterval(compte.t)},33)};
const des21=dessine;dessine=function(){des21();if(D3.ok&&S&&!page&&S.tab==='vie'&&document.body.dataset.e==='acc'&&pti18())T3.S.bas=$('panel').offsetHeight+6};
/* guide : une phrase, un dessin, un bouton */
GUIDE.length=0;GUIDE.push([0,'vie','Bienvenue dans ta vie','Touche le gros bouton : tu prends un an, et il se passe des choses. Entre deux années, fais ce que tu veux.'],[3,'agir','Tout est ici','Touche un dessin pour essayer. Chaque point est une énergie : tu en as quelques-unes par an.'],[6,'monde','Le monde','Fais tourner la planète, ou ouvre ta ville.'],[9,'proches','Tes proches','Les liens baissent avec le temps. Passe voir quelqu\'un une fois par an.'],[16,'travail','Le travail','Études, emplois, entreprises : tout se construit ici.'],[18,'argent','Ton argent','Budget, épargne, maison : touche ton solde pour revenir ici.']);
/* précharger les dessins les plus vus */
setTimeout(()=>{const s=new Set(Object.values(SP));Object.values(TABS).forEach(t=>t[2]&&s.add(t[2]));tous21().forEach(x=>s.add(x[2]));['🎂','🎬','💶','⚙️','🔒','👉','👍','🙅','💬','❓','🤝','🎁','🏃','🧘','💞','💸'].forEach(e=>s.add(e));for(const e of s){const i=new Image;i.src=`p/${hexP(e)}.webp`}},1200);
if(S||page)vue();
