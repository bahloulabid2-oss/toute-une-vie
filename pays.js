/* Le monde : une quarantaine de pays où vivre, visas, langues, nationalités.
   s salaires, c coût de la vie, i impôt (1 = France) ; v difficulté du visa (0 = libre) ; sec sécurité, san soins, sur 100 */
const ZONES={eu:'Europe',af:'Afrique',am:'Amériques',as:'Asie',oc:'Océanie',mo:'Moyen-Orient'},LNG={fr:'Français',en:'Anglais',es:'Espagnol',pt:'Portugais',it:'Italien',de:'Allemand',ar:'Arabe',nl:'Néerlandais',nor:'Langues nordiques',el:'Grec',tr:'Turc',hi:'Hindi',zh:'Mandarin',ja:'Japonais',ko:'Coréen',th:'Thaï',vi:'Vietnamien',id:'Indonésien',sw:'Swahili',pl:'Polonais'};
const GEO={fr:[250,'Paris',2.35,48.86,'eu',0,76,88,'fr'],it:[380,'Rome',12.5,41.9,'eu',0,74,84,'it'],pt:[620,'Lisbonne',-9.14,38.72,'eu',0,88,80,'pt'],ch:[756,'Berne',7.45,46.95,'eu',.12,92,94,'fr'],ca:[124,'Ottawa',-75.7,45.42,'am',.38,86,85,'en'],us:[840,'Washington',-77.04,38.9,'am',.62,60,70,'en'],ae:[784,'Abou Dabi',54.37,24.45,'mo',.34,90,80,'en'],jp:[392,'Tokyo',139.69,35.69,'as',.5,93,92,'ja'],br:[76,'Brasilia',-47.93,-15.78,'am',.3,42,60,'pt'],sn:[686,'Dakar',-17.45,14.69,'af',.14,68,45,'fr'],dz:[12,'Alger',3.06,36.75,'af',.3,66,56,'ar']};
/* nouveaux pays : id, nom, salaires, coût, impôt, décor, arrivée, puis la géographie */
const PAYS2=[
['es','Espagne',.86,.82,.95,'mer','On dîne à 22 h 30. À 23 h, tu comprends pourquoi.',724,'Madrid',-3.7,40.42,'eu',0,80,86,'es'],
['de','Allemagne',1.22,1.02,1.08,'gratte','Tu traverses au rouge. Une dame de 80 ans secoue la tête, longtemps.',276,'Berlin',13.4,52.52,'eu',0,82,90,'de'],
['gb','Royaume-Uni',1.15,1.22,.95,'gratte','« Sorry », dit celui à qui tu viens de marcher sur le pied.',826,'Londres',-.13,51.51,'eu',.4,76,80,'en'],
['be','Belgique',1.12,1,1.15,'rue','On te sert des frites avant de te demander ton nom. Tu restes.',56,'Bruxelles',4.35,50.85,'eu',0,76,88,'fr'],
['nl','Pays-Bas',1.24,1.14,1.05,'mer','Tu achètes un vélo. On te le vole. Tu fais partie du pays.',528,'Amsterdam',4.9,52.37,'eu',0,84,90,'nl'],
['se','Suède',1.18,1.1,1.2,'montagne','En décembre, le soleil passe dire bonjour, puis s\'excuse et repart.',752,'Stockholm',18.07,59.33,'eu',0,86,92,'nor'],
['no','Norvège',1.5,1.42,1.1,'montagne','Un sandwich coûte 19 €. La vue, elle, est offerte.',578,'Oslo',10.75,59.91,'eu',.05,90,93,'nor'],
['ie','Irlande',1.32,1.24,.9,'mer','Il pleut, il fait beau, il pleut. Et il n\'est que 9 h.',372,'Dublin',-6.26,53.35,'eu',0,84,82,'en'],
['gr','Grèce',.6,.66,.9,'mer','La mer est au bout de la rue. Le rendez-vous de 10 h, vers midi.',300,'Athènes',23.73,37.98,'eu',0,80,74,'el'],
['pl','Pologne',.74,.62,.8,'rue','Trois soupes, deux gâteaux et une belle-famille en un week-end.',616,'Varsovie',21.01,52.23,'eu',0,86,76,'pl'],
['ma','Maroc',.46,.4,.75,'mer','Le premier thé est amer, le deuxième fort, le troisième t\'appartient.',504,'Rabat',-6.84,34.02,'af',.18,72,55,'ar'],
['tn','Tunisie',.4,.36,.7,'mer','Le marchand de jasmin connaît ton prénom dès le lundi.',788,'Tunis',10.17,36.81,'af',.18,68,56,'ar'],
['eg','Égypte',.36,.32,.6,'mer','Traverser la rue ici devrait donner un diplôme.',818,'Le Caire',31.24,30.04,'af',.26,62,48,'ar'],
['ci','Côte d\'Ivoire',.48,.46,.7,'mer','On t\'appelle « le petit nouveau ». Dans dix ans aussi.',384,'Yamoussoukro',-5.28,6.82,'af',.16,60,44,'fr'],
['cm','Cameroun',.42,.4,.7,'rue','Il y a toujours quelqu\'un qui connaît quelqu\'un. Et cette personne arrive.',120,'Yaoundé',11.52,3.85,'af',.2,54,40,'fr'],
['ke','Kenya',.44,.42,.75,'mer','Une girafe retarde ta réunion. Personne n\'est surpris.',404,'Nairobi',36.82,-1.29,'af',.24,54,48,'sw'],
['za','Afrique du Sud',.62,.52,.85,'mer','Une montagne plate, deux océans, onze langues officielles.',710,'Pretoria',28.19,-25.75,'af',.36,38,58,'en'],
['tr','Turquie',.52,.44,.8,'mer','On t\'offre un thé chez le coiffeur, à la banque et au garage.',792,'Ankara',32.86,39.93,'mo',.26,68,68,'tr'],
['in','Inde',.44,.34,.7,'rue','Huit klaxons, quatre couleurs de sauce, un milliard d\'avis sur la bonne.',356,'New Delhi',77.21,28.61,'as',.34,58,50,'hi'],
['cn','Chine',.84,.64,.85,'gratte','Tu paies tout avec ton téléphone. Même les pastèques.',156,'Pékin',116.4,39.9,'as',.52,84,72,'zh'],
['kr','Corée du Sud',1.06,.98,.85,'gratte','Il est 3 h du matin et tout est ouvert. Vraiment tout.',410,'Séoul',126.98,37.57,'as',.46,90,90,'ko'],
['th','Thaïlande',.46,.4,.7,'mer','« Peu pimenté », avais-tu précisé. Ta bouche s\'en souvient.',764,'Bangkok',100.5,13.76,'as',.24,70,70,'th'],
['vn','Vietnam',.42,.34,.7,'rue','Sept millions de scooters. L\'un d\'eux transporte un frigo.',704,'Hanoï',105.85,21.03,'as',.28,78,62,'vi'],
['id','Indonésie',.42,.38,.7,'mer','Dix-sept mille îles. Tu en as vu deux, tu veux les autres.',360,'Jakarta',106.85,-6.21,'as',.28,70,54,'id'],
['sg','Singapour',1.44,1.46,.5,'gratte','Tu gardes ton chewing-gum dans ta poche, par prudence.',702,'Singapour',103.82,1.35,'as',.56,97,95,'en'],
['au','Australie',1.38,1.22,.95,'mer','L\'araignée du salon s\'appelle Kevin. Elle était là avant.',36,'Canberra',149.13,-35.28,'oc',.46,88,90,'en'],
['nz','Nouvelle-Zélande',1.12,1.08,.9,'montagne','Six moutons par personne. Tu n\'as pas encore reçu les tiens.',554,'Wellington',174.78,-41.29,'oc',.42,90,86,'en'],
['mx','Mexique',.52,.48,.75,'mer','La fête du voisin dure trois jours. Tu es invité depuis le premier.',484,'Mexico',-99.13,19.43,'am',.24,40,62,'es'],
['ar','Argentine',.48,.42,.85,'gratte','On parle de football. Puis de viande. Puis de football.',32,'Buenos Aires',-58.38,-34.6,'am',.22,58,68,'es'],
['co','Colombie',.44,.4,.75,'mer','Le café ici a un goût que tu ne savais pas chercher.',170,'Bogota',-74.07,4.71,'am',.24,40,64,'es']];
for(const p of PAYS2){PAYS.push({id:p[0],n:p[1],s:p[2],c:p[3],i:p[4],f:p[5],t:p[6]});GEO[p[0]]=p.slice(7)}
for(const p of PAYS){const g=GEO[p.id];Object.assign(p,{iso:g[0],cap:g[1],lo:g[2],la:g[3],z:g[4],v:g[5],sec:g[6],san:g[7],lg:g[8]})}
const PVT=['au','nz','ca','jp','kr','ar'],paysDe=id=>PAYS.find(p=>p.id===id);
/** niveau dans une langue, 0 à 100 */
const lngN=k=>S.lng?.[k]??(k==='fr'?100:0),lngM=v=>v>=85?'courant':v>=60?'à l\'aise':v>=30?'se débrouille':v>0?'débute':'aucun mot';
const migre8=migre;migre=function(s){const r=migre8(s);r.lng??={fr:100,en:r.age>11?22:0};r.nat??=['fr'];r.vus??=[...new Set(['fr',r.pays||'fr'])];r.resi??=0;return r};
/** les façons d'obtenir le droit de s'installer */
function voiesVisa(p){const L=[],a=S.age,lv=lngN(p.lg),f=fortune(S);if(S.nat.includes(p.id))return[['Tu as la nationalité',1,'Tu passes la frontière en souriant.']];if(!p.v)return[['Libre circulation',1,'Une carte d\'identité, une valise. C\'est tout.']];
 L.push(['Visa de travail',Math.max(.04,Math.min(.95,.30+S.edu.n*.12+Math.min(.18,S.anc*.015)+(lv-35)/260-p.v*.55)),`Compte : tes études, ton expérience, ton niveau en ${LNG[p.lg].toLowerCase()}`]);
 if(a<=31&&PVT.includes(p.id))L.push(['Visa vacances-travail',Math.max(.2,.92-p.v*.35),'Réservé aux moins de 31 ans']);
 if(a<=32&&S.f.bac!=null)L.push(['Visa étudiant',Math.max(.12,.55+(S.c-50)/120-p.v*.35),'Tu devras suivre des études sur place']);
 if(f>150000)L.push(['Visa investisseur',Math.max(.2,Math.min(.97,.25+f/2.2e6-p.v*.2)),`Il te demande de placer ${eur(investV(p))}`]);
 return L}
const investV=p=>Math.round(120000*(1+p.v*2)*p.c/(window.cU9?.()||1)/1000)*1000,coutD=p=>{const u=window.cU9?.()||1;return Math.round((1900+2600*p.c+(p.z===pyB().z?0:1600))/u/100)*100};
/** un choix dont on affiche la chance, mais dont le résultat se calcule tout seul */
const avC=(k,lab,f)=>{const x=[lab,f];x.pc=k;return x};
DLG.visa=q=>{const p=paysDe(q.p),L=voiesVisa(p),c=coutD(p);return{w:'mairie',t:`${p.n}. Billets, dossier, premier loyer : ${eur(c)}. Par quelle porte entres-tu ?`,c:[...L.map(([n,k,t])=>{const go=()=>{const inv=n==='Visa investisseur'?investV(p):0;if(S.e<c+inv)return['Il te manque de l\'argent pour ce dossier. La dame du guichet te rend ta pile de papiers, bien rangée.',applique('m-2')];
  if(k>=1||Math.random()<k){S.e-=inv;if(inv)S.pl.bou=(S.pl.bou||0)+Math.round(inv*.85);return installe(p,n)}
  S.e-=Math.round(c*.25);S.visaA=S.age;return[pick(['Refusé. Une ligne, un tampon, aucune explication.','Dossier incomplet, dit la lettre. Il pesait deux kilos.','L\'agent referme ton dossier. « L\'année prochaine, peut-être. »']),[['Argent',-Math.round(c*.25),' €'],...applique('m-7')]]};return k<1?avC(k,`${n}. ${t}`,go):[n,go]}),['Finalement, rester ici','m1','Tu ranges ta valise. Le chat, dedans, est déçu.']]}};
function installe(p,voie){const old=S.pays||'fr',c=coutD(p);S.e-=c;S.pays=p.id;S.resi=0;if(!S.vus.includes(p.id))S.vus.push(p.id);if(S.job){note(`Tu quittes ton poste : ${job()[1]}.`);S.job=null;S.chom=0}const h=chez();if(h&&p.id!==origP()){h.hab=0;h.mode='nue'}S.loc=h&&p.id===origP()?(h.hab=1,null):'l2';
 for(const q of viv('mere').concat(viv('pere'),viv('ami'),viv('frat')))q.rel=cl(q.rel-(p.id===origP()?-4:8));if(p.id!==origP())S.f.expat??=S.age;if(voie==='Visa étudiant'){S.tab='travail';sub.travail='etudes'}S.vol3=[old,p.id];window.unite9?.();note(p.id===origP()?`Tu rentres vivre chez toi : ${p.n}.`:`Tu pars vivre : ${p.n}.`,'cle');
 return[p.id===origP()?(p.id==='fr'?'Le pain. Mon dieu, le pain. Tu en manges trois en marchant.':'L\'odeur de la rue, la lumière, l\'accent du chauffeur. Tu respires d\'un coup. Tu étais chez toi.'):p.t,[['Argent',-c,' €'],...applique('m12 c3')]]}
/** chaque année à l'étranger */
function paysAn(){const p=py();S.resi=(S.resi||0)+1;const l=p.lg;if((S.lng[l]||0)<100&&S.age>3)S.lng[l]=Math.min(100,Math.round((S.lng[l]||0)+(S.age<14?22:S.age<30?13:8)+S.c*.03));if(chezO()){if(S.age>10&&S.age<18)S.lng.en=Math.max(S.lng.en||0,Math.min(48,(S.lng.en||0)+4));return}
 if(p.san<60&&Math.random()<.08){S.s=cl(S.s-6);note('Une mauvaise fièvre, et l\'hôpital le plus proche est à deux heures.')}
 if(Math.random()<(74-p.sec)/420){const v=Math.min(Math.max(0,S.e*.06),2600)|0;if(v>60){S.e-=v;note(`On te vole ton sac en pleine rue : ${eur(v)} et toutes tes photos.`);S.m=cl(S.m-5)}}
 if(S.resi>=5&&!S.nat.includes(p.id)&&lngN(l)>=50&&S.age>17&&S.natA!==p.id)S.q.push({d:'nat',p:p.id});else if(Math.random()<.42)S.q.push({d:'exil',n:ri(0,EXIL.length-1)})}
DLG.nat=q=>{const p=paysDe(q.p);return{w:'mairie',t:`Cinq ans ici. On te propose de demander la nationalité : ${p.n}. Un entretien, un hymne, une photo ratée.`,c:[['Passer l\'entretien',Math.min(.95,.4+lngN(p.lg)/180),'m14 r3 x:natok','Tu chantes l\'hymne, faux, mais jusqu\'au bout. Deux passeports dans la poche, maintenant.','m-6','Tu confonds la fête nationale et l\'anniversaire du roi. On se revoit dans quelques années.'],['Rester comme tu es','m2','Un seul passeport. Il ferme déjà mal.']]}};
SPE.natok=()=>{S.nat.push(S.pays);note(`Tu obtiens la nationalité : ${py().n}.`,'cle')};
const EXIL=[
 ['Ta famille appelle pour l\'anniversaire de {M}. Il est 4 h du matin chez toi. Tout le monde parle en même temps.',[['Décrocher, et rester une heure','m5 M7 s-2','Tu vois surtout le plafond et une oreille. C\'était parfait.'],['Rappeler demain','M-4 m-2','Demain, il était encore 4 h.']]],
 ['Tes voisins t\'invitent à une fête locale. Tu ne sais pas si on s\'habille en blanc ou surtout pas en blanc.',[['Y aller en blanc',.5,'m12 r5','C\'était en blanc. Tu ouvres la danse avec la doyenne.','r-3 m3','C\'était surtout pas en blanc. On t\'a prêté une veste, et adopté.'],['Demander conseil','r3 m6','Ta voisine choisit ta tenue, puis tes amis.']]],
 ['Au supermarché, tu cherches de la crème fraîche. On te montre du dentifrice.',[['Mimer une vache','r4 m7','Tout le rayon participe. Tu ressors avec du yaourt et trois numéros de téléphone.'],['Goûter les produits d\'ici','m5 %cui5','Ta cuisine n\'a plus de nationalité. Elle est meilleure.']]],
 ['Un compatriote croisé dans le métro te propose de rejoindre l\'association des Français d\'ici.',[['Adhérer','m7 r3 +asso','Raclette en août, sous 34 degrés. Le mal du pays recule.'],['Préférer les gens d\'ici','c5 r3','Tu fais des fautes, on te corrige, tu progresses. C\'est ça, l\'intégration.']]],
 ['L\'administration réclame un papier que seule une autre administration peut fournir, si tu as déjà ce papier.',[['Prendre une journée et du thé',.6,'m6 c3','Guichet 14. La dame soupire, tamponne, et te souhaite une belle vie.','m-6','Fermé le mardi. On était mardi.'],['Payer quelqu\'un qui sait faire','e-240 m3','Il appelle un cousin. Le cousin appelle un cousin. C\'est réglé.']]],
 ['Tu rêves dans la langue du pays pour la première fois. Ta grand-mère y parle sans accent.',[['Le raconter à tout le monde','r3 m6','On te fait répéter. On rit. On trinque.'],['Le garder pour toi','m8 c2','Quelque chose vient de changer de place, à l\'intérieur.']]],
 ['Ton pain arrive par la poste, envoyé par {M}. Il a voyagé onze jours.',[['Le manger quand même','m9 M6 s-1','Il casse une dent du couteau. Tu pleures un peu, c\'est la croûte.'],['L\'encadrer','m6 r2','Il est au mur. Les invités posent des questions.']]],
 ['Un collègue te demande de goûter la spécialité locale. Elle te regarde.',[['Fermer les yeux et mordre',.65,'r6 m8','C\'est délicieux. Tu demandes la recette, puis tu regrettes.','s-5 r4','Deux jours au lit, et le respect de tout le service.'],['Dire que tu es allergique','r-2 m-1','« Au poisson ? C\'est du dessert. »']]]];
DLG.exil=q=>{const e=EXIL[q.n];return{w:'rue',t:e[0],k:py().n,neutre:1,c:e[1],log:'ev'}};
/** France : raccourcis pour le reste du jeu */
const enFrance=()=>chezO();
