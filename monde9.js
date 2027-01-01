/* Naître quelque part : le pays choisi change les prénoms, les visages, la monnaie, les prix, les fêtes, la météo et les mots. Les données sont dans origines.js. */
/* coût de la vie (1 = France), puis ce qu'un salaire d'ici permet vraiment de s'offrir */
const VIE9={fr:[1,1],it:[.88,.9],pt:[.72,.82],ch:[1.6,1.28],ca:[1.05,1.08],us:[1.28,1.2],ae:[1.05,1.15],jp:[.78,.92],br:[.45,.68],sn:[.38,.6],dz:[.3,.7],es:[.82,.9],de:[1.04,1.12],gb:[1.2,.97],be:[1.04,1.06],nl:[1.14,1.1],se:[1.1,1.05],no:[1.4,1.12],ie:[1.25,1.08],gr:[.7,.78],pl:[.6,.92],ma:[.38,.68],tn:[.34,.68],eg:[.24,.6],ci:[.42,.6],cm:[.38,.58],ke:[.4,.58],za:[.48,.75],tr:[.42,.72],in:[.25,.64],cn:[.52,.82],kr:[.9,.98],th:[.42,.72],vn:[.33,.7],id:[.34,.64],sg:[1.35,1.2],au:[1.25,1.14],nz:[1.12,1],mx:[.5,.7],ar:[.55,.68],co:[.4,.66]};
for(const p of PAYS)if(VIE9[p.id]){p.c=VIE9[p.id][0];p.s=+(p.c*VIE9[p.id][1]).toFixed(3)}
/* monnaies des pays où l'on ne naît pas encore, puis le nom de chacune */
const DEV9={nl:['€',1],ie:['€',1],gr:['€',1],se:['kr',11],no:['kr',11.6],pl:['zł',4.25],ke:['KSh',150],za:['R',19.5],th:['฿',37],id:['Rp',19000],sg:['$',1.5],nz:['$',1.95],ar:['pesos',1600],co:['pesos',4500],ae:['AED',4.2]},
 NDE9={'€':'euro',DA:'dinar',DH:'dirham',DT:'dinar',FCFA:'franc',LE:'livre','£':'livre',CHF:'franc',$:'dollar','R$':'réal/réaux',pesos:'peso','₺':'livre','₹':'roupie','¥':'yen','₩':'won','đ':'dong',kr:'couronne','zł':'zloty',KSh:'shilling',R:'rand','฿':'baht',Rp:'roupie',AED:'dirham'};
/* en France, de France, la France, français, française */
const DEM9={};for(const l of`it|en Italie|d'Italie|l'Italie|italien|italienne
pt|au Portugal|du Portugal|le Portugal|portugais|portugaise
es|en Espagne|d'Espagne|l'Espagne|espagnol|espagnole
de|en Allemagne|d'Allemagne|l'Allemagne|allemand|allemande
gb|au Royaume-Uni|du Royaume-Uni|le Royaume-Uni|britannique|britannique
be|en Belgique|de Belgique|la Belgique|belge|belge
ch|en Suisse|de Suisse|la Suisse|suisse|suisse
nl|aux Pays-Bas|des Pays-Bas|les Pays-Bas|néerlandais|néerlandaise
se|en Suède|de Suède|la Suède|suédois|suédoise
no|en Norvège|de Norvège|la Norvège|norvégien|norvégienne
ie|en Irlande|d'Irlande|l'Irlande|irlandais|irlandaise
gr|en Grèce|de Grèce|la Grèce|grec|grecque
pl|en Pologne|de Pologne|la Pologne|polonais|polonaise
dz|en Algérie|d'Algérie|l'Algérie|algérien|algérienne
ma|au Maroc|du Maroc|le Maroc|marocain|marocaine
tn|en Tunisie|de Tunisie|la Tunisie|tunisien|tunisienne
eg|en Égypte|d'Égypte|l'Égypte|égyptien|égyptienne
sn|au Sénégal|du Sénégal|le Sénégal|sénégalais|sénégalaise
ci|en Côte d'Ivoire|de Côte d'Ivoire|la Côte d'Ivoire|ivoirien|ivoirienne
cm|au Cameroun|du Cameroun|le Cameroun|camerounais|camerounaise
ke|au Kenya|du Kenya|le Kenya|kényan|kényane
za|en Afrique du Sud|d'Afrique du Sud|l'Afrique du Sud|sud-africain|sud-africaine
ae|aux Émirats|des Émirats|les Émirats|émirien|émirienne
tr|en Turquie|de Turquie|la Turquie|turc|turque
in|en Inde|d'Inde|l'Inde|indien|indienne
cn|en Chine|de Chine|la Chine|chinois|chinoise
jp|au Japon|du Japon|le Japon|japonais|japonaise
kr|en Corée du Sud|de Corée du Sud|la Corée du Sud|coréen|coréenne
th|en Thaïlande|de Thaïlande|la Thaïlande|thaïlandais|thaïlandaise
vn|au Vietnam|du Vietnam|le Vietnam|vietnamien|vietnamienne
id|en Indonésie|d'Indonésie|l'Indonésie|indonésien|indonésienne
sg|à Singapour|de Singapour|Singapour|singapourien|singapourienne
us|aux États-Unis|des États-Unis|les États-Unis|américain|américaine
ca|au Canada|du Canada|le Canada|canadien|canadienne
mx|au Mexique|du Mexique|le Mexique|mexicain|mexicaine
br|au Brésil|du Brésil|le Brésil|brésilien|brésilienne
ar|en Argentine|d'Argentine|l'Argentine|argentin|argentine
co|en Colombie|de Colombie|la Colombie|colombien|colombienne
au|en Australie|d'Australie|l'Australie|australien|australienne
nz|en Nouvelle-Zélande|de Nouvelle-Zélande|la Nouvelle-Zélande|néo-zélandais|néo-zélandaise`.split('\n')){const[k,...v]=l.split('|');DEM9[k]=v}
/* noms de famille, et le village d'à côté, qui n'existe que dans le jeu */
const NF9={dz:'Benslimane Haddad Belkacem Ziani Mansouri Boudiaf',ma:'El Amrani Bennani Alaoui Tazi Berrada Idrissi',tn:'Trabelsi Gharbi Ayari Jaziri Mejri Chaabane',sn:'Diop Ndiaye Fall Sarr Gueye Faye',ci:'Koné Kouamé Traoré Yao Coulibaly Bamba',cm:'Mbarga Nkolo Tchoupo Fotso Eyenga Njoya',eg:'Mansour Farouk Saleh Naguib Shaker Fahmy',it:'Rossi Ferrari Esposito Greco Conti Marino',es:'García Navarro Ortega Molina Serrano Vidal',pt:'Silva Carvalho Pereira Nogueira Matos Tavares',gb:'Walker Hughes Patel Bennett Marsh Fletcher',de:'Schneider Weber Hoffmann Krüger Yılmaz Lange',be:'Dubois Peeters Lambert Maes Claes Renard',ch:'Müller Favre Keller Rochat Bianchi Steiner',us:'Johnson Ramirez Carter Brooks Nguyen Sullivan',ca:'Tremblay Gagnon Roy Bouchard Singh Pelletier',br:'Oliveira Santos Ribeiro Almeida Barbosa Moreira',mx:'Hernández Flores Mendoza Castillo Reyes Aguilar',tr:'Yılmaz Kaya Demir Aydın Çelik Arslan',in:'Sharma Patel Iyer Khan Reddy Mehta',cn:'Wang Li Zhang Chen Liu Zhao',jp:'Sato Tanaka Suzuki Yamamoto Kobayashi Mori',kr:'Kim Lee Park Choi Jung Kang',vn:'Nguyen Tran Le Pham Hoang Vo',au:'Wilson Murphy Nguyen Kelly Harris Campbell'},
 NVI9={dz:'Tizi Ouarda',ma:'Aït Ouzoud',tn:'Aïn Yasmine',sn:'Keur Samba',ci:'N\'Gokro',cm:'Nkolbong',eg:'Kafr El Nour',it:'Castel San Rocco',es:'Villarroya del Río',pt:'Vale das Flores',gb:'Little Wickham',de:'Oberlinden',be:'Saint-Remy-sur-Ourthe',ch:'Les Fontanelles',us:'Maple Creek',ca:'Saint-Élie-du-Lac',br:'Santa Rita do Vale',mx:'San Jacinto del Monte',tr:'Yeşilova',in:'Sundarpur',cn:'Meihua',jp:'Hanamura',kr:'Sannae',vn:'Lang Sen',au:'Wattle Creek'};
const PN9=[...Object.keys(OR9)].sort((a,b)=>paysDe(a).n.localeCompare(paysDe(b).n,'fr')),villO=(p,v)=>{const x=OR9[p]?.v.find(q=>q[0]===v)||OR9[p]?.v[0];return x&&{k:x[0],n:x[1],lo:x[2],la:x[3],pop:x[4],eau:x[5],st:x[6],cl:x[7],t:x[8]}};
/** la ville où l'on vit en ce moment, si on la connaît */
const villeO=window.villeO=()=>{if(!S)return null;const p=S.pays||'fr';if(S.ori&&chezO())return villO(p,S.ori.v);return OR9[p]&&p!=='fr'?villO(p):null};
{
const W=s=>s.split(' ').map(x=>x.split(':').map(Number)),wp=L=>{let t=L.reduce((a,x)=>a+x[1],0)*Math.random();for(const x of L)if((t-=x[1])<0)return x[0];return L[0][0]};
/* ---------- la monnaie : une unité vaut un euro de France ; on affiche ce que ça vaut ici, dans la monnaie d'ici */
const cD=id=>VIE9[id]?.[0]||1,devD=id=>OR9[id]?.d||DEV9[id]||['€',1],mm={};let dv=null;
const devP=id=>mm[id]??={id,s:devD(id)[0],k:cD(id)*devD(id)[1],n:id==='fr'},dev=()=>dv||devP(S?.pays||'fr');
const ns=(n,m=0)=>n.toLocaleString('fr-FR',{maximumFractionDigits:m}),ar4=(x,q)=>{const a=Math.abs(x);if(a<1000)return Math.round(x);const z=10**Math.max(0,Math.floor(Math.log10(a))-q+1);return Math.round(x/z)*z},SEP='\u00a0\u2063';
window.mon9=(n,m=0,d=dev())=>{const a=Math.abs(n);
 if(d.n)return m===1?(a>=1e9?ns(n/1e9,2)+' Md€':a>=1e6?ns(n/1e6,2)+' M€':a>=1e4?ns(Math.round(n/1e3))+' k€':ns(Math.round(n))+' €'):m===2&&a>=1e7?(n<0?'−':'')+(v=>v[0]>=100?ns(Math.floor(v[0])):ns(Math.floor(v[0]*10)/10,1))([a/(a>=1e9?1e9:1e6)])+(a>=1e9?' Md €':' M €'):ns(Math.round(n))+' €';
 const x=n*d.k,b=Math.abs(x);const co=d.s==='FCFA'?'F':d.s;if(b>=1e9)return ns(x/1e9,b>=1e11?0:b>=1e10?1:2)+'\u00a0Md'+SEP+co;if(b>=(m?1e6:1e7))return ns(x/1e6,b>=1e8?0:b>=1e7?1:2)+'\u00a0M'+SEP+co;if(m===1&&b>=1e4&&d.k<20)return ns(Math.round(x/1e3))+'\u00a0k'+SEP+d.s;return ns(d.k<20?Math.round(x):ar4(x,4))+SEP+d.s};
window.cU9=()=>cD(S?.pays||'fr');window.local9=p=>{const k=p.id;return loc[k]||=Object.assign(Object.create(p),{s:(VIE9[k]||[1,1])[1],c:1,id:p.id,n:p.n})};const loc={};
/* en changeant de pays, chaque somme est recomptée : on garde la même valeur, pas le même chiffre */
const AR=(o,k,f)=>{if(o)for(const x of k.split(' '))if(typeof o[x]==='number')o[x]=Math.round(o[x]*f)};
function recompte(s,f){if(!isFinite(f)||Math.abs(f-1)<.001)return;AR(s,'e dern moy pens gain',f);for(const k in s.pl||{})s.pl[k]=Math.round(s.pl[k]*f);for(const b of s.biens||[])AR(b,'val pa reste ann cout',f);for(const b of s.boites||[]){AR(b,'cap val tre sal det ca chg der cca',f);if(Array.isArray(b.hist))b.hist=b.hist.map(v=>Math.round(v*f))}AR(s.pret,'reste ann',f);AR(s.job,'sal',f);AR(s.cr,'sale',f);AR(s.club,'cai',f);for(const t of s.tres||[])AR(t,'val pa',f);if(s.bil)s.bil=s.bil.map(v=>Math.round(v*f));for(const k in s.ptf||{}){const q=s.ptf[k];if(typeof q==='number')s.ptf[k]=q*f;else if(q&&typeof q.q==='number')q.q=q.q*f}}
window.unite9=(s=S)=>{if(!s)return;const a=s.u9||'eu1',b=s.pays||'fr';if(a!==b){recompte(s,(a==='eu1'?1:cD(a))/cD(b));s.u9=b}};
const mig=migre;migre=function(s){const r=mig(s);if((r.pays||'fr')!=='fr'||r.u9)unite9(r);return r};
/* ---------- les prénoms et les visages d'ici */
const N0={PF:[...PF],PG:[...PG],PX:[...PX],VM:[...VM],VD:[...VD],BB:[...BB],MF:[...MAM9[0]],MG:[...MAM9[1]]},met=(a,l)=>a.splice(0,a.length,...l),li=s=>s?s.match(/(?:Lalla |Maman |Mama |Dona |Seu |Om |Ong |Ba |Nonna |Nonno |Nanan |Abuela |Don |Moulay |Papa |Yaye |Maria |João |Jean-|Da )?\S+/g):[];
const noms=id=>{const o=OR9[id];if(id==='fr'||!o?.f)return{...N0,b:N0.BB};const f=li(o.f),g=li(o.g),x=li(o.x);return{PF:f,PG:g,PX:x,VM:li(o.vm),VD:li(o.vd),MF:li(o.mf),MG:li(o.mg),b:[...f,...g,...x]}};
for(const id in OR9)if(id!=='fr'){const n=noms(id);for(const q of[...n.PF,...n.VM,...n.MF])FEM.add(q);for(const q of n.PX)MIXTE.add(q);for(const q of[...n.PG,...n.VD,...n.MG])FEM.delete(q)}
for(const q of[...N0.PF,...N0.VM,...N0.MF])FEM.add(q);
let pcle='fr',PEU=null,PEU2=null;
window.peup9=(o,ici)=>{const a=o?.p||'fr',b=o?.p2||'',c=ici||a,key=a+b+c;if(key===pcle||key==='frfr'&&pcle==='fr')return;pcle=key==='frfr'?'fr':key;const A_=noms(a),C=noms(c),B=b?noms(b):null;const fr_=c==='fr';const jn=l=>l.filter(x=>!/^(Lalla|Maman|Mama|Dona|Seu|Om|Ong|Ba|Nonna|Nonno|Nanan|Abuela|Don|Moulay|Papa|Yaye) /.test(x));met(PF,fr_?C.PF:[...C.PF,...jn(C.VM)]);met(PG,fr_?C.PG:[...C.PG,...jn(C.VD)]);met(PX,C.PX);met(VM,C.VM);met(VD,C.VD);met(MAM9[0],A_.MF);met(MAM9[1],A_.MG);met(BB,[...A_.b,...(B?B.b:[]),...(c!==a?C.b:[])]);PEU=peu(c);PEU2=b?peu(b):null};
const peu=id=>{const o=OR9[id];return id==='fr'||!o?{fr:1}:{p:W(o.p),h:W(o.h),y:W(o.y),f:o.fr}};
const clair=PEAU3V.map(c=>-[1,3,5].reduce((a,i)=>a+parseInt(c.slice(i,i+2),16),0)/60),pres=p=>{let b=0,d=99;TV3.forEach((q,i)=>{const e=Math.abs(clair[q]-clair[p])+((q>8)!==(p>8)?3:0);if(e<d){d=e;b=i}});return b};
const traits=(P,p)=>({hc:p>8?wp([[0,8],[1,3]]):p===4||p===5?wp([[0,8],[1,3],[2,1]]):wp(P.h),y:p>8?wp([[0,9],[1,1]]):p===4||p===5?0:wp(P.y),fz:p>8?1:p===4||p===5?0:Math.random()<P.f?1:0});
window.teint9=(l,t,P=PEU)=>{if(!P?.p)return l;let C=P.p;if(t!=null){const o=clair[TV3[t]??3];C=C.filter(x=>Math.abs(clair[x[0]]-o)<=1.7);if(!C.length)return l}const p=wp(C),z=traits(P,p);l.p3=p;l.t=pres(p);l.fz=z.fz;l.c3=z.hc;l.y3=z.y;l.c={0:0,1:0,2:1,3:2,4:7,5:4,6:4,7:7,8:3}[z.hc]??l.c;return l};
/* un modèle du créateur, aux couleurs du pays */
const AFR=['afro01','longues','nattes','locks','crepu','volume','degrade','frise'];
window.rec9=(d,P=PEU)=>{if(!P?.p||!d)return d;const p=wp(P.p),z=traits(P,p);d.p=p;d.hc=z.hc;d.y=z.y;delete d.pt;delete d.hm;delete d.h2;if(p>8&&!/afro|longues|nattes|locks|crepu|volume|degrade|ras|frise|tresses|braid|hqueue|chignon/.test(d.h))d.h=pick(d.s?['crepu','degrade','nattes','locks','ras','frise']:['afro01','longues','nattes','volume','locks','chignonh']);if(p<9&&/afro|longues|nattes|locks|crepu/.test(d.h))d.h=pick(d.s?['short01','degrade','short03','raie','milong']:['long01','volume','boucle','braid01','rideau']);if((p===4||p===5)&&/frise|volume|boucle/.test(d.h))d.h=d.s?'short04':'lisse';if(p>8)d.ro=0;return d};
window.ordM9=()=>{const L=MODL9.map((m,i)=>i);if(!PEU?.p)return L;const w=i=>PEU.p.find(x=>x[0]===MODL9[i].p)?.[1]||0;return L.sort((a,b)=>w(b)-w(a)||a-b)};
/* ---------- naître : le pays entre dans la vie */
window.tirO9=()=>{const p=wp(PN9.map(k=>[k,k==='fr'?4:1])),v=pick(OR9[p].v)[0];return{p,v,p2:Math.random()<.13?pick(PN9.filter(x=>x!==p)):''}};
window.orig9=(s,o)=>{const O=o.ori||neo?.ori;if(!O||O.old)return;s.ori={p:O.p,v:O.v||OR9[O.p]?.v[0][0],...(O.p2?{p2:O.p2}:{})};s.pays=O.p;s.u9=O.p;s.nat=[...new Set([O.p,...(O.p2?[O.p2]:[]),...(o.nat||[])])];s.vus=[O.p];const l={fr:0,...(OR9[O.p]?.lg||{[paysDe(O.p).lg]:100})};for(const k in l)l[k]=k==='en'&&l[k]<50||l[k]<40&&k!=='en'?0:l[k]<100?Math.round(l[k]*.25):100;if(O.p2){const q=OR9[O.p2].lg,k=Object.keys(q)[0];l[k]=Math.max(l[k]||0,72)}s.lng=l;if(s.lieu==='mer'&&villO(O.p,O.v)?.eau!=='m'&&O.p!=='fr')s.lieu='ville'};
const nai0=naitre;naitre=function(o){const O=o.ori||neo?.ori;peup9(O);const s=nai0(o);if(O?.p2&&!o.parents){const P=S.P.find(x=>x.k==='pere'),n=noms(O.p2);if(P){P.n=pick(n.VD.filter(x=>x!==S.nom));P.look=teint9({...P.look},null,PEU2?.p?PEU2:{p:W('1:3 2:4 3:3'),h:W('2:3 3:4 4:2'),y:W('0:4 1:3 2:2'),f:.15})}}if(O?.p&&O.p!=='fr'&&OR9[O.p])for(const P of S.P)if(/mere|pere|frat/.test(P.k)&&P.n===P.n)delete P.look.k3;return s};
/* la langue de l'école arrive avec l'école */
const pa0=paysAn;paysAn=function(){const r=pa0.apply(this,arguments);const g=S.ori&&chezO()&&OR9[S.ori.p]?.lg;if(g)for(const k in g)if((S.lng[k]||0)<g[k]&&S.age>3&&S.age<19)S.lng[k]=Math.min(g[k],Math.round((S.lng[k]||0)+Math.max(2,g[k]/14)));return r};
/* ---------- ce qui peut arriver ici, et ce qui n'y a pas de sens */
const RX={noel:/Noël|\bsapin/i,porc:/jambon|saucisson|lardon|charcut|\bporc\b|rillettes|andouill/i,vin:/\bvins?\b|champagne|\bbières?\b|apéro|cocktail|\bivre|cuite\b|tournée/i,neige:/neig|\bskis?\b|\bluge|flocon|patinoire|verglas|raclette/i,eglise:/église|\bcuré|\bmesse\b|marraine|baptême|clocher/i},RF=/\bCAF\b|\bParis\b|Marseille|\bLyon\b|TGV|SNCF|14 juillet|\bSécu\b|camembert|Auvergne|Bretagne|Mont-Blanc/,CH0={th:'neige noel',id:'neige noel porc',sg:'neige',ae:'neige noel porc vin',ke:'neige',co:'neige'};
for(const p in OR9)for(const[k,lo,hi,w,t,c]of OR9[p].e)EV.push({id:`o_${p}_${k}`,lo,hi,w:LIEU[w]||w,t,c,or:p});
const bans={},ban=p=>bans[p]??=(()=>{const R=(OR9[p]?OR9[p].no||'':CH0[p]||'').split(' ').map(k=>RX[k]).filter(Boolean);if(p!=='fr')R.push(RF);const o=new Set;for(const e of EV)if(!e.or&&!CLES[e.id]){const t=e.t+JSON.stringify(e.c);if(R.some(r=>r.test(t)))o.add(e.id)}return o})();
window.ici9=e=>{const p=S.pays||'fr';if(e.or)return p===e.or&&(origP()===p||S.resi>2);return p==='fr'&&!S.ori||!ban(p).has(e.id)};
const ti0=tirage;tirage=function(s,...z){const r=ti0(s,...z);if(s.circ==='neige'&&!fetI9('patin'))s.circ='orage';return r};
const ann0=annee;annee=function(...z){const r=ann0.apply(this,z);try{if(S&&!S.fin&&!(S.pris>0)&&S.age>3&&S.q.length<3&&Math.random()<.34){const L=EV.filter(e=>e.or&&cond(e));if(L.length){const u=L.sort((a,b)=>a.hi-b.hi),e=Math.random()<.5?u[0]:pick(u);S.vu.push(e.id);S.q.push({d:'ev',id:e.id})}}}catch(e){console.error(e)}return r};
/* la fête de Noël et la patinoire ne vont pas partout */
window.fetI9=k=>{const p=S.pays||'fr',R=OR9[p]?OR9[p].no||'':CH0[p]||'';return!(k==='noel'&&/noel/.test(R)||k==='patin'&&/neige(?!x)/.test(R))};
/* questions d'école : l'histoire de France, c'est pour la France */
const tq=tireQ,RQ=/France|français|Paris\b|Marseille|Élysée|Assemblée|Ve République|Sénat\b|Napoléon|Louis X|Clovis|Versailles/;const QS={};window.tireQ=tireQ=function(th,n,niv){if(!S||origP()==='fr')return tq(th,n,niv);const g={};for(const k of new Set(th))if(QZ[k]&&!QG[k]){g[k]=QZ[k];const l=QS[k]??=QZ[k].filter(q=>!RQ.test(q.join('|')));if(l.length>=Math.min(n,8))QZ[k]=l}try{return tq(th,n,niv)}finally{Object.assign(QZ,g)}};
/* ---------- la météo d'ici */
const SA={t:['petales','','feuilles','pluie','','neige'],m:['petales','','feuilles','pluie','',''],s:['','','','','petales',''],p:['pluie','','','pluie','',''],f:['petales','neige','feuilles','pluie','','neige'],n:['neige','','feuilles','neige','','neige'],d:['petales','','','pluie','',''],w:['pluie','','','pluie','petales',''],u:['petales','','feuilles','pluie','','']};
window.sais9=()=>{const v=villeO(),c=v?v.cl:chezO()?'t':{mer:'m',montagne:'n',gratte:'t',rue:'t'}[pyB().f]||'t';return SA[c][(S.age*7+S.nom.length)%6]};
/* ---------- la ville, son nom, ses habitants */
window.nomV9=k=>{if(!S.ori?.v||!chezO())return'';const v=villO(S.ori.p,S.ori.v);return k==='village'?NVI9[S.ori.p]||'':k==='cite'?'Grand '+v.n:v.n};
window.habV9=k=>{if(!S.ori?.v||!chezO())return 0;const h=villO(S.ori.p,S.ori.v).pop*1000;return k==='village'?0:k==='cite'?Math.max(38600,Math.round(h*.3)):h};
window.nomF9=()=>{const p=chezO()?S.ori?.p:S.pays;return NF9[p]?.match(/El \S+|\S+/g)};
window.ou9=()=>{const v=S.ori&&villeO();return v?`${S.lieu==='village'?nomV9('village')||v.n:v.n}, ${paysDe(S.pays).n}`:chezO()?LIEUX[S.lieu]:pyB().n};
window.aide9=()=>'fr it pt ch ca jp es de gb be nl se no ie gr kr au nz'.split(' ').includes(S.pays||'fr')?['Aides sociales',1]:['Coups de main et petits boulots',.72];
/* la même ville, dessinée : repère, relief et végétation. L'architecture, l'eau et le climat viennent d'origines.js */
const CIT9={};for(const l of `paris tourfer plat t|marseille colline collines m|lyon colline collines t|lille beffroi plat t|bordeaux fleches plat t|toulouse basibrique plat t
alger casbah collines m|oran fort collines m|constantine pontgris monts m|casa minaretvert plat m|marrakech koutoubia monts s|tanger phare collines m|fes minaret collines m|tunis minaret plat m|sousse fort plat m|sfax minaret plat s
dakar deuxminarets plat s|saintlouis pontfer plat s|thies minaret plat s|abidjan - plat p|bouake - collines p|douala - plat p|yaounde - collines p|caire pyramides plat s|alexandrie fort plat m
rome colosse collines m|milan dentelle plat t|naples fort volcan m|palerme dome monts m|turin basilique monts t|madrid portes plat m|barcelone tours4 collines m|seville giralda plat m|valence portes plat m|lisbonne pontsusp collines m|porto pontgrand collines m
londres horloge plat t|manchester cheminees plat t|edimbourg chateau collines t|berlin portique plat t|munich bulbes monts t|hambourg fleches plat t|bruxelles beffroi plat t|liege briquerouge collines t|anvers gothique plat t|geneve jet monts n|zurich fleches monts n|lausanne gothique monts n
newyork fleche plat t|losangeles - collines p|chicago - plat t|miami - plat p|houston - plat m|montreal basilique collines n|quebec chateauvert collines n|toronto antenne plat n|vancouver - monts n
rio - mornes p|saopaulo - plat p|salvador basilique plat p|mexico basilique monts m|guadalajara gothique plat m|oaxaca basibrique monts m|istanbul coupoles collines m|izmir tourheure collines m|ankara coupoles collines t
mumbai porteinde plat p|delhi mausolee plat t|jaipur palaisrose monts s|bangalore - plat p|shanghai boule plat t|pekin imperial monts t|chengdu pagodeor plat t|tokyo tourrouge monts t|osaka chateaujap plat t|kyoto pagode monts n|seoul portecor monts n|busan - collines t|hanoi pagodeor plat p|saigon basibrique plat p|sydney - collines t|melbourne gothique plat t|brisbane pontfer plat p`.split(/[|\n]/)){const[k,m,r,v]=l.trim().split(' ');CIT9[k]={mon:m==='-'?null:m,rel:r,veg:v}}
const teintsP=p=>OR9[p]?.p?W(OR9[p].p).flatMap(([i,n])=>Array(Math.min(4,n)).fill(PEAU3V[i])):null;
window.decorV9=()=>{const v=villeO(),p=S.pays||'fr';if(!v&&p==='fr')return{dra:'p/fr.svg'};const c=v?CIT9[v.k]||{}:{},B_=v?{st:v.st,eau:v.eau,cl:v.cl}:{mer:{st:'med',eau:'m',cl:'m'},gratte:{st:'gratte',eau:'',cl:'t'},rue:{st:'pierre',eau:'f',cl:'t'},montagne:{st:'pierreb',eau:'l',cl:'n'}}[pyB().f]||{st:'pierre',eau:'',cl:'t'};const pe=teintsP(p);return{dra:`p/${p}.svg`,vil:{rel:'plat',veg:{m:'m',s:'s',p:'p',w:'p',n:'n',f:'n'}[B_.cl]||'t',...B_,...c,neige:/[fnt]/.test(B_.cl)?1:0,...(pe?{pe}:{})}}};
/* ---------- les mots d'ici : on relit chaque texte juste avant qu'il s'affiche */
const MOT={un:1,deux:2,trois:3,cinq:5,dix:10,onze:11,quinze:15,vingt:20,trente:30,cinquante:50,cent:100,'deux cents':200,'trois cents':300,mille:1000,'deux mille':2000,'quatorze mille':14000,'dix-huit mille':18000},RM=new RegExp(`\\b(${Object.keys(MOT).sort((a,b)=>b.length-a.length).join('|')}) euros?\\b`,'gi'),
 RE=/([+−-]?)(\d[\d\u202f\u00a0 ]*(?:[.,]\d+)?)((?:\s(?:à|et|ou)\s)\d[\d\u202f\u00a0 ]*(?:[.,]\d+)?)?[\u202f\u00a0 ]?(Md|M|k)?[\u202f\u00a0 ]?€/g,nb=s=>+s.replace(/[\u202f\u00a0 ]/g,'').replace(',','.'),UN={Md:1e9,M:1e6,k:1e3};
const mots9=s=>{const[a,b]=s.split('/');return[a,b||(/[sx]$/.test(a)||/[^\x00-\u024f]/.test(a)||!/^(beignet|scone|donut|bretzel|bagel|churro|petit pain|brioche|galette|miche|tourte)/.test(a)?a:a.replace(/^(\S+)/,'$1s'))]},voy=s=>/^[aeiouyéèêàâîôûhAEIOUÉÈÊÎÔ]/.test(s)&&!/^[hy]/i.test(s);
/* remplace un nom par un autre en accordant le petit mot qui le précède */
const ACC={m:{le:'le',la:'le',un:'un',une:'un',du:'du','de la':'du',au:'au','à la':'au',ton:'ton',ta:'ton',son:'son',sa:'son',mon:'mon',ma:'mon',ce:'ce',cette:'ce',quel:'quel',quelle:'quel',bon:'bon',bonne:'bon',bonnes:'bons',bons:'bons'},f:{le:'la',la:'la',un:'une',une:'une',du:'de la','de la':'de la',au:'à la','à la':'à la',ton:'ta',ta:'ta',son:'sa',sa:'sa',mon:'ma',ma:'ma',ce:'cette',cette:'cette',quel:'quelle',quelle:'quelle',bon:'bonne',bonne:'bonne',bons:'bonnes',bonnes:'bonnes'}};
const remp=(w,to,pl)=>{const[g,r]=[to[0],to.slice(2)],[sg_,pl_]=mots9(r),re=new RegExp(`(?:\\b(le|la|un|une|du|de la|au|à la|ton|ta|son|sa|mon|ma|ce|cette|quel|quelle|bons?|bonnes?)(\\s))?\\b${w}${pl?'(s?)':'()'}(?![-\\wÀ-ÿ])`,'gi');return t=>t.replace(re,(m,a,e,s)=>{const n=s?pl_:sg_;let h='';if(a){const A_=ACC[g][a.toLowerCase()];h=voy(n)?{le:"l'",la:"l'",du:"de l'",'de la':"de l'",au:"à l'",'à la':"à l'",ta:'ton ',sa:'son ',ma:'mon ',ce:'cet '}[A_]??A_+' ':A_+' ';if(/^[A-ZÀ]/.test(a))h=h[0].toUpperCase()+h.slice(1)}const c=!a&&/^[A-Z]/.test(m);return h+(c?n[0].toUpperCase()+n.slice(1):n)})};
const FETE={dz:"l'Aïd",ma:"l'Aïd",tn:"l'Aïd",eg:"l'Aïd",ae:"l'Aïd",id:"l'Aïd",tr:'le bayram',in:'Diwali',cn:'le Nouvel An',th:'le Nouvel An'},JEU={dz:'f:dominos',ma:'f:ronda',tn:'f:chkobba',it:'f:scopa',es:'m:mus',pt:'f:sueca',de:'m:skat',be:'m:whist',ch:'m:jass',gb:'m:bridge',us:'m:poker',ca:'m:cinq-cents',br:'f:tranca',mx:'f:lotería',tr:'m:tavla',in:'m:rummy',cn:'m:mah-jong',jp:'m:shogi',kr:'m:go-stop',vn:'m:tiên lên',au:'m:euchre',sn:'f:dames',ci:'m:ludo',cm:'m:ludo',eg:'m:trictrac'},PM=new Set(['gb','es','be','nl','se','no','jp','ca','au','nz','th','ma','in','it','gr','sg']);
const AN=['Gérard','Michel','René','Marcel','Bernard','Maurice','Robert','Georges','Lucien','Norbert','Raymond','Roger','Henri','Albert'],AF=['Josiane','Monique','Suzanne','Jeanne','Simone','Yvonne','Odette','Paulette','Huguette','Lucette'],AG=['Didier','Philippe','Thierry','Laurent','Bruno','Pascal'],AY=['Kévin','Kevin','Théo','Hugo','Lucas','Antoine'],AX=['Valérie','Sandrine','Nathalie'],AZ=['Léa','Chloé','Manon','Julie'],RN=new RegExp(`(\\bde |\\bque )?(?<![-\\wÀ-ÿ])(${[...AN,...AF,...AG,...AY,...AX,...AZ].join('|')})(?![-\\wÀ-ÿ])`,'g');
let lx=null,lk='';
const lexique=()=>{const p=dv?dv.id:S?.pays||'fr',o=S&&!dv?origP():p,k=p+o;if(k===lk)return lx;lk=k;const L=[],G=DEM9[p],H=DEM9[o];
 if(G)L.push(t=>/France/.test(t)?t.replace(/\b([Ee])n France\b/g,(m,e)=>e==='E'?G[0][0].toUpperCase()+G[0].slice(1):G[0]).replace(/\bde France\b/g,G[1]).replace(/\b([Ll])a France\b/g,(m,e)=>e==='L'?G[2][0].toUpperCase()+G[2].slice(1):G[2]).replace(/\bFrance\b/g,G[2].replace(/^(l'|la |le |les )/,'')):t);
 const ln=LNG[paysDe(o)?.lg]?.toLowerCase();
 if(H&&o!=='fr')L.push(t=>/rançais/.test(t)?(ln&&ln!=='français'?t.replace(/\b(prof|professeure?|cours|livre|dictée|devoir|copie|leçon) de français\b/gi,(m,a)=>a+(voy(ln)?" d'":' de ')+ln).replace(/\b(en|parle|parler|parles) français\b/gi,(m,a)=>a+' '+ln):t).replace(/\b([Ff])rançais(es?)?\b/g,(m,c,e,i,all)=>{if(ln==='français'&&/(de|en|parle[rs]?|le) $/i.test(all.slice(0,i)))return m;let w=(e?H[4]:H[3])+(e==='es'?'s':'');if(!e&&!/[sx]$/.test(w)&&/\b(les|des|aux|ces|nos|vos|deux|trois|quatre|cinq|dix|jeunes|plusieurs) $/i.test(all.slice(0,i)))w+='s';return c==='F'?w[0].toUpperCase()+w.slice(1):w}):t);
 let F=o!=='fr'?OR9[p]?.l||OR9[o]?.l:null;if(!/^(fr|be|ch|ca|lu)$/.test(p)&&!F?.baguette)F={...F,baguette:'f:miche de pain'};if(F){for(const[w,pl]of[['croissant',1],['raclette',0],['fromage',1]])if(F[w]){const r=remp(w,F[w],pl);L.push(t=>t.toLowerCase().includes(w)&&!/RacletteCoin/.test(t)?r(t):t)}if(F.baguette){const r=remp('baguette',F.baguette,1);L.push(t=>/baguette/i.test(t)&&!/batteur|batterie|orchestre|magique|cassée|fanfare|tambour/i.test(t)?r(t):t)}}
 const E=o!=='fr'&&OR9[o]?.l;if(E){if(E.bac){const r1=remp('baccalauréat',E.bac),r2=remp('bac',E.bac);L.push(t=>/\bbac/i.test(t)?r2(r1(t.replace(/\b[Bb]ac ?\+ ?(\d)((?: (?:ou|à) \d)?)/g,'$1$2 ans d\'études après le lycée')).replace(/\bbac (pro|techno|général)\b/gi,'lycée $1')):t)}if(E.brevet){const r=remp('brevet',E.brevet);L.push(t=>/\bbrevet\b/i.test(t)&&!/brevet (d|de)\b|dépose/i.test(t)?r(t):t)}}
 const J=JEU[p]&&o!=='fr'?remp('belote',JEU[p]):null;if(J)L.push(t=>/belote/i.test(t)?J(t):t);
 const N=FETE[p];if(N&&/noel/.test(OR9[p]?.no||CH0[p]||''))L.push(t=>/Noël/.test(t)?t.replace(/\bJoyeux Noël\b/g,N==="l'Aïd"?'Aïd moubarak':'Bonne fête').replace(/\b([Pp])ère Noël\b/g,'marchand de jouets').replace(/(?<![\wÀ-ÿ])(à|À|de|pour|avant|après) Noëls?\b/g,(m,a)=>N[0]==='l'&&N[1]==='e'?({à:'au',À:'Au',de:'du'}[a]||a+' le')+N.slice(2):a+' '+N).replace(/\bNoëls?\b/g,N[0].toUpperCase()+N.slice(1)):t);
 if(/porc/.test(OR9[p]?.no||CH0[p]||''))L.push(t=>/saucisson|jambon|lardon/.test(t)?t.replace(/saucisson/g,'fromage').replace(/jambon/g,'panier garni').replace(/lardons?/g,'olives'):t);
 if(p!=='fr'){const pal=paysDe(p)?.cap;L.push(t=>/Élysée|Matignon|Assemblée nationale|résidente? de la République|\bSMIC\b|TGV|comté/i.test(t)?t.replace(/à l'Élysée/g,'au palais présidentiel').replace(/de l'Élysée/g,'du palais présidentiel').replace(/\b([Ll])'Élysée/g,(m,l)=>l+'e palais présidentiel').replace(/Matignon/g,'le gouvernement').replace(/l'Assemblée nationale/g,'le Parlement').replace(/Assemblée nationale/g,'Parlement').replace(/\b([Pp])résident(e?) de la République/g,(m,c,e)=>PM.has(p)?(c==='P'?'P':'p')+'remier ministre':m).replace(/\bSMIC\b/g,'salaire minimum').replace(/\bTGV\b/g,'train').replace(/\ble comté\b/g,'la coriandre').replace(/\bun comté\b/g,'un thé'):t)}
 if(!/^(fr|be|ch|ca|sn|ci|cm)$/.test(p)&&o===p){const n=noms(p),mp={};const fx=(L0,l)=>L0.forEach((a,i)=>mp[a]=l[i%l.length]);fx(AN,n.MG);fx(AF,n.MF);fx(AG,n.VD);fx(AY,n.PG);fx(AX,n.VM);fx(AZ,n.PF);L.push(t=>t.replace(RN,(m,a,b)=>{if(S&&(S.nom===b||S.P.some(q=>q.n===b)))return m;const q=mp[b];return a?(voy(q)?a.slice(0,-2)+"'":a)+q:q}))}
 return lx=L};
window.trad9=t=>{if(!t||t.length<2)return t;const d=dev();if(!d.n){if(t.includes('€'))t=t.replace(RE,(m,s,a,b,u)=>{const k=UN[u]||1,f=v=>mon9(d.k>=20&&!u?ar4(nb(v)*d.k,3)/d.k:nb(v)*k,u?1:0,d),q=f(a);if(!b)return(/^\s/.test(m)?' ':'')+s+q;const[,c,v]=b.match(/^(\s(?:à|et|ou)\s)(.+)$/);return s+q.replace(/[\u00a0]\u2063.*$/,'')+c+f(v)}).replace(/k€/g,'k '+d.s);if(/euro/i.test(t)){const[a,b]=(d.id==='cn'?'yuan':NDE9[d.s]||'euro').split('/'),pl=b||(a+'s'),fe=/livre|roupie|couronne/.test(a);if(d.s!=='€')t=t.replace(RM,(m,w)=>{const v=Math.round(ar4(MOT[w.toLowerCase()]*d.k,2));return ns(v)+(v>=1e6?' de ':' ')+(v>1?pl:a)}).replace(/\bl'euro\b/gi,(voy(a)?"l'":fe?'la ':'le ')+a).replace(/\beuros\b/g,pl).replace(/\beuro\b/g,a)}}for(const f of lexique())t=f(t);return t};
const actif=()=>{const d=dev();return!d.n||S&&!dv&&origP()!=='fr'},txt=n=>{const t=n.nodeValue;if(!t||t.length<2||!/\S/.test(t))return;const p=n.parentNode?.nodeName;if(p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA')return;const u=trad9(t);if(u!==t)n.nodeValue=u},passe=r=>{if(r.nodeType===3)return txt(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,4);let n;while(n=w.nextNode())txt(n);if(r.hasAttribute?.('aria-label'))lab(r);r.querySelectorAll?.('[aria-label*="€"]').forEach(lab)},lab=e=>{const a=e.getAttribute('aria-label'),b=trad9(a);if(a!==b)e.setAttribute('aria-label',b)};
new MutationObserver(L=>{if(!actif())return;for(const m of L){if(m.type==='characterData')txt(m.target);else for(const n of m.addedNodes)passe(n)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
for(const C of[CanvasRenderingContext2D.prototype])for(const k of['fillText','strokeText']){const f=C[k];C[k]=function(t,...z){return f.call(this,actif()?trad9(String(t)).replace(/\u2063/g,''):t,...z)}}
/* ---------- choisir où l'on naît */
let N9={z:'',p:'',v:''};const CONT={eu:'Europe',af:'Afrique',am:'Amériques',as:'Asie',oc:'Océanie'},zo=p=>p==='tr'?'eu':paysDe(p).z;
const dra=(p,c='')=>`<img class="dr9 ${c}" src="p/${p}.svg" alt="" decoding="async">`,popu=k=>k>=1000?(k/1000).toLocaleString('fr-FR',{maximumFractionDigits:k<1e4?1:0})+(k<2000?' million':' millions')+' d\'habitants':ns(k*1000)+' habitants';
window.dra9=dra;
const prix=(p,n,m)=>mon9(n,m,devP(p)).replace(/\u2063/g,'');
FEU.naitre=()=>{const{z,p,v}=N9;if(!p)return`<div class="n9h un"><button class="n9r" data-a="n0ret" aria-label="Accueil">${ICO9.ret}</button><h2 class="n9t">Où nais-tu ?</h2></div><div class="k9ln n9z"><div class="k9s cp">${[['','Partout'],...Object.entries(CONT)].map(([i,n])=>`<button data-a="n0z:${i}" aria-pressed="${z===i}">${n}</button>`).join('')}</div></div><div class="n9g">${z?'':`<button class="k9t n9d" data-a="n0h"><i>${px('@dice-five.y')}</i><span>Surprise</span></button>`}${PN9.filter(k=>!z||zo(k)===z).map(k=>`<button class="k9t n9d" data-a="n0p:${k}">${dra(k)}<span>${paysDe(k).n.replace('États-Unis','États-Unis')}</span></button>`).join('')}</div>`;
 const P=paysDe(p),o=OR9[p],c=cD(p),k=VIE9[p][1],lg=Object.entries(o.lg).filter(x=>x[1]>=50).map(x=>LNG[x[0]]).join(', '),vi=v&&villO(p,v);
 return`<div class="n9h"><button class="n9r" data-a="n0r" aria-label="Tous les pays">${ICO9.ret}</button>${dra(p,'gr')}<div><h2>${P.n}</h2><p>${lg}</p></div></div>
 <div class="n9v">${o.v.map(x=>`<button class="n9c" data-a="n0v:${x[0]}" aria-pressed="${v===x[0]}"><b>${x[1]}</b><small>${popu(x[4])}</small></button>`).join('')}</div>
 <p class="n9p">${vi?vi.t:'Choisis ta ville.'}</p>
 <div class="n9k">${[['Un salaire',prix(p,2050*k,0),'par mois'],['Un loyer',prix(p,690,0),'par mois'],['Un café',(x=>x*devP(p).k<10?(x*devP(p).k).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' '+devP(p).s:prix(p,x,0))(p==='fr'?1.9:1.7),'au comptoir']].map(x=>`<div><small>${x[0]}</small><b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div>
 <ul class="n9l">${[['@cooking-pot.o',o.t[0]],['@confetti.p',o.t[1]],['@soccer-ball.b',o.t[2]]].map(([i,t])=>`<li>${px(i)}<span>${t}</span></li>`).join('')}</ul>
 <div class="colle"><button class="go" data-a="n0go"${v?'':' disabled'}>${vi?`Naître à ${vi.n}`.replace('à Le ','au '):'Choisis ta ville'}</button></div>`};
const vers=(p,v)=>{if(!p)return[innerWidth<720?12:18,N9.z?{eu:46,af:8,am:12,as:24,oc:-26}[N9.z]:26,innerWidth<720?4.3:3.7];const x=v?villO(p,v):null,L=OR9[p].v,lo=x?x.lo:L.reduce((a,q)=>a+q[2],0)/L.length,la=x?x.la:L.reduce((a,q)=>a+q[3],0)/L.length;return[lo,la,x?1.75:/^(us|ca|br|cn|in|au)$/.test(p)?2.6:2.05]},ZL={eu:14,af:10,am:-75,as:104,oc:140};
function globeN(){if(!D3.ok)return;T3.monte($('scene'));$('meteo').innerHTML='';$('meteo').dataset.s='';$('equ')?.remove();$('titre')?.remove();$('art').innerHTML='';T3.S.cache=0;T3.S.haut=40;T3.S.bas=innerWidth<720?28:0;const{p,v,z}=N9;let P=$('pins');if(!P){P=document.createElement('div');P.id='pins';$('scene').append(P)}const key='N'+p;if(P.dataset.k!==key){P.dataset.k=key;P.innerHTML=p?OR9[p].v.map(x=>`<button class="pg9" data-a="n0v:${x[0]}" data-p="${x[0]}"><i></i><b>${x[1]}</b></button>`).join(''):PN9.map(x=>`<button class="pg9 dr" data-a="n0p:${x}" data-p="${x}">${dra(x)}<b>${paysDe(x).n}</b></button>`).join('')}
 const pins=[...P.children].map(el=>{const q=el.dataset.p;if(p){const x=villO(p,q);el.classList.toggle('sel',q===v);return{el,lo:x.lo,la:x.la,pr:q===v?9:x.pop/1000}}const x=paysDe(q);return{el,lo:x.lo,la:x.la,pr:q==='fr'?5:OR9[q].v.length}}),V=vers(p,v);if(!p&&z){V[0]=ZL[z];V[2]=(innerWidth<720?{eu:2.7,af:3.4,am:4.3,as:3.7,oc:3.6}:{eu:2.5,af:3.1,am:3.7,as:3.3,oc:3.3})[z]}
 T3.monde({vus:p?[paysDe(p).iso]:[],sel:p?paysDe(p).iso:null,pins,onPays:i=>{const x=PAYS.find(y=>y.iso===i);if(x&&OR9[x.id]&&x.id!==N9.p){A['n0p'](x.id);bip(480);vue()}},...(N9.g!==p+v+z?{vers:V}:{})});N9.g=p+v+z}
const de0=dessine;dessine=function(){const b=document.body;if(page==='naitre'){b.classList.add('glo');return globeN()}if(N9.g!=null){N9.g=null;pin9='';b.classList.remove('glo')}return de0()};
const un0=une=>une;
Object.assign(A,{n0z(z){N9.z=z},n0p(p){N9.p=p;N9.v=OR9[p].v.length===1?OR9[p].v[0][0]:'';$('panel')?.scrollTo?.(0,0)},n0v(v){N9.v=v;bip(560,700)},n0r(){N9.p='';N9.v=''},n0ret(){page=S&&neo?.re?'':'accueil'},
 n0h(){const o=tirO9();N9={z:'',p:o.p,v:o.v};bip(392,523,659)},
 n0go(){if(!N9.v)return;const nv=neo?.ori&&neo.fait,p=N9.p;if(nv){const mm_=neo.ori.p!==p;neo.ori={...neo.ori,p,v:N9.v,p2:neo.ori.p2===p?'':neo.ori.p2};peup9(neo.ori);if(mm_){if(D3.ok&&!(C9.i>0))modN();if(neo.nom===neo.an)neo.nom='';nomN()}page='creer';lieuOk();return}
  nc0();neo.ori={p,v:N9.v,p2:''};neo.fait=1;peup9(neo.ori);if(D3.ok&&neo.look.d3)modN();neo.nom='';page='creer';lieuOk();nomN()},
 n0c(){N9={z:'',p:neo.ori?.p||'fr',v:neo.ori?.v||''};page='naitre'},n0q(k){neo.lieu=k},n0d(k){neo.ori.p2=k;pcle='';peup9(neo.ori);N9.d2=0;nomN()},n0e(){N9.d2=N9.d2?0:1}});
const modN=()=>{neo.look.d3=mod9(ordM9()[ri(0,PEU?.p?6:MODL9.length-1)]);rec9(neo.look.d3);neo.sx=neo.look.d3.s;C9={...C9,mod:-1,h:[],i:-1}},nomN=()=>{if(D3.ok){const s=neo.look.d3?.s??0;if(!neo.nom.trim()||neo.nom===neo.an)neo.nom=neo.an=prenom3(s)}else neo.nom||=pick(BB)},lieuOk=()=>{const v=villO(neo.ori.p,neo.ori.v);if(neo.lieu==='mer'&&v.eau!=='m')neo.lieu='ville';if(!neo.q9){neo.q9=1;neo.lieu=pick(['ville','ville','cite',v.eau==='m'?'mer':'ville'])}};
const nc0=A.ncr9;A.ncr9=()=>{neo={...(neo||{}),ori:null,fait:0};N9={z:'',p:'',v:''};page='naitre'};
const lk0=A.lkr;A.lkr=(...z)=>{const r=lk0(...z);if(neo?.ori&&neo.look?.d3&&PEU?.p){rec9(neo.look.d3);}return r};
const ha0=A.hasard;A.hasard=(...z)=>{neo={...(neo||{}),ori:tirO9()};peup9(neo.ori);return ha0(...z)};
const ca0=A.k9a;if(ca0)A.k9a=k=>{const r=ca0(k);if(k==='tout'&&neo?.ori&&cr9()&&PEU?.p){rec9(neo.look.d3);neo.look.d3=neo.look.d3}return r};
const vi0=ATE.vie;ATE.vie=()=>{if(!neo.ori)return vi0();const o=neo.ori,v=villO(o.p,o.v),q=[['ville','Centre-ville'],['cite','Quartier populaire'],...(v.eau==='m'?[['mer','Bord de mer']]:[]),['village','Village à côté']],r=vi0().replace(/^<div class="lab">Tu nais où \?<\/div>[\s\S]*?(?=<div class="lab">Ta famille)/,'');
 return`<div class="lab">Tu nais ici</div><button class="k9l n9b" data-a="n0c">${dra(o.p)}<span><b>${v.n}</b><small>${paysDe(o.p).n}</small></span><em>Changer</em></button><div class="k9s q2">${q.map(([i,n])=>`<button data-a="n0q:${i}" aria-pressed="${neo.lieu===i}">${n}</button>`).join('')}</div>
 <div class="lab">Tes parents</div><button class="k9l n9b" data-a="n0e" aria-expanded="${!!N9.d2}">${o.p2?dra(o.p)+dra(o.p2,'d2'):dra(o.p)}<span><b>${o.p2?`${paysDe(o.p).n} et ${paysDe(o.p2).n}`:`Tous les deux : ${paysDe(o.p).n}`}</b><small>${o.p2?'Deux nationalités, deux langues, deux cuisines':'Ou l\'un des deux vient d\'ailleurs'}</small></span><em>${N9.d2?'Fermer':'Changer'}</em></button>${N9.d2?`<div class="n9g pe">${[...(o.p2?['']:[]),...PN9.filter(k=>k!==o.p)].map(k=>k?`<button class="k9t n9d" data-a="n0d:${k}" aria-pressed="${o.p2===k}">${dra(k)}<span>${paysDe(k).n}</span></button>`:`<button class="k9t n9d" data-a="n0d:">${dra(o.p)}<span>Aucun</span></button>`).join('')}</div>`:''}${r}`};
/* l'écran de création parle la monnaie du pays choisi */
/* un montant trop long pour sa case : on réduit un peu la taille, jamais le chiffre */
const serre=()=>{const S0=getComputedStyle,L=[];for(const b of document.querySelectorAll('#sheet .kpi b,#sheet .gros,#vue .kpi b,#vue .gros')){if(!b.offsetWidth)continue;const r=b.scrollWidth/b.clientWidth;if(r>1.01)L.push([b,parseFloat(S0(b).fontSize)*Math.max(.58,.97/r)])}for(const[b,z]of L)b.style.fontSize=z.toFixed(1)+'px'};
const vu0=vue;vue=function(){const cr=(page==='creer'||page==='naitre')&&neo;dv=cr&&neo.ori&&page==='creer'?devP(neo.ori.p):null;if(cr?neo.ori:S)cr?peup9(neo.ori):peup9(S.ori,S.pays||'fr');else if(!S)peup9(null);const r=vu0();if(!dev().n)serre();return r};
if(S){if((S.pays||'fr')!=='fr')unite9(S);peup9(S.ori,S.pays||'fr')}
}
