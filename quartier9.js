/* La ville habitée : on y reconnaît des gens, on y a ses habitudes, des voisins, un journal, et une fête par an. */
(()=>{
const LI3={cafe:'cuisine',boutique:'centre',parc:'parc',gym:'stade',gare:'ville',hopital:'hopital',banque:'bureau',mairie:'mairie',centre:'soiree',stade:'stade',ecole:'ecole',foret:'foret',maison:'ville'};
const PRES={cafe:[0,3,6,5],parc:[1,4,7,9],gym:[4,8],centre:[2,9,0],boutique:[5,2],stade:[8,3],gare:[4,1],foret:[7,9]};
const NIV=[[0,'On ne te connaît pas encore'],[1,'Ton visage dit quelque chose'],[3,'On connaît ton prénom'],[6,'Ici, tu as tes habitudes'],[10,'Sans toi, ce ne serait pas pareil']];
const AGH=12;
/* tes habitudes appartiennent à la ville où tu vis */
const hb=(k,v=vil9())=>(v.hb??={})[k]??={n:0,a:-1};
const nivH=(k,v=vil9())=>{const n=v.hb?.[k]?.n||0;return NIV.filter(x=>n>=x[0]).length-1};
const nouveau=(id,role,i)=>{const pris=new Set([S.nom,...S.P.map(p=>p.n),...Object.values(vil9().gs||{}).flat().map(p=>p.n)]),f=Math.random()<.5,n=pick((f?PF:PG).filter(x=>!pris.has(x)));return{i,n,a:ri(28,61),k:'hab',role,look:allureN(n),rel:20,st:0,id}};
const ides=Object.keys(HABV9);
const habi=k=>{if(!HABV9[k])return null;const v=vil9(),g=v.gs??={};return g[k]??=nouveau(k,'',60000+ides.indexOf(k))};
const logis=()=>S.pays!=='fr'?'':(chez()?.id||S.loc||'par')+(S.lieu||'');
const voisins=()=>{const v=vil9(),l=logis();if(v.vo?.l!==l){const L=[0,1,2,3,4,5].sort(()=>Math.random()-.5).slice(0,3);v.vo={l,g:L.map((t,i)=>({...nouveau('maison','',61000+i),t}))}}return v.vo.g};
const metier=p=>p.t!=null?VOI9[p.t][0]:HABV9[p.id].r[masc(p)?0:1],emo=p=>p.t!=null?VOI9[p.t][1]:HABV9[p.id].e,etapes=p=>p.t!=null?VOI9[p.t][2]:HABV9[p.id].l;
const lienH=p=>p.st>=etapes(p).length?'Vous vous connaissez par cœur':p.rel>70?'C\'est presque quelqu\'un de la famille':p.rel>42?'Vous vous tutoyez':p.st?'Vous vous saluez':'Vous ne vous connaissez pas';
const dispo=p=>p&&S.age>=AGH&&p.st<etapes(p).length&&p.y!==S.age&&(p.y==null||S.age-p.y>=(p.st>1?2:1));
/* ---------- la rencontre ---------- */
const trouve=q=>q.t==='v'?voisins()[q.i]:habi(q.i);
window.habP9=q=>{const p=trouve(q);return p?{...p,w:LI3[p.id]||'centre'}:null};
const fxH=(fx,p)=>{const r=[],d=[];for(const x of fx.split(' ').filter(Boolean)){if(x[0]==='H'){const v=+x.slice(1),o=p.rel;p.rel=Math.max(0,Math.min(100,p.rel+v));d.push([p.n,Math.round(p.rel-o),''])}else r.push(x)}return[...d,...applique(r.join(' '))]};
DLG.hab9=q=>{const p=trouve(q);if(!p)return{w:'ville',t:'Plus personne.',c:[['Continuer','','']]};const E=etapes(p),e=E[Math.min(p.st,E.length-1)],f=t=>dit(t.replaceAll('{N}',p.n),p);return{w:LI3[p.id]||'ville',k:metier(p),log:'ev',neutre:1,t:f(e[0]),c:e[1].map(([l,fx,t])=>{const c=+(fx.match(/(?:^| )e-(\d+)/)||[])[1]||0;return[f(l)+(c?`, ${eur(c)}`:''),()=>{const d=fxH(fx,p);p.st++;p.y=S.age;if(q.t!=='v')habitude(q.i,1);let x='';if(p.st===E.length){note(p.t!=null?`${p.n}, sur ton palier : tu n'oublieras pas.`:`${p.n}, ${metier(p).toLowerCase()} : une histoire que tu as vécue jusqu'au bout.`,'cle');if(p.rel>52&&viv('ami').length<7&&!S.P.some(z=>z.n===p.n)){const a=gens('ami',p.n,Math.max(18,p.a),62,p.look);souv(a,p.t!=null?'vous habitiez le même palier':'tu passais tous les jours, ou presque',3);x=` ${p.n} fait maintenant partie de tes proches.`}}return[f(t)+x,d]}]})}};
const habitude=(k,n=1)=>{const v=vil9(),h=hb(k,v),a=nivH(k,v);h.n+=n;h.a=S.age;const b=nivH(k,v);if(b>a)setTimeout(()=>pop(`${(NOMC[k]||LIEV[k]?.()[0]||'Ici')} : ${NIV[b][1].toLowerCase()}`),700)};
window.habit9=k=>{const m={cafe:'cafe',parc:'parc',cine:'centre',gym:'gym',resto:'cafe',expo:'centre'}[k];if(m&&S.pays==='fr')habitude(m,1)};
Object.assign(A,{hab9(k){page='';S.q.unshift({d:'hab9',t:'h',i:k})},voi9(i){page='';S.q.unshift({d:'hab9',t:'v',i:+i})},
 sal9(k){const p=habi(k),h=hb(k);if(h.s===S.age)return 1;h.s=S.age;habitude(k,1);p.rel=Math.min(100,p.rel+2);envoi9([[p.n,2,''],add('m',2)]);pop(pick(['« Comme d\'habitude ? »','« Ça faisait longtemps ! »','Un signe de la main. Un vrai.','« Tu tombes bien. » Pour rien. C\'est gentil.']))}});
/* ---------- la fête de l'année ---------- */
const evtV=()=>{const v=vil9();if(v.ev?.a!==S.age){const d=v.ev?.k,L=FET9.filter(x=>x[0]!==d&&!(v.evh||[]).includes(x[0]));const k=(L.length?L:FET9)[Math.abs((S.gr||7)*13+S.age*29+v.n.length*5)%(L.length||FET9.length)][0];v.evh=[...(v.evh||[]),k].slice(-5);v.ev={a:S.age,k,f:0}}return v.ev},evt=()=>FET9.find(x=>x[0]===evtV().k)||FET9[0];
let avec=-1;
const pageE=()=>{const E=evt(),e=evtV(),L=ctc9().filter(p=>p.a>5).sort((a,b)=>b.rel-a.rel).slice(0,10),p=par(avec)?.v?par(avec):L[0],c=Math.round(E[4]*(S.idx||1))*(p?2:1);if(p)avec=p.i;return`<div class="tv9 tl9"><button class="rv9" data-a="va:" aria-label="Retour"><svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2L2 10l8 8"/></svg></button><div><h2>${E[1]}</h2><small>Cette année, à ${vil9().n}</small></div></div><p style="margin-top:0">${E[3]}</p>${e.f?`<p class="nv9">${px(E[2])} C'est fait. Il reste des confettis dans ta poche.</p>`:`${L.length?`<h3 class="sec">Avec qui ?</h3><div class="ppl9">${L.map(x=>`<button data-a="avq9:${x.i}" aria-pressed="${p===x}">${tete(x.look,x.a)}<b>${esc(nomK9(''+x.i))}</b></button>`).join('')}</div>`:''}<div class="ch"><button class="go" data-a="evg9"${nR('soc')<1?' disabled data-no="Plus d\'énergie pour les sorties cette année"':S.e<c?` disabled data-no="Il te manque ${eur(c-S.e)}"`:''}>${px(E[2])}<span>Y aller${c?`, ${eur(c)}`:''}</span></button></div>`}`};
Object.assign(A,{avq9(i){avec=+i;bip(560)},evg9(){const E=evt(),p=par(avec)?.v?par(avec):null,c=Math.round(E[4]*(S.idx||1))*(p?2:1);if(S.e<c||!use9('soc'))return;S.e-=c;evtV().f=1;page='';S.q.unshift({d:'evt9',k:E[0],i:p?.i??null,c})}});
DLG.evt9=q=>{const E=FET9.find(x=>x[0]===q.k)||FET9[0],p=par(q.i),N=p?(p.k==='mere'?'Ta mère':p.k==='pere'?'Ton père':p.n):'';return{w:q.k==='course'?'stade':q.k==='cirque'||q.k==='scene'?'soiree':q.k==='ballons'?'foret':'parc',k:E[1],log:'ev',neutre:1,ton:'bon',t:p?`${N} est à l'heure. ${E[3]}`:`Tu y vas sans personne. ${E[3]}`,c:E[5].map(([l,fx,t])=>[l,()=>{const R=+(fx.match(/\{R(\d+)\}/)||[])[1]||0,d=[];if(p){if(!plein(p))att(p);const o=p.rel;p.rel=cl(p.rel+R);d.push([nomK9(''+p.i),Math.round(p.rel-o),'']);souv(p,`vous étiez ensemble : ${E[1].charAt(0).toLowerCase()+E[1].slice(1)}, à ${vil9().n}`,2);S.resP=p.i}d.push(...applique(fx.replace(/\{R\d+\}/,'')));if(q.c)d.push(['Argent',-q.c,' €']);effV({j:1});note(`${E[1]}, à ${vil9().n}${p?`, avec ${nomK9(''+p.i)}`:''}.`,'cle');return[p?t.replaceAll('{N}',nomK9(''+p.i)):SOLO[q.k]||'Tu y restes jusqu\'à la fermeture. C\'est très bien, parfois, de ne partager avec personne.',d]}])}};
const SOLO={roue:'Tout en haut, la ville tient dans tes deux mains. Tu ne la lâches pas tout de suite.',scene:'Dans la foule, trois mille inconnus chantent ta chanson préférée. Ça fait du monde.',feux:'Une dame te tend une couverture. « On ne regarde pas ça debout. » Elle avait raison.',noel:'Tu t\'offres un cadeau. Tu fais semblant de ne pas savoir ce que c\'est.'};
/* ---------- le journal ---------- */
const nomJ=()=>{const n=vil9().n.split(/[ -]/).at(-1);return`Le Petit ${n.charAt(0).toUpperCase()+n.slice(1)}`};
window.nomJ9=nomJ;
window.gazette9=max=>{if(S.pays!=='fr'||S.age<3)return[];const v=vil9();if(v.gz?.a===S.age)return v.gz.l.slice(0,max||9);const L=[],M=mesT(),E=evt(),p=ides.filter(k=>v.gs?.[k]?.st).map(k=>v.gs[k]);
 for(const x of v.new||[])L.push([x,'🏙️']);L.push([`${E[1]} ${/^Les /.test(E[1])?'arrivent':'arrive'} en ville. Le maire promet du soleil. Le soleil n'a rien promis.`,E[2]]);
 const ne=M.flatMap(t=>t.b).find(b=>b&&(b.an||0)<2);if(ne){const B=bat9(ne.t);if(B)L.push([`${B[1]} : « C'est qui, ${S.nom} ? », demande tout le quartier.`,B[2]])}else if(M.length>2)L.push([`${S.nom} possède ${M.length} terrains. « Il en reste », rassure la mairie.`,'🏗️']);
 if((S.sk.fol||0)>50000)L.push([`${S.nom} vient d'ici. La boulangerie a fait un gâteau à son effigie. C'est raté, mais c'est gentil.`,'⭐']);if(S.job?.id==='pol'&&S.job.g===1)L.push(['Un an de mairie : nos lecteurs donnent la note de « on verra bien » sur vingt.','🏛️']);
 if(p.length){const x=pick(p);L.push([`Portrait : ${x.n}, ${metier(x).toLowerCase()}. « Le plus important, c'est qui passe la porte. »`,emo(x)])}
 const f=window.froid9?.();if(f&&Math.random()<.3)L.push([`Courrier des lecteurs : « ${f[0].n} me doit toujours une tondeuse. » Signé : ${f[1].n}.`,'✉️']);
 if(v.j>72)L.push(['Sondage : on vit bien ici. Les voisins le disent aussi, mais plus doucement.','🙂']);else if(v.j<38)L.push(['Sondage : ça râle. « Comme d\'habitude, mais en plus fort », note notre expert.','😤']);if(v.a<40)L.push(['L\'air pique un peu. Les pigeons toussent. L\'usine dit que c\'est le printemps.','🏭']);
 const G=GAZ9.filter(x=>!(v.gzv||[]).includes(x)).sort(()=>Math.random()-.5).slice(0,3);v.gzv=[...(v.gzv||[]),...G].slice(-9);for(const x of G)L.push([x,'🗞️']);v.gz={a:S.age,l:L.slice(0,7)};return v.gz.l.slice(0,max||9)};
const pageG=()=>{const L=gazette9(9),v=vil9();return`<div class="tv9 tl9"><button class="rv9" data-a="va:" aria-label="Retour"><svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2L2 10l8 8"/></svg></button><div><h2>${nomJ()}</h2><small>Édition de l'année, ${nbV(v.hab)} lecteurs possibles</small></div></div>${L.map((x,i)=>`<article class="gz9${i?'':' une9'}"><i class="ic">${px(x[1])}</i><p>${esc(x[0])}</p></article>`).join('')}`};
/* ---------- les pages de la ville ---------- */
const carte9=(p,act,dis)=>`<div class="hb9"><span class="hbt9">${tete(p.look,p.a)}</span><div><b>${esc(p.n)}</b><small>${metier(p)}. ${lienH(p)}</small></div>${act}</div>`;
const fv=FEU.ville;FEU.ville=k=>{if(k==='evt')return pageE();if(k==='gaz')return pageG();const h=fv(k);if(S.pays!=='fr')return h;
 if(!k){const E=evt(),e=evtV(),G=gazette9(1)[0],i=h.indexOf('<div class="cas">');if(i<0||S.age<4)return h;const t=`<button class="fev9" data-a="va:evt"><i class="ic">${px(E[2])}</i><span><b>${E[1]}</b><small>${e.f?'Tu y étais':'Cette année, au parc'}</small></span><em>${e.f?px('@check-circle.g'):'<svg viewBox="0 0 12 20" aria-hidden="true"><path d="M2 2l8 8-8 8"/></svg>'}</em></button>${G?`<button class="ga9" data-a="va:gaz"><b>${nomJ()}</b><span>${esc(G[0])}</span></button>`:''}`;
  return h.replace(/<p class="nv9">[^]*?<\/p>/,'').replace('<div class="cas">',t+'<div class="cas">').replace(/<button class="ca ([^"]*)" data-a="va:([a-z]+)"><i class="ic">/g,(m,c,q)=>{const a=S.age>=AGH&&(q==='maison'?voisins().some(dispo):HABV9[q]&&dispo(habi(q)));return m+(a?'<u></u>':'')})}
 if(!LIEV[k]||/^(terr|mai)$/.test(k))return h;let x='';
 if(k==='maison'&&S.age>=AGH){const V=voisins();x=`<h3 class="sec">Tes voisins</h3>${V.map((p,i)=>carte9(p,dispo(p)?`<button class="go" data-a="voi9:${i}">${p.st?'Revoir':'Rencontrer'}</button>`:'')).join('')}`;return h+x}
 if(HABV9[k]&&S.age>=AGH){const p=habi(k),b=hb(k),n=nivH(k);x=carte9(p,dispo(p)?`<button class="go" data-a="hab9:${k}">${p.st?'Revoir':'Parler'}</button>`:b.s!==S.age?`<button data-a="sal9:${k}">Saluer</button>`:'')+`<div class="nh9"><span>${NIV.map((_,i)=>i?`<i class="${i<=n?'on':''}"></i>`:'').join('')}</span><small>${NIV[n][1]}</small></div>`}
 const C=PRES[k]&&S.age>7?ctc9().filter(p=>PRES[k].includes(ipers(p))&&(p.i*3+S.age)%3===0&&p.rel>15).slice(0,2):[];if(C.length)x+=C.map(p=>`<button class="la9" data-a="page:fiche:${p.i}">${tete(p.look,p.a)}<span><b>${esc(nomK9(''+p.i))} est là aussi</b></span></button>`).join('');
 if(!x)return h;const i=h.search(/<div class="nrj21|<div class="gr"|<div class="men"/);return i<0?h+x:h.slice(0,i)+x+h.slice(i)};
/* ---------- ce que les habitudes rapportent, chaque année ---------- */
const AV9={cafe:['m',2],parc:['m',2],gym:['s',2],hopital:['s',1],centre:['m',2],boutique:['r',2],stade:['r',1],foret:['s',1],ecole:['c',1],mairie:['r',1],gare:['m',1]};
const fiH=finances;finances=function(L){fiH(L);if(S.pays==='fr'&&S.vil&&nivH('banque')>1&&S.e>0){const v=Math.round(Math.min(1800*(S.idx||1),S.e*.008));if(v>20){S.e+=v;L?.push(`${habi('banque').n}, à la banque, t'a trouvé un meilleur taux : ${eur(v)}.`)}}};
const an0=annee;annee=function(...z){const r=an0.apply(this,z);try{if(!S||S.fin||S.pris>0||S.pays!=='fr'||S.age<4)return r;const v=vil9();for(const k in v.hb||{}){const h=v.hb[k],n=nivH(k,v);if(n>1&&AV9[k])S[AV9[k][0]]=cl(S[AV9[k][0]]+AV9[k][1]*(n-1)*.5);if(S.age-h.a>6&&h.n>1)h.n-=.5}
 for(const p of[...Object.values(v.gs||{}),...(v.vo?.g||[])]){p.a++;if(p.a>84&&p.t==null){const k=p.id;note(`${p.n}, ${metier(p).toLowerCase()}, prend sa retraite. Toute la ville était là.`);v.gs[k]=null;delete v.gs[k]}}
 /* quelqu'un que tu connais t'attend, parfois */
 if(S.age>=AGH&&S.q.length<2&&Math.random()<.2&&!S.q.some(q=>/arc|dest|echo|deces|renv|nds9/.test(q.d))){const V=voisins(),i=V.findIndex(dispo);if(i>=0)S.q.push({d:'hab9',t:'v',i})}
}catch(e){console.warn(e)}return r};
/* ---------- la carte : la fête en 3D, son épingle ---------- */
Object.assign(window,{voisins9:voisins,evt9:()=>S.pays==='fr'&&S.age>2?evtV().k:'',evtN9:()=>evt(),nivH9:nivH,habi9:habi});
})();
