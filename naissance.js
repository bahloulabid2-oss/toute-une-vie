/* La naissance, vécue de l'intérieur : tu ouvres les yeux, tes parents se disputent ton prénom, et tu choisis qui tu seras un jour.
   Les réglages détaillés existent toujours, mais ils ne sont plus la porte d'entrée. */
let NA=null;
(()=>{
const R9=()=>Math.random(),MER=()=>S.P.find(p=>p.k==='mere'),PER=()=>S.P.find(p=>p.k==='pere'),d3=()=>D3.ok;
/* où tu arrives, selon ta première carte */
const LIC={taxi:'route',marche:'halles',scene:'concert',cirque:'concert',bateau:'port',neige:'neige',caserne:'garage',village:'maison',noble:'loft',avion:'arene',eclipse:'aube',lune:'nuit',orage:'nuit'};
const MAMF=['Huguette','Paulette','Ginette','Yvonne','Raymonde','Odette','Germaine','Zohra','Josiane','Bernadette','Fernande','Lucette'],MAMG=['Marcel','Raymond','Gaston','Roger','Lucien','Fernand','Abdallah','Gérard','Maurice','Robert','Edmond','Norbert'];
for(const n of MAMF)FEM.add(n);window.MAM9=[MAMF,MAMG];
/* ---------- l'hérédité : un peu de l'un, un peu de l'autre, et une surprise */
const TETF={lisse:['long01','lisse','milong','boucle','ponytail01','toigo_blunt_bob','cortu_straight_bangs','bob01','braid01','rideau','couettes','tresses2','hqueue'],frise:['afro01','volume','frise','tresses2','hqueue','couettes','boucle']},TETG={lisse:['short01','short02','short03','short04','raie','milong','degrade'],frise:['crepu','afro01','frise','degrade']};
const AQ={taxi:'au chauffeur. Trois fois.',marche:'au fromager. Puis au fromage.',cirque:'au clown. Le clown pleure aussi.',avion:'à tout l\'avion, au micro.',scene:'à tout le premier rang.',bateau:'au capitaine. Puis à la mer.',neige:'à un pompier. Puis à la luge.',caserne:'à toute la caserne.',village:'à tout le village. C\'est vite fait.',match:'à tout l\'étage. L\'étage regardait le match.'};
const teint=(a,b)=>{const L=[a,b],z=R9();if(z<.36)return a;if(z<.72)return b;const m=(PEAU3V.map((c,i)=>[i,c]).map(([i,c])=>[i,Math.abs(lum(c)-(lum(PEAU3V[a])+lum(PEAU3V[b]))/2)+(PEAU3[i][0].slice(0,3)===PEAU3[L[R9()<.5?0:1]][0].slice(0,3)?0:.08)]).sort((x,y)=>x[1]-y[1]));return m[0][0]};
const lum=c=>[1,3,5].reduce((t,i,k)=>t+parseInt(c.slice(i,i+2),16)/255*[.3,.59,.11][k],0);
/* les cheveux : ceux d'un parent, ou une teinte voisine. Un enfant roux ou blond demande un parent clair, et une peau claire */
const cheveuxDe=(nat,lu,fr)=>{if(fr||lu<.5)return Math.min(2,nat.length&&R9()<.8?pick(nat):ri(0,1));const a=nat.length?pick(nat):ri(0,4);if(R9()<.72)return a;const V={0:[0,1],1:[0,1,2],2:[1,2,3],3:[2,3,4],4:[3,4,7],5:[3,5,6],6:[5,6,7],7:[4,7,8],8:[7,8,4],9:[7,8]};if(nat.length>1&&nat.every(c=>c>2)&&R9()<.12)return 6;return pick(V[a]||[a])};
/* les enfants déjà nés : plus de petit roux à la peau foncée quand personne n'est roux dans la famille */
{const m0=migre;migre=function(s){const r=m0(s);try{const clair=r.look&&app(r.look,{n:r.nom}).hc>4||(r.P||[]).some(p=>p.k==='couple'&&app(p.look,{n:p.n,k:p.k}).hc>4);if(!clair)for(const p of r.P||[])if(p.k==='enfant'||p.k==='petit'){const a=app(p.look,{n:p.n,k:p.k});if(a.hc>2&&a.hc<10&&lum(PEAU3V[a.p]||'#888888')<.5){const d=JSON.parse(JSON.stringify(a));d.hc=grn(p.n+p.i)%2;p.look={...p.look,d3:d}}}}catch{}return r}}
function enfantDe(s,A_=app(MER().look,{n:MER().n,k:'mere'}),B_=app(PER().look,{n:PER().n,k:'pere'})){const l=allure(),d=clone(vers3(l,{n:'n'+R9(),sx:s}));
 d.s=s;d.p=teint(A_.p,B_.p);const fr=PEAU3[d.p][0]==='african',nat=[A_.hc,B_.hc].filter(c=>c<10);d.hc=cheveuxDe(nat,lum(PEAU3V[d.p]),fr);d.y=R9()<.85?pick([A_.y,B_.y]):ri(0,5);
 for(const k in d.d){const v=(R9()<.5?A_:B_).d?.[k];if(v!=null)d.d[k]=+Math.max(-.9,Math.min(.9,v*.55+d.d[k]*.45)).toFixed(2)}
 d.h=pick((s?TETG:TETF)[fr||R9()<.15?'frise':'lisse']);d.barbe=s&&R9()<.38?pick(['pleine','bouc','moustache','trois','ombre']):0;d.lu=R9()<.16?pick(LUN3.slice(1)):'';d.tat=[];d.mq=0;d.pi=0;if(d.vt.ens)delete d.vt.ens;d.vt.tete={i:'nu',c:'#1f3a5f'};
 const c=TISSU[ri(0,TISSU.length-1)];d.vt.haut={i:pick(s?['tee','chemise','sweat','teel','hoodie','pull','polo','tlong']:['teef','chemf','sweat','tee','hoodie','pull','teev','roule']),c};return{...l,b:0,d3:d,acc:{}}}
globalThis.enfant9=enfantDe;const trio=()=>[0,1,2].map(()=>enfantDe(NA.s));
/* ---------- le déroulé */
const depart=()=>{if(S&&!S.fin)garde9();const L=neo.defi;S=null;cashVu=null;mir=null;neo={nom:'',lieu:pick(Object.keys(LIEUX)),mil:pick([0,1,1,2]),look:null,tr:[],defi:L,ori:window.tirO9&&!L?tirO9():null};window.peup9?.(neo.ori);neo.look=allure();if(neo.ori)neo.lieu=pick(['ville','ville','cite','village',villO(neo.ori.p,neo.ori.v).eau==='m'?'mer':'cite']);page='creer';if(d3())A.lkr();else neo.nom=pick(BB);A.go({nom:neo.nom||pick(BB),look:{...clone(neo.look),acc:{}},lieu:neo.lieu,mil:neo.mil});S.tir=0;NA={e:'noir',y:0,g:S.gr,s:null,re:''};cv=[0];if(page!=='debut')page='nais9';sauve9()};
/* le personnage est déjà créé : on naît, et les parents le reconnaissent */
globalThis.depart9=o=>{if(S&&!S.fin)garde9();S=null;cashVu=null;mir=null;neo.defi=o.defi;page='creer';A.go({nom:o.nom,look:{...clone(o.look),acc:{}},lieu:o.lieu,mil:o.mil});S.nom=o.nom;if(o.mil!=null)S.mil=o.mil;if(o.tr?.length)S.tr=[...o.tr,...TRAITS.map(x=>x[0]).filter(k=>!o.tr.includes(k))].slice(0,2);S.tir=0;const s=app(S.look,{n:S.nom}).s;NA={e:'noir',y:0,g:S.gr,s,re:'',fait:1,nomme:1};NA.noms=prenoms();S.nom2=NA.noms[2];cv=[0];if(page!=='debut')page='nais9';sauve9()};
const sauve9=()=>{try{S.nai=NA&&{e:NA.e,s:NA.s}}catch{}};
const circ=()=>parId(CIRC,S.circ)||CIRC[0];
/* le film se termine : on est dans la chambre */
const fin0=A.finD;A.finD=()=>{fin0();if(NA&&S&&NA.g===S.gr)page='nais9'};
const cre0=A.creer;A.creer=()=>{if(!NA?.det)depart();else return cre0()};
const nou0=A.nouv;A.nouv=()=>{if(S&&!S.fin&&!conf('nouv'))return;depart()};
if(A.releverd){const r0=A.releverd;A.releverd=()=>{r0();depart()}}
const prenoms=()=>{const s=NA.s,L=BB.filter(n=>(MIXTE.has(n)||(FEM.has(n)?0:1)===s)&&!S.P.some(p=>p.n===n)).sort(()=>R9()-.5);return[L[0],L[1],pick(s?MAMG:MAMF)]};
const suite=(e,re='')=>{NA.e=e;NA.re=re;NA.k=(NA.k||0)+1;sauve9()};
Object.assign(A,{
 n9y(){NA.y++;SON9.bruit(NA.y>2?'bebe':'coeur',.6);if(NA.y>2){suite(NA.fait?'pret':'sexe');acteN([{q:'moi',n:'rire',t:.5},{q:'pe',n:'rire',t:1.1}])}},
 n9s(v){NA.s=v==='2'?(R9()<.5?0:1):+v;NA.noms=prenoms();NA.tr=trio();for(const l of NA.tr)portN(l);suite('nom',v==='2'?`« C'est ${NA.s?'un garçon':'une fille'} ! » Papa avait parié l'inverse.`:`« ${NA.s?'Un garçon':'Une fille'} ! » Papa le répète ${AQ[S.circ]||'à une infirmière. Puis à une plante.'}`);acteN([{q:'pe',n:'joie',t:.1},{q:'moi',n:'coeur',t:.3},{q:'pe',n:'parle',car:50,avec:'moi',t:2.4}]);SON9.bruit('bravo',.35)},
 n9n(i){i=+i;if(i===3){NA.libre=1;setTimeout(()=>$('nai9')?.focus(),60);return}const n=NA.noms[i];nomme(n,[`« ${n}. » Papa le dit tout bas, pour essayer. « Bon. J'y avais pensé aussi. »`,`« ${n}. » Maman soupire. Puis elle sourit. « D'accord. ${n}. »`,`« ${n} ! » Ta grand-mère l'apprend par téléphone. On l'entend depuis le couloir.`][i],i)},
 n9ok(){const n=($('nai9')?.value||'').trim().replace(/[<>]/g,'').slice(0,14);if(!n){$('nai9')?.focus();return 1}nomme(n[0].toUpperCase()+n.slice(1),`« ${n[0].toUpperCase()+n.slice(1)}. » Personne n'y avait pensé. Personne n'ose le dire.`,3)},
 n9r(){NA.libre=0},
 n9k(){SON9.bruit('bravo',.35);pose9()},
 n9t(){NA.tr=trio();for(const l of NA.tr)portN(l);bip(420,520)},
 n9v(i){S.look={...clone(NA.tr[+i]),acc:{}};S.k3=null;pose9()},
 n9d(){const l=NA.tr[0];NA.det=1;neo.look={...clone(l),acc:{}};neo.nom=S.nom;neo.lieu=S.lieu;neo.mil=S.mil;neo.tr=[...(S.tr||[])];neo.sx=NA.s;at='vis';apA=25;page='creer'},
 n9x(){NA.s??=R9()<.5?0:1;if(NA.e!=='moi'&&!NA.fait){const N=prenoms();if(!NA.nomme)nomme(pick(N.slice(0,2)),'',4)}if(!NA.fait)S.look={...clone(NA.tr?.[0]||enfantDe(NA.s)),acc:{}};pose9()}});
const nomme=(n,re,i)=>{S.nom=n;NA.nomme=1;NA.libre=0;S.nom2=i===2?pick(NA.noms?.slice(0,2)||[]):NA.noms?.[2]||pick(NA.s?MAMG:MAMF);suite('moi',re);bip(523,659,784);acteN([{q:'moi',n:'oui',t:.2},{q:'pe',n:i===0?'hausse':'coeur',t:.5},{q:'moi',n:'parle',car:40,t:1.6}])};
/* on garde les parents et la carte de naissance ; il reste le don et la faille à retourner */
const pose9=()=>{NA=null;delete S.nai;cv=[0];S.tir=S.defi||S.jr9?0:2;page='cartes';bip(440,554)};
const nai0=A.naitre;A.naitre=()=>{if(!NA?.det)return nai0();const v=($('nom')?.value||neo.nom||'').trim();if(v)S.nom=v[0].toUpperCase()+v.slice(1);S.look={...clone(neo.look),acc:{}};S.lieu=neo.lieu;if(neo.mil!=null)S.mil=neo.mil;if(neo.tr?.length)S.tr=[...neo.tr,...TRAITS.map(x=>x[0]).filter(k=>!neo.tr.includes(k))].slice(0,2);pose9()};
const fer0=A.fermer;A.fermer=()=>{if(page==='creer'&&NA?.det){NA.det=0;page='nais9';return}return fer0()};
/* retirer ses cartes ne change pas l'endroit où l'on vient de naître */
A.retire=()=>{S.tir--;const c=S.circ,g=S.gr;S.gr=Math.random()*2147483647|0;S.dz=null;S.voie=null;tirage(S);S.circ=c;cv=[0]};
/* ---------- l'écran */
const portN=l=>{const c=cfg3(l,25,{n:S.nom});return imgP('N'+grn(JSON.stringify(c)),()=>T3.photo(c,{px:240,h:330,cadre:'carte',hum:'bien',pose:'photo'}),'pn9')};
const bou=(a,ic,t,s='')=>`<button data-a="${a}"><i class="ic">${px(ic)}</i><span>${t}${s?`<small class="ind">${s}</small>`:''}</span></button>`,re=()=>NA.re?`<p class="re9">${esc(NA.re)}</p>`:'';
FEU.nais9=()=>{if(!NA||!S)return'';const c=circ(),e=NA.e;
 if(e==='noir')return`<p class="q">${['Il fait noir. Il fait chaud. Un cœur bat, tout près.',`${esc(c[1])}. Et soudain, beaucoup trop de lumière.`,'Il y a des voix. Des formes. Tout est flou, tout est immense.'][NA.y]}</p><div class="ch"><button class="go" data-a="n9y">${['Ouvrir les yeux','Encore','Regarder mieux'][NA.y]}</button></div>`;
 if(e==='sexe')return`<p class="q">Deux grandes têtes se penchent. L'une pleure. L'autre aussi, mais dit que c'est la lumière. Tes parents.</p><div class="ch">${bou('n9s:0','@gender-female.p','« C\'est une fille »')}${bou('n9s:1','@gender-male.b','« C\'est un garçon »')}${bou('n9s:2','@dice-five.y','Laisser faire le hasard')}</div>`;
 if(e==='nom')return re()+(NA.libre?`<p class="q">Un prénom qui n'est sur aucune liste.</p><div class="nln"><input id="nai9" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Ton prénom" aria-label="Ton prénom"><button class="go" data-a="n9ok">C'est ça</button></div><button class="npa" data-a="n9r">Revoir les propositions</button>`:`<p class="q">Neuf mois qu'ils cherchent un prénom. Toujours pas d'accord.</p><div class="ch">${bou('n9n:0','@heart.r',`Maman veut « ${esc(NA.noms[0])} »`)}${bou('n9n:1','@heart.b',`Papa préfère « ${esc(NA.noms[1])} »`)}${bou('n9n:2','@envelope-simple.y',`Mamie a écrit « ${esc(NA.noms[2])} »`)}${bou('n9n:3','@pencil-simple.g','Un autre prénom')}</div>`);
 if(e==='pret')return`<p class="q">${NA.s?'« C\'est un garçon ! »':'« C\'est une fille ! »'} Maman te regarde longtemps. « ${esc(S.nom)}. » Papa le répète tout bas, pour essayer. Ça te va déjà très bien.</p><div class="ch"><button class="go" data-a="n9k">Bonjour, ${esc(S.nom)}</button></div>`;
 return re()+`<p class="q">Maman plisse les yeux. Elle essaie de voir qui tu seras dans vingt-cinq ans.</p><div class="ntr">${NA.tr.map((l,i)=>`<button data-a="n9v:${i}" aria-label="Visage ${i+1}">${d3()?portN(l):tete(l,25)}</button>`).join('')}</div><div class="nli"><button data-a="n9t">${px('@arrows-clockwise.b')}D'autres visages</button><button data-a="n9d">${px('@sliders-horizontal.b')}Tout choisir</button></div>`};
/* paupières, brume et mobile, posés sur l'image */
const MOB='<svg viewBox="0 0 390 190" aria-hidden="true"><path d="M195-10v52M80 60q115-46 230 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><g class="m1"><path d="M82 58v50" stroke="currentColor" stroke-width="3"/><circle cx="82" cy="128" r="22" fill="#ffc531"/></g><g class="m2"><path d="M195 42v66" stroke="currentColor" stroke-width="3"/><path d="M195 106l9 19 21 3-15 14 4 21-19-10-19 10 4-21-15-14 21-3z" fill="#ff7f9f"/></g><g class="m3"><path d="M308 58v44" stroke="currentColor" stroke-width="3"/><path d="M322 104a22 22 0 1 0 8 33 18 18 0 0 1-8-33z" fill="#7fb6ff"/></g></svg>';
function voile(){let p=$('pau9');if(page!=='nais9'||!NA){p?.remove();return}if(!p){p=document.createElement('div');p.id='pau9';p.innerHTML=`<div class="nmo">${MOB}</div><i></i><i></i>`;$('scene').append(p)}const y=NA.e==='noir'?NA.y:3;p.dataset.y=y;$('scene').dataset.y9=y}
const vueN=vue;vue=function(){vueN();document.body.classList.toggle('nais9',page==='nais9');voile();if(page!=='nais9')delete $('scene').dataset.y9;let s=$('pas9x');if(page==='nais9'&&NA&&NA.e!=='noir'){if(!s){s=document.createElement('button');s.id='pas9x';s.dataset.a='n9x';s.textContent='Passer';$('scene').after(s)}}else s?.remove()};
const etaN=etat9;etat9=function(){etaN();if(page==='nais9'||page==='pas9')document.body.dataset.e='ev'};
const acteN=L=>{if(d3()&&!REG.calme)setTimeout(()=>{try{T3.joue(L)}catch{}},120)};
let vuN='';const desN=dessine;dessine=function(){if(page!=='nais9'||!NA||!S)return desN();if(!d3()){return desN()}
 const m=MER(),d=PER();T3.monte($('scene'));T3.surPeau(null);T3.S.haut=0;T3.S.cin=1;T3.S.nb='';T3.S.retour=1;T3.S.plein=1;T3.S.rap=1;T3.S.bas=Math.max(120,Math.min($('scene').clientHeight*.62,$('panel').offsetHeight-60));$('art').innerHTML='';$('pins')?.remove();$('equ')?.remove();$('meteo').innerHTML='';$('meteo').dataset.s='';
 const k='N9'+S.gr,l=LIC[S.circ]||'hopital',pi=PIE[l];
 T3.decor({lieu:l,...(pi?{piece:pieceD(pi,0)}:{}),nuit:/orage|lune|panne/.test(S.circ)?1:0,cadre:'berceau',gens:[{id:'moi',c:cfgP(m),pose:'penche',hum:'gai',x:-.20,z:.02,y:.03,ry:.12},{id:'pe',c:cfgP(d),pose:'penche',hum:NA.e==='noir'?'bien':'gai',x:.21,z:-.03,y:-.06,ry:-.12}],betes:[],vif:false,net:vuN!==k});vuN=k;cle3='N9'};
/* une partie quittée pendant la naissance reprend à la carte suivante, sans rien perdre */
if(S?.nai&&!S.age&&!S.cok){NA=null;delete S.nai;cv=[0];page='cartes';vue()}
})();
/* ---------- la première année : tes premiers pas, joués pour de vrai, puis ton premier mot, gardé toute la vie ---------- */
(()=>{
const M=()=>S.P.find(p=>p.k==='mere'&&p.v),D=()=>S.P.find(p=>p.k==='pere'&&p.v),N0=9;let P=null;
const QUI={M:['maman','me'],D:['papa','pe'],T:['la télécommande','']};
const an0=annee;annee=function(...z){const r=an0.apply(this,z);try{if(S&&!S.fin&&S.age===1&&!S.f.pas9&&M()&&D()){S.vu.push('pas','mot','mot_b','mot_c');S.q=S.q.filter(q=>q.d!=='ev'||!['pas','mot','mot_b','mot_c'].includes(q.id)).slice(0,0);S.q.push({d:'pas9'})}else if(S&&!S.fin&&S.age===2&&!S.mot&&(M()||D())){S.q=S.q.filter(q=>q.d!=='ev').slice(0,1);S.q.unshift({d:'mot9'})}else if(S&&!S.fin&&S.age===9&&S.nom2&&!S.f.nom2){S.f.nom2=1;if(S.q.length>1)S.q.length=1;S.q.push({d:'nom2'})}}catch(e){console.warn(e)}return r};
const va=(k)=>()=>{P={k,n:0,b:0,d:'',t:0,s:'',x:0};page='pas9';return null};
DLG.pas9=()=>({w:'salon',k:'Tes premiers pas',neutre:1,t:'Tu es debout. Personne ne sait comment c\'est arrivé, toi non plus. En face, on te tend les bras. Plus personne ne respire.',c:[Object.assign(['Marcher vers maman',va('M')],{pic:'@heart.r'}),Object.assign(['Marcher vers papa',va('D')],{pic:'@heart.b'}),Object.assign(['Marcher vers la télécommande',va('T')],{pic:'@television-simple.n'})]});
const MOTS={M:['Un pas. Maman met la main sur sa bouche.','Deux. Elle ne filme même pas.','Trois. Ses yeux brillent.','Tu tangues. Elle ne bouge pas. Elle attend.','Encore un. Elle avance ses mains.','Presque. Tu sens son parfum.'],D:['Un pas. Papa dit « oh ». Puis plus rien.','Deux. Il filme. Il filme son pouce.','Trois. Il chuchote : « Allez, allez, allez. »','Tu tangues. Il tangue avec toi.','Encore un. Il a posé le téléphone.','Presque. Il pleure. Il dira que c\'est une allergie.'],T:['Un pas. Tes parents ouvrent les bras.','Deux. Tu regardes par-dessus leur épaule.','Trois. Ils se retournent. « Non. Pas possible. »','Tu tangues. L\'objectif est noir, avec des boutons.','Encore un. Papa essaie de t\'attraper. Trop lent.','Presque. Tu n\'as jamais voulu quelque chose aussi fort.']},
BOUM=['Boum. Tu regardes autour de toi. Personne n\'a rien vu. Tout le monde a tout vu.','Boum. La couche a fait son travail.','Boum. Tu restes par terre une seconde. C\'était prévu.','Boum. Le tapis est très confortable, en fait.'];
const but9=6,X0=()=>P.k==='T'?0:P.k==='M'?.20:-.20,X1=()=>P.k==='T'?0:P.k==='M'?-.27:.27,Z0=()=>P.k==='T'?-.55:.12,Z1=()=>P.k==='T'?.62:.12;
const place9=()=>{const k=Math.min(1,P.n/but9);return{x:X0()+(X1()-X0())*k,z:Z0()+(Z1()-Z0())*k}};
FEU.pas9=()=>{if(!P)return'';const f=P.f,s=P.d==='g'?'d':'g';return`<div class="npr" role="img" aria-label="${P.n} pas sur ${but9}">${[...Array(but9)].map((_,i)=>`<i class="${i<P.n?'ok':''}"></i>`).join('')}</div><p class="q">${esc(P.s||`Un pied, puis l'autre. Pas trop vite.`)}</p><div class="npi"><button data-a="p9g" class="${!P.n||s==='g'?'att':''}"${f?' disabled':''}>${px('@footprints.b')}Pied gauche</button><button data-a="p9d" class="${P.n&&s==='d'?'att':''}"${f?' disabled':''}>${px('@footprints.b')}Pied droit</button></div>`};
const vib=n=>{try{navigator.vibrate?.(n)}catch{}};
function pied(c){if(!P||P.f)return 1;const t=performance.now(),vite=P.t&&t-P.t<230;P.t=t;
 if(P.d===c||vite){P.b++;P.n=Math.max(0,P.n-1);P.d='';P.s=vite&&P.d!==c&&P.b%2?'Boum. Trop vite. Tes pieds ne se connaissent pas encore.':BOUM[(P.b-1)%BOUM.length];P.f=1;vib(40);SON9.bruit('pose',.6);bip(150,110);if(D3.ok){T3.posture('moi','bebe');T3.joue([{q:'me',n:'sursaut',t:0},{q:'pe',n:'sursaut',t:.1}])}const p=P;setTimeout(()=>{if(P===p&&page==='pas9'){P.f=0;P.t=0;if(D3.ok)T3.posture('moi','debout');vue()}},REG.calme?500:950);return}
 P.d=c;P.n++;P.s=MOTS[P.k][P.n-1];vib(12);bip(300+P.n*50);if(D3.ok)T3.joue([{q:'moi',n:'va',but:place9(),t:0}]);
 if(P.n>=but9){P.f=1;const p=P;setTimeout(()=>{if(P===p&&page==='pas9')arrive()},REG.calme?300:1100)}}
function arrive(){const k=P.k,b=P.b,m=S.age;S.f.pas9=k;page='';SON9.bruit('bravo',.6);confettis();
 const fin=b?` ${b===1?'Une chute':b+' chutes'}, aucune excuse.`:' Sans tomber. Ça ne se reproduira plus.';
 const[t,fx]={M:['Tu tombes dans ses bras. Elle te serre trop fort. Tu te laisses faire. Papa applaudit, puis il demande une revanche.','M14 D4 m10'],D:['Il t\'attrape, il te soulève, il te cogne au plafonnier. Tout doucement. Maman dit « attention ». Trop tard.','D14 M4 m10'],T:['Tu l\'as. Tu appuies. La télé s\'allume sur un match. Papa dit : « C\'est mon enfant. » Maman ne dit rien.','c8 m9 r4 D3']}[k];
 const d=applique(fx);dire(t+fin,d,'salon');note(`Tes premiers pas, vers ${QUI[k][0]}.${fin}`,'cle');react='';P=null;vue()}
Object.assign(A,{p9g(){return pied('g')},p9d(){return pied('d')}});
document.addEventListener('keydown',e=>{if(page!=='pas9'||!P)return;const c=e.key==='ArrowLeft'?'g':e.key==='ArrowRight'?'d':'';if(c){e.preventDefault();if(pied(c)!==1)vue()}});
/* la scène : tes parents accroupis, toi debout, une caméra à ta hauteur */
let vuP='';const des0=dessine;dessine=function(){const q=page==='pas9'||!page&&S&&!S.fin&&(S.q[0]?.d==='pas9'||S.res&&S.f.pas9&&S.age===1&&vuP);if(!q||!D3.ok||!M()||!D()){vuP='';return des0()}
 const k=P?.k||S.f.pas9||'M',g=[{id:'moi',c:cfg3(S.look,1.7,{n:S.nom}),pose:'debout',hum:'gai',...(P?place9():S.res?{x:k==='T'?0:k==='M'?-.27:.27,z:k==='T'?.62:.12}:{x:0,z:-.1}),ry:0},{id:'me',c:cfgP(M()),pose:'accueille',hum:'gai',x:-.70,z:0,ry:.95},{id:'pe',c:cfgP(D()),pose:'accueille',hum:'gai',x:.70,z:0,ry:-.95}];if(P)g[0].ry=k==='T'?0:k==='M'?-1.15:1.15;
 T3.monte($('scene'));T3.surPeau(null);T3.S.haut=0;T3.S.cin=1;T3.S.nb='';T3.S.retour=1;T3.S.plein=1;T3.S.rap=1;T3.S.bas=innerWidth<720?Math.min($('scene').clientHeight*.6,$('panel').offsetHeight-70):20;$('art').innerHTML='';$('pins')?.remove();$('equ')?.remove();$('meteo').innerHTML='';$('meteo').dataset.s='';
 const c='P9'+S.gr;if(page==='pas9'&&vuP===c&&P?.dess)return;if(P)P.dess=1;T3.decor({lieu:'maison',piece:pieceD('salon',1),cadre:'pas',gens:g,betes:[],vif:false,net:vuP!==c});vuP=c;cle3=c};
/* ---------- le premier mot */
const mot9=(m,t,fx)=>()=>{S.mot=m;note(`Ton premier mot : « ${m} ».`,'cle');SON9.bruit('bravo',.4);return[t,applique(fx)]};
DLG.mot9=()=>({w:'salon',k:'Ton premier mot',neutre:1,t:'Silence dans le salon. Tu prends ta respiration. Tout le monde attend ton premier mot.',c:[Object.assign(['« Maman »',mot9('Maman','Maman pleure, filme et envoie la vidéo à 64 personnes. Papa dit que ça ressemblait beaucoup à « papa ».','M12 D-2 m5')],{pic:'@heart.r'}),Object.assign(['« Papa »',mot9('Papa','Papa fait un tour d\'honneur dans le salon. Puis un deuxième. Maman compte les tours.','D12 M-2 m5')],{pic:'@heart.b'}),Object.assign(['« Encore »',mot9('Encore','C\'était à propos de la compote. C\'est devenu une philosophie.','m9 r3')],{pic:'@arrow-clockwise.g'}),Object.assign(['Autre chose',()=>{page='mot9';return null}],{pic:'@pencil-simple.y'})]});
FEU.mot9=()=>`<span class="tag">Ton premier mot</span><p class="q">Tout le monde se penche. Tu ouvres la bouche.</p><div class="nln"><input id="mot9i" maxlength="16" autocomplete="off" enterkeyhint="done" placeholder="Ton premier mot" aria-label="Ton premier mot"><button class="go" data-a="mot9k">Le dire</button></div>`;
A.mot9k=()=>{let m=($('mot9i')?.value||'').trim().replace(/[<>"«»]/g,'').slice(0,16);if(!m){$('mot9i')?.focus();return 1}m=m[0].toUpperCase()+m.slice(1);S.mot=m;page='';note(`Ton premier mot : « ${m} ».`,'cle');SON9.bruit('bravo',.4);dire(`« ${m}. » Un silence. Papa regarde maman. Maman regarde papa. « Il a dit… ? » « Oui. » Personne ne saura jamais d'où ça vient.`.replace('Il a dit','Tu as entendu'),applique('m7 r5 c4'),'salon')};
const eta1=etat9;etat9=function(){eta1();if(page==='mot9')document.body.dataset.e='ev'};
/* ---------- le deuxième prénom, découvert à neuf ans */
DLG.nom2=()=>({w:'ecole',k:'Sur la liste de la classe',t:`La maîtresse lit la liste en entier. « ${S.nom} ${S.nom2}… » Vingt-six têtes se retournent. Tu découvres ton deuxième prénom en même temps que tout le monde.`,log:'ev',c:[['Le porter avec fierté','r8 m5',`À la récré, trois personnes veulent s'appeler ${S.nom2} aussi.`],['Dire que c\'est une erreur','c4 m-1','La maîtresse vérifie. Ce n\'est pas une erreur. C\'est ta grand-mère.'],['Appeler mamie pour la remercier','m8 M4','Elle pleure un peu. Elle dit que c\'était le prénom de quelqu\'un de très bien.']]});
})();
/* ---------- le jeu s'ouvre avec l'âge : un onglet, une jauge à la fois ---------- */
(()=>{
Object.assign(TIE18,{pas9:'Tes premiers pas',mot9:'Ton premier mot',nom2:'Le deuxième prénom'});
const OU={proches:2,agir:3,travail:6,monde:7},JA={m:0,s:0,c:3,r:5};
GUIDE.length=0;GUIDE.push([1,'vie','Bienvenue dans ta vie','Touche le gros bouton : tu prends un an, et il se passe des choses. Entre deux années, fais ce que tu veux.'],[2,'proches','Tes proches','Touche quelqu\'un pour lui parler ou passer du temps ensemble. Les liens baissent quand on les oublie.'],[3,'agir','Tes activités','Touche un dessin pour essayer. Tu as un peu d\'énergie chaque année, pas plus.'],[6,'travail','L\'école','C\'est ici que tout se construit : l\'école d\'abord, les études et le travail ensuite.'],[7,'monde','Le monde','Fais tourner la planète, ou ouvre ta ville.'],[18,'argent','Ton argent','Budget, épargne, maison : touche ton solde pour revenir ici.']);
const vueO=vue;vue=function(){if(S&&OU[S.tab]>S.age)S.tab='vie';vueO();if(!S||S.fin)return;const a=S.age,T=$('tabs'),V=(S.ouv??=a>7?Object.keys(OU):[]);
 if(T){let n=0;T.querySelectorAll('[data-a^="tab:"]').forEach(b=>{const k=b.dataset.a.slice(4),m=OU[k];if(m>a){b.remove();return}n++;if(m&&!V.includes(k)){if(S.tab===k)V.push(k);else b.classList.add('nou9')}if(k==='travail'&&a<16){b.querySelector('span').textContent='École';const i=b.querySelector('.px');if(i)i.outerHTML=px('🎒')}});T.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;T.hidden=n<2;}
 const J=document.querySelector('.ja21');if(J&&a<5){J.querySelectorAll('[data-a^="jau21:"]').forEach(b=>{if(JA[b.dataset.a.slice(6)]>a)b.remove()});J.style.gridTemplateColumns=`repeat(${J.children.length},minmax(0,1fr))`}
 if(S.tab==='travail'&&a<16&&!page){const h=document.querySelector('#titre h1');if(h)h.textContent='L\'école'}};
/* dans les activités, ce qui est trop loin ne s'affiche pas encore */
const agO=VUE.agir;VUE.agir=(...z)=>{const h=agO(...z);if(S.age>=17)return h;const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('button').forEach(b=>{const m=b.textContent.match(/(\d+)\s*ans/);if(m&&+m[1]>S.age+2)b.remove()});d.querySelectorAll('h3,.sec').forEach(t=>{const n=t.nextElementSibling;if(!n||n.matches('h3,.sec')||n.children.length===0&&!n.textContent.trim()){n&&!n.matches('h3,.sec')&&n.remove();t.remove()}});return d.innerHTML};
if(S||page)vue();
})();
