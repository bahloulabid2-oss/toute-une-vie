/* Argent : impôts, budget, crédit, immobilier, placements, entreprise. Montants annuels en euros constants, règles simplifiées. */
const LF={ville:1.25,cite:.9,village:.72,mer:1.1};
function impot(rev,parts){const q=rev*.9/parts;let t=0;for(const[a,b,k]of[[11600,29600,.11],[29600,84600,.3],[84600,182000,.41],[182000,1e12,.45]])if(q>a)t+=(Math.min(q,b)-a)*k;return Math.round(t*parts)}
const parts=()=>{const n=viv('enfant').filter(p=>p.a<21).length,c=un('couple');return 1+(c&&c.mar?1:0)+(n>2?n-1:n*.5)};
const mens=(c,t,n)=>t?c*t/(1-Math.pow(1+t,-n)):c/n;
const credits=()=>S.biens.reduce((t,b)=>t+(b.ann||0),0)+(S.pret?.ann||0);
const revenus=()=>(S.job?paie()*TPS[S.job.tps??1][1]:0)+(S.pens||0)+S.boites.reduce((t,b)=>t+b.sal+Math.max(0,b.der||0)*b.div*b.part*.7,0)+(un('couple')?.sal||0)*.6+S.biens.filter(louable).reduce((t,b)=>t+loyer(b)*.7,0);
const TPS=[['Temps partiel',.8,-2.5,-3],['Temps plein',1,0,0],['Heures en plus',1.16,3,5]];
const TYPES=[['studio','Studio',62000,[17,29],2],['t2','Deux-pièces',118000,[36,48],4],['t3','Trois-pièces',178000,[55,75],6],['vill','Maison de village',142000,[70,110],7],['pav','Pavillon avec jardin',255000,[90,135],9],['loft','Loft d\'artiste',395000,[95,140],11],['mer','Villa face à la mer',820000,[140,230],14],['chat','Petit château',1350000,[380,600],16],['park','Place de parking',17000,[12,13],0],['imm','Immeuble de rapport, 4 lots',480000,[190,260],3]];
const ETAT=e=>e<35?'À rénover':e<60?'À rafraîchir':e<85?'Bon état':'Refait à neuf';
function annonces(){const l=[...TYPES].sort(()=>Math.random()-.5).slice(0,5);for(const x of['studio','t3','pav'])if(!l.some(y=>y[0]===x))l.push(TYPES.find(y=>y[0]===x));if(Math.random()<.5&&!l.some(y=>y[0]==='terr'))l.push(TYPES.find(y=>y[0]==='terr'));
 S.ann=l.map(([id,nom,p,s,m])=>{const surf=ri(...s),etat=ri(18,98),k=(surf-s[0])/(s[1]-s[0]||1);const dpe=id==='terr'||id==='park'?null:Math.max(0,Math.min(6,Math.round(5.6-etat/22+rnd(-1.2,1.4))));return{id,nom,surf,etat,m,dpe,val:Math.round(p*S.idx*(['mer','chat','hotelp','ile','chalet'].includes(id)?1:LF[S.lieu]||1)*(dpe===6?.86:dpe===5?.93:1)*(.86+.28*k)*(.68+etat/290)*rnd(.94,1.07)/500)*500}}).sort((a,b)=>a.val-b.val)}
/* Banque : renvoie le refus ou rien */
function banque(prix,app,n){const c=prix*1.075-app,a=mens(c,S.tx+(n>20?.003:0),n),r=revenus();if(c<=0)return{a:0,c:0};
 return{a:Math.round(a),c:Math.round(c),tx:S.tx+(n>20?.003:0),non:app>S.e?'Ton apport dépasse ton compte.':app<prix*.1?'Il faut au moins 10 % d\'apport.':S.age+n>80?'Le crédit finirait après tes 80 ans.':!S.job&&!S.pens&&!S.boites.length?'Il faut un revenu stable.':S.job&&S.job.tot<1&&S.job.g<1?'Un an d\'ancienneté minimum.':(a+credits())/Math.max(1,r)>.35?`Endettement de ${Math.round((a+credits())/Math.max(1,r)*100)} %, au-dessus des 35 % autorisés.`:'',ef:Math.round((a+credits())/Math.max(1,r)*100)}}
function acheter(i,app,n){const x=S.ann[i],b=banque(x.val,app,n);if(b.non)return;S.e-=b.c?app:Math.round(x.val*1.075);const h=!chez()&&!NOHAB.includes(x.id);S.biens.push({t:'immo',id:x.id,nom:x.nom,surf:x.surf,etat:x.etat,dpe:x.dpe,mode:'nue',lo:1,val:x.val,pa:x.val,reste:b.c,ann:b.a,n:b.c?n:0,taux:b.tx||0,hab:h?1:0});if(h)S.loc=null;S.ann.splice(i,1);note(`Tu achètes : ${x.nom}, ${x.surf} m².`,'cle');return h}
function finances(L){const a=S.age,cp=un('couple'),h=chez(),loc=LOC.find(l=>l[0]===S.loc),I=[],O=[],i=(n,v)=>v>=1&&I.push([n,Math.round(v)]),o=(n,v)=>v>=1&&O.push([n,Math.round(v)]);
 // marchés
 S.cyc=(S.cyc||0)*.6+rnd(-.022,.025)-(S.crise?.022:0);const di=.004+S.cyc;S.idx=Math.max(.6,Math.min(2.2,S.idx*(1+di)));S.tx=Math.max(.012,Math.min(.055,S.tx+rnd(-.006,.006)));S.di=di;S.taux={};
 for(const[k,,,m,v]of PLAC){let r=m+rnd(-v,v);if(k==='cry')r=pick([-.88,-.62,-.4,-.16,.12,.5,1.05]);if(k==='bou'&&Math.random()<(S.crise?.35:.05))r=-rnd(.22,.4);S.taux[k]=r;const pl=S.pl[k]||0;let g=pl*r;/* une petite monnaie ne peut pas rendre tout le monde milliardaire : au-delà, c'est toi qui fais bouger le prix */if(k==='cry'&&g>0){const M=2.5e6*S.idx,g0=g;g=M*(1-Math.exp(-g/M));if(g0>M)L?.push(`Le RacletteCoin monte, mais ta part est trop grosse : en vendant, tu fais retomber le prix. Gain limité à ${eur(g)}.`)}S.pl[k]=Math.max(0,Math.round(pl+g))}
 const dvd=bourse(L);annonces();for(const s of SECTS)S.sec[s]=Math.max(-.35,Math.min(.4,(S.sec[s]||0)*.6+rnd(-.13,.13)-(S.crise?.09:0)));if(a<18)return;const K=py(),taule=S.pris>0;
 let imp=0,sal=0;if(S.job){sal=paie()*TPS[S.job.tps??1][1];i('Salaire',sal);imp+=sal;S.anc++;S.moy=(S.moy*(Math.min(S.anc,25)-1)+Math.min(sal,95000))/Math.min(S.anc,25);S.job.tot=(S.job.tot||0)+1;S.dern=sal;S.chom=2}
 else if(S.pens){i('Pension de retraite',S.pens);imp+=S.pens}else if(!taule&&!moiBoites().length&&!S.edu.cur&&a<67){if(S.chom>0&&S.dern){S.chom--;i('Allocation chômage',S.dern*.57);imp+=S.dern*.57}else if(chezO()&&fortune(S)<6e4){const A9=window.aide9?.()||['Aides sociales',1];i(A9[0],(loc||h?11200:6900)*A9[1])}}
 if(S.edu.cur){const e=ETU.find(x=>x[0]===S.edu.cur.id);i('Bourse et petits boulots',e[6]<0?0:3400);if(e[6]<0)i('Salaire d\'alternance',-e[6]+4000);else o('Frais d\'inscription',e[6])}
 let dv=dvd,dis=0;for(const b of[...S.boites]){const r=exercice(b);dv+=r;if(b.dir==='moi'&&b.sal){i('Salaire de patron',b.sal);imp+=b.sal;S.anc++;S.moy=(S.moy*(Math.min(S.anc,25)-1)+Math.min(b.sal,95000))/Math.min(S.anc,25)}dis+=r;if(S.boites.length<4)L.push(`${b.nom} : ${eur(b.ca)} de ventes, ${sg(b.der)} € de résultat.`)}
 if(S.boites.length>3)L.push(`Ton groupe : ${eur(S.boites.reduce((t,b)=>t+b.ca,0))} de ventes, ${sg(S.boites.reduce((t,b)=>t+b.der,0))} € de résultat.`);
 i('Dividendes de tes entreprises',dis);i('Dividendes de la bourse',dvd);o('Prélèvement sur les dividendes',dv*.3*Math.min(1,K.i));const mu=vieTresors(L);i('Prêts d\'œuvres aux musées',mu);if(S.assT)o('Assurance des trésors',tresors(S)*.011);if(S.coffre)o('Coffre à la banque',240);
 if((S.sk.fol||0)>4000&&!['influence','stream'].includes(S.job?.id)){const v=S.sk.fol*.1;i('Partenariats en ligne',v);imp+=v}
 const ens=cp&&a>20&&(loc||h);if(ens)i('Part de '+cp.n,cp.sal*.3);
 // immobilier et véhicules
 for(const b of S.biens){if(b.t==='immo'){b.etat=Math.max(5,b.etat-rnd(.6,2.4));b.val=Math.max(3000,Math.round(b.val*(1+di+rnd(-.008,.008))*(b.etat<35?.993:1)));
   if(!b.hab)imp+=vieImmo(b,L,i,o);
   o('Taxe foncière et charges',b.id==='terr'?b.val*.004:b.val*.006+Math.min(b.surf||60,600)*(b.hab?9:5));
   if(b.ann){const int=b.reste*(b.taux||.03),p=Math.min(b.reste,Math.max(0,b.ann-int));o('Crédits immobiliers',Math.min(b.ann,int+p));b.reste=Math.round(b.reste-p);if(--b.n<=0||b.reste<50){b.reste=0;b.ann=0;b.n=0;S.f.solde??=a;note(`${b.nom} : crédit remboursé. Tout est à toi, même la fuite.`,'cle')}}}
  else{b.val=Math.round(b.val*.86);o('Transports',b.cout)}}
 const eco=S.tr.includes('econome')?.92:1,kid=viv('enfant').filter(p=>p.a<21).length,seul=!loc&&!h;
 if(seul){if(sal||S.pens)o('Participation chez tes parents',1800);o('Vie courante',1500*eco)}
 else{if(loc)o('Loyer',loc[2]*K.c);o('Énergie et assurances',(1950+(h?.surf||35)*(4.5+(h?.dpe??3)*1.3))*K.c);o('Courses',K.c*(6400*(1+(cp?.55:0)+kid*.35)+(S.hab.ass===2?700:S.hab.ass===0?250:0))*eco)}
 if(!S.biens.some(b=>b.t==='auto'))o('Transports',780);if(kid)o('Enfants',kid*4100*K.c);if(!seul)o('Assurances et mutuelle',ASSU[S.assu][1]*K.c);if(S.pret){const int=S.pret.reste*S.pret.t,q=Math.min(S.pret.reste+int,S.pret.ann);o('Prêt personnel',q);S.pret.reste=Math.round(S.pret.reste+int-q);if(S.pret.reste<20||--S.pret.n<=0)S.pret=null}const an=viv('animal').length;if(an)o('Animaux',an*380);if(S.mal.length)o('Santé',S.mal.length*520);
 o('Impôt sur le revenu',impot(imp,parts())*K.i);/* une grosse fortune se garde : gestion, avocats, sécurité */const F9=fortune(S);if(F9>5e6)o('Gestion de fortune et sécurité',(F9-5e6)*.006+Math.max(0,F9-1e8)*.006);const pat=immo(S);if(pat>1.3e6&&chezO())o('Impôt sur la fortune immobilière',(pat-8e5)*.006);const net=I.reduce((t,x)=>t+x[1],0),T=TRAIN[S.train];o('Loisirs et envies',taule?300:Math.max(seul?400:900,Math.min(net,9e4)*T[1]+Math.max(0,net-9e4)*T[1]*.35)*eco);if(!taule)S.m=cl(S.m+T[2]);
 const f=l=>{const m={};l.forEach(([n,v])=>m[n]=(m[n]||0)+v);return Object.entries(m).sort((x,y)=>y[1]-x[1])};S.bud={i:f(I),o:f(O)};
 const r=net,c=O.reduce((t,x)=>t+x[1],0);S.e=Math.round(S.e+r-c);S.bil=[r,c];
 if(r>c&&S.auto.p&&S.e>3000){const v=Math.round(Math.min(S.e-2000,(r-c)*S.auto.p));if(v>0){S.e-=v;S.pl[S.auto.k]+=v}}
 L.push(`Rentrées ${eur(r)}, dépenses ${eur(c)} : ${sg(r-c)} €.`)}
