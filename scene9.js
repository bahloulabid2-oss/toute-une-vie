/* La mise en scène : qui parle, qui réagit, qui tient quoi. On lit ce que l'écran raconte, et les personnages le jouent. */
/* mots entiers, accents compris */
const W9=l=>new RegExp('(^|[^\\p{L}])(?:'+l+')(?![\\p{L}])','iu');
const OB9=[
 ['gâteau|gâteaux|bougies?|anniversaire','gateau',1],['bouquet|des fleurs|roses|muguet','bouquet',1],['cadeaux?|paquet|colis|doudou','cadeau',1],
 ["valises?|aéroport|quai de gare|bagages|sac à dos",'valise',1],["cartons|déménage\\p{L}*|grenier|cave",'carton',1],['diplômes?|remise des prix|médaille','diplome',0],
 ['micro|karaoké|discours|chant(?:er|es|e|ez)|chorale|concert|conférence','micro',0],['ballon|le match|penalty|au foot','ballon',0],
 ["lettre|lettres|courrier|enveloppe|factures?|contrat|bulletin|papiers?|convocation|formulaire|testament|ordonnance|tract|copie|copies|chèque|annonce|dossier|dossiers|examen|contrôle|devoirs?|amende",'lettre',1],
 ['livres?|romans?|cahier|carnet|album|dictionnaire|manuscrit|bibliothèque|histoire du soir|recettes?','livre',0],['courses|supermarché|marché|caddie|baguettes?|boulangerie','sac',1],
 ["répar\\p{L}*|bricol\\p{L}*|fuite|outils?|tournevis|chaudière|moteur|garagiste|vélo|plomberie|étagère|meuble",'outil',0],['café|cafés|thé|tisane|tasse|chocolat chaud|petit déjeuner|cantine|soupe|repas','tasse',0]].map(([a,...b])=>[W9(a),...b]);
const GE9=[
 ["colère|furieu\\p{L}+|énerv\\p{L}*|dispute\\p{L}*|crie|engueul\\p{L}*|insult\\p{L}*|claque la porte",'colere','sursaut'], ["pleur\\p{L}*|larmes?|sanglot\\p{L}*",'pleure','coeur'],["hurle\\p{L}*|explos\\p{L}*|accident|sursaut\\p{L}*|soudain|un cri|s'effondre|flammes|incendie|fantôme|monstre|tombe|tombes|glisse|glisses|se casse|araignée|guêpe|serpent|noir complet",'sursaut','sursaut'],
 ["blagues?|rigol\\p{L}*|éclate\\p{L}* de rire|fou rire|rit|riez",'rire','rire'],
 ["dans(?:er|es|ez|ent)|boîte de nuit|piste|bal|slow",'danse','danse'],["mal au|mal à la|mal aux|malade|fièvre|ventre|douleur|vomi\\p{L}*|nausée|indigestion|gastro",'ventre','ventre'],
 ["fatigu\\p{L}*|sommeil|pas dormi|réveil|insomnie|nuit blanche|crevée?|sieste|\\d h du matin",'baille','baille'],["en retard|sa montre|minutes|délai|dernier train",'montre','montre'],["gagn\\p{L}+|victoire|bravo|félicit\\p{L}*|champion\\p{L}*|première place|médaille",'victoire','applaudit']].map(([a,...b])=>[W9(a),...b]);
const TEL9=W9("téléphone|sms|messages?|appels?|t'appelle|notifications?|écran|appli|en ligne|réseaux|selfie|vidéo|story|abonnés|répondeur|numéro inconnu|groupe de classe|mail|mails");
const cit9=t=>{const m=[...String(t||'').matchAll(/«\s*([^»]+)»/g)].map(x=>x[1]);return m.join(' ').length};
const un9=(l,g)=>l[Math.abs(g)%l.length];
/* qui est concerné par cet écran : on ne montre que ces personnes, en plus grand */
let fo9=[],foK='';
function foc9(){const L=[];if(page||S.fin||S.age<1||!(S.q.length||S.res))return L;const k=S.n0+'|'+S.age;if(k!==foK){foK=k;fo9=[]}
 const viv9=p=>p&&p.v&&p.k!=='animal'&&p.k!=='ex',ok=p=>viv9(p)&&!L.includes(p)&&L.push(p);let t='';
 if(S.res){t=S.res.t||'';for(const i of fo9)ok(par(i))}else{const q=S.q[0];if(q.d==='ev'){const e=EV.find(x=>x.id===q.id);t=e?.t||'';for(const m of t.match(/\{[APMDEF]\}/g)||[])ok({A:un('ami'),P:un('couple'),E:par(S.eE)||un('enfant'),M:un('mere'),D:un('pere'),F:un('frat')}[m[1]])}else{try{t=mots(DLG[q.d](q).t||'')}catch{}}}
 for(const p of S.P)if(viv9(p)&&(W9(p.n).test(t)||p.k==='mere'&&W9('ta mère|maman').test(t)||p.k==='pere'&&W9('ton père|papa').test(t)))ok(p);
 if(!S.res){fo9=L.map(p=>p.i);if(L.length&&W9("t'écrit|t'appelle|appelle|au téléphone|sms|t'envoie|message de|au bout du fil|vocal").test(t)){L.loin=1}}else if(L.length)fo9=[...new Set([...fo9,...L.map(p=>p.i)])].slice(0,2);
 return L}

function mise9(o,g,{fp,dq,duo}){
 o.vif=!REG.calme&&!S.fin;T3.S.calme=!!REG.calme;T3.S.duoK=S.q[0]?.d==='disc'?1-.08*(S.q[0].n||0):1;const A=o.actes=[],q=S.q[0],R=S.res,moi=g.find(x=>x.id==='moi'),L=g.filter(x=>x.id!=='moi'&&x.pose!=='bebe'),pr=i=>g.find(x=>x.id===i&&x.pose!=='bebe'),gr=(S.age*7+(S.gr||0)*3+S.log.length)|0;
 o.acteK=[S.n0,S.age,S.q.length,q?.d,q?.id||q?.i,q?.n,R?.t,page,S.tab,S.log.length].join('|');
 if(!o.vif||!moi)return;const bb=moi.pose==='bebe',va=(id,n,t=.2,x={})=>{if(id!=='moi'||!bb)A.push({q:id,n,t,...x})};
 const enf=x=>{const p=par(x.id);return p&&p.a<12};
 if(page){if(fp&&pr(fp.i)){const b=plaie(fp)||fp.tort;va(fp.i,b?'croise':fp.rel<35?'baisse':enf({id:fp.i})?'saute':'salut',.35);if(!b&&fp.rel>60)va('moi','salut',.75);o.oisif=fp.rel>45&&!b?1:0}return}
 if(R){/* la réaction : ce que le choix a changé, et pour qui */
  const d=R.d||[],v=n=>d.filter(x=>x[0]===n).reduce((t,x)=>t+x[1],0),nom=p=>p.k==='mere'?'Maman':p.k==='pere'?'Papa':p.n;let P=S.resP!=null?par(S.resP):null,li=P?v(nom(P)):0;if(!P)for(const x of L){const p=par(x.id),k=p&&v(nom(p));if(k&&Math.abs(k)>Math.abs(li)){P=p;li=k}}
  const a=P&&pr(P.i)?P.i:null,m=v('Moral'),s=v('Santé'),e=v('Argent'),t=R.t||'',c9=cit9(t),gd=Math.max(400,Math.abs(S.e)*.12);
  if(a!=null&&S.age>4&&(li||S.resP!=null&&Math.abs(m)<5)){const cp=P.k==='couple',bras=/dans (tes|ses) bras|câlin|embrass|te serre|la main/i.test(t);
   if(li>=14||li>5&&(cp||bras))va(a,'calin',.1,{avec:'moi'});else if(li>=8)va('moi',un9(['tope','epaule','calin'],gr),.1,{avec:a});
   else if(li>0){va(a,un9(['rire','oui','coeur'],gr),.2);va('moi',un9(['rire','oui','oui'],gr),.6)}
   else if(li<=-12){va(a,'croise',.15);va(a,'tourne',.9,{a:pr(a).x>0?1.9:-1.9});va('moi',un9(['baisse','main_front','nuque'],gr),1)}
   else if(li<0){va(a,un9(['croise','non','hausse'],gr),.15);va('moi',un9(['nuque','hausse','baisse'],gr),.7)}
   else{va(a,'hausse',.2);va('moi','hausse',.6)}
   if(c9&&li<14&&!(li>5&&(cp||bras)))va(a,'parle',li>0?1.7:.2,{car:c9,avec:'moi'});return}
  const tx=GE9.find(x=>x[0].test(t)),n=s<=-7?'ventre':tx&&!(m>4&&/pleure|colere|sursaut/.test(tx[1]))&&!(m<-4&&/danse|rire|victoire/.test(tx[1]))?tx[1]:m>=11||e>gd?un9(['victoire','joie','applaudit','victoire'],gr):m>=3?un9(['rire','coeur','oui','etire'],gr):m<=-11||e<-gd*2?un9(['main_front','pleure','main_front','baisse'],gr):m<-2||e<-gd?un9(['baisse','souffle','hausse','main_front'],gr):v('Cerveau')>0?'reflechit':un9(['oui','hausse','souffle'],gr);
  va('moi',S.age<11&&n==='victoire'?'saute':n,.15);for(const[i,x]of L.entries())va(x.id,m>=5?enf(x)?'saute':un9(['applaudit','rire','applaudit','coeur'],gr+i):m<=-5?un9(['baisse','coeur','baisse'],gr+i):un9(['oui','hausse','oui'],gr+i),.5+i*.28);
  if(c9&&L.length)va(L[0].id,'parle',.9,{car:c9,avec:'moi'});else if(c9&&S.age>3)va('moi','parle',1.6,{car:Math.min(60,c9)});return}
 if(q){let D;try{D=DLG[q.d](q)}catch{return}const t=mots(D.t||''),c9=cit9(t),a=fp&&pr(fp.i)?fp.i:null;
  if(q.d==='disc'&&a!=null){if(q.n>0)va(a,q.h>1?un9(['rire','coeur','oui'],gr+q.n):q.h>0?'oui':q.h<-1?'croise':q.h<0?'non':'reflechit',.05,{d:1.5});else if(!/^«/.test(t))va('moi','parle',.3,{car:30,avec:a});if(c9)va(a,'parle',q.n>0?.8:.35,{car:c9,avec:'moi'});else va(a,'oui',1.3);if(/\btasse\b/.test(t))pr(a).ob='tasse';return}
  if(q.d==='renv'&&a!=null){const x=pr(a);x.ob={arg:'lettre',mor:'sac'}[q.b]||'';va(a,'parle',.9,{car:Math.max(40,c9),avec:'moi'});va('moi','coeur',1.8);return}
  if(q.d==='rvok'&&a!=null){va(a,'joie',.9);va('moi','applaudit',1.1);return}
  if(q.d==='echo'&&a!=null){if(/boîte|photo/i.test(t))pr(a).ob='cadeau';va(a,'parle',.5,{car:Math.max(60,c9),avec:'moi'});va('moi','rire',2.6);return}
  if(['naiss','bif','quiz','deces'].includes(q.d)){if(q.d==='deces'){va('moi','baisse',.4);for(const[i,x]of L.entries())va(x.id,un9(['pleure','baisse','coeur'],gr+i),.6+i*.4)}return}
  /* un événement : le texte dit quoi tenir et quoi faire */
  const B=L.find(x=>!enf(x))||L[0],nB=B&&(p=>p.k==='mere'?'ta mère':p.k==='pere'?'ton père':p.n)(par(B.id)),deb=t.slice(0,46).toLowerCase(),sujB=B&&nB&&deb.includes(nB.toLowerCase()),sien=/^(ton|ta|un|une|le|la|des|ce|cette|sur|dans)\b/i.test(t)&&!sujB,ob=S.age>2&&!/^(joie|danse|course|muscu)$/.test(moi.pose)&&OB9.find(x=>x[0].test(t));
  if(ob){const q=ob[2]&&sujB?B:moi;if(!(ob[1]==='micro'&&S.age<5)&&!(ob[1]==='ballon'&&S.age>45)&&!(ob[1]==='gateau'&&S.age<8&&q===moi&&!B)){(ob[1]==='gateau'&&S.age<8&&B?B:q).ob=ob[1];if(q===moi&&/tel|canne/.test(moi.pose))moi.pose='debout'}}
  else if(S.age>9&&TEL9.test(t)&&!['triste'].includes(moi.pose))moi.pose='tel';
  const G=GE9.find(x=>x[0].test(t));if(G){if(sujB){va(B.id,G[1],.5);va('moi',G[2],1)}else{va('moi',G[1],.5);if(B)va(B.id,G[2],.9)}}
  if(c9&&B)va(B.id,'parle',G?2.2:.6,{car:c9,avec:'moi'});else if(!G&&!ob&&moi.pose!=='tel'&&S.age>3)va('moi',un9(['reflechit','nuque','hausse','reflechit','montre','croise','souffle'],gr),1.3);
  if(B&&!c9&&!G)va(B.id,un9(['oui','hausse','reflechit','rire'],gr+1),2.4);
  o.oisif=0;return}
 o.oisif=1}
