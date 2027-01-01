/* Ce qui s'écrit au téléphone. Une discussion = des bulles (>), des réponses (-) avec leur effet et la suite, des étapes (#), un souvenir (=).
   Effets : ceux du jeu, plus @k confiance, @d service rendu (il te doit) ou demandé, @g tout le groupe, @p le lien entre A et B. */
const CV9={};
const CV=(id,k,[lo,hi,pa=0,pz=120],txt,si)=>{const d={};let n='0';d[n]={m:[],c:[]};for(let l of txt.replace(/\[([^\[\]\n|]*)\|([^\[\]\n|]*)\]/g,'[$1¦$2]').split('\n')){l=l.trim();if(!l)continue;if(l[0]==='#'){n=l.slice(1).trim();d[n]={m:[],c:[]}}else if(l[0]==='-'){const[t,fx='',go='']=l.slice(1).split('|').map(x=>x.trim());d[n].c.push([t,fx,go])}else if(l[0]==='='){const[t,v=1,o]=l.slice(1).split('|').map(x=>x.trim());d[n].s=[t,+v,o?1:0]}else{const m=l.match(/^([A-D]?)>\s*(.*)$/);if(m)d[n].m.push([m[1],m[2]])}}CV9[id]=JSON.parse(JSON.stringify({id,k:id[0]==='x'?[k]:k.split(' '),lo,hi,pa,pz,d}).replace(/¦/g,'|'));CV9[id].si=si};

/* ---------- les amis ---------- */
CV('devoir','ami',[12,18],`
> T'as fait l'exo 4 ?
> Dis oui
- Oui. Je t'envoie la photo | R6 c-1 @d1 | a
- Oui. Je t'explique, ça prend 10 min | R7 c4 m1 | b
- Quel exo 4 ? | R4 m3 c-2 | c
#a
> Je t'aime
> Enfin j'aime ta photo
> Pourquoi il y a une trace de confiture
#b
> Ok vas-y
> ...
> Attends. C'est tout ? C'était que ça ?
= tu lui as expliqué un exercice à 22 h | 2
#c
> Voilà. Voilà pourquoi on est amis.
`);
CV('exclu','ami',[13,18],`
> Ils ont fait un groupe sans moi
> Toi t'es dedans ?
- Oui. Et je viens de te mettre dedans | R11 r-2 @k8 &cou1 | a
- Oui. C'est nul, je sais pas quoi dire | R2 @k3 | b
- Quel groupe ? | R-4 @k-8 &hon-1 | c
#a
> Ils ont tous arrêté d'écrire
> C'est le plus beau silence de ma vie
= tu l'as fait entrer dans le groupe de la classe | 3
#b
> Merci de pas mentir
> C'est déjà ça
#c
> Ton nom est dans la liste
> Bonne soirée
= tu as menti, pour le groupe de la classe | -2 | o
`);
CV('crushp','ami',[13,19],`
> J'AI UNE QUESTION URGENTE
> Si on te dit « à plus » avec un point, c'est fini ou pas ?
- Un point, c'est un point. Courage | R3 m3 | a
- Montre-moi la conversation entière | R7 m3 | b
- Demande-lui. Avec des mots | R4 &hon1 | c
#a
> C'EST QUOI ÇA COMME RÉPONSE
> je relis depuis 40 minutes
#b
> [47 captures d'écran]
> Prends ton temps. Mais dépêche-toi.
- Il y a un cœur à la capture 31 | R9 m4 | d
- Honnêtement ? Laisse tomber | R2 @k5 &hon1 | e
#c
> T'es un monstre
> ...
> Ok j'ai demandé. Son téléphone corrige tout seul.
#d
> OÙ
> OÙ ÇA
> Je t'adore
#e
> Aïe
> Bon. Au moins c'est clair. Merci.
`);
CV('plan50','ami',[17,70,17],`
> T'aurais pas {S} à me prêter ?
> Je te rends ça très vite
> C'est un peu gênant
- Envoyé. Prends ton temps | R9 @k7 @d1 !pret &gen1 | a
- La moitié, c'est tout ce que je peux | R5 @k4 !pret2 | b
- C'est pour quoi ? | R-1 | c
- Je ne prête pas aux amis | R-6 @k-3 | d
#a
> T'as même pas demandé pourquoi
> Merci
#b
> C'est déjà énorme
> Je note tout dans un carnet. Un vrai.
#c
> Mon frigo est mort avec tout dedans
> Il y avait un gratin
- Pour un gratin, je réponds présent | R9 m3 @d1 !pret | a
- Désolé, pas cette fois | R-3 | d
#d
> Ok. Je comprends.
> Je vais demander à ma tante. Elle a une cave.
`,(p)=>S.e>2500);
CV('demen','ami frat',[18,60,18],`
> Tu fais quoi samedi ?
> Réponds avant de demander pourquoi
- Rien ! Pourquoi ? | R8 s-3 @d2 @k4 | a
- C'est un déménagement, hein | R3 m3 | b
- Je suis en voyage. Loin | R-3 &hon-1 | c
#a
> QUATRIÈME ÉTAGE
> SANS ASCENSEUR
> Il y a un piano
= tu as porté un piano sur quatre étages | 3
#b
> Il y aura des pizzas
- Combien de pizzas ? | R7 s-2 @d2 | d
- Je passe pour les pizzas, pas pour les cartons | R2 m3 | e
#c
> Je te vois. Tu es au café d'en face.
> Tu as même un croissant
#d
> Une par étage
> Je savais que tu étais quelqu'un de bien
= tu as aidé à déménager contre quatre pizzas | 2
#e
> Honnête. Rare. Insupportable.
`);
CV('vocal','ami frat couple',[16,70,14],`
> [Message vocal, 11 min 42]
- L'écouter en entier | R8 @k6 c1 | a
- L'écouter en vitesse double | R3 m2 | b
- Répondre « grave » sans l'écouter | R-2 &hon-1 | c
#a
> T'as tout écouté ???
> Même le passage où je commande un kebab ?
- Surtout ce passage | R5 m4 | d
#b
> Tu as répondu en 6 minutes
> Je sais compter
#c
> Donc tu es d'accord pour garder mes deux lapins ?
> Super. J'arrive.
#d
> On est liés à vie
`);
CV('minuit','ami',[18,75,18],`
> Tu dors ?
- Non. Ça va ? | R8 @k8 | a
- Oui | R3 m3 | b
- [Ne répondre que demain] | R-4 @k-5 | c
#a
> Pas vraiment
> C'est rien de grave. C'est juste la nuit.
- Je t'appelle | R10 @k8 s-2 &gen1 | d
- Raconte, je lis | R7 @k5 s-1 | e
#b
> Ah ah
> Non mais pour de vrai
- Pour de vrai, non. Dis-moi | R8 @k7 | d
- Pour de vrai, oui. On parle demain ? | R1 | f
#c
> C'est passé, t'inquiète
> C'était hier
= tu n'as pas répondu, une nuit | -2 | o
#d
> On vient de parler deux heures de poissons
> Je me sens mieux. Merci d'avoir décroché.
= tu as décroché à deux heures du matin | 3
#e
> [écrit...]
> [écrit...]
> Voilà. C'est sorti. Bonne nuit, toi.
= tu l'as [lu|lue] jusqu'au bout, une nuit | 3
#f
> Oui. Demain.
> (Je ne vais pas oublier que tu as demandé.)
`);
CV('photo2','ami frat',[20,80,20],`
> Regarde ce que j'ai retrouvé
> [photo : toi, 14 ans, cheveux inexplicables]
- EFFACE ÇA | R6 m6 | a
- On était beaux | R8 m7 | b
- J'en ai une de toi, en cape | R7 m7 | c
#a
> Trop tard
> C'est mon fond d'écran
#b
> On était persuadés d'être beaux
> C'est encore mieux
#c
> Ce n'était PAS une cape
> C'était un plaid. Il faisait froid.
`);
CV('silence','ami',[22,80,20],`
> Salut
> Je sais, ça fait longtemps
> J'ai écrit ce message onze fois
- Tu m'as manqué | R14 @k8 m6 | a
- C'est quoi, la douzième version ? | R11 m6 | b
- Oui. Longtemps | R3 | c
#a
> Toi aussi
> J'avais préparé trois excuses. J'en ai plus besoin ?
- Garde-les pour la prochaine | R6 m3 | d
#b
> « Salut, je suis [un idiot|une idiote] »
> Je l'ai raccourcie
#c
> Je mérite le point
> On boit un café ? J'apporte les excuses.
- D'accord | R9 @k4 | d
- Une autre fois | R-2 | e
#d
> Je te garde une place. Comme avant.
= vous vous êtes écrit, après un long silence | 3
#e
> Ok. J'aurai essayé.
`,(p)=>p.rel<45);
CV('succes','ami frat mere pere',[22,70,18],`
> Il paraît que tu es riche
> C'est vrai ou c'est Internet ?
- C'est vrai. Ça ne change rien | R4 @k3 | a
- C'est Internet | R-3 @k-6 &hon-1 | b
- Qui t'a dit ça ? | R0 | c
#a
> Tant mieux
> Donc tu viens toujours manger des pâtes chez moi ?
- Évidemment. Avec beurre | R9 m6 | d
- Je t'invite plutôt au restaurant | R3 m2 | e
#b
> Il y a ta photo dans le journal
> Avec le chiffre
#c
> Tout le monde
> La dame du pressing m'en a parlé AVANT le bonjour
#d
> Bon. Alors rien n'a changé.
= tu as continué à manger ses pâtes, même riche | 2
#e
> Un restaurant où on voit les prix ?
> Juste pour savoir comment je m'habille
`,()=>S.e>3e6);
CV('viralp','ami enfant',[16,60,12],`
> T'AS VU
> T'ES PARTOUT
> Ma prof a partagé ta vidéo
- Cache ton téléphone | R4 m4 | a
- Elle a aimé, au moins ? | R6 m5 | b
#a
> TROP TARD j'ai dit que je te connaissais
> J'ai signé trois autographes à ta place
#b
> Elle a mis « intéressant »
> Avec trois petits points
`,()=>(S.sk.fol||0)>20000);
CV('babyp','ami',[24,48,22,44],`
> Je t'annonce un truc
> Assieds-toi
> Plus que ça
- Je suis par terre | R9 m7 | a
- Tu attends un bébé ?! | R10 m8 | b
#a
> Je vais avoir un bébé
> JE vais avoir UN BÉBÉ
- Je pleure dans un bus | R10 m7 | c
- Félicitations. Tu dormais bien ? | R7 m5 | d
#b
> COMMENT TU SAIS
- Tu as refusé du fromage, mardi | R6 m6 | c
#c
> Tu veilleras sur ce bébé avec nous ?
> C'est pas une question
= tu as su la première semaine, pour son bébé | 3
#d
> Oui. Pourquoi ce passé ?
`);
CV('job2','ami frat',[22,60,22,60],`
> Ils m'ont viré
> Par mail. Un mail avec un smiley.
- J'arrive | R12 @k8 &gen1 | a
- Quel smiley ? | R7 m2 | b
- Je connais quelqu'un. Je demande | R8 @d2 @k5 | c
#a
> T'es obligé de rien
> ...
> Prends du pain
= tu as débarqué le soir même, quand on l'a [viré|virée] | 3
#b
> Le pouce
> LE POUCE
> Je ris. Je te déteste. Merci.
#c
> Sérieux ?
> Je te revaudrai ça
= tu as passé un coup de fil pour son travail | 3
`);
CV('avisa','ami',[18,65,18],`
> J'ai besoin d'un avis franc
> Cette veste : oui ou non
> [photo : une veste orange à franges]
- Non | R1 @k8 &hon2 | a
- Oui ! | R4 @k-2 &hon-1 | b
- Elle parle, ta veste ? | R6 m5 | c
#a
> Ouch
> Merci. Je la rends.
> En vrai je savais
#b
> Je l'ai mise. On m'a demandé le chemin du cirque.
> Tu as menti, hein
#c
> Elle dit qu'elle te trouve jaloux
> Je la garde.
`);

/* ---------- les frères et sœurs ---------- */
CV('cadmam','frat',[14,70,12],`
> On offre quoi à maman
> J'ai une idée mais elle est nulle
- Dis toujours | R5 m2 | a
- On met 40 € chacun et c'est réglé | e-40 R4 | b
- Je m'en occupe | R7 @d1 e-60 M6 | c
#a
> Une raclette portable
- C'est génial | R7 m5 M7 | d
- C'est nul, oui | R2 m3 | e
#b
> Efficace. Froid. Mais efficace.
#c
> Je t'aime
> Je signe la carte
#d
> Elle a pleuré
> Devant une raclette
#e
> Je te l'avais dit
> On repart sur une bougie ?
`,()=>un('mere'));
CV('console','frat',[12,22,10,24],`
> C'est toi qui as mangé mes céréales
> Ce n'est pas une question
- Oui | R2 @k5 &hon1 | a
- C'est le chien | R1 m4 &hon-1 | b
- Je te les rachète | R6 e-5 &gen1 | c
#a
> Merci de ton honnêteté
> Je vais quand même me venger
#b
> On n'a pas de chien
#c
> Les mêmes ?
> Avec le cadeau dedans ?
`);
CV('parentsv','frat',[35,70,30],`
> J'étais chez les parents hier
> Tu as remarqué que papa range les clés dans le frigo ?
- Oui. Je n'osais pas le dire | R9 @k8 | a
- Il a toujours été comme ça | R1 | b
- On s'organise ? | R10 @k6 | c
#a
> Moi non plus
> Ça fait du bien qu'on soit deux
- On y va chacun son tour | R8 P0 D6 | d
#b
> Oui
> Tu as sûrement raison
> ...
> Il m'a appelé par ton prénom. Toute la journée.
#c
> Un week-end sur deux ?
> Je prends les impairs. Je suis [impair|impaire].
- Marché conclu | R7 M5 D5 | d
#d
> On aurait dû se parler plus tôt
= vous vous êtes partagé les visites aux parents | 3
`,()=>un('pere')?.a>68);
CV('blague','frat',[13,75,10],`
> Tu te souviens du poisson rouge ?
- Lequel des neuf ? | R6 m5 | a
- Il est mort de vieillesse | R4 m3 | b
#a
> ATTENDS
> COMMENT ÇA NEUF
- Maman les remplaçait | R5 m8 | c
- Rien. Oublie | R3 m5 | c
#b
> Oui. Neuf fois.
> Maman vient de tout m'avouer.
#c
> Je dois appeler maman
> Tout de suite
`);
CV('herit','frat',[45,80,40],`
> On m'a parlé de la table de la cuisine
> Celle des parents
> Je la voudrais bien
- Prends-la. Elle est à toi | R12 @k8 m-2 &gen2 | a
- Moi aussi, je la voudrais | R-4 &hon1 | b
- On la coupe en deux ? | R5 m5 | c
#a
> Tu es sûr ?
> Il y a encore ton prénom gravé dessous
> Tu viendras manger dessus
= tu lui as laissé la table de la cuisine | 3
#b
> Ah
> Je ne savais pas
- Une année chacun ? | R10 @k5 | d
- J'étais là en premier | R-10 @k-8 | e
#c
> Avec une scie ?
> Attends. Deux bureaux. Un chacun.
> C'est une excellente idée en fait
#d
> On la transporte tous les ans
> On va finir par la détester
> J'adore
= la table des parents voyage entre vos deux maisons | 3
#e
> Garde ta table
= vous avez claqué deux portes, pour une table | -3 | o
`);

/* ---------- les parents ---------- */
CV('mloc','mere',[14,26],`
> Tu es où
> Ton point sur la carte ne bouge plus
- Chez un copain. Je rentre à 23 h | M5 &hon1 | a
- Je dors, maman | M-2 &hon-1 | b
- Comment ça, mon point | M1 m3 | c
#a
> Merci
> Je laisse la lumière de l'entrée
#b
> Ton lit fait 1,80 m
> Il est vide sur toute la longueur
= tu as menti sur l'endroit où tu dormais | -2 | o
#c
> Quel point
> Il n'y a pas de point
> Mets une écharpe
`);
CV('mclav','mere',[18,70],`
> MON COEUR JE T ECRIS EN MAJUSCULES
> JE NE SAIS PAS POURQUOI
- Appuie sur la petite flèche, maman | M6 m3 | a
- JE T ENTENDS TRES BIEN | M8 m6 | b
#a
> quelle flèche
> oh
> c'est plus calme
#b
> AH
> ON EST BIEN
`);
CV('mrecet','mere',[18,70],`
> Tu as encore demandé la recette à Internet
> Ta cousine t'a vu
- Dis-moi la tienne | M9 %cui3 | a
- La tienne dit « un peu de tout » | M6 m5 | b
- Internet met moins de sel | M-3 m4 | c
#a
> Tu prends de la farine
- Combien ? | M3 m3 | d
#b
> Oui
> C'est exactement ça, la recette
#c
> Je vais m'asseoir
#d
> Ce qu'il faut
> Après tu regardes. Et tu sais.
= elle t'a donné sa recette, enfin à peu près | 2
`);
CV('pmeteo','pere',[18,70],`
> Il va geler cette nuit
> Rentre tes plantes
- C'est fait, papa | D5 | a
- Je n'ai pas de plantes | D3 m3 | b
- Et toi, ça va ? | D9 @k5 | c
#a
> Bien.
> Bien bien.
#b
> Rentre tes chaussures alors
#c
> [écrit...]
> [écrit...]
> Oui
> C'est gentil de demander
= tu lui as demandé comment [il|elle] allait, un soir de gel | 2
`);
CV('pphoto','pere',[20,70],`
> [photo : un écrou]
- Joli écrou | D5 m3 | a
- C'est l'écrou de quoi ? | D8 | b
- Tu voulais l'envoyer à qui ? | D2 m3 | c
#a
> Merci
> Il en reste un quand j'ai tout remonté
> Ça m'inquiète
#b
> C'est bien la question
> La machine marche. Mais il y a cet écrou.
#c
> À toi
> Je trouve qu'il te ressemble
`);
CV('pargent','pere mere',[20,45],`
> Tu manges bien ?
> Je t'ai fait un petit virement
> N'en parle pas à ta mère
- Merci. Je te rembourserai | R5 e150 | a
- Maman vient de faire pareil | R6 e150 m6 | b
- Garde-le, tout va bien | R7 @k4 &amb1 | c
#a
> Non
#b
> ...
> Elle m'a dit de ne pas t'en parler
#c
> Je suis fier de toi
> Je le mets de côté quand même
`,p=>S.e<9000&&p.k==='pere'&&un('mere'));
CV('mnoel','mere',[18,70],`
> Qui vient à Noël ?
> J'ai besoin du nombre pour la dinde
- Moi, c'est sûr | M8 | a
- Ça dépend des billets de train | M-2 | b
- Et si c'était chez moi, cette année ? | M10 e-180 &fam1 | c
#a
> Bon
> La dinde est contente
#b
> La dinde n'aime pas quand ça dépend
#c
> Chez toi ?
> ...
> J'apporte la dinde. Et le four. Et ton père.
= tu as fait Noël chez toi, pour la première fois | 3
`);

/* ---------- le couple ---------- */
CV('cpain','couple',[18,85],`
> Tu peux prendre du pain ?
- Oui | P3 | a
- Lequel ? | P2 m1 | b
- J'en ai déjà pris | P7 m3 | c
#a
> Une baguette
> Pas celle d'hier, celle d'aujourd'hui
#b
> Le bon
#c
> Je t'aime
> On en a donc trois
`);
CV('csoir','couple',[18,80],`
> On doit parler
- De quoi ? | P0 | a
- J'ai fait quoi ? | P-1 m-2 | b
- D'accord. Ce soir, sans téléphone | P8 @k7 | c
#a
> Du canapé
> Il est trop petit ou on est trop grands ?
#b
> Rien !
> Attends. Pourquoi ? Tu as fait quoi ?
- Rien non plus | P-2 m2 | d
- J'ai cassé ta tasse | P3 @k5 &hon1 | e
#c
> C'était pour le canapé
> Mais j'aime bien ta réponse
#d
> On est louches, tous les deux
#e
> LA tasse ?
> ...
> Merci de me l'avoir dit
`);
CV('cjour','couple',[18,80],`
> Tu sais quel jour on est ?
- Bien sûr. Bon anniversaire, nous | P14 m5 @k4 | a
- Mardi ? | P-6 m3 | b
- Regarde dans ta poche droite | P12 m6 e-45 | c
#a
> TU T'EN ES SOUVENU
> J'avais parié contre toi. Je me dois dix euros.
#b
> Oui. C'est aussi mardi.
= tu as oublié votre anniversaire | -2 | o
#c
> [photo : un petit mot, une place de concert]
> Comment tu as fait
> Je suis au travail. Je pleure sur un dossier.
= tu as caché une surprise dans sa poche | 3
`);
CV('cjal','couple',[18,60],`
> C'est qui, la personne qui met des cœurs partout chez toi ?
- Ma tante | P4 m5 | a
- Quelqu'un du travail. Montre, on regarde ensemble | P6 @k8 &hon1 | b
- Tu surveilles mon téléphone ? | P-7 @k-5 | c
#a
> TA TANTE ?
> Elle a un filtre oreilles de lapin
#b
> Ok
> J'avais besoin que tu dises ça exactement
#c
> Non
> Il était sur la table. Il s'allumait comme un sapin.
= tu t'es mis sur la défensive, pour des cœurs | -1
`,()=>(S.sk.fol||0)>300);
CV('cloin','couple',[20,75],`
> La maison est bizarre sans toi
> Le frigo fait un bruit
- Mets-moi en haut-parleur | P9 m3 | a
- Je rentre ce soir, pas demain | P14 m5 e-60 | b
- Il a toujours fait ce bruit | P2 m3 | c
#a
> Voilà
> Il fait moins peur quand tu lui parles
#b
> C'EST VRAI ?
> Ne regarde pas l'évier en arrivant
= tu as pris le train un jour plus tôt | 3
#c
> Oui mais d'habitude on est deux à l'ignorer
`);

/* ---------- les enfants ---------- */
CV('esos','enfant',[25,80,11,18],`
> T'es où
> C'est pas grave
> Mais t'es où
- J'arrive. Tu bouges pas | R11 @k9 | a
- Qu'est-ce qui se passe ? | R5 @k4 | b
- En réunion. C'est urgent ? | R-5 @k-6 | c
#a
> Ok
> Je suis devant le collège. Sous l'arbre.
> Merci
= tu as accouru, sans demander pourquoi | 3
#b
> Rien
> J'ai raté le bus exprès. Je voulais pas le prendre avec eux.
- Je viens te chercher. On mange une glace | R10 @k9 m3 | a
- Tu me racontes ce soir ? | R4 @k3 | d
#c
> Non
> Laisse
= tu étais en réunion, le jour de l'arbre | -2 | o
#d
> Oui
> Peut-être
`);
CV('eargent','enfant',[30,80,14,24],`
> Question purement théorique
> Combien coûte une vitre ?
- Théoriquement, quelle taille ? | R6 m5 | a
- QU'EST-CE QUE TU AS FAIT | R-3 m2 | b
- Je paie la moitié. Toi aussi | R5 @k6 e-90 | c
#a
> La taille d'un ballon
> Théoriquement
#b
> Rien !
> Le voisin va t'appeler. Ne décroche pas.
#c
> Deal
> Je vends ma guitare. De toute façon le voisin la détestait.
`);
CV('elong','enfant',[40,95,20],`
> Coucou
> Tu fais comment pour que le riz colle pas ?
- Je t'explique par téléphone | R9 m6 %cui2 | a
- Ça colle toujours. C'est un secret de famille | R7 m6 | b
- Tu le rinces. Et tu viens dimanche | R8 m5 | c
#a
> On a raccroché il y a une heure
> Le riz est froid. C'était bien.
= tu lui as appris le riz, au téléphone | 2
#b
> JE LE SAVAIS
#c
> Ok pour dimanche
> J'apporte le riz. Comme arme.
`);
CV('ecoming','enfant',[32,75,14,26],`
> Je peux te dire un truc par message ?
> C'est plus facile que dans la cuisine
- Oui. Prends ton temps | R8 @k10 | a
- Bien sûr. Mais tu sais que je suis dans la cuisine ? | R7 m4 @k6 | a
#a
> J'ai plus envie de faire médecine
> Depuis deux ans
> Voilà
- Merci de me le dire. Tu veux faire quoi ? | R13 @k12 m3 | b
- Après tout ce qu'on a payé | R-12 @k-14 | c
- D'accord. On mange et on en parle | R8 @k6 | d
#b
> Du pain
> Je veux faire du pain
> Ça te fâche ?
- Tu me garderas une baguette | R9 m7 | e
#c
> Ok
> Oublie. Je passe l'examen.
= tu as parlé d'argent, quand [il|elle] voulait changer de vie | -3 | o
#d
> J'arrive
> Je suis dans le couloir depuis dix minutes
#e
> La première. Promis.
= tu as dit oui, pour le pain | 3
`);
CV('pgrand','petit',[55,100,8,20],`
> Mamie m'a donné ton numéro
> C'est vrai que t'as connu le monde sans réalité augmentée ?
- Oui. On regardait les murs | R8 m7 | a
- Oui, et on se perdait tout le temps | R8 m6 c1 | b
#a
> Ils étaient comment les murs
- Beiges. Mais on s'en contentait | R6 m6 | c
#b
> VRAIMENT perdu ? Avec la peur ?
- Avec une carte en papier. Impossible à replier | R7 m7 | c
#c
> Je vais le mettre dans mon exposé
> T'es une source
`);
CV('pdessin','petit',[50,100,5,12],`
> [photo : un dessin de toi, avec huit doigts]
- Je l'accroche tout de suite | R10 m7 | a
- J'ai huit doigts ? | R7 m8 | b
#a
> sur le frigo ou dans le salon
> ya une différence
- Dans le salon | R7 m3 | c
#b
> il restait de la place
#c
> ok
> je vais faire ton pied
`);

/* ---------- selon les caractères, et ce qui vient de leur arriver ---------- */
CV('nbio','ami frat enfant',[18,85,16],`
> J'avais besoin de le dire à quelqu'un
> {B}
- Raconte-moi tout | R8 @k6 | a
- J'ai toujours su que ça arriverait | R5 m2 | b
- Ok | R-5 | c
#a
> [écrit...]
> Voilà. Tu es la première personne à savoir.
= tu as été la première personne à savoir | 2
#b
> N'importe quoi
> Mais merci
#c
> « Ok »
> D'accord.
`,p=>p.bio?.at(-1)?.[0]===S.age&&phB9(p));
CV('plaint','ami frat couple mere pere enfant',[14,85,12],`
> J'y repense, parfois
> Tes {P} ans. Tu sais très bien de quoi je parle.
- Tu as raison. Pardon | R14 @k14 !pardon &hon1 | a
- C'était il y a longtemps | R-6 @k-5 | b
- On peut en parler en vrai ? | R8 @k7 | c
#a
> Merci
> J'attendais pas de le lire un jour sur un écran
#b
> Pas pour moi
#c
> Oui
> Quand tu veux. Mais veux vite.
`,p=>plaie(p)&&S.age-plaie(p).a>0);
CV('tpeur','ami frat',[16,80,15],`
> Je dois parler devant 60 personnes demain
> Dis-moi un truc
- Imagine-les en chaussettes | R5 m3 | a
- Tu parles peu, mais quand tu parles on écoute | R11 @k8 | b
- Tu veux que je vienne ? | R13 @k8 | c
#a
> Ils sont tous en chaussettes
> Maintenant je ris [tout seul|toute seule] dans le noir
#b
> Je relis ta phrase
> Je l'ai recopiée sur ma main
= ta phrase était écrite sur sa main | 3
#c
> Au fond ?
> Sans me faire signe ?
- Au fond, sans signe | R6 | d
#d
> C'est passé
> J'ai parlé à ton siège. Uniquement à ton siège.
= tu étais au fond de la salle, sans faire signe | 3
`,p=>ipers(p)===1);
CV('tclef','ami frat couple',[16,80,14],`
> Tu n'aurais pas vu mes clés ?
> On ne s'est pas vus depuis trois semaines mais je demande à tout le monde
- Dans le frigo | R7 m5 | a
- Dans ta main | R6 m6 | b
- Je te fais un double. Comme ça c'est réglé | R10 e-12 @k9 | c
#a
> COMMENT
> COMMENT TU SAIS
#b
> ...
> Merci, bonne journée
#c
> Tu vas garder mes clés ?
> Tu es officiellement la personne la plus importante de ma vie
= tu gardes un double de ses clés | 3
`,p=>ipers(p)===2);
CV('tavent','ami frat couple',[18,70,17],`
> Je suis à la gare
> Il reste une place dans le train de 18 h 12
> Je ne sais pas où il va
- J'arrive | R15 m10 e-120 s-2 &lib2 | a
- Un jour. Pas aujourd'hui | R-1 | b
- Envoie une photo de là-bas | R4 m3 | c
#a
> COURS
= vous avez pris un train sans regarder où il allait | 3
#b
> Je garde la place pour ce jour-là
#c
> [photo : un panneau, une vache, un coucher de soleil]
> C'est nulle part. C'est magnifique.
`,p=>ipers(p)===4);
CV('tcomp','ami frat',[14,70,13],`
> 10 482 pas aujourd'hui
> Et toi ?
- 10 483 | R6 m6 &hon-1 | a
- Je suis sur mon canapé depuis midi | R4 m5 | b
- On court ensemble dimanche ? | R9 s4 | c
#a
> MENSONGE
> Je remets mes chaussures
#b
> Donc j'ai gagné
> Je voulais l'entendre
#c
> 8 h. Parc. Ne sois pas en retard.
> Je suis déjà en avance
= vous avez couru un dimanche, à 8 h | 2
`,p=>ipers(p)===8);
CV('treve','ami frat couple',[16,80,14],`
> Le ciel est bizarre ce soir
> Regarde
- Je regarde | R9 m5 | a
- Je suis au sous-sol | R3 m4 | b
#a
> On voit la même chose, du coup
> Ça me rassure
= vous avez regardé le même ciel, chacun chez soi | 2
#b
> Alors je te le décris
> C'est rose. Avec une virgule.
`,p=>ipers(p)===9);

/* ---------- les groupes : A, B et C sont des proches du groupe ---------- */
CV('gnoel','g:fam',[14,80],`
A> Cette année, on fait SIMPLE
B> Combien de plats
A> Sept
B> C'est ça, simple ?
- Je fais le dessert | @g4 e-25 %cui2 | a
- On commande ? | @g-1 m4 | b
- {A} a raison. {B}, tu viens ou tu comptes ? | A6 B-5 @p-6 | c
#a
A> Merci. Enfin quelqu'un.
B> Je fais le pain. Je l'achète, mais je le fais.
#b
A> Je quitte ce groupe
B> A quitté le groupe
A> Non. J'ai appuyé à côté.
#c
B> Je viens. Et je compterai.
`);
CV('gdisp','g:fam',[18,80],`
A> Je dis juste qu'on ne m'a pas prévenu
B> C'était écrit ici. Lundi.
A> Je ne lis pas ici le lundi
B> Tu ne lis jamais ce que J'ÉCRIS
- Stop. Je vous appelle tous les deux | @p16 @g3 s-2 | a
- {A} n'a pas tort | A7 B-8 @p-9 | b
- {B} l'avait écrit, j'ai vu | B7 A-8 @p-9 | c
- [Couper les notifications] | m3 @p-12 @g-2 | d
#a
A> Bon
B> Bon
A> [Désolé|Désolée] pour lundi
= tu as réconcilié tout le monde, un soir, au téléphone | 3
#b
B> Évidemment.
#c
A> Évidemment.
#d
A> [71 messages]
B> [photo du message de lundi, entouré en rouge]
`);
CV('gphoto','g:fam',[12,90],`
A> [photo : toute la famille, en {Y}, les yeux fermés]
B> On est tous affreux
A> C'est la seule où on est tous là
- Tu me l'envoies en grand ? | @g6 m5 | a
- Je suis derrière le chapeau de {B} | @g4 m6 | b
#a
A> Je la fais encadrer
B> Je la fais retoucher
A> Non.
#b
B> C'était un très beau chapeau
A> Il avait un oiseau
`);
CV('gsecret','g:fam',[16,80],`
A> Groupe sans {B}, pour son anniversaire
A> Idées ?
B> Je suis dans le groupe
- C'est un test. Bravo {B} | @g6 m7 | a
- {A}, c'était TA mission | A-4 B5 m6 | b
#a
A> Voilà. Un test.
B> Je fais semblant de rien. Je veux un gâteau au citron.
#b
A> J'ai créé un deuxième groupe
B> Je suis aussi dans le deuxième
`,(g,A,B)=>!!B);
CV('gvac','g:fam',[18,70],`
A> Et si on partait tous ensemble ?
B> Où
A> La mer
B> J'aime pas le sable
- Une maison avec une terrasse. Sans sable | @g9 e-320 @p5 | a
- Chacun ses vacances, on se retrouve à Noël | @g-4 | b
- Je réserve, vous suivez | @g6 e-480 &amb1 @p3 | c
#a
B> Ça, je peux
A> J'apporte la pétanque
= vous êtes tous partis ensemble, sans sable | 3
#b
A> C'était juste une idée
A> Une bonne idée, d'ailleurs
#c
B> Il y a le wifi ?
A> {B}.
= tu as réservé la maison pour tout le monde | 3
`);
CV('gweek','g:pot',[15,40],`
A> Ce soir ?
B> Ce soir quoi
A> Ce soir CE SOIR
- Chez moi. 20 h | @g8 m6 e-25 s-2 | a
- Je passe une heure, pas plus | @g5 m5 s-3 | b
- Sans moi, je dors debout | @g-2 s4 | c
#a
B> J'apporte rien
A> Comme d'hab
B> J'apporte mon sourire
#b
A> Il est 4 h
A> Tu es encore là
#c
B> On fait une minute de silence
A> [vocal de 60 secondes sans rien dedans]
`);
CV('gorg','g:pot',[18,65],`
A> On devait se voir en mars
B> On est en novembre
A> Je propose un sondage
- Samedi, 19 h, chez Lulu. Fin du sondage | @g10 m6 e-35 &amb1 | a
- Je vote | @g1 | b
#a
B> Autoritaire. Merci.
A> J'y serai avant même de partir
= tu as réussi à réunir tout le monde un samedi | 3
#b
A> Résultat du sondage : égalité
B> Entre quoi et quoi ?
A> Entre tous les jours
`);
CV('gfroid','g:pot',[18,70],`
A> Je ne viens pas si {B} vient
A> Oups
A> Mauvais groupe
- Dis-lui en face. Ou ici, maintenant | @p8 A-3 @k0 &cou1 | a
- On fait comme si on n'avait rien vu | @p-4 m2 | b
- {B}, tu peux répondre, tu sais | @p4 B4 | c
#a
B> Je t'écoute
A> Tu m'as jamais rendu mon vélo
B> C'ÉTAIT TON VÉLO ?
= tu as réglé l'affaire du vélo | 2
#b
B> Vu.
#c
B> J'ai écrit six messages. J'ai tout effacé.
B> On se voit mardi ?
A> ... Ok
`,(g,A,B)=>!!B);
CV('gvieux','g:pot',[45,95],`
A> J'ai mal au dos
B> Lequel
A> Comment ça lequel
- Moi c'est le genou. Le bon | @g7 m8 | a
- On dirait nos grands-parents | @g5 m6 | b
#a
B> J'ai acheté une chaise avec un moteur
A> ENVOIE LE LIEN
#b
A> Mes grands-parents dansaient encore, à notre âge
B> Samedi. On danse. Doucement.
`);
CV('gmort','g:pot g:fam',[30,95],`
A> J'ai encore le numéro de {Z} dans mon téléphone
B> Moi aussi
A> J'arrive pas à l'effacer
- On le garde. Tous | @g9 m-2 @p6 | a
- Racontez-moi un truc drôle sur {Z} | @g11 m5 @p6 | b
#a
B> D'accord
A> D'accord
#b
B> La fois du canoë
A> NON PAS LE CANOË
B> [écrit...]
= vous avez ri de {Z} et du canoë, tous ensemble | 3
`,()=>S.P.some(p=>!p.v&&p.k==='ami'||!p.v&&['frat','mere','pere'].includes(p.k)));

/* ---------- les numéros inconnus ---------- */
CV('xcolis','x:+33 7 56 12 ·· 04',[14,90],`
> Votre colis est bloqué. Réglez 1,99 € ici : colis-poste-suivi.help
- Je n'attends rien. Je bloque | c2 | a
- Payer 1,99 € | !arnaque | b
- Répondre avec une recette de quiche | m7 %cui1 | c
#a
> [Numéro bloqué]
#b
> Merci. Votre colis est en route.
#c
> Combien d'œufs
- Trois | m6 | d
#d
> Je travaille dans un bureau sans fenêtre. Merci pour la quiche.
`);
CV('xbanq','x:Votre Banque',[20,90],`
> Votre conseiller : un paiement de 890 € attend. Donnez votre code pour l'annuler.
- Une banque ne demande jamais un code. Au revoir | c4 | a
- Donner le code | !arnaque2 | b
- J'appelle ma vraie banque | c3 m2 | c
#a
> [Ce contact n'existe plus]
#b
> Merci de votre confiance. Vraiment.
#c
> Attendez
> Ne faites pas ça
`);
CV('xfaux','x:+33 6 41 88 ·· 17',[16,80],`
> C'est bon, je suis en bas. Tu ouvres ?
- Vous êtes en bas de chez qui ? | m4 | a
- J'arrive | m3 | b
#a
> De chez Michel
> ... Vous n'êtes pas Michel
- Non. Mais bonne soirée à Michel | m5 | c
- Michel va bien ? | m4 | d
#b
> Je ne te vois pas
> Attends. C'est qui ?
#c
> Il dit merci
> Il dit aussi que vous avez l'air sympa
#d
> Il a du retard. Il a toujours du retard. Vous avez quelqu'un comme ça, vous ?
- Toute ma famille | m6 !michel | c
`);
CV('xfaux2','x:+33 6 41 88 ·· 17',[17,82],`
> C'est encore moi. L'ami de Michel.
> J'ai deux places de concert. Michel a du retard.
- J'arrive pour de vrai | m9 !nami | a
- Donnez-les à quelqu'un de bien | m4 &gen1 | b
#a
> Troisième rang
> Je suis la personne qui regarde sa montre
#b
> C'est ce que je faisais
> Tant pis. Bonne route, numéro inconnu.
`,()=>S.tl.mich&&S.age-S.tl.mich<6&&S.age>S.tl.mich);
CV('xecole','x:École de {E}',[26,60],`
> Bonjour. {E} a mordu la pâte à modeler. Et un camarade. Dans cet ordre.
- J'arrive | E5 | a
- Le camarade va bien ? | E3 &gen1 | b
- C'était quelle couleur ? | m6 | c
#a
> Prenez votre temps. Tout le monde goûte, maintenant.
#b
> Il a mordu aussi. Ils sont amis.
#c
> Verte.
`,()=>viv('enfant').some(p=>p.a>2&&p.a<8));
CV('xprop','x:Agence du Centre',[20,60],`
> Bonjour, le loyer augmente de 6 %. Cordialement.
- C'est plus que la loi. Je demande le calcul | c3 &cou1 | a
- D'accord | m-3 e-420 | b
#a
> Après vérification : 1,8 %. Cordialement.
- Cordialement | m6 | c
#b
> Merci de votre compréhension.
#c
> Cordialement.
`,()=>!!S.loc&&!chez());
CV('xfan','x:La maman de Camille',[16,80],`
> Bonjour. Ma fille regarde vos vidéos avec moi, le dimanche.
> Elle prépare un exposé. Elle demande comment on fait pour ne pas avoir peur de la caméra.
- On a peur. On le fait quand même | m7 &hon1 r1 | a
- Filmez-la, vous. C'est la meilleure équipe | m7 r1 | b
#a
> Elle a recopié votre phrase en titre
> Merci
#b
> Elle me demande déjà un salaire
`,()=>(S.sk.fol||0)>9000);

/* ---------- ce qu'on répond quand c'est toi qui écris : [nouvelles, blague, tendre] pour chaque caractère ---------- */
const RP9=[
[["Je vais bien. Mon patron, moins. Je lui ai caché sa chaise.","Ça va ! J'ai appris un tour de magie. La carte a disparu pour de vrai."],["JE RIS [TOUT SEUL|TOUTE SEULE] DANS LE BUS","Je te la vole. Je dirai qu'elle est de moi."],["Arrête, je vais pleurer, et j'ai une tête horrible quand je pleure.","Moi aussi. Mais ne le répète pas."]],
[["Oui. Ça va. Et toi ?","Plutôt bien. J'ai parlé à deux personnes cette semaine."],["Ha.","(Je souris. Tu ne peux pas le voir, mais je souris.)"],["[écrit...] Moi aussi.","Je ne sais pas quoi répondre. Mais c'est bien."]],
[["Ça va ! On est quel jour ?","Super. Je t'écris depuis mon ordinateur, j'ai perdu mon téléphone. Ah non."],["Haha ! ... Attends, c'était quoi le début ?","J'ai ri, puis j'ai oublié pourquoi, puis j'ai re-ri."],["Oh. J'allais t'écrire exactement ça. Je crois.","Je le note sur ma main pour ne pas l'oublier."]],
[["Ça va. Et si ça n'allait pas, je te le dirais.","Tout roule. Toi, dis-moi la vérité."],["Elle est nulle. Je suis [fier|fière] de toi quand même.","Pas mal. Je la garde pour un mauvais jour."],["Je suis là. Tu le sais. Mais je te le redis.","Pareil. Point final. Un bon point final."]],
[["Je suis sur un toit ! Ne demande pas.","Ça va ! Je t'appelle quand je retrouve du réseau."],["Haha ! J'ai failli lâcher la corde.","Je la raconterai au refuge, ce soir."],["Viens me le dire ici. Il y a une vue.","Je te rapporte un caillou. Un beau."]],
[["Mieux, maintenant que tu m'écris.","Ça va doucement. Merci de penser à moi."],["Tu me fais du bien, tu sais.","Je ris, et je garde le message."],["Je garde celui-là. Il va avec les autres.","Moi aussi. Depuis longtemps. Et pour longtemps."]],
[["Non. Mais ça va passer.","Bof. J'ai dit ce que je pensais. À tout le monde."],["Pas drôle. ... Si. Un peu. Énerve-moi encore.","4 sur 10. La fin est bien."],["Tu as bu ? Non ? Alors moi aussi.","Bon. C'est dit. Moi aussi. Passons."]],
[["Tranquille. Il pleut. C'est bien.","Ça va. J'ai regardé cuire une soupe."],["Tu as mis du temps à la trouver. Ça valait la peine.","Haha. Lentement, mais sincèrement."],["Je le savais. Mais ça fait du bien de le lire.","Merci. Je laisse ce message là, au calme."]],
[["Très bien. Mieux que toi, sûrement.","En forme. 42 pompes ce matin. Et toi ?"],["J'en ai une meilleure. Attends.","Un point pour toi. On est à 14 partout."],["Moi plus.","D'accord, tu as gagné. Cette fois."]],
[["J'ai vu un nuage en forme de toi.","Ça va. Je pense à des choses. Il y en a beaucoup."],["J'ai ri. Puis j'ai imaginé la suite. Elle est triste.","C'est joli, une blague, quand on y pense."],["C'est la plus belle phrase de la semaine. Et il y a eu des belles phrases.","Je vais le chuchoter à la fenêtre."]]];
/* quand le lien est froid, ou qu'il y a une blessure */
const RF9=["Ça va.","Ah. Tiens. Salut.","Je suis un peu [occupé|occupée], là.","Vu.","Nouveau téléphone. C'est qui ?"];
const MI9={nouv:["Salut. Comment tu vas, pour de vrai ?","Je pensais à toi. Ça va ?","Des nouvelles ?"],blag:["Un escargot entre dans un bar. Il ressort le lendemain.","Que fait une fraise sur un cheval ? Tagada, tagada.","C'est l'histoire d'un pingouin qui respire par les fesses. Un jour il s'assoit."],aime:["Je ne te le dis pas assez. Je tiens à toi.","Heureusement que tu existes. Voilà, c'est tout.","Merci d'être là."],pard:["J'ai eu tort. Je te demande pardon.","Je repense à ce qui s'est passé. Je m'excuse. Vraiment."]};

/* ---------- rencontres : une accroche, et ce qu'on répond selon le ton ---------- */
const QR9=[
["Tu es plutôt croissant ou tartine ?",[["B","Je suis plutôt les miettes."],["F","Croissant. Je ne négocie pas."],["E","Toi d'abord. C'est une question importante."],["T","Ce que tu prendras, avec toi en face."]]],
["Dis-moi un truc que tu n'as jamais écrit ici.",[["F","J'ai ouvert ce compte hier et j'ai failli partir."],["T","J'espère encore, et ça me fait un peu peur."],["B","Mon vrai prénom est Jean-Raclette."],["E","Et toi, tu caches quoi ?"]]],
["Ma photo avec le chien : c'est le chien de ma sœur.",[["B","Dommage. Je venais pour lui."],["E","Il s'appelle comment ?"],["F","Merci de le dire. La mienne date de trois ans."],["T","Tu le regardes comme s'il était à toi."]]],
["Dimanche idéal ?",[["E","Raconte le tien, je te vole une idée."],["T","Un marché, une sieste, quelqu'un."],["B","Dormir. Puis m'entraîner à dormir."],["F","Du silence le matin, quelqu'un l'après-midi."]]],
["Tu crois aux deuxièmes chances ?",[["T","Oui. J'en suis une."],["F","Ça dépend de la première."],["B","Oui, surtout pour les lessives."],["E","Tu demandes pour qui ?"]]],
["Je danse très mal. Ça pose problème ?",[["B","J'ai une décharge à te faire signer."],["T","Non. On sera deux."],["F","Oui. Mais je pose problème aussi."],["E","Mal comment ? Décris."]]],
["Tu réponds vite. Tu attends depuis longtemps ?",[["F","Quatre minutes. Et onze ans."],["B","Mon téléphone était sous le chat."],["T","J'attendais quelqu'un comme toi, sans le savoir."],["E","Et toi, tu tapes depuis combien de temps ?"]]],
["Le pire cadeau qu'on t'a fait ?",[["B","Un balai. À la Saint-Valentin."],["E","Attends, raconte le tien d'abord."],["F","Des excuses pas sincères."],["T","Un parfum qui sentait quelqu'un d'autre."]]]];
const BR9=["Ne sait pas résumer. Essaie depuis 2019.","Cherche quelqu'un pour finir les pizzas.","Parle aux serveurs comme à des amis.","Trois plantes vivantes. Record personnel.","Lit les notices. Toutes.","Pleure aux mariages, même à la télé.","Fait le meilleur café du quartier. Selon sa mère.","A un avis sur les ronds-points.","Se lève tôt. Ne force personne.","Sait réparer une chasse d'eau. C'est déjà beaucoup.","Ne supporte pas les groupes de plus de six.","A traversé un lac à la nage, une fois, par erreur."];

/* ---------- le fil : ce que les autres publient ---------- */
const PO9=[
['Nouvelle coupe. Ne dites rien.','✂️'],['Mon four a explosé. Le gâteau va bien.','🎂'],['Quelqu\'un a perdu un gant gauche ? J\'ai le droit.','🧤'],['Trois heures de train. Mon voisin mange une raclette.','🚆'],['Premier jour de sport. Dernier jour de sport.','🏋️'],['Qui a fini la série ? NE RÉPONDEZ PAS.','📺'],['Ce matin, un pigeon m\'a regardé comme s\'il savait.','🐦'],['Le soleil revient. Moi aussi.','🌞'],['J\'ai rangé la cave. J\'ai trouvé une autre cave.','📦'],['Je vends mon vélo. Il sait où j\'habite.','🚲'],['Concert hier. Je n\'entends plus rien. C\'était parfait.','🎤'],['J\'ai dit non, aujourd\'hui. Une fois. Ça compte.','💪']];
/* les stories : texte, lieu, pose, humeur, [âges] */
const ST9=[
['Rien de prévu. Enfin.','maison','hanche','bien'],['J\'ai dit « je passe cinq minutes ». C\'était il y a quatre heures.','cafe','raconte','gai'],['Trouvé ce banc. Je le garde.','parc','poches','bien'],['Arrivé en haut. Je ne redescends plus.','montagne','joie','gai'],['Premier bain de mer. Dernier aussi. Glaciale.','plage','ravi','hein'],['Le voisin apprend le tuba. Depuis mardi.','loft','songe','bof'],['« Mets-toi là, c\'est beau », qu\'on m\'a dit.','port','hanche','bien'],['Trois heures de réunion pour fixer la date d\'une réunion.','bureau','poches','bof',[22,66]],['Quelqu\'un chante faux. C\'est moi. C\'est super.','concert','danse','gai',[15,70]],['Deux degrés. Une glace. Aucun regret.','ville','fier','gai'],['J\'ai planté trois tomates. Ça y est, j\'ai une ferme.','jardin','fier','gai',[20,120]],['Huit mille pas. Dont sept mille pour retrouver la voiture.','centre','poches','bof',[18,120]],['Au musée, j\'ai surtout aimé le banc.','musee','songe','bien'],['Il neige. Je répète : il neige.','neige','joie','gai'],['Douze minutes sans regarder ce téléphone. Record battu.','foret','debout','bien'],['La recette disait « facile ». La recette mentait.','maison','raconte','bof',[16,120]],['Qui veut marcher sans but ?','passerelle','salut','gai'],['On danse dans la cuisine. Seul public : le frigo.','loft','danse','gai'],['Je ne m\'en lasse pas.','aube','songe','bien'],['Contrôle de maths. N\'en parlons jamais.','ecole','triste','triste',[12,18]],['Frites à la cantine. Journée sauvée.','ecole','joie','gai',[12,18]],['Amphi de 8 h. Nous étions quatre.','campus','songe','bof',[18,25]],['Sieste. Que personne ne bouge. PERSONNE.','maison','ravi','hein',[24,42]],['On m\'a appris à faire ça. Bonjour ?','maison','salut','bien',[66,120]],['Où est-ce qu\'on appuie pour arrêter ?','jardin','songe','hein',[66,120]],['Il reste du gâteau. Venez. Ou pas.','jardin','fier','gai',[64,120]]];
const PB9=['Trois ans sans fumer. Mes poumons me disent merci, mes stylos ont peur.','Certains jours, on a surtout besoin d\'un banc.','Je ne comprends plus rien à rien, et finalement, c\'est reposant.'];
const CMT9=[['Trop beau','gentil',2],['J\'adore','gentil',2],['Je confirme, j\'étais là','drole',2],['On dirait ton père','drole',1],['Ça va, toi ?','vrai',4],['C\'est de quelle année, cette photo ?','pique',-4]];
/* ce que toi tu publies : ton, effet sur ceux qui suivent, effet sur les proches, risque */
const TO9=[['Sincère','Tu racontes sans filtre',.9,3,.03],['Drôle','Tu te moques de toi',1.25,2,.08],['Un peu frimeur','Tout va très, très bien',1.5,-4,.16]];
