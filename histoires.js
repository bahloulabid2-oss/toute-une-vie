/* Les grandes histoires : elles durent des années, avec tes vrais proches. Chaque choix mène ailleurs, et la fin dépend de toi.
   Un choix : l libellé, fx effets (R = lien avec le proche, &hon2 = ce que ça dit de toi), t suite, go étape suivante ou !fin, d délai,
   m souvenir laissé [texte, poids, blessure], cf confiance, p chance et ko, s part de la somme en jeu, need ce qu'il faut avoir montré. */
const HIST=[],H=(id,nom,o,n)=>HIST.push({id,nom,...o,n});
const NEED={hon:"Possible parce qu'on te croit sur parole",cou:"Possible parce que tu n'as pas froid aux yeux",gen:'Possible parce que tu donnes sans compter',amb:'Possible parce que tu vises haut',fam:'Possible parce que la famille passe avant tout',lib:'Possible parce que personne ne te dicte rien'};
const xG=()=>({n:pick(PG.filter(n=>!S.P.some(p=>p.n===n))),s:1}),xT=()=>{const s=Math.random()<.5?1:0;return{n:pick((s?PG:PF).filter(n=>!S.P.some(p=>p.n===n))),s}},couic=p=>{if(p&&p.k==='couple')quitte(p)};

H('tresor','La boîte enterrée',{k:'ami frat',lo:6,hi:9,w:3,pa:[4,14]},{
a:{w:'jardin',t:"{N} et toi, vous enterrez une boîte. Dedans : trois billes, une dent et une promesse. Il faut choisir la promesse.",c:[
 {l:'« On se dira toujours la vérité »',fx:'m6 R8 &hon1',t:"Vous crachez dans vos mains. C'est dégoûtant, donc c'est sérieux.",go:'b',d:[10,11],f:z=>{z.v.p='se dire toujours la vérité'}},
 {l:'« On ne grandira jamais »',fx:'m8 R7 &lib1',t:"Vous signez avec du jus de mûre. Le lendemain, tu as pris un centimètre.",go:'b',d:[10,11],f:z=>{z.v.p='ne jamais grandir'}},
 {l:'« On se retrouve ici à trente ans »',fx:'m6 R9 &fam1',t:"Trente ans. Vous riez pendant dix minutes. Personne n'a jamais eu trente ans.",go:'b',d:[10,11],f:z=>{z.v.p='se retrouver ici à trente ans'}}]},
b:{w:'jardin',t:"Il est minuit, {N} t'attend en bas avec une pelle. « Je pars vivre à {V} demain. Je veux revoir la boîte. »",c:[
 {l:'Creuser toute la nuit',fx:'m10 s-2 R14',t:"À 5 h, la pelle fait « toc ». Vous n'ouvrez pas. Vous vouliez juste vérifier qu'elle vous attendait.",go:'c',d:['a',30,33],cf:10,m:['vous avez creusé toute une nuit pour une boîte',2]},
 {l:'« On avait dit plus tard »',fx:'m2 R3 &hon1',t:"{N} hoche la tête et plante la pelle. Elle y est peut-être encore.",go:'c',d:['a',30,33]},
 {l:'Faire semblant de dormir',fx:'m-6 R-14 &hon-1',t:"Tu entends la pelle qu'on traîne sur le trottoir. Longtemps.",go:'c',d:['a',30,33],cf:-10,m:['tu as fait semblant de dormir, la veille de son départ',-2,1]}]},
c:{w:'rue',t:"Trente ans. Le jardin est devenu un parking. D'après tes calculs, votre promesse est sous la place 14 : {PROM}.",c:[
 {l:'Appeler {N}',fx:'m15 R20',t:"Vous louez la place 14 pour la journée. Vous y pique-niquez. On vous klaxonne beaucoup.",go:'!La place 14',gx:1,cf:12,m:['vous avez pique-niqué sur la place 14',3]},
 {l:'Y aller sans prévenir personne',p:.55,fx:'m22 R25',t:"{N} est déjà là, assis[|e] sur un pliant, avec une pelle. « Tu es en retard de onze minutes. »",go:'!Une pelle chacun',gx:1,m:['vous êtes venus le même jour, sans vous prévenir',3],ko:{fx:'m3',t:"Tu attends jusqu'au soir. Un monsieur te demande si tu sors.",go:'!Place occupée'}},
 {l:'Laisser la boîte où elle est',fx:'m7 c3',t:"Quelque part sous les voitures, trois billes et une dent tiennent parole.",go:'!Sous les voitures'}]}});

H('vitre','La vitre du gymnase',{k:'ami',lo:12,hi:15,w:2,pa:[10,18],x:xG},{
a:{w:'lycee',t:"{N} a cassé la vitre du gymnase, avec un ballon et beaucoup de talent. Le principal accuse {X}, qui n'a même pas de ballon.",c:[
 {l:'Dire la vérité au principal',fx:'r-3 R-14 &hon2 &cou1',t:"{X} te remercie d'un signe de tête. {N} ne te parle plus pendant trois mois.",go:'b1',d:[10,15],cf:-18,m:["tu l'as [dénoncé|dénoncée], pour la vitre du gymnase",-2,1]},
 {l:'Convaincre {N} de se dénoncer',p:.55,fx:'m7 R9 &hon1',t:"{N} y va en tremblant. Deux heures de colle, et un respect immense dans les couloirs.",go:'b2',d:[8,13],cf:12,m:["tu l'as [poussé|poussée] à dire la vérité, pour la vitre",2],ko:{fx:'m-4 R-5',t:"« Tu rêves. » {X} paie la vitre, et prend trois jours. {N} évite ton regard.",go:'b3',d:[14,20]}},
 {l:'Te taire',fx:'m-5 R6 &hon-2',t:"{X} est exclu trois jours. Il a croisé ton regard, en passant la grille. Il savait que tu savais.",go:'b3',d:[14,20]}]},
b1:{w:'bureau',t:"Un appel. C'est {X}, celui de la vitre. Il dirige une petite entreprise, et cherche quelqu'un qui dit la vérité même quand c'est pénible.",c:[
 {l:'Accepter de le voir',fx:'m9 r3 e2600 &amb1',t:"Le café dure trois heures. Tu repars avec une mission, bien payée, et une vitre miniature en porte-clés.",go:'c1',d:[3,6]},
 {l:'Lui demander de pardonner à {N}',fx:'m7 R22 &gen2',t:"Un long silence au bout du fil. « Amène-[le|la]. Et amène un ballon. »",go:'c2',d:[1,2],gx:1,cf:14,m:['tu as arrangé les choses avec {X}, des années après',3]},
 {l:'Parler du bon vieux temps, rien de plus',fx:'m8',t:"« Merci, pour la vitre. » Il fallait que ce soit dit une fois. C'est fait.",go:'!Dit une fois'}]},
b2:{w:'soiree',t:"{N} a le visage blanc. « J'ai rayé une voiture en me garant. Personne n'a rien vu. Toi, tu me dirais quoi ? » [Il|Elle] sourit déjà.",c:[
 {l:'« Tu le sais très bien »',fx:'m9 R10 &hon1',t:"{N} laisse un mot, son numéro, et trois cents euros. Six mois après, le propriétaire de la voiture est son témoin de mariage.",go:'!Le mot sur le pare-brise',cf:8},
 {l:'« Cette fois, sauve-toi »',fx:'m3 R-4 &hon-2',t:"{N} te regarde, un peu [déçu|déçue]. Puis laisse le mot quand même. C'est toi qui lui avais appris.",go:"!L'élève dépasse le maître"}]},
b3:{w:'soiree',t:"Un mariage. À ta table : {X}, celui de la vitre. « Moi, j'ai redoublé, cette année-là. À cause de ces trois jours. »",c:[
 {l:'Avouer que tu savais',fx:'m9 &hon3 &cou1',t:"Il pose sa fourchette. « Je sais. J'attendais juste de voir si tu le dirais un jour. »",go:'c3',d:[1,3]},
 {l:'Regarder {N}, de l\'autre côté de la table',fx:'m6 R9 &hon1',t:"{N} devient très rouge. Vous avouez en même temps, la bouche pleine. {X} rit jusqu'au dessert.",go:'!Deux bouches pleines',cf:6},
 {l:'Parler du fromage',fx:'m-8 &hon-2',t:"Le fromage est excellent. Tu ne sens rien.",go:'!Le goût du fromage'}]},
c1:{w:'bureau',t:"{X} te tend un trousseau. « Je pars un an en mer. Tu tiens la boutique, et tu me dis la vérité en rentrant. »",c:[
 {l:'Prendre les clés',fx:'e11000 s-4 m6 &amb2',t:"Un an plus tard : « La vérité ? » « Ta machine à café est morte. Le reste va mieux qu'avant. »",go:'!Les clés de la boutique'},
 {l:'Refuser, et le lui dire en face',fx:'m8 &hon1 &lib1',t:"« C'est exactement pour ça que je te le demandais. » Il ferme pour un an. Les clients attendent.",go:'!La vérité suffit'}]},
c2:{w:'parc',t:"{X} et {N} arrivent ensemble, avec un ballon neuf. « On cherche une vitre. »",c:[
 {l:'Viser le gymnase',fx:'m16 s2 R8',t:"Tu rates le ballon. Vous riez tellement que le gardien vient jouer.",go:'!Le match retour'},
 {l:'Faire l\'arbitre',fx:'m12 r3 R6',t:"Carton jaune pour {N}, « pour l'ensemble de sa carrière ».",go:'!Carton jaune'}]},
c3:{w:'salon',t:"Un colis de {X} : un éclat de verre, poli comme un bijou. « Trouvé dans ma vieille veste. »",c:[
 {l:'Le garder sur ton bureau',fx:'m13',t:"Le matin, il attrape la lumière. Tu dis la vérité un peu plus souvent.",go:'!Un éclat poli'},
 {l:'Le lui renvoyer, monté en porte-clés',fx:'m12 &gen1',t:"Il t'envoie une photo : le porte-clés, et les clés d'une maison avec beaucoup de fenêtres.",go:'!Beaucoup de fenêtres'}]}});

H('table','La table {de} {N}',{k:'ami frat',lo:24,hi:48,w:2,pa:[20,60],si:(s,p)=>s.e>3500&&p.rel>40,s:()=>Math.round(Math.max(1500,Math.min(90000,S.e*.16))/500)*500},{
a:{w:'cuisine',t:"{N} étale une nappe, des plans, et une odeur d'ail. « Un restaurant. Douze places. Il me manque {S}. »",c:[
 {l:'Prêter {S}',s:-1,fx:'m4 R14 &gen1',t:"Une poignée de main, un reçu sur une serviette. La serviette a une tache d'huile. Officielle.",go:'b',d:[1,2],cf:12,m:['tu as prêté {S} pour son restaurant',2]},
 {l:'Donner la moitié, sans retour',s:-.5,fx:'m7 R18 &gen2',t:"« Vraiment ? » Vraiment. {N} regarde le plafond, le temps que ça passe.",go:'b',d:[1,2],cf:14,m:['tu as donné {S2} pour son restaurant, sans reçu',3],f:z=>{z.v.don=1}},
 {l:'Dire non, et dire pourquoi',fx:'m-2 R-6 &hon2',t:"« Merci de ne pas avoir menti. » {N} replie la nappe. Lentement.",go:'n',d:[3,5]},
 {l:'Répondre « je te rappelle »',fx:'R-10 &hon-1',t:"Tu ne rappelles pas. {N} ne rappelle pas non plus.",go:'n',d:[3,5],cf:-10,m:['tu devais rappeler pour son restaurant, et tu ne l\'as jamais fait',-2,1]}]},
b:{w:'cuisine',t:"Le restaurant est plein le vendredi, vide le reste du temps. {N} a des cernes en forme de casseroles. « Il faut encore tenir six mois. »",c:[
 {l:'Remettre {S2}',s:-.5,fx:'R10 &gen1',t:"Le four neuf arrive un mardi. Il fait un bruit de fusée, et de très bonnes tartes.",go:'c',d:[1,2],f:z=>{z.v.q=(z.v.q||0)+.14}},
 {l:'Venir faire la plonge, chaque soir',fx:'s-5 m6 R20',t:"Tu connais maintenant chaque assiette par son prénom. {N} chante en cuisine.",go:'c',d:[1,2],cf:14,m:['tu as fait la plonge pendant six mois',3],f:z=>{z.v.q=(z.v.q||0)+.18}},
 {l:'Lui conseiller de fermer',fx:'R-10 &hon1',t:"« C'est peut-être raisonnable. » {N} coupe un oignon. Un seul. Pendant vingt minutes.",go:'d',d:[1,1]}]},
c:{w:'soiree',t:"Table 4 : une critique célèbre. Elle prend des notes. {N} te regarde depuis la cuisine, sans respirer.",c:[
 {l:'Lui conseiller le plat du jour',p:z=>.48+(z.v.q||0),fx:'m9 R8',t:"Elle sauce. Avec du pain. Puis avec le doigt. {N} se remet à respirer.",go:'e',d:[3,5],ko:{fx:'m-7 R-3',t:"« Intéressant », écrit-elle. En cuisine, « intéressant » est une insulte.",go:'d',d:[1,2]}},
 {l:"Lui raconter l'histoire de l'endroit",p:z=>.36+(z.v.q||0)+S.r/500,fx:'m9 r4 R9',t:"Tu parles de la nappe, de l'ail, de la serviette. Elle ferme son carnet. Elle commande un deuxième dessert.",go:'e',d:[3,5],ko:{fx:'m-7 R-5',t:"Tu parles onze minutes. Le plat refroidit. Son avis aussi.",go:'d',d:[1,2]}},
 {l:'Ne rien faire, et laisser {N} cuisiner',p:z=>.44+(z.v.q||0),fx:'m9 R12',t:"« On n'a rien dit, on a tout goûté », écrit-elle. Il y a la queue dès le samedi.",go:'e',d:[3,5],ko:{fx:'m-7',t:"L'article fait quatre lignes. Dont une sur les toilettes.",go:'d',d:[1,2]}}]},
e:{w:'soiree',t:"Quarante couverts, une étoile dans le journal, et une enveloppe pour toi : {S3}.",c:[
 {l:"L'accepter",s:2.4,fx:'m12 R6',t:"Dedans, il y a aussi la serviette tachée. Encadrée.",go:'!Douze places, une étoile',m:['tu as cru à son restaurant depuis le début',2]},
 {l:'La rendre, sans l\'ouvrir',fx:'m18 R26 &gen3',t:"{N} fait graver ton prénom sous la table 4. Tu y manges gratuitement. Tu paies quand même.",go:"!L'enveloppe refusée",cf:20,m:["tu as rendu l'enveloppe de son restaurant",3]},
 {l:'Demander plutôt une recette',need:['fam',3],s:1.2,fx:'m16 R18',t:"Celle du premier soir, écrite à la main. Avec l'ingrédient secret, barré, puis réécrit.",go:"!L'ingrédient secret",cf:12}]},
d:{w:'rue',t:"Le rideau de fer est baissé. {N} est assis[|e] sur le trottoir, à côté de la friteuse. « Ton argent, je ne sais pas quand. »",c:[
 {l:'T\'asseoir à côté, et effacer la dette',fx:'m6 R28 &gen3',t:"Vous mangez les dernières frites, à même le trottoir. Elles sont excellentes.",go:'!La friteuse sur le trottoir',cf:20,m:['tu as effacé sa dette, sur le trottoir',3]},
 {l:'Proposer trente-six mensualités',fx:'R-3 &hon1',t:"{N} paie la première. Puis la deuxième. Puis toutes les autres, sans un retard.",go:'g',d:[3,3],s:.35},
 {l:'Crier',fx:'m-9 R-32 &gen-2',t:"Les mots partent. La friteuse a tout entendu.",go:'f',d:[5,8],cf:-24,m:['tu as crié, le jour où son restaurant a fermé',-3,1]}]},
g:{w:'salon',t:"Le dernier virement {de} {N} arrive. Libellé : « Voilà. Merci de ne pas m'en avoir parlé à Noël. »",c:[
 {l:'Inviter {N} à dîner',s:.65,fx:'m12 R18',t:"[Il|Elle] cuisine. Évidemment. Douze places, dans ton salon.",go:'!Douze places dans ton salon',cf:12},
 {l:'Répondre « bien reçu »',s:.65,fx:'m3 R-4',t:"C'est exact. C'est tout ce que c'est.",go:'!Bien reçu'}]},
f:{w:'salon',t:"Un virement : {S}. Sans un mot. Puis un message : « Le plat du jour, c'était ton idée. Je le fais encore, chez moi. »",c:[
 {l:'Appeler {N}',s:1,fx:'m14 R34 &hon1',t:"« Allô ? » Personne ne dit rien pendant une minute. C'est une très bonne minute.",go:'!Le plat du jour',gx:1,cf:22,m:['tu as rappelé, après des années',3]},
 {l:"Garder l'argent, et la distance",s:1,fx:'m-4',t:"Le compte est bon. C'est une expression affreuse, quand on y pense.",go:'!Le compte est bon'}]},
n:{w:'rue',t:"Tu passes devant une vitrine. Le restaurant a ouvert, sans toi. Derrière la buée, {N} rit avec des inconnus.",c:[
 {l:'Entrer et commander',fx:'m9 R16 e-40',t:"{N} t'offre le dessert. Puis t'apporte l'addition. Entière. Vous éclatez de rire.",go:'!Plein tarif',gx:1},
 {l:'Laisser un mot dans la boîte',fx:'m5 R9',t:"« Ça sent très bon jusqu'au feu rouge. » Le lendemain, il est punaisé en cuisine.",go:"!Jusqu'au feu rouge"},
 {l:'Passer ton chemin',fx:'m-6 R-9',t:"L'odeur de l'ail te suit jusqu'à la maison.",go:'!Derrière la buée'}]}});

H('oubli','{N} oublie',{k:'mere pere',lo:38,hi:70,w:3,pa:[70,94],si:s=>!s.vu.includes('parent_aide'),deb:()=>S.vu.push('parent_aide'),mort:"{N} est parti[|e] avant d'avoir tout oublié. Il restait ton prénom. Il restait l'essentiel."},{
a:{w:'cuisine',t:"{N} a rangé ses lunettes dans le beurrier. Puis a cherché ton prénom. Une seconde de trop.",c:[
 {l:'Prendre rendez-vous chez le médecin',fx:'c2 R4 &cou1',t:"{N} met ses beaux habits. « On ne va pas voir un docteur en pantoufles. »",go:'b',d:[1,1]},
 {l:'En rire, pour ne pas lui faire peur',fx:'m-3 R7',t:"Vous riez du beurrier. Le soir, dans ta voiture, tu ne démarres pas tout de suite.",go:'b',d:[1,2]},
 {l:'En parler à {F}',si:()=>un('frat'),fx:'F8 m1 &fam1',t:"« Moi aussi, j'ai remarqué. » Personne ne voulait être le premier à le dire.",go:'b',d:[1,1],f:z=>{z.v.f=1}}]},
b:{w:'hopital',t:"Le médecin dessine un cerveau au dos d'une ordonnance. « Ça ira doucement. Mais ça n'ira que dans un sens. »",c:[
 {l:"L'accueillir chez toi",fx:'m-3 R22 &fam3',t:"{N} arrive avec deux valises et un réveil qui sonne à 5 h. Le réveil reste.",go:'c1',d:[1,2],cf:15,m:["tu l'as [accueilli|accueillie] chez toi, quand sa tête s'est mise à flancher",3]},
 {l:'Payer une aide, pour rester à la maison',fx:'e-7500 R12 &fam1',t:"Monsieur Paul commence lundi. Il a une casquette, de la patience, et un jeu de cartes.",go:'c2',d:[1,2]},
 {l:'Chercher une résidence spécialisée',fx:'e-4000 m-5 R-4',t:"Tu visites six endroits. Tu choisis celui qui sent le gâteau.",go:'c3',d:[1,1],f:(z,p)=>{if(S.f.promesse!=null){souv(p,'tu avais promis de ne pas [le|la] placer',-3,1);conf2(p,-25);p.rel=cl(p.rel-14)}}}]},
c1:{w:'cuisine',t:"Trois heures du matin. {N} est dans ta cuisine, en manteau. « Je vais être en retard à la sortie de l'école. » L'enfant à chercher, c'est toi.",c:[
 {l:'Mettre ton manteau, et y aller ensemble',fx:'m9 R18 s-1',t:"Vous marchez jusqu'à l'école. La grille est fermée. « On a dû se croiser. » Vous rentrez, bras dessus, bras dessous.",go:'d',d:[1,3],m:["vous êtes allés à l'école, à 3 h du matin",3]},
 {l:"Expliquer, doucement, quelle heure il est",fx:'m-5 R3 &hon1',t:"{N} s'assoit. « Alors l'école est finie. » C'est vrai. Tu es là.",go:'d',d:[1,3]},
 {l:"Admettre que tu n'y arrives plus",fx:'m6 s6 e-3000 &hon1',t:"Tu appelles à l'aide. Une dame arrive le lundi. Elle ne juge ni l'évier, ni toi.",go:'c2',d:[1,1]}]},
c2:{w:'salon',t:"Monsieur Paul t'appelle. {N} lui apprend à tricher aux cartes, et ne mange plus que des biscuits.",c:[
 {l:'Venir dîner, tous les soirs',fx:'s-4 m4 R20 &fam2',t:"Tu connais toutes les soupes du quartier. {N} finit son bol, si tu finis le tien.",go:'d',d:[1,3],m:['tu as dîné avec [lui|elle] tous les soirs, pendant un an',3]},
 {l:"Payer plus d'heures",fx:'e-6000 R6',t:"Monsieur Paul apporte sa mère. Les deux trichent. La soirée finit à minuit.",go:'d',d:[1,3]},
 {l:'Lui apporter des biscuits',fx:'m7 R12 &lib1',t:"À son âge, on a le droit. Vous dînez de biscuits, à la bougie.",go:'d',d:[1,3],m:['vous avez dîné de biscuits, à la bougie',2]}]},
c3:{w:'chambre',t:"La chambre 12 donne sur un marronnier. {N} te demande quand vous rentrez. Il n'y a pas de bonne réponse.",c:[
 {l:'« Bientôt »',fx:'m-7 R4 &hon-1',t:"{N} sourit et prépare son sac. Tu le défais, chaque dimanche.",go:'d',d:[1,2]},
 {l:"« C'est ici, maintenant »",fx:'m-5 R-2 &hon1',t:"Un silence. « Alors il faut arroser le marronnier. » Vous descendez avec un verre d'eau.",go:'d',d:[1,2]},
 {l:'Apporter son fauteuil, sa lampe, ses photos',fx:'e-250 m5 R15 &fam1',t:"Le soir, la chambre 12 a la bonne lumière. {N} s'endort dans le bon fauteuil.",go:'d',d:[1,3],m:['tu as apporté son fauteuil dans la chambre 12',2]}]},
d:{w:'parc',t:"{N} te regarde longtemps, très poliment. « Vous avez de beaux yeux. On se connaît ? »",c:[
 {l:'« Un peu. Racontez-moi votre vie »',fx:'m15 R10 &fam1',t:"{N} te parle de son enfant. Tu n'avais jamais rien entendu d'aussi beau sur toi.",go:'e',d:[1,2]},
 {l:"« C'est moi »",fx:'m2 R8',t:"Un éclair. « Mais oui. » Il dure quatre secondes. Tu les gardes toutes.",go:'e',d:[1,2]},
 {l:'Chanter sa chanson préférée',fx:'m13 R12',t:"{N} ne sait plus quel jour on est. Mais {N} connaît toutes les paroles. Toutes.",go:'e',d:[1,2]}]},
e:{w:'jardin',t:"Un mardi, très clair. {N} prend ta main et dit ton prénom. Le bon. « Tu as été là, hein. Je m'en souviens. »",c:[
 {l:"Rester jusqu'au soir",fx:'m20 R15 &fam1',t:"Le mercredi, tout est reparti. Mais le mardi a existé. Tu y étais.",go:'!Un mardi très clair'},
 {l:'Appeler toute la famille',fx:'m17 F12 E8 R12 &gen1',t:"Vous êtes six au téléphone, puis neuf. {N} dit tous les prénoms. Dans l'ordre.",go:'!Tous les prénoms'}]}});

H('porte','La porte {de} {N}',{k:'enfant',lo:28,hi:62,w:3,pa:[13,15]},{
a:{w:'salon',t:"{N} ne mange plus à table. Tu laisses l'assiette devant sa porte. Tu la récupères vide. Comme pour un lion.",c:[
 {l:"Glisser un mot sous l'assiette",fx:'R7 %ecr2',t:"L'assiette revient. Le mot, non. C'est qu'on l'a gardé.",go:'b',d:[1,1],f:z=>{z.v.mot=.2}},
 {l:'Exiger sa présence à table',fx:'R-7 &fam1',t:"{N} vient. {N} mâche. Une fourchette n'a jamais fait autant de bruit.",go:'b',d:[1,1]},
 {l:'Fouiller sa chambre',fx:'R-6 m-3 &hon-1',t:"Tu remets tout exactement en place. Sauf un coussin.",go:'b2',d:[0,1],cf:-24,m:['tu as fouillé sa chambre',-2,1]}]},
b:{w:'lycee',t:"Le collège appelle. {N} n'y va plus depuis onze jours. Tu avais préparé onze goûters.",c:[
 {l:'Demander où, sans crier',p:(z,p)=>.34+cfd(p)/220+(z.v.mot||0),fx:'m5 R12',t:"« Au bord du canal. Je nourris une oie. » C'est vrai. Tu y vas. L'oie te mord.",go:'c1',d:[0,1],cf:12,m:["tu as rencontré son oie, au bord du canal",2],ko:{fx:'m-4 R-3',t:"« Nulle part. » C'est grand, nulle part.",go:'c2',d:[0,1]}},
 {l:'Supprimer le téléphone et les sorties',fx:'R-14 m-3',t:"Tu ranges le téléphone dans un tiroir. Il vibre toute la nuit.",go:'c2',d:[0,1]},
 {l:"L'accompagner chaque matin, à pied",fx:'s2 R9 &fam2',t:"Les premiers jours, dix mètres derrière. Puis cinq. Puis plus rien entre vous.",go:'c1',d:[1,1],cf:10,m:["tu l'as [accompagné|accompagnée] à pied, chaque matin",2]}]},
b2:{w:'chambre',t:"Sous le matelas, un carnet. Page 1 : « Si quelqu'un lit ça, c'est qu'il n'a pas demandé. »",c:[
 {l:'Refermer, et avouer',fx:'m3 R6 &hon2',t:"« Tu as lu ? » « La première page. » {N} réfléchit. « C'est la meilleure. »",go:'c1',d:[1,1],gx:1,cf:16},
 {l:"Lire jusqu'au bout",fx:'c2 m-6 &hon-1',t:"Tu sais tout. Tu ne peux rien en dire. C'est très lourd, un carnet.",go:'c2',d:[0,1],cf:-10},
 {l:'Remettre le carnet, et te taire',fx:'m-4 &hon-2',t:"Le coussin n'est toujours pas à sa place. {N} l'a vu.",go:'c2',d:[0,1]}]},
c1:{w:'chambre',t:"{N} te le dit enfin, en regardant le mur. Au collège, un groupe imite sa voix. Tous les jours. Depuis septembre.",c:[
 {l:'Aller voir la direction, le jour même',p:.62,fx:'m6 R12 &cou1',t:"Tu ne cries pas. Tu poses une chaise, et tu attends. Une semaine après, c'est fini.",go:'d1',d:[5,7],m:["tu as posé une chaise dans le bureau du principal",3],ko:{fx:'m-6 R4',t:"« On va surveiller. » Personne ne surveille. Tu l'inscris ailleurs en janvier.",go:'d1',d:[5,7]}},
 {l:"Changer d'établissement",fx:'e-400 m3 R11',t:"Nouveau collège, nouvelle cour. Le deuxième jour, quelqu'un s'assoit à côté. Exprès.",go:'d1',d:[5,7],m:["tu l'as [changé|changée] de collège, sans discuter",2]},
 {l:'Lui apprendre à répondre',p:(z,p)=>.4+cfd(p)/300,fx:'m9 R12 &cou1',t:"Vous répétez devant le miroir, tout un dimanche. Le lundi, {N} imite sa propre voix. Mieux qu'eux.",go:'d1',d:[5,7],m:['vous avez répété devant le miroir, tout un dimanche',3],ko:{fx:'m-5 R3',t:"La réplique sort trop bas. Mais le soir, {N} te la redit, très fort, dans la cuisine.",go:'d1',d:[5,7]}}]},
c2:{w:'rue',t:"Une heure du matin. Le lit est vide, la fenêtre est ouverte. Dehors, il fait deux degrés.",c:[
 {l:'Chercher toute la nuit, à pied',fx:'s-6 m2 R18 &fam2',t:"À la gare, sur un banc, assis[|e] sur son sac. Personne ne dit rien. Tu donnes ton manteau.",go:'d2',d:[6,8],gx:1,cf:18,m:['tu as cherché toute la nuit, et tu as donné ton manteau',3]},
 {l:'Appeler la police',fx:'m-3 R4',t:"On ramène {N} à 5 h. [Il|Elle] grelotte. Tu poses ton manteau sur ses épaules.",go:'d2',d:[6,8],cf:4,m:['tu as posé ton manteau sur ses épaules, à 5 h',2]},
 {l:'Attendre, toutes lumières allumées',fx:'m-7 R2',t:"La porte s'ouvre à 6 h. Vous vous regardez. Vous avez eu peur tous les deux. Tu lui tends ton manteau.",go:'d2',d:[6,8]}]},
d1:{w:'salon',t:"{N} a vingt ans et rentre pour le week-end, avec un sac de linge et une question. « Comment tu as su quoi faire ? »",c:[
 {l:'« Je ne savais pas »',fx:'m16 R12 &hon1',t:"« Ah. » {N} a l'air [soulagé|soulagée]. « Moi non plus, je ne sais jamais. » Vous pliez le linge.",go:'!Personne ne savait'},
 {l:"« C'est toi qui as tout fait »",fx:'m14 R14 &gen1',t:"{N} ne répond pas. La porte de sa chambre reste ouverte tout le week-end. En grand.",go:'!La porte grande ouverte'}]},
d2:{w:'salon',t:"Un message {de} {N}, à huit cents kilomètres : « J'ai froid, et j'ai pensé à ton manteau. »",c:[
 {l:'Le lui apporter',fx:'s-1 e-90 m20 R24 &fam1',t:"Neuf heures de train pour un manteau. {N} t'ouvre. Il est toujours trop grand. Tant mieux.",go:'!Huit cents kilomètres, un manteau',m:['tu as fait neuf heures de train pour un manteau',3]},
 {l:"L'envoyer par la poste",fx:'e-20 m13 R14',t:"Dans la poche, tu as laissé un billet et un vieux ticket de bus. {N} garde surtout le ticket.",go:'!Un ticket dans la poche'},
 {l:'Répondre « mets un pull »',fx:'m2 R-4',t:"« D'accord. » Tu relis la conversation. Tu regardes le manteau.",go:'!Mets un pull'}]}});

H('soir','Le message de 23 h',{k:'couple',lo:27,hi:56,w:1.6,pa:[24,64],x:()=>({n:pick(PX.filter(n=>!S.P.some(p=>p.n===n))),s:Math.random()<.5?1:0}),si:(s,p)=>s.job&&p.a>23&&s.age-(p.dep??s.age-9)>3,mort:"{N} n'est plus là. Il y a des messages auxquels on ne répond plus."},{
a:{w:'chambre',t:"Ton téléphone s'allume. 23 h. C'est {X}, du travail : « Tu fais quoi ? » À côté, {N} dort.",c:[
 {l:'Répondre « je dors »',fx:'m2 &fam1',t:"Tu poses le téléphone. {N} prend toute la couverture. C'est bien, une couverture.",go:'b0',d:[1,1]},
 {l:'Répondre, et sourire',fx:'m5 &lib1',t:"Il est 1 h. Vous avez parlé de tout. Surtout pas de {N}.",go:'b1',d:[1,1]},
 {l:'Effacer le message',fx:'m-1 &hon-1',t:"Tu l'effaces. Tu le connais par cœur.",go:'b1',d:[1,1]}]},
b0:{w:'salon',t:"{X} a changé de service. {N} te demande pourquoi tu souris, d'un coup. « Pour rien. »",c:[
 {l:'Raconter toute l\'histoire',fx:'m9 R14 &hon2',t:"« Et tu as répondu quoi ? » « Que je dormais. » {N} rit pendant un quart d'heure.",go:'!Je dors',cf:15,m:['tu as tout raconté, pour le message de 23 h',2]},
 {l:'Garder ça pour toi',fx:'m3',t:"C'est vrai que c'était pour rien. C'est même pour ça que tu souris.",go:'!Pour rien'}]},
b1:{w:'route',t:"Un déplacement, un hôtel, deux clés, un couloir très silencieux. {X} s'arrête devant sa porte. « Bonne nuit. » Ça n'a pas l'air d'une bonne nuit.",c:[
 {l:'Rentrer dans ta chambre',fx:'m-1 &fam1 &hon1',t:"Tu fermes à double tour. Tu ne sais pas très bien contre qui.",go:'b0',d:[1,1]},
 {l:'Appeler {N}',fx:'m6 R12 &fam2',t:"{N} te raconte la machine à laver. Tu écoutes comme si c'était un opéra.",go:'b0',d:[1,1]},
 {l:'Rester dans le couloir',fx:'m4 &hon-3 &fam-2',t:"La lumière du couloir s'éteint toute seule. Personne ne la rallume.",go:'c',d:[1,1]}]},
c:{w:'salon',t:"Six mois que tu mens bien. Trop bien. Ce soir, un mardi, {N} a préparé ton plat préféré. Pour rien.",c:[
 {l:'Tout dire',fx:'m-6 &hon3 &cou2',t:"{N} pose sa fourchette. Le gratin refroidit entre vous.",go:'d1',d:[0,0]},
 {l:'Arrêter avec {X}, sans rien dire',fx:'m-9 &hon-1',t:"Tu finis ton assiette. Tu en redemandes. Tu te détestes un peu, avec du fromage.",go:'d2',d:[2,6]},
 {l:'Continuer',fx:'m3 &hon-3 &fam-2',t:"Tu dis que c'est délicieux. C'est la seule phrase vraie de la semaine.",go:'d3',d:[1,1]}]},
d1:{w:'salon',t:"« Depuis quand ? » {N} n'a pas crié. Tu aurais préféré.",c:[
 {l:'Répondre à chaque question',fx:'R-30 m-6 &hon1',t:"Il y en a beaucoup. Tu réponds à toutes. À 4 h, il n'y en a plus.",go:'e1',d:[0,1],cf:-30,m:["tu l'as [trompé|trompée], et tu l'as dit",-3,1]},
 {l:"Dire que ça ne comptait pas",fx:'R-42 m-8',t:"« Alors c'est pire. » {N} a raison, et tu le sais en l'entendant.",go:'e2',d:[0,0],cf:-40,m:["tu l'as [trompé|trompée], « pour rien »",-3,1]}]},
d2:{w:'chambre',t:"{N} retrouve une note d'hôtel dans une vieille veste. Deux petits-déjeuners.",c:[
 {l:'Dire la vérité, enfin',fx:'R-28 m-5 &hon2',t:"« Je le savais. J'attendais que ça vienne de toi. » Ça vient. Ça fait mal.",go:'e1',d:[0,1],cf:-26,m:["tu l'as [trompé|trompée], et tu as mis des années à le dire",-3,1]},
 {l:'Inventer un collègue qui ronfle',p:.45,fx:'m-10 &hon-3',t:"« Ah, celui qui ronfle. » {N} range la veste. Toi, tu ne ranges rien.",go:'!Deux petits-déjeuners',ko:{fx:'R-34 m-7 &hon-2',t:"{N} connaît tous tes collègues. Aucun ne ronfle.",go:'e2',d:[0,0],cf:-40,m:['tu as inventé un collègue qui ronfle',-3,1]}}]},
d3:{w:'rue',t:"Il est 19 h. {X} t'attend avec une valise. {N} t'attend avec une soupe.",c:[
 {l:'Partir avec {X}',fx:'m2 &lib3 &fam-3',t:"Tu laisses les clés sur le radiateur. Tu entends la soupe, derrière la porte.",go:'!La valise',m:['tu as quitté la maison un soir de soupe',-3,1],f:(z,p)=>{const x=z.x;couic(p);const q=rencontre({n:x.n,a:Math.max(25,S.age+ri(-4,3)),look:allure()});q.cf=40}},
 {l:'Rentrer, et avouer',fx:'m-7 R-28 &hon3',t:"La soupe est à la tomate. Tu parles. Personne ne mange.",go:'e1',d:[0,1],cf:-30,m:["tu l'as [trompé|trompée], puis tu as avoué devant une soupe",-3,1]},
 {l:"Rester sur un banc, sans bouger",fx:'m-14 &fam-1',t:"À 23 h, {X} est parti<|e>. À minuit, la lumière du salon s'éteint. Le banc est à toi.",go:'!19 h, un banc',m:["tu n'as pas poussé la porte, un soir de soupe",-3,1],f:(z,p)=>couic(p)}]},
e1:{w:'salon',t:"{N} dort dans le salon depuis quarante nuits. Ce soir, sa porte est restée ouverte.",c:[
 {l:"Proposer de voir quelqu'un, tous les deux",p:(z,p)=>.52+(p.mem||[]).filter(m=>m.v>1).length*.05,fx:'e-900 m10 R36',t:"Un divan, deux chaises, une boîte de mouchoirs. Au dixième rendez-vous, vous riez. La dame note l'heure.",go:'!La dixième séance',gx:1,cf:22,m:['vous avez recollé, morceau par morceau',2],ko:{fx:'e-900 m-6',t:"La dame est très bien. Elle vous aide à vous quitter sans rien casser d'autre.",go:'!Sans rien casser',f:(z,p)=>couic(p)}},
 {l:"Laisser à {N} tout le temps qu'il faut",p:(z,p)=>.38+cfd(p)/260,fx:'m7 R30',t:"Un an. Un matin, il y a deux tasses sur la table. Tu t'assois sans faire de bruit.",go:'!Deux tasses',gx:1,cf:18,ko:{fx:'m-8',t:"Le temps passe. Il emporte {N}, un samedi, avec les plantes.",go:'!Les plantes du samedi',f:(z,p)=>couic(p)}},
 {l:'Partir, par honnêteté',fx:'m-7 &hon1 &lib1',t:"Un carton, une lettre. La lettre, au moins, est complète.",go:'!Un carton, une lettre',f:(z,p)=>couic(p)}]},
e2:{w:'salon',t:"Les clés {de} {N} sont sur la table. Avec un mot : « Je ne suis pas en colère. C'est pire. »",c:[
 {l:'Courir à la gare',p:.36,fx:'m6 R46 &cou1',t:"Quai 3. Tu n'as pas préparé de phrase, et ça s'entend. {N} descend du marchepied.",go:'!Quai numéro 3',gx:1,m:['tu as couru sur le quai numéro 3',2],ko:{fx:'m-9',t:"Le train est à l'heure. C'est bien la première fois.",go:"!Un train à l'heure",f:(z,p)=>couic(p)}},
 {l:'Rester là, avec les clés',fx:'m-9',t:"Tu les accroches au mur. Elles n'ouvrent plus rien.",go:"!C'est pire",f:(z,p)=>couic(p)}]}});

H('muta','Huit cents kilomètres',{k:'couple',lo:24,hi:50,w:1.6,pa:[22,58],si:(s,p)=>p.rel>45&&p.a>21},{
a:{w:'salon',t:"{N} tient une lettre à deux mains. Le poste de ses rêves, à {V}. Il faut répondre avant vendredi.",c:[
 {l:'« On part »',fx:'m3 R20 &gen2 &fam1',t:"Vous emballez une vie en onze cartons. Le douzième, « divers », contient le reste.",go:'b1',d:[1,1],cf:16,m:['tu as tout quitté pour [le|la] suivre à {V}',3]},
 {l:"« Vas-y. On s'aimera par téléphone »",fx:'m-3 R6 &lib1',t:"Le premier soir, tu mets deux assiettes. Tu en ranges une.",go:'b2',d:[1,1]},
 {l:"« Reste. S'il te plaît »",fx:'m2 R-4',t:"{N} replie la lettre. En quatre. En huit. En seize.",go:'b3',d:[1,2],cf:-8,m:["tu lui as demandé de rester, pour {V}",-2,1]}]},
b1:{w:'rue',t:"À {V}, tu connais {N} et le boulanger. {N} rentre tard, le visage lumineux. Toi, tu connais très bien le boulanger.",c:[
 {l:'Te faire une place ici',p:()=>.4+S.r/260,fx:'m12 r5 &amb1',t:"En mars, le boulanger te présente tout le quartier. En juin, c'est toi qui présentes les gens.",go:'c1',d:[3,5],ko:{fx:'m-7',t:"Trois clubs, deux cafés, zéro prénom. Tu apprends à faire du pain, faute de mieux.",go:'c2',d:[1,2]}},
 {l:'Dire que ça ne va pas',fx:'m5 R8 &hon2',t:"{N} éteint l'ordinateur. Le lendemain, [il|elle] rentre à 17 h. Le surlendemain aussi.",go:'c1',d:[2,4],cf:10},
 {l:'Dire que tout va bien',fx:'m-9 &hon-1',t:"Tu souris très bien. Tu pourrais en faire un métier.",go:'c2',d:[1,2]}]},
b2:{w:'route',t:"Un vendredi sur deux, un quai. Vous êtes devenus des spécialistes du sandwich de gare.",c:[
 {l:'Tenir encore un an',fx:'m-4 R-5',t:"Vous vous racontez vos journées. Puis vos semaines. Puis les grandes lignes.",go:'c3',d:[1,1]},
 {l:'Tout quitter, et le rejoindre',l2:'Tout quitter pour [le|la] rejoindre',fx:'m5 R18 &gen2',t:"Tu arrives un mercredi. {N} croit que c'est vendredi.",go:'b1',d:[1,1],cf:14,m:['tu as débarqué un mercredi, avec tous tes cartons',3]},
 {l:"Arrêter là, avant de s'abîmer",fx:'m-8 &lib1',t:"Vous partagez un dernier sandwich. Tu lui laisses le cornichon.",go:'!Le dernier sandwich',f:(z,p)=>couic(p)}]},
b3:{w:'salon',t:"{N} est [resté|restée]. [Il|Elle] n'en parle jamais. Mais le lundi, à 8 h 12, [il|elle] regarde passer le train pour {V}.",c:[
 {l:'Chercher ensemble un autre grand projet',fx:'m8 R16 &gen2',t:"Vous dessinez jusqu'à minuit. Le train de 8 h 12 passe. {N} ne lève pas la tête.",go:'c1',d:[2,4],gx:1,cf:14,m:['vous avez inventé un autre grand projet',2]},
 {l:"« Et si on y allait, finalement ? »",fx:'m6 R22 &gen2',t:"Le poste est pris. Mais il y en a un autre, plus petit, avec une vue. Vous dites oui au même moment.",go:'b1',d:[1,1],gx:1,cf:16},
 {l:'Faire comme si de rien n\'était',fx:'m-4 R-16 &hon-1',t:"Tu achètes des rideaux épais. On entend quand même le train.",go:'c2',d:[1,2]}]},
c1:{w:'salon',t:"Des années après, vous écrivez à deux un discours pour des amis. {N} écrit le début. Tu écris la fin. Tout se tient.",c:[
 {l:'Le lire à deux voix',fx:'m18 R16',t:"Vous finissez les phrases l'un de l'autre. La salle croit que vous avez répété.",go:'!À deux voix'},
 {l:'Garder le brouillon',fx:'m14 R12 &fam1',t:"Il est dans le tiroir du haut, avec la lettre pliée en seize.",go:'!Le tiroir du haut'}]},
c2:{w:'chambre',t:"« J'ai fait un rêve, dit {N}. On n'y était pas malheureux. On y était polis. »",c:[
 {l:'Tout remettre à plat, cette nuit',p:(z,p)=>.42+cfd(p)/240,fx:'m10 R28 &hon1',t:"Vous dites tout. Même les rideaux. Au matin, vous n'êtes plus polis du tout. Quel soulagement.",go:'!Plus polis du tout',gx:1,cf:18,ko:{fx:'m-10',t:"Vous dites tout. Il ne reste rien à dire après, et c'est le problème.",go:'!Tout est dit',f:(z,p)=>couic(p)}},
 {l:'Proposer un thé',fx:'m-6 R-12',t:"« Merci. » « Je t'en prie. » « Il est très bon. » « Tant mieux. »",go:'!Très polis'}]},
c3:{w:'route',t:"Deux heures de retard. Sur le quai, {N} t'attend avec une pancarte : ton prénom devant, et derrière, « Tu restes ? ».",c:[
 {l:'Rester pour de bon',fx:'m18 R28 &fam2',t:"Tu jettes le billet retour. Puis tu vas le rechercher, pour le recyclage.",go:'!Terminus',cf:18,m:['tu as jeté ton billet retour',3]},
 {l:'Repartir dimanche, comme toujours',p:.4,fx:'m-3 R-4',t:"{N} range la pancarte. « Dans deux semaines, alors. » Vous tenez. Vous tenez même dix ans.",go:'!Un vendredi sur deux',ko:{fx:'m-12',t:"Le dimanche, sur le quai, personne ne dit « à dans deux semaines ».",go:'!Un dimanche de trop',f:(z,p)=>couic(p)}}]}});

H('armoire',"L'armoire",{k:'frat',lo:34,hi:74,w:3,pa:[28,84],si:s=>s.P.some(p=>!p.v&&(p.k==='mere'||p.k==='pere'))},{
a:{w:'salon',t:"Il faut vider la maison des parents. Il reste une armoire. Trop grande pour chez toi, trop grande pour chez {N}. Vous la voulez tous les deux.",c:[
 {l:'La laisser à {N}',fx:'m4 R15 &gen2',t:"« Vraiment ? » Vraiment. {N} caresse la porte, comme un cheval.",go:'b1',d:[0,1],cf:12,m:["tu lui as laissé l'armoire",2]},
 {l:'Tirer à pile ou face',p:.5,fx:'m3 R-3',t:"Pile. C'est toi. {N} regarde la pièce des deux côtés.",go:'b2',d:[2,4],ko:{fx:'m2 R7',t:"Face. C'est {N}. Tu aides à la porter. Elle pèse le poids de tous les Noëls.",go:'b1',d:[0,1]}},
 {l:"Dire qu'on te l'avait promise",fx:'m-3 R-22 &gen-2',t:"« Quand ça ? » « Un jour. » Le mot est faible. L'armoire est très lourde.",go:'b2',d:[3,5],cf:-20,m:["tu as réclamé l'armoire, devant tout le monde",-3,1]}]},
b1:{w:'salon',t:"{N} t'appelle. En démontant l'armoire, on a trouvé une enveloppe, derrière le panneau du fond. Vos deux prénoms dessus.",c:[
 {l:"L'ouvrir ensemble",fx:'m18 R18 &fam2',t:"Une photo de vous deux, cachés dans l'armoire. Au dos : « Je vous ai trouvés tout de suite. J'ai attendu un peu. »",go:'!Cache-cache',m:["vous avez ouvert l'enveloppe de l'armoire",3]},
 {l:'« Garde-la. On l\'ouvrira quand on sera vieux »',fx:'m12 R12 &lib1',t:"Elle reste au fond, à sa place. Il faut bien laisser une cachette aux cachettes.",go:'!Quand on sera vieux'}]},
b2:{w:'salon',t:"Des années sans un mot. L'armoire grince la nuit. Toujours vers 23 h, l'heure où {N} t'appelait.",c:[
 {l:'Appeler {N}, à 23 h',p:(z,p)=>.5+vaut('fam')*.02,fx:'m12 R36 &fam1 &cou1',t:"« L'armoire grince ? » « Oui. » « Elle faisait ça, avant. » Vous parlez jusqu'à 2 h.",go:'c',d:[1,1],gx:1,cf:20,m:['tu as rappelé, à 23 h',3],ko:{fx:'m-5',t:"Ça sonne dans le vide. Tu recommences le lendemain. Et le lendemain.",go:'b3',d:[2,3]}},
 {l:"Faire livrer l'armoire chez [lui|elle]",fx:'e-300 m10 R32 &gen2',t:"Pas de mot dans le carton. Juste l'armoire. {N} comprend, et appelle avant même de signer.",go:'b1',d:[0,0],gx:1,cf:18,m:["tu lui as fait livrer l'armoire",3]},
 {l:'Huiler les charnières',fx:'m-7',t:"Elle ne grince plus. C'est encore pire.",go:'b3',d:[2,4]}]},
b3:{w:'hopital',t:"Un appel de l'hôpital. {N} a noté ton numéro, à « personne à prévenir ». Depuis toujours. Il n'a jamais été barré.",c:[
 {l:'Y aller tout de suite',fx:'m14 R46 &fam2',t:"« Tu as mis le temps », dit {N}, avec un plâtre et un sourire. Des années, et quarante minutes de route.",go:'c',d:[1,1],gx:1,cf:26,m:["tu as été la personne à prévenir",3]},
 {l:'Envoyer un message',fx:'m-10 R-4',t:"« Merci. » Avec un point. Tu relis surtout le point.",go:'!Personne à prévenir'}]},
c:{w:'salon',t:"Vous ouvrez l'armoire ensemble. Elle est vide. Elle sent exactement pareil.",c:[
 {l:'La garder un an chacun',fx:'m16 R14 &fam1',t:"Chaque 1er janvier, un camion, deux dos cassés, un café. C'est devenu la tradition.",go:'!Garde alternée'},
 {l:'Vous cacher dedans, une dernière fois',fx:'m18 R16 &lib1',t:"À vous deux, vous avez cent ans passés, et un genou qui bloque. On vous retrouve au bout d'une heure.",go:"!On vous a retrouvés"}]}});

H('photo','La photo du tiroir',{k:'mere pere',lo:21,hi:50,w:2,pa:[44,90],x:()=>{const x=xT();x.a=ri(4,11);return x},mort:"{N} est parti[|e] avec un prénom qu'on n'a jamais prononcé. La photo, elle, est restée dans le tiroir."},{
a:{w:'salon',t:"Dans un tiroir {de} {N}, une photo. Un bébé, et ce n'est pas toi. Au dos, un prénom : {X}.",c:[
 {l:"Demander qui c'est",p:(z,p)=>.32+cfd(p)/200+(S.f.jeunesse!=null?.2:0),fx:'R4 &cou1',t:"{N} s'assoit, les mains à plat sur la table. Il va falloir un café. Peut-être deux.",go:'b1',d:[0,0],ko:{fx:'m-4 R-5',t:"« Personne. » Le tiroir se referme. À clé.",go:'b2',d:[1,2]}},
 {l:'Chercher sans rien dire',fx:'c3 &hon-1',t:"Tu photographies la photo. C'est très discret, sauf le flash.",go:'b2',d:[0,1]},
 {l:'Remettre la photo',fx:'m-4',t:"Tu refermes le tiroir. Le prénom, lui, est resté dehors.",go:'b3',d:[4,7]}]},
b1:{w:'cuisine',t:"« C'était avant toi. J'avais dix-huit ans. On ne m'a pas laissé le choix. » {N} ne te regarde pas.",c:[
 {l:'Lui prendre la main',fx:'m6 R22 &fam2',t:"Une main très froide, puis moins froide. « Tu crois qu'<il|elle> est quelque part ? »",go:'c',d:[1,1],cf:18,m:["tu lui as pris la main, pour {X}",3]},
 {l:"« Pourquoi tu ne me l'as jamais dit ? »",fx:'m-2 R3 &hon1',t:"« Parce que tu aurais fait exactement cette tête-là. » C'est vrai. Vous riez un peu.",go:'c',d:[1,1]},
 {l:'Sortir prendre l\'air',fx:'m-6 R-10',t:"Tu fais trois fois le tour du quartier. Au quatrième, tu achètes du pain et tu rentres.",go:'c',d:[1,2]}]},
b2:{w:'chambre',t:"Trois {X} dans tout le pays, nés cette année-là. L'un<|e> habite à quarante minutes, et a ton menton.",c:[
 {l:'Écrire une lettre',fx:'%ecr6 m3',t:"Onze brouillons. Tu envoies le plus court : « Je crois qu'on a le même menton. »",go:'c',d:[0,1]},
 {l:'Sonner à sa porte',fx:'m4 &cou2',t:"La porte s'ouvre. Vous vous regardez le menton. Personne n'a besoin d'expliquer.",go:'c',d:[0,0]},
 {l:'Laisser tomber',fx:'m-5',t:"Tu fermes l'ordinateur. Tu te regardes de profil dans la vitre du bus, pendant des années.",go:'b3',d:[4,7]}]},
b3:{w:'salon',t:"Une lettre, adressée à ta famille. L'écriture penche comme la tienne. C'est signé {X}.",c:[
 {l:'Répondre',fx:'m7 &cou1',t:"« Venez quand vous voulez. Mais avant dimanche, c'est mieux. »",go:'c',d:[0,0]},
 {l:'La donner à {N}',fx:'m5 R14 &hon1',t:"{N} la lit debout, puis assis[|e], puis encore debout. « Tu m'accompagnes ? »",go:'c',d:[0,0],cf:14},
 {l:'La ranger dans le tiroir',fx:'m-11 &fam-2',t:"Avec la photo. À clé. Tu sais maintenant de qui tu tiens.",go:'!Le même tiroir'}]},
c:{w:'rue',t:"Un café, près d'une gare. {X} commande exactement ce que tu allais commander, dans le même ordre, avec la même grimace.",c:[
 {l:'Éclater de rire',fx:'m14',t:"<Il|Elle> rit aussi. C'est le même rire. Le serveur s'arrête, son plateau à la main.",go:'d',d:[0,1],f:nouvF},
 {l:'Sortir la photo',fx:'m12 &hon1',t:"« Donc on me gardait. » <Il|Elle> la retourne, lit son prénom, et doit regarder ailleurs.",go:'d',d:[0,1],f:nouvF},
 {l:'Rester sur tes gardes',fx:'m2',t:"Tu poses onze questions. À la douzième, <il|elle> te demande si tu es de la police.",go:'d',d:[1,2],f:(z,p)=>{nouvF(z,p);const q=par(z.v.q);if(q)q.rel=35}}]},
d:{w:'cuisine',t:"Premier repas tous ensemble. {N} a sorti les belles assiettes, et ne sait pas où poser ses mains.",c:[
 {l:'Placer {X} juste à côté',fx:'m18 R20 &fam2',t:"À la moitié du plat, {N} remplit son assiette sans demander. Comme pour toi. Comme depuis toujours.",go:'!Une assiette de plus',cf:14},
 {l:'Raconter ta pire bêtise, pour détendre',fx:'m16 R12 &gen1',t:"{X} en a fait une pire. Au même âge. Avec la même échelle.",go:'!La même échelle'}]}});
function nouvF(z,p){const x=z.x;if(!x||z.v.q)return;const q=gens('frat',x.n,S.age+x.a,58,{...allure(teinteProche(S.look.t,ri(-1,1))),c:S.look.c});q.dm=1;z.v.q=q.i;note(`${x.n} entre dans la famille, avec quelques années de retard.`,'cle')}

H('rapport','Le rapport',{lo:26,hi:58,w:2,x:xG,si:s=>s.job&&!['pol','foot','musique','mannequin'].includes(s.job.id)&&s.job.tot>1,s:()=>Math.max(2000,Math.round(paie()*.35/500)*500)},{
a:{w:'bureau',t:"Un rapport traîne à l'imprimante. Les mesures de sécurité ont été corrigées au stylo. Vers le bas. Toujours vers le bas.",c:[
 {l:'En faire une copie',fx:'c2 &cou1',t:"L'imprimante bourre. Évidemment. Tu n'as jamais débourré aussi vite.",go:'b',d:[0,1]},
 {l:'Aller voir ta direction',p:()=>.3+(S.job?.perf||0)/400,fx:'m8 r4 &hon2',t:"« Merci. Vraiment. » Le stylo venait d'un sous-traitant. Tout est refait, au propre.",go:'ok',d:[1,1],ko:{fx:'m-4 &hon1',t:"« Vous avez mal lu. » On te sourit beaucoup. Un peu trop.",go:'b',d:[0,1]}},
 {l:"Remettre la feuille où elle était",fx:'m-6 &hon-2 &cou-1',t:"Tu prends ton propre document : la liste des courses. Tu ne penses pas aux courses.",go:'z',d:[2,4]}]},
b:{w:'bureau',t:"On te propose une prime. Sans raison précise. {S}, « pour votre discrétion ».",c:[
 {l:'La refuser',fx:'m4 &hon2 &cou1',t:"« C'est généreux. Pour quelle discrétion, exactement ? » Quelqu'un rajuste sa cravate.",go:'c',d:[0,1]},
 {l:'La prendre',s:1,fx:'m-7 &hon-3',t:"Tu t'achètes un très beau manteau. Il ne tient pas chaud.",go:'z',d:[1,3]},
 {l:'La prendre, et garder la copie',s:1,fx:'c3 &amb1',t:"La copie dort dans ta boîte à chaussures. Toi, moins.",go:'c',d:[0,1],f:z=>{z.v.pr=1}}]},
c:{w:'parc',t:"Une journaliste t'attend sur un banc. « Sans vous, je n'ai rien. Avec vous, j'ai tout. Mais vous, vous n'avez plus de travail. »",c:[
 {l:'Tout donner, avec ton nom',fx:'m-2 r6 &cou3 &hon2',t:"Le matin de l'article, ton badge ne marche plus. Le gardien t'ouvre quand même, pour te serrer la main.",go:'d1',d:[1,1],f:viredH},
 {l:'Tout donner, en secret',p:.6,fx:'m5 &cou1 &hon1',t:"« Une source proche du dossier. » C'est toi, la source. Tu es même très proche.",go:'d2',d:[1,1],ko:{fx:'m-7 &cou1 &hon1',t:"Quelqu'un reconnaît ta façon d'écrire les 7. Ton badge ne marche plus.",go:'d1',d:[1,1],f:viredH}},
 {l:'Appeler chaque famille du site, d\'abord',need:['hon',5],fx:'m9 r8 &hon2 &gen2',t:"Quarante-deux appels. À la fin, c'est toute une rue qui va voir la direction. Personne ne peut virer une rue.",go:'d2',d:[1,1]},
 {l:'Renoncer',fx:'m-10 &cou-2',t:"« Je comprends. » Elle te laisse sa carte. Elle reste sur ton frigo.",go:'z',d:[1,3]}]},
d1:{w:'salon',t:"Un an sans travail. Puis une lettre arrive. Quarante-deux signatures, de gens que tu ne connais pas.",c:[
 {l:'Aller les rencontrer',fx:'m20 r5 &gen1',t:"Une salle des fêtes, des quiches, quarante-deux poignées de main. On te demande de t'asseoir au milieu.",go:'e',d:[1,2]},
 {l:'Encadrer la lettre',fx:'m16',t:"Elle est dans l'entrée. Les jours sans, tu lis un prénom au hasard.",go:'!Quarante-deux signatures'}]},
d2:{w:'bureau',t:"Le site ferme trois mois, le temps de tout refaire. À la cantine, on cherche qui a parlé. {X} te passe le sel, sans que tu le demandes.",c:[
 {l:'Dire merci pour le sel',fx:'m15 r3',t:"« De rien. Merci à vous. » Vous parlez du sel. Seulement du sel.",go:'!Le sel'},
 {l:'Te lever, et dire que c\'est toi',need:['cou',5],fx:'m22 r10 &cou1',t:"Un silence. Puis une chaise. Puis cent chaises. On te garde. On n'ose pas faire autrement.",go:'!Cent chaises',f:()=>{if(S.job)S.job.perf=cl(S.job.perf+20)}}]},
e:{w:'salon',t:"Une petite fille te tend un dessin. « C'est mon papa. Il travaille là-bas. Il rentre tous les soirs. »",c:[
 {l:"L'accrocher au-dessus de ton bureau",fx:'m25 e9000 &hon1',t:"Une association t'embauche pour relire des rapports. Le dessin est le seul diplôme au mur.",go:'!Il rentre tous les soirs'}]},
ok:{w:'chantier',t:"Ta direction te confie la sécurité de tout le site. On te remet un casque, avec ton nom dessus. Il est mal orthographié.",c:[
 {l:'Accepter',fx:'m12 r4 &amb1',t:"Tu gardes le casque. Et la faute. En dix ans, pas un seul accident.",go:'!Un casque à ton nom',f:()=>{if(S.job){S.job.sal=Math.round(S.job.sal*1.1);S.job.perf=cl(S.job.perf+18)}}},
 {l:'Accepter, mais faire corriger le casque',fx:'m13 &hon1',t:"« Vous ne laissez rien passer. » « Non. » C'est toute l'idée.",go:'!Rien ne passe',f:()=>{if(S.job){S.job.sal=Math.round(S.job.sal*1.1);S.job.perf=cl(S.job.perf+14)}}}]},
z:{w:'hopital',t:"Un accident, là-bas. {X} est à l'hôpital. Personne ne parle du rapport. Toi, tu y penses en te brossant les dents.",c:[
 {l:'Aller tout dire',fx:'m3 &hon3 &cou2',t:"Tu poses la feuille sur le bureau d'une juge. Elle a encore la trace de l'imprimante.",go:'d1',d:[1,1],f:viredH},
 {l:'Apporter des oranges à {X}',fx:'m-3 &gen1',t:"« Il ne fallait pas. » Il t'en offre une. Tu n'arrives pas à l'éplucher.",go:'!Les oranges'},
 {l:'Te taire encore',fx:'m-17 &hon-3',t:"Il y a des phrases qu'on ne dit pas. Elles restent. Elles prennent de la place.",go:'!Vers le bas'}]}});
function viredH(){if(S.job){note(`${job()[1]} : on te demande de rendre ton badge.`);S.job=null}}

H('eleve','{X}, premier stage',{lo:34,hi:58,w:1.6,x:xT,si:s=>s.job&&s.job.id!=='pol'&&s.job.tot>3},{
a:{w:'bureau',t:"{X}, vingt ans, premier stage. À 10 h, <il|elle> a déjà tout cassé, et demandé pardon à la photocopieuse.",c:[
 {l:'Reprendre depuis le début, avec patience',fx:'m3 s-1 &gen2',t:"Tu expliques trois fois. À la quatrième, c'est {X} qui t'explique un raccourci.",go:'b',d:[1,1]},
 {l:'« On apprend en se trompant »',fx:'c1',t:"{X} apprend énormément. La photocopieuse, beaucoup moins.",go:'b',d:[1,1]},
 {l:"Confier {X} à quelqu'un d'autre",fx:'s1 &gen-1',t:"Tu dis « il y a plus de place là-bas ». {X} emporte son mug. Il y avait ton prénom dessus.",go:'b2',d:[9,14]}]},
b:{w:'bureau',t:"{X} a une idée. Meilleure que la tienne. La réunion commence dans quatre minutes.",c:[
 {l:'Laisser {X} la présenter',fx:'m5 r3 &gen2',t:"<Il|Elle> tremble, puis ne tremble plus. À la fin, on applaudit. Toi en premier.",go:'c1',d:[8,13]},
 {l:'La présenter à deux',fx:'m5 r4',t:"Tu fais l'introduction. {X} fait tout le reste. C'est exactement la bonne répartition.",go:'c1',d:[8,13]},
 {l:'La présenter sans citer {X}',fx:'m-3 &hon-3 &amb2',t:"On te félicite. {X} prend des notes, très droit<|e>, sur une feuille blanche.",go:'c2',d:[7,12],f:()=>{if(S.job)S.job.perf=cl(S.job.perf+16)}}]},
c1:{w:'soiree',t:"Un carton d'invitation. {X} ouvre sa propre maison. À l'entrée, une phrase encadrée. Elle est de toi. Tu ne te souviens pas de l'avoir dite.",c:[
 {l:'La lire deux fois',fx:'m20 r3',t:"« Tu me l'as dite un mardi, tu cherchais tes clés. » C'était donc un bon mardi.",go:'!La phrase au mur'},
 {l:'Signaler la faute dans la phrase',fx:'m16 &hon1',t:"« Je sais. Je l'ai laissée. C'était comme ça que tu l'avais écrite. »",go:'!La faute dans le cadre'}]},
c2:{w:'bureau',t:"Nouvelle direction. La porte s'ouvre : {X}. « On se connaît. Vous aviez eu une idée formidable, un jour. »",c:[
 {l:'Demander pardon, tout de suite',p:.6,fx:'m8 &hon2',t:"« J'ai encore plein d'idées. Cette fois, on mettra les deux noms. »",go:'!Les deux noms',ko:{fx:'m-7 &hon1',t:"« C'est noté. » {X} a toujours très bien pris des notes.",go:"!C'est noté",f:()=>{if(S.job)S.job.perf=cl(S.job.perf-28)}}},
 {l:'Faire comme si tu avais oublié',fx:'m-9 &hon-2',t:"{X} sourit, et pose une feuille blanche devant toi. « Écrivez-moi ça. »",go:'!Une feuille blanche',f:()=>{if(S.job)S.job.perf=cl(S.job.perf-36)}},
 {l:'Démissionner avec élégance',fx:'m3 &lib2',t:"Tu laisses ton mug. Il y a son prénom dessus, maintenant.",go:'!Le mug',f:viredH}]},
b2:{w:'hopital',t:"Une vilaine coupure. Aux urgences, c'est {X} qui te recoud. « On s'est déjà croisés. Il y avait plus de place ailleurs. »",c:[
 {l:'Demander pardon',fx:'m9 &hon2',t:"« J'aurais été très mauvais<|e>, dans votre métier. Tenez, regardez ces points. » Ils sont magnifiques.",go:'!Neuf points de suture'},
 {l:'Regarder le plafond',fx:'m-3 s-1',t:"{X} serre un peu plus fort le dernier point. Un tout petit peu.",go:'!Le dernier point'}]}});

const OEU={roman:{n:'Le roman',av:'Le roman avance le dimanche, entre 6 h et 8 h. Un paragraphe, parfois deux. Le héros te ressemble de moins en moins.',k:"L'ordinateur est tombé dans le bain. Onze chapitres. Le bain va bien.",ok:"La libraire a mis ton livre en vitrine. Dans le bus, une inconnue le lit, et rate son arrêt.",f:'Une inconnue rate son arrêt',tr:'un vieux carnet plein de ratures'},bateau:{n:'Le bateau',av:'Le bateau avance le dimanche, dans le garage. La voiture dort dehors depuis un an. Elle ne dit rien.',k:"Le bateau est presque fini. Il est magnifique. Il est plus large que la porte du garage.",ok:"Il est à l'eau. Tu attends qu'il coule. Il ne coule pas. Une foule applaudit, sans trop savoir pourquoi.",f:'Il ne coule pas',tr:'une coque retournée, dans un jardin'},foret:{n:'La forêt',av:"La forêt avance le dimanche. Un arbre par semaine. Pour l'instant, on dirait surtout des bâtons.",k:"Trois mois sans une goutte de pluie. Un arbre sur deux est mort.",ok:"Une école t'écrit. Toute une classe a fait cours sous tes arbres. Il y avait assez d'ombre pour vingt-six.",f:"De l'ombre pour vingt-six",tr:'un arbre avec une étiquette à ton nom'}};
H('oeuvre','Ce que tu veux faire depuis toujours',{lo:27,hi:58,w:2.2},{
a:{w:'salon',t:"Il y a une chose que tu veux faire depuis toujours. Tu n'en parles jamais. Ce soir, si.",c:[
 {l:'Écrire un roman',fx:'m8 %ecr6 &amb1',t:"Tu écris la première phrase. Tu la relis. Tu la laisses. C'est déjà beaucoup.",go:'b',d:[1,1],f:z=>{z.v.o='roman'}},
 {l:'Construire un bateau dans le garage',fx:'m8 s1 e-900 &lib1',t:"Trente planches, deux plans contradictoires, et un voisin qui a un avis.",go:'b',d:[1,1],f:z=>{z.v.o='bateau'}},
 {l:'Planter une forêt',fx:'m8 s2 e-600 &gen1',t:"Tu achètes un terrain dont personne ne veut. Tu plantes le premier arbre. Il est plus petit que toi.",go:'b',d:[1,1],f:z=>{z.v.o='foret'}}]},
b:{w:'salon',t:'{AV}',c:[
 {l:'Te lever à 5 h, toute la semaine',fx:'s-5 m3 &amb1',t:"Tu connais les éboueurs par leur prénom. Ils te demandent des nouvelles du projet.",go:'c',d:[2,3],f:z=>{z.v.q=2}},
 {l:'Garder ce rythme',fx:'m5',t:"Lentement. Mais lentement, c'est encore avancer.",go:'c',d:[3,5],f:z=>{z.v.q=1}},
 {l:"Faire une petite pause",fx:'s2',t:"Une petite pause. Juste le temps de souffler. Juste l'hiver.",go:'p',d:[6,8],f:z=>{z.v.q=0}}]},
c:{w:'salon',t:'{KA}',c:[
 {l:'Recommencer',fx:'m-5 s-2 &cou2',t:"Tu pleures un bon coup, puis tu cherches un crayon. C'est mieux que la première fois. Tu le sais tout de suite.",go:'d',d:[2,4],f:z=>{z.v.q+=2}},
 {l:"Sauver ce qui peut l'être",fx:'m-2',t:"Il en reste un peu plus que tu croyais. C'est souvent le cas.",go:'d',d:[2,3],f:z=>{z.v.q+=1}},
 {l:'Abandonner',fx:'m-13',t:"Tu fermes la porte. Tu passes devant tous les jours, un peu plus vite.",go:'x',d:[9,15]}]},
p:{w:'salon',t:"Des années ont passé. Ta petite pause a pris la poussière. La poussière a d'ailleurs une très jolie couleur.",c:[
 {l:'Souffler dessus',fx:'m9 &cou1',t:"Tu éternues, puis tu reprends exactement au bon endroit.",go:'c',d:[1,2],f:z=>{z.v.q=1}},
 {l:'Refermer la porte',fx:'m-7',t:"Doucement. Pour ne pas la réveiller.",go:'x',d:[8,14]}]},
d:{w:'salon',t:"C'est fini. Depuis trois mois, tu corriges des détails que personne ne verra. Il faudrait le montrer. C'est justement ça, le problème.",c:[
 {l:'Le montrer au monde',p:z=>.28+(z.v.q||0)*.13+(vaut('cou')>3?.08:0),fx:'m12 r6 &cou1',t:"Tu envoies tout, et tu éteins ton téléphone. Tu le rallumes au bout de quatre minutes.",go:'e1',d:[1,1],ko:{fx:'m-3 r2 &cou1',t:"Tu envoies tout. Le monde est occupé, ce jour-là. Mais il y a une réponse. Puis onze.",go:'e2',d:[1,1]}},
 {l:'Le montrer à trois personnes',fx:'m10',t:"Tu choisis les trois. C'est peut-être le choix le plus difficile de toute l'affaire.",go:'e3',d:[0,1]}]},
e1:{w:'rue',t:'{OK}',c:[
 {l:'Rester là, à regarder',fx:'m26 r5 e14000',t:"Tu ne dis pas que c'est toi. Tu gardes ça au chaud, tout le trajet du retour.",go:'!{OF}'}]},
e2:{w:'soiree',t:"Onze personnes sont venues voir. Dont une par erreur. Elle est restée jusqu'au bout.",c:[
 {l:'Leur offrir un verre',fx:'m15 r3 e-60',t:"Celle qui s'était trompée revient la semaine suivante. Avec sa sœur.",go:'!Onze personnes'}]},
e3:{w:'salon',t:"Trois personnes l'ont vu. Elles n'ont rien dit, pendant une minute entière.",c:[
 {l:'Compter les secondes',fx:'m20',t:"Cinquante-huit, cinquante-neuf. « Mais pourquoi tu ne nous en avais jamais parlé ? »",go:'!Une minute entière'}]},
x:{w:'jardin',t:"On frappe. Quelqu'un de vingt ans tient {TR}. « C'est à vous, ça ? Ça vous embête, si je continue ? »",c:[
 {l:'Tout lui donner',fx:'m19 &gen3',t:"Les plans, les clés, les ratures. Tu dors comme tu n'avais pas dormi depuis des années.",go:"!Quelqu'un continue"},
 {l:'Continuer à deux',fx:'m20 s2 &cou1',t:"Vous n'êtes d'accord sur rien. C'est exactement ce qui manquait.",go:'e3',d:[2,3]},
 {l:"Dire non",fx:'m-6 &gen-1',t:"La porte se referme. Tu restes derrière, avec une envie idiote de la rouvrir.",go:'!La porte refermée'}]}});

H('mercredi','Les mercredis {de} {N}',{k:'petit',lo:54,hi:90,w:4,pa:[4,9]},{
a:{w:'salon',t:"Mercredi. {N} s'installe dans ton fauteuil. « Tu fais quoi, quand on est vieux ? »",c:[
 {l:'« Des bêtises, mais lentement »',fx:'m9 R12',t:"Vous le prouvez tout l'après-midi. Il reste de la farine au plafond.",go:'b',d:[3,5],m:['vous avez mis de la farine au plafond',2]},
 {l:'Ouvrir la boîte à trésors',fx:'m8 R12 &fam1',t:"Une bille, un ticket, une clé. {N} veut l'histoire de chacun. Le mercredi ne suffit pas.",go:'b',d:[3,5],m:["tu as raconté la boîte à trésors",2]},
 {l:"« On attend le mercredi »",fx:'m10 R14',t:"{N} réfléchit. « Moi aussi. » L'affaire est réglée.",go:'b',d:[3,5],m:['tu as dit que tu attendais le mercredi',2]}]},
b:{w:'jardin',t:"« Apprends-moi un truc que personne d'autre ne sait faire. » {N} a déjà remonté ses manches.",c:[
 {l:"Siffler avec un brin d'herbe",fx:'m9 R12',t:"Onze brins, dix-neuf grimaces, puis un son affreux et parfait. Tous les chiens répondent.",go:'c',d:[5,7],f:z=>{z.v.k="un brin d'herbe, entre deux pouces"},m:["tu lui as appris à siffler avec un brin d'herbe",3]},
 {l:'Bluffer aux cartes',fx:'m9 R12 &lib1',t:"« Ne souris pas. » « Je ne souris pas. » {N} sourit. Il faudra des années. Vous avez des années.",go:'c',d:[5,7],f:z=>{z.v.k='un vieux jeu de cartes, tout corné'},m:['tu lui as appris à bluffer',3]},
 {l:'Réparer une horloge',fx:'m9 R12 c2',t:"Quarante pièces sur la table. Trente-neuf dans l'horloge. Elle marche. Vous n'en parlez à personne.",go:'c',d:[5,7],f:z=>{z.v.k='une horloge, avec une pièce en trop'},m:['vous avez réparé une horloge, avec une pièce en trop',3]}]},
c:{w:'salon',t:"{N} a grandi, et ne vient plus le mercredi. C'est normal. C'est ce que tu dis au fauteuil.",c:[
 {l:'Écrire une carte, chaque mercredi',fx:'m6 R18 %ecr4 &fam1',t:"Pas de réponse, mais aucune ne revient. Cinquante-deux cartes, dans une boîte à chaussures.",go:'d',d:[2,4],cf:14,m:['tu as écrit une carte, chaque mercredi',3]},
 {l:'Débarquer à la sortie du lycée, avec un goûter',fx:'m8 R10 r2',t:"{N} rougit jusqu'aux oreilles. Puis partage le goûter avec toute la bande.",go:'d',d:[2,4],m:['tu as débarqué au lycée, avec un goûter',2]},
 {l:'Attendre',fx:'m-6 R-5',t:"Les mercredis sont très longs. Tu en avais oublié la longueur.",go:'d',d:[3,5]}]},
d:{w:'salon',t:"On sonne. On est mercredi. {N} tient {K}. « Je l'ai appris à quelqu'un. Il faut que tu voies ça. »",c:[
 {l:'Laisser le fauteuil à {N}',fx:'m24 R20 &gen1',t:"[Il|Elle] s'y assoit comme chez [lui|elle]. Toi, tu prends le tabouret. C'est le meilleur tabouret du monde.",go:'!Tous les mercredis'},
 {l:'Sortir la farine',fx:'m24 R20 &lib1',t:"Il en reste au plafond, de la première fois. Vous en rajoutez.",go:'!De la farine au plafond'}]}});

H('verre','Le verre de trop',{k:'ami frat',lo:29,hi:60,w:1.6,pa:[26,66],si:(s,p)=>p.rel>35,mort:"{N} n'est plus là. Tu as gardé son numéro. On ne sait jamais."},{
a:{w:'soiree',t:"{N} est très drôle, ce soir. Comme tous les soirs, depuis un moment. La bouteille est vide, et personne d'autre n'en a bu.",c:[
 {l:'En parler maintenant',p:(z,p)=>.18+cfd(p)/260,fx:'m2 R6 &cou1',t:"« Ça se voit tant que ça ? » {N} pose le verre. C'est la première fois qu'[il|elle] le pose plein.",go:'b1',d:[0,1],cf:12,ko:{fx:'m-5 R-11 &cou1',t:"« C'est une fête, détends-toi. » Tout le monde rit. Toi, tu ranges les clés {de} {N} dans ta poche.",go:'b',d:[1,1]}},
 {l:'En parler demain, au calme',fx:'c2 R2',t:"Un café, une table bancale. « Je gère. » {N} regarde la table. « Je gère, je te dis. »",go:'b',d:[1,1],f:z=>{z.v.q=.15}},
 {l:'Rire avec tout le monde',fx:'m3 &hon-1',t:"L'histoire est vraiment très bonne. Tu l'avais déjà entendue. Deux fois. Ce soir.",go:'b2',d:[1,1]}]},
b:{w:'rue',t:"{N} t'appelle à 8 h. « Dis à mon travail que j'ai la grippe. » C'est la quatrième grippe.",c:[
 {l:'Refuser de mentir',fx:'m-3 R-12 &hon2',t:"« Je croyais que tu étais de mon côté. » « Justement. » {N} raccroche.",go:'c',d:[0,1],m:['tu as refusé de mentir à son travail',1]},
 {l:'Mentir, une dernière fois',fx:'m-4 R3 &hon-1',t:"« Encore la grippe ? » « Une sale souche. » Tu mens très bien. Ça t'inquiète aussi.",go:'b2',d:[0,1]},
 {l:"L'accompagner à un groupe d'entraide",p:(z,p)=>.3+cfd(p)/240+(z.v.q||0),fx:'m5 R12 &gen2',t:"« Dix minutes. Pas plus. » {N} reste deux heures.",go:'b1',d:[0,0],cf:12,ko:{fx:'m-4 R-6 &gen1',t:"{N} reste dans la voiture. Toi, tu entres. Tu prends un prospectus. Tu le glisses dans sa boîte à gants.",go:'c',d:[0,1]}}]},
b1:{w:'rue',t:"Un rond de chaises en plastique, du café tiède. Par la vitre, tu vois {N} se lever. « Bonjour. » Dehors, il pleut.",c:[
 {l:'Revenir, chaque semaine',fx:'s-1 m8 R24 &gen3',t:"Tu attends sur le même muret. Au bout d'un an, quelqu'un y a posé un coussin.",go:'d',d:[1,1],gx:1,cf:22,m:['tu as attendu sous la pluie, chaque semaine',3]},
 {l:'Laisser {N} y aller [seul|seule]',p:.62,fx:'m5 R8',t:"[Il|Elle] y va. Même les jours de foot. Même les jours de fête.",go:'d',d:[1,1],ko:{fx:'m-7 R-4',t:"Deux semaines, puis plus rien. Tu trouves le prospectus sur ton paillasson.",go:'c',d:[1,2]}}]},
b2:{w:'rue',t:"Un poteau, un phare cassé, aucun blessé. {N} rit encore. Toi, non.",c:[
 {l:'Prendre ses clés',fx:'m-3 R-14 &cou2',t:"« Rends-les-moi. » « Non. » Tu rentres à pied avec, dans ton poing fermé.",go:'c',d:[0,1],m:['tu lui as pris ses clés',2]},
 {l:'Appeler ses proches, ce soir',fx:'m-2 R-8 &fam1',t:"Tout le monde savait. Personne ne savait que les autres savaient.",go:'c',d:[0,1]},
 {l:'Ne plus répondre à ses appels',fx:'m-6 R-32 &gen-2',t:"Le téléphone vibre. Tu le retournes. Il vibre moins fort, de ce côté-là.",go:'e',d:[5,7],cf:-26,m:['tu as arrêté de répondre à ses appels',-3,1]}]},
c:{w:'chambre',t:"Trois heures du matin. {N}, au téléphone, sans rire du tout : « Je crois que j'ai besoin d'aide. »",c:[
 {l:'« J\'arrive »',fx:'m6 R20 &gen2 &cou1',t:"Tu mets un manteau sur ton pyjama. Vous attendez le jour, sur les marches, avec du café.",go:'b1',d:[0,0],cf:20,m:['tu as mis un manteau sur ton pyjama, à 3 h du matin',3]},
 {l:"Donner le numéro d'une ligne d'écoute, et rester en ligne",fx:'m4 R14 c2',t:"Vous l'appelez à trois. La dame a une voix de couverture. À 5 h, {N} note une adresse.",go:'b1',d:[0,0],cf:12},
 {l:'« Rappelle demain »',fx:'m-10 R-18',t:"{N} ne rappelle pas demain. Ni après-demain. Tu fixes le téléphone.",go:'e',d:[4,7],cf:-18,m:['tu as dit « rappelle demain »',-3,1]}]},
d:{w:'parc',t:"{N} ouvre la main : un jeton. Un an sans un verre. [Il|Elle] le pose dans la tienne. « La moitié est à toi. »",c:[
 {l:'Le garder',fx:'m20 R14',t:"Il est dans ta poche, avec tes clés. Il fait un petit bruit, quand tu marches.",go:"!La moitié d'un jeton"},
 {l:"Le lui rendre, pour l'année prochaine",fx:'m18 R18 &gen1',t:"« Alors on se revoit dans un an. » Vous vous revoyez tous les ans. Vous avez une boîte de jetons.",go:'!La boîte de jetons'}]},
e:{w:'salon',t:"Des années après, un message {de} {N} : « Cinq ans sans un verre, aujourd'hui. Je voulais que tu le saches. »",c:[
 {l:"L'appeler",fx:'m16 R40 &hon1',t:"« Je n'ai pas été là. » « Tu l'es, là. » Il y a du bruit, des chaises, et du café tiède.",go:'!Cinq ans, un appel',gx:1,cf:24,m:['tu as rappelé, pour ses cinq ans',3]},
 {l:'Répondre un cœur',fx:'m5 R9',t:"Un petit cœur rouge. {N} en renvoie un. C'est peu. Ce n'est pas rien.",go:'!Un petit cœur rouge'},
 {l:'Ne pas répondre',fx:'m-10',t:"« Vu », dit l'écran. L'écran est très honnête.",go:'!Vu'}]}});

H('blanc','Les semaines blanches',{k:'couple',lo:42,hi:80,w:1.4,pa:[40,86],si:(s,p)=>p.rel>30,mort:"{N} n'est plus là. Le calendrier est encore sur le frigo. Tu ne l'enlèves pas."},{
a:{w:'cuisine',t:"{N} revient du médecin avec une baguette, et une phrase : « Ils veulent refaire des examens. »",c:[
 {l:'Y aller ensemble',fx:'m1 R12 &fam2',t:"Dans la salle d'attente, vous lisez le même magazine. Personne ne tourne les pages.",go:'b',d:[0,0],cf:10},
 {l:'Poser toutes les questions d\'un coup',fx:'m-3 R3',t:"« Je ne sais pas. » Onze fois. {N} coupe le pain très droit.",go:'b',d:[0,0]},
 {l:'Manger la baguette, en silence',fx:'m-2 R5',t:"Avec du beurre. Vous la finissez. C'est important, parfois, de finir quelque chose.",go:'b',d:[0,0]}]},
b:{w:'cuisine',t:"Un an de traitement. Le calendrier est sur le frigo. Les mauvaises semaines, vous les coloriez en blanc.",c:[
 {l:'Tout ralentir, pour être là',fx:'m2 R22 &fam2',t:"Tu apprends les horaires des bus, les couloirs, les prénoms des infirmiers. Tu deviens quelqu'un du deuxième étage.",go:'c',d:[0,1],cf:16,m:['tu as tout ralenti, pendant les semaines blanches',3],f:z=>{z.v.q=.12;if(S.job){S.job.perf=cl(S.job.perf-18);S.job.sal=Math.round(S.job.sal*.93)}}},
 {l:'Garder ton rythme, pour tenir',fx:'m-5 R2',t:"Tu travailles, tu cours, tu cuisines. La nuit, tu comptes les cases blanches.",go:'c',d:[0,1]},
 {l:'Demander de l\'aide à tout le monde',fx:'m5 r3 R10 &hon1',t:"Le tableau des repas affiche complet jusqu'en mars. Il y a énormément de lasagnes.",go:'c',d:[0,1],f:z=>{z.v.q=.07}}]},
c:{w:'chambre',t:"Trois heures du matin. {N} ne dort pas. « Si jamais. » La phrase s'arrête là.",c:[
 {l:'« Dis-moi la suite »',fx:'m2 R16 &hon1',t:"{N} la dit. Il est question de papiers, d'un arbre, et de ne pas garder la vaisselle bleue. Après, vous dormez.",go:'d',d:[0,1],cf:16,m:["tu as écouté la fin de la phrase",3]},
 {l:'« Je serai là »',fx:'m1 R14 &fam1',t:"Tu ne réponds pas à la question. Tu réponds à la bonne.",go:'d',d:[0,1],cf:10},
 {l:'« Il n\'y a pas de si jamais »',fx:'m-2 R4',t:"{N} hoche la tête dans le noir. Vous écoutez tous les deux le radiateur.",go:'d',d:[0,1]}]},
d:{w:'hopital',t:"Le jour des résultats. Dans la salle d'attente, il y a un aquarium, avec un seul poisson.",c:[
 {l:'Lui tenir la main',p:z=>.64+(z.v.q||0),fx:'m22 R16',t:"La porte s'ouvre. Le médecin sourit avant de parler. Tu n'entends rien de ce qu'il dit ensuite.",go:'e1',d:[0,1],ko:{fx:'m-14 R12',t:"La porte s'ouvre. Le médecin s'assoit d'abord. Vous avez compris, à cause de la chaise.",go:'e2',d:[0,0]}},
 {l:'Donner un prénom au poisson',p:z=>.64+(z.v.q||0),fx:'m22 R18',t:"« Gérard », propose {N}. La porte s'ouvre. Le médecin sourit. Gérard fait un tour d'honneur.",go:'e1',d:[0,1],ko:{fx:'m-13 R14',t:"« Gérard », propose {N}. La porte s'ouvre. Le médecin ne sourit pas. {N} dit au revoir à Gérard.",go:'e2',d:[0,0]}}]},
e1:{w:'cuisine',t:"Un calendrier neuf. {N} écrit un seul mot dans la première case : « Nager ».",c:[
 {l:"Y aller, dès demain",fx:'m22 R18 s3',t:"L'eau est à seize degrés. Vous hurlez. C'est merveilleux, de hurler pour ça.",go:'!Nager'},
 {l:'Ajouter « manger des frites »',fx:'m20 R16',t:"La semaine est vite pleine. Plus une seule case blanche.",go:'!Plus une case blanche'}]},
e2:{w:'plage',t:"Il n'y a plus de semaines blanches. Il y a des semaines douces. {N} voudrait voir la mer.",c:[
 {l:'Partir demain',fx:'m8 R30 e-400 &fam2',t:"Vous restez assis face aux vagues, jusqu'à la nuit. {N} dit : « Voilà. » C'est le mot juste.",go:'!Voir la mer',m:["vous êtes allés voir la mer",3],f:finP},
 {l:'Faire venir la mer dans le salon',fx:'m10 R30 e-120 &lib1',t:"Du sable, un ventilateur, deux transats, un enregistrement de mouettes. {N} rit. {N} rit vraiment.",go:'!La mer dans le salon',m:['tu as fait venir la mer dans le salon',3],f:finP}]}});
function finP(z,p){p.fini=S.age+1}

/* ===== Le moteur ===== */
const histDe=id=>HIST.find(h=>h.id===id);
const nomH=(h,z)=>dit(h.nom.replaceAll('{de} {N}','de {N}'),par(z.i),z.x);
function txtH(t,z){const p=par(z.i),o=OEU[z.v.o];if(o)t=t.replace('{AV}',o.av).replace('{KA}',o.k).replace('{OK}',o.ok).replace('{OF}',o.f).replace('{TR}',o.tr);
 return dit(t.replaceAll('{de} {N}','de {N}').replaceAll('{V}',z.V).replaceAll('{S2}',eur(z.s*.5)).replaceAll('{S3}',eur(z.s*2.4)).replaceAll('{S}',eur(z.s)).replaceAll('{PROM}',z.v.p||'').replaceAll('{K}',z.v.k||'un souvenir').replaceAll('{F}',un('frat')?.n||''),p,z.x)}
const candH=h=>{if(S.age<h.lo||S.age>h.hi||(S.arcs||[]).some(z=>z.id===h.id))return null;if(!h.k)return h.si&&!h.si(S)?null:{};const l=h.k.split(' ').flatMap(viv).filter(p=>p.a>=(h.pa?.[0]??0)&&p.a<=(h.pa?.[1]??120)&&!(S.arcs||[]).some(z=>z.i===p.i&&z.fin==null)&&(!h.si||h.si(S,p)));return l.length?l.sort((a,b)=>b.rel-a.rel)[Math.random()<.7?0:l.length*Math.random()|0]:null};
function debutH(h,p){const z={id:h.id,i:p?.i??-1,n:'a',a:S.age,d:S.age,v:{},V:pick(VILLE.filter(v=>v!=='Bruxelles'&&v!=='Ajaccio')),s:h.s?h.s():0,x:h.x?h.x():null};(S.arcs??=[]).push(z);h.deb?.();try{retiens('h_'+h.id)}catch{}return z}
function histAn(){S.arcs??=[];if(S.pris>0||S.age<5)return;for(const p of S.P)if(p.fini&&p.v&&S.age>=p.fini){p.v=0;p.dec=S.age;note(`${maj(nomDe(p))} s'est éteint${masc(p)?'':'e'}, à ${p.a} ans.`,'cle');S.q.push({d:'deces',i:p.i})}
 const act=S.arcs.filter(z=>z.fin==null),oc=S.q.some(q=>/deces|arc/.test(q.d));if(!oc)for(const z of act)if(S.age>=z.a){S.q.push({d:'arc',id:z.id});return}
 if(oc||act.length>1||S.q.some(q=>/dest|obj/.test(q.d)))return;const der=Math.max(-9,...S.arcs.map(z=>z.d));if(S.age-der<2||Math.random()>(act.length?.10:S.age<10?.5:.27))return;
 let m={};try{m=memV()}catch{}const L=[];for(const h of HIST){const p=candH(h);if(p){let w=h.w;if(m['h_'+h.id]!=null)w*=Math.min(1,.2+.25*Math.max(0,vuN()-m['h_'+h.id]));L.push([h,p,w])}}if(!L.length)return;let k=Math.random()*L.reduce((t,x)=>t+x[2],0);for(const[h,p,w]of L){k-=w;if(k<=0){debutH(h,p.n?p:null);S.q.push({d:'arc',id:h.id});return}}}
DLG.arc=q=>{const z=S.arcs.find(x=>x.id===q.id),h=histDe(q.id),p=par(z.i);S.eR=z.i;
 if(h.k&&(!p||!p.v||h.k==='couple'&&p.k!=='couple'))return{w:p&&!p.v?'ciel':'salon',k:nomH(h,z),ton:'arc',neutre:1,t:dit(p&&!p.v?h.mort||"L'histoire s'arrête là, avec {N}. Tu ne connaîtras jamais la fin. Tu en imagines une belle.":"C'était votre histoire, à {N} et toi. Elle continue, mais chacun de son côté.",p,z.x),c:[['Garder le meilleur',()=>{z.fin='Inachevée';return['Il y en avait plus que tu croyais.',applique('m3')]}],['Tourner la page',()=>{z.fin='Inachevée';return['La page est lourde. Elle tourne quand même.',applique('m1 c1')]}]]};
 const nd=h.n[z.n],f=t=>txtH(t,z),der=z.h;
 return{w:nd.w,k:nomH(h,z),ton:'arc',neutre:1,log:'hist',arcP:p?.i,re:der&&S.age-der[0]>0?`${maj(ilya(der[0]))}, ton choix : ${/^«/.test(der[1])?der[1]:'« '+der[1]+' »'}.`:'',t:f(nd.t),c:nd.c.filter(c=>(!c.si||c.si())&&(!c.need||vaut(c.need[0])>=c.need[1])&&!(c.s<0&&S.e<-c.s*z.s)).map(c=>{const lab=f(c.l2||c.l),so=(x,y)=>x+(y?` e${Math.round(z.s*y)}`:''),fin=(o)=>{if(o.gx&&p)guerit(p);if(o.m?.length&&p)souv(p,f(o.m[0]),o.m[1],o.m[2]);if(o.cf&&p)conf2(p,o.cf);z.h=[S.age,lab];o.f?.(z,p);(z.c??=[]).push([S.age,lab]);
   if(o.go[0]==='!'){z.fin=f(o.go.slice(1));S.apD=()=>{note(`${nomH(h,z)} : « ${z.fin} ».`,'cle')}}else{z.n=o.go;const d=o.d||[2,3];z.a=d[0]==='a'?Math.max(S.age+1,ri(d[1],d[2])):S.age+ri(d[0],d[1]);if(z.a===S.age)S.apD=()=>{S.q.unshift({d:'arc',id:h.id})}}};
  let r;if(c.p!=null){const pr=Math.max(.05,Math.min(.95,typeof c.p==='function'?c.p(z,p):c.p));r=[lab,pr,so(c.fx,c.s),f(c.t),so(c.ko.fx,c.ko.s),f(c.ko.t)];r.apres=ok=>fin(ok?c:c.ko)}else{r=[lab,()=>{const d=applique(so(c.fx,c.s));fin(c);return[f(c.t),d]}]}
  if(c.need)r.pq=NEED[c.need[0]];return r})}};
