/* La boucle : ce qu'on a fait pour toi, tu le fais à ton tour. Mêmes gestes, mêmes mots, les rôles tournent. */
(()=>{
const pa9=()=>app(S.look,{n:S.nom}).s?'papa':'maman',Maj=t=>t[0].toUpperCase()+t.slice(1),vib=n=>{try{navigator.vibrate?.(n)}catch{}},f9=p=>masc(p)?0:1;
const nomP=p=>p.k==='mere'?'maman':p.k==='pere'?'papa':p.n,mt=(l,ic,...z)=>Object.assign([l,...z],{pic:ic});
/* ---------- une scène montée à la main */
let der='';
function scn(k,o,b=70){T3.monte($('scene'));T3.surPeau(null);T3.S.haut=0;T3.S.cin=1;T3.S.nb='';T3.S.retour=1;T3.S.plein=1;T3.S.rap=1;T3.S.bas=innerWidth<720?Math.max(120,Math.min($('scene').clientHeight*.62,$('panel').offsetHeight-b)):20;$('art').innerHTML='';$('pins')?.remove();$('equ')?.remove();$('meteo').innerHTML='';$('meteo').dataset.s='';T3.decor({...o,vif:false,net:der!==k});der=k;cle3='C9'+k}
globalThis.scn9=scn;
const joue=(L,t=150)=>{if(D3.ok&&!REG.calme)setTimeout(()=>{try{T3.joue(L)}catch{}},t)};
/* ---------- la naissance de ton enfant : cette fois, la grande tête, c'est toi */
const pool=s=>BB.filter(n=>(MIXTE.has(n)||(FEM.has(n)?0:1)===s)&&n!==S.nom&&!S.P.some(p=>p.n===n)).sort(()=>Math.random()-.5);
const defunt=s=>S.P.find(p=>!p.v&&['mere','pere','ami','frat'].includes(p.k)&&(MIXTE.has(p.n)||(f9(p)?0:1)===s));
const beb0=DLG.bebe;
function pret(a){if(a.s9!=null)return;a.s9=Math.random()<.5?0:1;const L=pool(a.s9),d=defunt(a.s9);a.n9=[L[0],L[1],d?d.n:S.nom2&&(app(S.look,{n:S.nom}).s?1:0)===a.s9?S.nom2:L[2]];a.d9=d?nomP(d):a.n9[2]===S.nom2?'*':''}
function nait(a,n,t,fx){const p=un('couple'),l=a.ad||!p?allure(S.look.t):enfant9(a.s9,app(S.look,{n:S.nom}),app(p.look,{n:p.n,k:'couple'}));if(l.d3){l.d3.barbe=0;l.d3.lu=''}l.b=0;const e=gens('enfant',n,a.a||0,80,l);S.eE=e.i;der9B={i:e.i,y:S.age};note(`Bienvenue, ${n} !`,'cle');SON9.bruit('bebe',.5);return[t,applique(fx||'m16 s-3 P8')]}
let der9B=null;
DLG.bebe=a=>{if(a.ad){const D=beb0(a);D.c=a.n.map(n=>mt(n,'@heart.r',()=>nait(a,n,`${n} pose sa valise au milieu du salon. Puis sa main dans la tienne. Il n'y a rien à ajouter.`,'m18 r3 P8')));return D}
 pret(a);const p=un('couple'),[x,y,z]=a.n9,fi=a.s9?'Un garçon':'Une fille';
 return{w:'hopital',k:fi,neutre:1,t:`Un cri. Puis plus rien d'autre n'existe. Cette fois, la grande tête qui se penche, c'est toi. ${p?`${p.n} te demande : « Alors ? On l'appelle comment ? »`:'« Et le prénom ? » demande la sage-femme.'}`,c:[
  mt(`« ${x} »`,'@heart.r',()=>nait(a,x,`${x}. Le prénom lui va déjà. Tu le répètes à une infirmière. Puis à une plante.`)),
  mt(p?`« ${y} », comme ${p.n} voulait`:`« ${y} »`,'@heart.b',()=>nait(a,y,p?`${p.n} te regarde comme le premier jour. ${y} dort déjà. Vous, plus jamais.`:`${y}. Tu le dis tout bas, pour essayer. Oui. C'est ça.`,'m15 s-3 P14')),
  mt(a.d9==='*'?`« ${z} », ton deuxième prénom`:a.d9?`« ${z} », comme ${a.d9}`:`« ${z} »`,'@star.y',()=>nait(a,z,a.d9&&a.d9!=='*'?`${z}. Personne ne parle pendant un moment. C'est un beau prénom. Il a déjà servi, et il a beaucoup aimé.`:a.d9?`${z}. Ta grand-mère aurait crié. On l'aurait entendue depuis le couloir.`:`${z}. Tu ne sais pas pourquoi. C'était une évidence.`,'m19 s-3 P6')),
  mt('Un autre prénom','@pencil-simple.g',()=>{pre9={a};page='pre9';return null})]}};
let pre9=null;
FEU.pre9=()=>`<span class="tag">${pre9?.a.s9?'Un garçon':'Une fille'}</span><p class="q">Un prénom qui n'est sur aucune liste.</p><div class="nln"><input id="pre9i" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Son prénom" aria-label="Son prénom"><button class="go" data-a="pre9k">C'est ça</button></div>`;
A.pre9k=()=>{let n=($('pre9i')?.value||'').trim().replace(/[<>"]/g,'').slice(0,14);if(!n||!pre9){$('pre9i')?.focus();return 1}n=n[0].toUpperCase()+n.slice(1);const a=pre9.a;pre9=null;page='';const r=nait(a,n,`« ${n}. » Personne n'y avait pensé. Personne n'ose le dire. Dans une heure, tout le monde trouvera que c'était évident.`,'m17 s-3 P7');dire(r[0],r[1],'hopital')};
/* ---------- ses premiers pas : on ne marche pas à sa place, on dit juste « viens » au bon moment */
let E=null,raf=0;const NE=5;
const PE=['Un pas. Tu mets la main sur ta bouche.','Deux. Tu ne filmes même pas.','Trois. Tu chuchotes : « Allez, allez, allez. »','Ça tangue. Tu tangues aussi.','Encore un.'],BE=['Boum. {N} te regarde pour savoir s\'il faut pleurer. Tu souris. Il ne faut pas.','Boum. La couche a fait son travail.','Boum. {N} rit. C\'est déjà une bonne nature.'];
const lance=(i,m)=>()=>{E={i,m,n:0,b:0,f:0,s:'',t0:performance.now()};page='pasE';return null};
DLG.pasE=q=>{const p=par(q.i);return{w:'salon',k:`Les premiers pas ${dE(p.n)}`,neutre:1,t:`${p.n} tient debout. Pour de vrai. Toi, tu es de l'autre côté du tapis. Il y a longtemps, quelqu'un t'a tendu les bras exactement comme ça.`,c:[mt('Tendre les bras','@hand-heart.r',lance(q.i,'b')),mt('Poser la télécommande à côté de toi','@television-simple.n',lance(q.i,'t')),mt('Courir chercher le téléphone','@device-mobile.b',()=>{p.pas9=1;S.eE=p.i;return[`Le temps de le déverrouiller, ${p.n} avait traversé le salon. Tu as une magnifique vidéo du tapis.`,applique('m3 E3')]})]}};
const per9=n=>1750-n*150,zon9=()=>.20,pos9=()=>{const T=per9(E.n),u=((performance.now()-E.t0)%T)/T;return .5+.5*Math.sin(u*Math.PI*2)};
FEU.pasE=()=>{if(!E)return'';const p=par(E.i);return`<div class="npr" role="img" aria-label="${E.n} pas sur ${NE}">${[...Array(NE)].map((_,i)=>`<i class="${i<E.n?'ok':''}"></i>`).join('')}</div><p class="q">${esc(E.s||`Attends que ${p.n} retrouve l'équilibre. Puis appelle.`)}</p><div class="bal9n" aria-hidden="true"><b></b><i id="bal9i"></i></div><div class="ch"><button class="go" data-a="vie9ns"${E.f?' disabled':''}>« Viens ! »</button></div>`};
const boucle=()=>{raf=0;if(page!=='pasE'||!E)return;const i=$('bal9i');if(i&&!E.f){E.px=pos9();i.style.left=(4+E.px*92)+'%'};raf=requestAnimationFrame(boucle)};
A.vie9ns=()=>{if(!E||E.f)return 1;const p=par(E.i),d=Math.abs((E.px??pos9())-.5);E.f=1;const e=E;
 if(d>zon9()){E.b++;E.s=BE[(E.b-1)%3].replaceAll('{N}',p.n);vib(40);SON9.bruit('pose',.6);bip(150,110);if(D3.ok){T3.posture('en','bebe');T3.joue([{q:'moi',n:'sursaut',t:0}])}setTimeout(()=>{if(E===e&&page==='pasE'){E.f=0;E.t0=performance.now();if(D3.ok)T3.posture('en','debout');vue()}},REG.calme?600:1250);return}
 E.n++;E.s=PE[E.n-1];vib(12);bip(300+E.n*60);if(D3.ok)T3.joue([{q:'en',n:'va',but:oE(),t:0}]);
 if(E.n>=NE)setTimeout(()=>{if(E===e&&page==='pasE')finE()},REG.calme?300:1250);else setTimeout(()=>{if(E===e&&page==='pasE'){E.f=0;E.t0=performance.now();vue()}},REG.calme?250:620)};
const oE=()=>{const k=Math.min(1,E.n/NE);return{x:-.42+(E.m==='t'?.86:.56)*k,z:.10+(E.m==='t'?.16:0)*k}};
function finE(){const p=par(E.i),b=E.b,m=E.m;p.pas9=1;S.eE=p.i;page='';SON9.bruit('bravo',.6);confettis();const c=b?` ${b===1?'Une chute':b+' chutes'}, aucune excuse.`:' Sans tomber.',tl=m==='t';
 const t=tl?`${p.n} passe devant toi sans un regard. Prend la télécommande. Appuie. La télé s'allume. ${S.f.pas9==='T'?'Tu connais ce geste. Tu l\'as fait en premier.':'Il faudra en parler à quelqu\'un.'}`:`${p.n} tombe dans tes bras. Tu serres trop fort. ${p.n} se laisse faire. Maintenant tu sais ce que ça leur a fait, à eux.`;
 dire(t+c,applique(tl?'m11 E7 r3':'m16 E14'),'salon');note(`Les premiers pas ${dE(p.n)}.${c}`,'cle');S.eE=p.i;derE=p.i;E=null;vue()}
let derE=null;
/* ---------- son premier mot */
DLG.motE=q=>{const p=par(q.i),m=S.mot||'Encore',a=pa9(),c=un('couple'),au=c?(masc(c)?'papa':'maman'):'mamie';return{w:'salon',k:`Le premier mot ${dE(p.n)}`,neutre:1,t:`${p.n} prend sa respiration. Tout le monde se penche. Tu connais ce silence.`,c:[
 mt(`Souffler « ${m} », tout bas`,'@quotes.y',()=>{p.mot=m;S.eE=p.i;return[`« ${m} », dit ${p.n}. Le même que toi. ${m==='Papa'||m==='Maman'?'Tout le monde pleure.':'Personne d\'autre ne comprend pourquoi tu pleures.'}`,applique('m14 E12')]}),
 mt(`Répéter « ${a} » vingt fois`,'@repeat.b',()=>{const ok=Math.random()<.5;p.mot=ok?Maj(a):Maj(au);S.eE=p.i;return ok?[`« ${Maj(a)}. » Tu as gagné. Tu fais un tour d'honneur dans le salon. Puis un deuxième.`,applique('m12 E10 P-2')]:[`« ${Maj(au)}. » Vingt fois. Tu l'avais dit vingt fois.`,applique('m3 E5 P5')]}),
 mt('Ne rien dire. Attendre','@hourglass-medium.o',()=>{p.mot=pick(['Chaussette','Non','Lampe','Chat','Frites','Pourquoi']);S.eE=p.i;return[`« ${p.mot}. » C'est très clair. C'est très bien dit. Ça va durer dix-huit ans.`,applique('m10 E8 c3')]})]}};
/* ---------- et un jour, c'est ton parent qui réapprend à marcher vers toi */
let V=null;const NV=6;
DLG.pasP=q=>{const p=par(q.i),e=f9(p)?'e':'',N=Maj(nomP(p)),il=f9(p)?'elle':'il';return{w:'salon',k:'Un pied, puis l\'autre',neutre:1,t:`${N} est tombé${e} en janvier. Rien de cassé, sauf l'envie. Le kiné dit qu'il faut remarcher. Il y a un tapis, une canne, et toi en face.`,c:[
 mt('Tendre les bras','@hand-heart.r',()=>{V={i:q.i,n:0,b:0,d:'',t:0,f:0,s:''};page='pasP';return null}),
 mt('Marcher à côté, sans rien dire','@footprints.b',()=>{S.eR=p.i;return[`Quatorze mètres, en onze minutes. Au bout du couloir, ${il} dit : « On recommence ? » Tu dis oui.`,applique('m8 R12')]}),
 mt('Payer quelqu\'un pour le faire','@coins.y',()=>{S.eR=p.i;return[`Le kiné est très bien. ${N} dit qu'il ne vaut pas toi. Pas à toi. ${f9(p)?'Elle':'Il'} le dit au kiné.`,applique('e-900 m-3 R2')]})]}};
const PV=p=>{const E_=f9(p)?'Elle':'Il',e_=f9(p)?'elle':'il';return[`Un pas. ${E_} regarde ses pieds comme s'ils étaient à quelqu'un d'autre.`,`Deux. « Ne me regarde pas comme ça. » Tu regardes comme ça.`,'Trois. Sa main tremble. Pas la canne.',`Tu recules un peu. ${E_} avance quand même.`,'Encore un. Tu ne respires plus.',`Presque. ${E_} sent ton parfum.`]};
FEU.pasP=()=>{if(!V)return'';const s=V.d==='g'?'d':'g';return`<div class="npr" role="img" aria-label="${V.n} pas sur ${NV}">${[...Array(NV)].map((_,i)=>`<i class="${i<V.n?'ok':''}"></i>`).join('')}</div><p class="q">${esc(V.s||'« Un pied, puis l\'autre », dis-tu. « Pas trop vite. »')}</p><div class="npi"><button data-a="pvg" class="${!V.n||s==='g'?'att':''}"${V.f?' disabled':''}>${px('@footprints.b')}Pied gauche</button><button data-a="pvd" class="${V.n&&s==='d'?'att':''}"${V.f?' disabled':''}>${px('@footprints.b')}Pied droit</button></div>`};
const oV=()=>({x:-.62+.92*Math.min(1,V.n/NV)*.86,z:.05});
function pas(c){if(!V||V.f)return 1;const p=par(V.i),t=performance.now(),vite=V.t&&t-V.t<520,v=V;V.t=t;
 if(V.d===c||vite){V.b++;V.f=1;V.s=vite?`« Doucement. » Tu rattrapes son bras. ${f9(p)?'Elle':'Il'} rit. « Tu disais déjà ça à ton vélo. »`:'Ça vacille. Tu ne lâches pas. Personne ne tombe, cette fois.';vib(40);bip(170,140);if(D3.ok)T3.joue([{q:'moi',n:'sursaut',t:0}]);setTimeout(()=>{if(V===v&&page==='pasP'){V.f=0;V.t=0;vue()}},REG.calme?600:1300);return}
 V.d=c;V.n++;V.s=PV(p)[V.n-1];vib(12);bip(260+V.n*40);if(D3.ok)T3.joue([{q:'en',n:'va',but:oV(),t:0}]);
 if(V.n>=NV){V.f=1;setTimeout(()=>{if(V===v&&page==='pasP')finV()},REG.calme?400:1700)}}
function finV(){const p=par(V.i),e_=f9(p)?'elle':'il',ok=S.f.pas9===(p.k==='mere'?'M':'D');S.f.pasP=p.i;page='';SON9.bruit('bravo',.4);S.eR=p.i;
 const x=S.f.pas9,mo=ok?`« La première fois, c'était dans l'autre sens », dit-${e_}. « Et c'est moi qui pleurais. »`:x==='T'?`« La première fois, tu filais vers la télécommande », dit-${e_}. « Je t'ai pardonné. Presque. »`:x?`« La première fois, tu avais choisi les bras d'en face », dit-${e_}. « Je t'ai pardonné. Presque. »`:`« Tu marchais exactement comme ça, à un an », dit-${e_}.`;
 dire(`${Maj(nomP(p))} tombe dans tes bras. Tu serres trop fort. ${Maj(e_)} se laisse faire. ${mo}`,applique('m18 R20'),'salon');note(`${Maj(nomP(p))} a remarché. Vers toi.`,'cle');derV=p.i;V=null;vue()}
let derV=null;
Object.assign(A,{pvg(){return pas('g')},pvd(){return pas('d')}});
document.addEventListener('keydown',e=>{if(page==='pasP'&&V){const c=e.key==='ArrowLeft'?'g':e.key==='ArrowRight'?'d':'';if(c){e.preventDefault();if(pas(c)!==1)vue()}}else if(page==='pasE'&&E&&e.key===' '){e.preventDefault();if(A.vie9ns()!==1)vue()}});
/* ---------- le premier dîner : ton premier mot, raconté devant la mauvaise personne */
DLG.motR=()=>{const m=viv('mere')[0],P=un('couple'),M_=m?'maman':'papa';return{w:'salon',k:'Premier dîner en famille',neutre:1,t:`${P.n} rencontre tes parents. Tout se passe très bien. Puis ${M_} pose la main sur le vieil album. « Tu sais quel a été son premier mot ? »`,log:'ev',c:[
 mt('Le dire en premier','@quotes.y','P8 m6 r3',`« ${S.mot} », dis-tu avec dignité. ${P.n} rit tellement que ${M_} ressert du gratin.`),
 mt('Cacher l\'album','@books.o','M-3 r3 m3',`Trop tard. Il y a une copie. Il y a toujours une copie.`),
 mt('Laisser faire','@smiley.y','P12 M6 m7',`« ${S.mot} ! » Désormais, ${P.n} te le dit chaque matin. Tu ne détestes pas ça.`)]}};
/* ---------- un petit-enfant qui porte ton deuxième prénom */
DLG.petN=q=>{const p=par(q.i),e=S.P.find(x=>x.i===p.pa);return{w:'hopital',k:'Un tout petit prénom',neutre:1,t:`${e?e.n:'Ton enfant'} te pose un paquet minuscule dans les bras. « Je te présente ${p.n}. » Un silence. « C'est ton deuxième prénom. Tu croyais que je l'avais oublié ? »`,log:'ev',c:[
 mt('Pleurer sans se cacher','@drop.b','m18 r4','C\'est à cause de la lumière. Tout le monde fait semblant de te croire.'),
 mt('Appeler ta grand-mère, là-haut','@star.y','m16 c4',`« ${p.n} ! » On l'entend presque, depuis le couloir.`),
 mt(`Raconter l'histoire du prénom à ${p.n}`,'@book-open.o','m17 %ecr4','Tu commences par le début. Le bébé dort avant la fin. Tu finis quand même.')]}};
/* ---------- le calendrier */
const an0=annee;annee=function(...z){const av=new Set(S?S.P.map(p=>p.i):[]),r=an0.apply(this,z);try{if(!S||S.fin||S.pris>0)return r;const L=()=>S.q.length<3;
 for(const p of S.P)if(p.k==='petit'&&!av.has(p.i)&&S.nom2&&!S.f.petN&&Math.random()<.5){if((f9(p)?0:1)===app(S.look,{n:S.nom}).s){p.look={...p.look,d3:JSON.parse(JSON.stringify(app(p.look,{n:p.n,k:'petit'})))};p.n=S.nom2;S.f.petN=S.age;S.log=S.log.filter(x=>!(x[0]===S.age&&/te présente/.test(x[1])));S.q.unshift({d:'petN',i:p.i})}}
 for(const p of viv('enfant')){if(p.a===1&&!p.pas9&&L()){S.q.unshift({d:'pasE',i:p.i});break}if(p.a===2&&!p.mot&&L()){S.q.unshift({d:'motE',i:p.i});break}}
 if(S.age>39&&S.f.pasP==null&&L()){const p=S.P.find(p=>p.v&&(p.k==='mere'||p.k==='pere')&&p.a>=75&&p.rel>18);if(p&&Math.random()<.45)S.q.unshift({d:'pasP',i:p.i})}
 if(S.mot&&S.age>17&&S.age<46&&!S.f.motR&&S.q.length<2&&un('couple')&&(viv('mere')[0]||viv('pere')[0])&&Math.random()<.5){S.f.motR=S.age;S.q.push({d:'motR'})}
 }catch(e){console.warn('cycle',e)}return r};
Object.assign(TIE18,{pasE:'Ses premiers pas',motE:'Son premier mot',pasP:'Un pied, puis l\'autre',motR:'Le premier dîner',petN:'Un tout petit prénom',bebe:'Un nouveau visage'});
/* ---------- les images */
const eta0=etat9;etat9=function(){eta0();if(['pre9','pasE','pasP'].includes(page))document.body.dataset.e='ev'};
const vue0=vue;vue=function(){vue0();if(page==='pasE'&&E&&!raf)raf=requestAnimationFrame(boucle)};
let vuC='';const des0=dessine;dessine=function(){if(!D3.ok||!S||S.fin){vuC='';return des0()}
 const q=!page?S.q[0]?.d:'',R=S.res&&!page,c=un('couple');
 if(q==='bebe'&&!S.q[0].ad||page==='pre9'||R&&der9B&&der9B.y===S.age&&vuC==='B'){vuC='B';const g=[{id:'moi',c:moi3(S.age),pose:'penche',hum:'gai',x:c?-.20:0,z:.02,ry:c?.12:0}];if(c)g.push({id:c.i,c:cfgP(c),pose:'penche',hum:'gai',x:.21,z:-.03,ry:-.12});if(c){const a=app(S.look,{n:S.nom}).s,b=masc(c)?1:0;if(a!==b){g[a?0:1].y=-.05;g[a?1:0].y=.03}}scn('B'+S.age,{lieu:'hopital',piece:pieceD('hopital',0),cadre:'berceau',gens:g,betes:[]});if(R)joue([{q:c?c.i:'moi',n:'rire',t:.2},{q:'moi',n:'coeur',t:.5}]);if(!R&&$('scene')&&!$('mob9'))mob();return}
 $('mob9')?.remove();
 const e=page==='pasE'?par(E?.i):q==='pasE'?par(S.q[0].i):R&&vuC==='E'?par(derE??-1):null;
 if(e){const k='E'+e.i;if(vuC==='E'&&page==='pasE'&&E?.dess)return;if(E)E.dess=1;vuC='E';const g=[{id:'moi',c:moi3(S.age),pose:'accueille',hum:'gai',x:.62,z:0,ry:-1.0},{id:'en',c:cfg3(e.look,1.7,{n:e.n,k:'enfant'}),pose:'debout',hum:'gai',...(E?oE():R?{x:.14,z:.10}:{x:-.42,z:.10}),ry:1.2}];return scn(k,{lieu:'maison',piece:pieceD('salon'),cadre:'pas',gens:g,betes:[]})}
 const v=page==='pasP'?par(V?.i):q==='pasP'?par(S.q[0].i):R&&vuC==='V'?par(derV??-1):null;
 if(v){const k='V'+v.i;if(vuC==='V'&&page==='pasP'&&V?.dess)return;if(V)V.dess=1;vuC='V';const g=[{id:'moi',c:moi3(S.age),pose:R?'debout':'tend',hum:'gai',x:.62,z:0,ry:-1.25},{id:'en',c:cfgP(v),pose:R?'debout':'canne',hum:R?'gai':'bien',...(V?oV():R?{x:.17,z:.05}:{x:-.62,z:.05}),ry:1.25}];scn(k,{lieu:'maison',piece:pieceD('salon'),cadre:'pas',gens:g,betes:[]});if(R)joue([{q:'moi',n:'calin',avec:'en',t:.1}]);return}
 vuC='';der='';return des0()};
function mob(){const d=document.createElement('div');d.id='mob9';d.className='nmo';d.style.cssText='opacity:1;z-index:3;pointer-events:none';d.innerHTML='<svg viewBox="0 0 390 190" aria-hidden="true"><path d="M195-10v52M80 60q115-46 230 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><g class="m1"><path d="M82 58v50" stroke="currentColor" stroke-width="3"/><circle cx="82" cy="128" r="22" fill="#ffc531"/></g><g class="m2"><path d="M195 42v66" stroke="currentColor" stroke-width="3"/><path d="M195 106l9 19 21 3-15 14 4 21-19-10-19 10 4-21-15-14 21-3z" fill="#ff7f9f"/></g><g class="m3"><path d="M308 58v44" stroke="currentColor" stroke-width="3"/><path d="M322 104a22 22 0 1 0 8 33 18 18 0 0 1-8-33z" fill="#7fb6ff"/></g></svg>';$('scene').append(d)}
})();
