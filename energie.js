/* L'énergie : trois élans par an et par domaine, au lieu de trois pour tout. */
const NRJ={etu:['Études','ecole'],spo:['Sport et santé','coeur'],pas:['Passions','etoile'],soc:['Sorties et proches','gens'],tra:['Travail','poste'],lib:['Temps libre','avion']};
const NACT={lire:'etu',reviser:'etu',langue2:'etu',echecs:'etu',musee:'etu',sport:'spo',nage:'spo',yoga:'spo',rando:'spo',mediter:'spo',spa:'spo',medecin:'spo',psy:'spo',dents:'spo',dessin:'pas',ecrire:'pas',musique:'pas',cuisiner:'pas',theatre:'pas',brico:'pas',potag:'pas',peche:'pas',tele:'pas',jeuxv:'pas',ticket:'lib',concours:'lib',plage:'lib',monde:'lib'};
const NBTN={bosser:'tra',augm:'tra',reseau:'tra',post:'tra',postb:'tra',bqual:'tra',quali:'tra',camp:'tra',miss:'tra',voy:'lib',pays:'lib',perm:'lib',permis:'lib',proces:'lib',delit:'lib',copain:'soc',rdv:'soc',ani:'soc',adopter:'soc',enfant:'soc',pma:'soc',publ:'soc',pra:'pas',conc:'pas',cours:'pas',clubj:'tra',cent:'spo'};
let nCour='lib';
const catDe=(k,v='')=>{if(k==='act')return NACT[v]||'soc';if(k==='pra'||k==='conc'||k==='cours'){const p=PASS.find(x=>x[0]===v);return p&&p[3]==='spo'?'spo':'pas'}if(k==='miss')return'tra';return NBTN[k]};
const nMax=k=>{const a=S.age;if(a<3)return k==='pas'||k==='soc'?1:0;if(k==='tra'&&a<14)return 0;if(k==='lib'&&a<8)return 1;let n=3;if(S.hab.som===0&&k!=='spo')n++;if(S.hab.som===2&&k==='spo')n++;if(S.job){if(S.job.tps===0&&(k==='pas'||k==='soc'))n++;if(S.job.tps===2){if(k==='tra')n++;if(k==='pas'||k==='soc')n--}}if(typeof sommeS==='function')n+=Math.round(sommeS('en')||0)*(k==='spo'||k==='pas'?1:0);if(k==='pas'&&S.mo?.j4&&a>17)n++;if(S.s<25)n--;return Math.max(1,Math.min(5,n))};
/** remplit pour l'année ; bonus : énergie en plus donnée par une carte */
/** une année à cent à l'heure se paie : la fatigue compte au-delà de dix gestes */
function fatigue(){const n=(S.actN||0)-10;S.actN=0;if(n>0&&S.age>13){S.s=cl(S.s-n*.55);S.m=cl(S.m-n*.4);if(n>5&&S.age%4===0)note('Une année à cent à l\'heure. Ton corps, lui, a tout noté.')}}
function nPlein(){S.nr={};S.gA={};for(const k in NRJ)S.nr[k]=nMax(k);S.en=1}
const nR=k=>S.nr?.[k]||0,nTot=()=>Object.keys(NRJ).reduce((t,k)=>t+nR(k),0);
function use(k){k=k||nCour;if(!S.nr)nPlein();if(!NRJ[k])k='lib';if(nR(k)<=0)return false;S.nr[k]--;S.actN=(S.actN||0)+1;S.en=nTot()?1:0;(S.cps??=corpsNeuf());if(k==='spo')S.cps.sp=(S.cps.sp||0)+1;S.actA=1;return true}
/** plus on en fait dans l'année, moins chaque geste rapporte : tout est possible, rien n'est gratuit */
function doux(k,v){if(!S.actA||v<=0)return v;S.gA??={};const o=S.gA[k]||0;S.gA[k]=o+v;const a=k==='s'?7:14,b=k==='s'?14:26,f=o<a?1:o<b?.5:.2;return f===1?v:Math.max(o<b?1:0,Math.round(v*f))}
const pts=(n,m)=>`<i class="pts" aria-hidden="true">${Array.from({length:Math.max(n,m)},(_,i)=>`<i${i<n?' class="on"':''}></i>`).join('')}</i>`;
/** énergie : toutes les familles, ou seulement celles de la rubrique */
const en=(...l)=>{if(!S.nr)nPlein();const L=l.flat().filter(k=>NRJ[k]);if(L.length)return`<div class="nrj un">${L.map(k=>`<span><b>${NRJ[k][0]}</b>${pts(nR(k),nMax(k))}</span>`).join('')}</div>`;return`<div class="nrj">${Object.keys(NRJ).filter(k=>nMax(k)>0).map(k=>`<span${nR(k)?'':' class="vide"'}><b>${NRJ[k][0]}</b>${pts(nR(k),nMax(k))}</span>`).join('')}</div>`};
/** un coup dur prend de l'énergie un peu partout */
function nPerd(n){for(let i=0;i<n*3;i++){const l=Object.keys(NRJ).filter(k=>nR(k)>0);if(l.length<2)break;S.nr[pick(l)]--}S.en=nTot()?1:0}
