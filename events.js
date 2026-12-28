/* Contenu du jeu : événements, activités, métiers, brèves.
   Événement : [id, âge min, âge max, lieu, texte, choix, options]
   Choix : [libellé, effets, résultat] ou [libellé, chance, effets+, résultat+, effets-, résultat-]
   Effets : m moral, s santé, c cerveau, r charisme, e euros, +souvenir, -souvenir, %mus5 talent, A/P/E/M/D/F suivi d'un nombre = lien avec ami, amour, enfant, mère, père, frère ou sœur, x:nom = action spéciale
   Noms : {A} ami, {B} premier amour, {P} partenaire, {E} enfant, {M} mère, {D} père, {F} frère ou sœur
   Options : j statut requis, f souvenir requis, n souvenir interdit, k rappel affiché, ek [âges de l'enfant], solo 1 = célibataire */
const EV0=[
['mot',1,1,'chambre',"Toute la famille se penche sur toi. C'est le moment du premier mot.",[
 ["« Maman »","M12 D-3 m4","{M} pleure, filme et envoie la vidéo à 64 personnes."],
 ["« Papa »","D12 M-3 m4","{D} fait un tour d'honneur dans le salon."],
 ["« Non »","m6 r4","Le ton est donné pour les dix-huit prochaines années."]]],
['pas',1,2,'chambre',"Tu tiens debout depuis quatre secondes. Record battu. Il faut avancer.",[
 ["Vers {M}","M8 s4","Trois pas et un câlin. Le trajet parfait."],
 ["Vers la prise électrique","s-3 c3","{D} n'a jamais couru aussi vite."],
 ["Se rasseoir","m3","La sagesse n'attend pas le nombre des années."]]],
['brocoli',2,4,'salon',"Dans ton assiette, un brocoli. Il te regarde.",[
 ["Le manger","s6 m-2","Applaudissements. Tu soupçonnes un piège."],
 ["Le lancer",.5,"m7","Magnifique trajectoire. Il est encore collé au plafond.","m-3 D-3","En plein sur {D}. Il avait une chemise blanche."],
 ["Le cacher dans ta couche","c5 m3","Un génie est né. L'odeur aussi."]]],
['doudou',2,5,'rue',"Drame au supermarché : Doudou a disparu.",[
 ["Hurler","m-2 r3","On t'entend au rayon poissonnerie. Une armée se mobilise. Doudou était dans les surgelés."],
 ["Mener l'enquête","c6 m3","Tu remontes la piste jusqu'aux yaourts. Affaire classée."],
 ["En adopter un autre","m-5","Il a la même tête, mais pas la même odeur. Tu le sais. Il le sait."]]],
['mater',3,3,'ecole',"Premier jour de maternelle. {M} a les yeux rouges. Toi, tu as repéré le toboggan.",[
 ["Courir vers le toboggan","m7 r4","Tu ne te retournes même pas. {M} pleure deux fois plus."],
 ["T'accrocher à sa jambe","M8 m-2","Il faut trois adultes pour te décoller."],
 ["Mordre quelqu'un","r-4 s2","La réunion parents-profs arrive plus tôt que prévu."]]],
['spectacle',4,6,'ecole',"Spectacle de fin d'année. La maîtresse distribue les rôles.",[
 ["Le lion","r","r7 m7","Ton rugissement réveille un grand-père au fond.","m-4 r2","Tu rugis, puis tu dis bonjour à {M}, puis tu pleures."],
 ["L'arbre","c4 m3","Immobile onze minutes. Une performance habitée."],
 ["Rester dans les coulisses","m-1 c3","Tu gères les chaussettes. Un métier de l'ombre."]]],
['monstre',4,7,'chambre',"Il y a un monstre sous ton lit. Tu l'entends respirer.",[
 ["Regarder","c4 m5 r2","C'était le chat des voisins. Vous êtes en bons termes."],
 ["Appeler {D}","D8 m3","Il négocie dix minutes avec le monstre. Accord trouvé."],
 ["Lui laisser un biscuit","m6","Le lendemain, plus de biscuit. {D} a des miettes sur le pull."]]],
['dent',5,8,'chambre',"Ta première dent bouge. La petite souris paie 2 €, mais ton cousin dit qu'elle négocie.",[
 ["Laisser la dent","e2 m6","2 €. Ton premier salaire."],
 ["Laisser un mot : « 5 € ou rien »","c","e5 m7 c3","5 €, et une réponse signée « La Direction ».","m-2 e1","1 € et un mot : « Marché difficile. »"]]],
['arbre',5,8,'jardin',"Ton grand-père creuse un trou. « On plante un cerisier. Il sera grand quand tu seras vieux. »",[
 ["L'aider","m8 c3 +arbre","Tu l'arroses tellement que vous devez replanter plus loin."],
 ["Retourner jouer","m3","Il le plante sans toi. Il siffle."]]],
['cp',6,6,'ecole',"CP. Ton voisin de table s'appelle {A}. Il mange sa colle.",[
 ["En goûter aussi","x:ami A15 s-2 m6","C'est mentholé. Vous êtes amis pour la vie."],
 ["Lui prêter ton goûter","x:ami A22 r4","Il te regarde comme si tu avais sauvé un village."],
 ["Écouter la maîtresse","x:ami A4 c6","Tu sais lire avant Noël. Lui, il connaît toutes les marques de colle."]]],
['velo',6,9,'parc',"{D} lâche la selle sans prévenir. Tu fais du vélo.",[
 ["Pédaler plus vite",.65,"m9 s4 D5 %spo5","Tu fais le tour du parc. Et un deuxième pour la gloire.","s-6 m2 D4 %spo3","Un buisson t'accueille. {D} dit : « Belle ligne. »"],
 ["Freiner des deux pieds","s-1 m-2","Tes chaussures ne passeront pas l'hiver."]]],
['hamster',6,10,'chambre',"Ce week-end, tu gardes Pépito, le hamster de la classe.",[
 ["Lui construire un palais","c5 m7","Trois étages, une salle de sport. Il refuse de repartir."],
 ["Le laisser prendre l'air",.4,"m8","Il revient tout seul pour le dîner. Respect.","m-8 r-3 +hamster","Pépito a choisi la liberté. {M} achète un hamster « presque pareil »."]]],
['noel',7,9,'salon',"À l'école, un grand jure que le père Noël n'existe pas. Il a des preuves.",[
 ["Mener l'enquête","c7 m-3","Même écriture que {M}. Même papier que dans le placard. Tu ne dis rien."],
 ["Refuser d'y croire","m6","Ce soir-là, tu lui laisses deux parts de bûche. Par sécurité."],
 ["Le dire à toute la classe","r-6 c2","Vingt-trois enfants en larmes. La directrice aussi, un peu."]]],
['vase',6,10,'salon',"Le vase de mamie est en onze morceaux. Le ballon est encore chaud.",[
 ["Avouer","M7 m-3 c2","{M} te serre fort. Le vase était moche, mais c'est un secret."],
 ["Recoller et te taire","c3 m-4 +vase","De loin, ça passe. Tu passes les repas de famille à prier."],
 ["Accuser le courant d'air","m3 r2 +vase","En juillet, fenêtres fermées. Personne ne relève."]]],
['cartes',7,11,'ecole',"À la récré, on te propose ta carte la plus rare contre « trois brillantes ».",[
 ["Échanger",.45,"m7 r4","Trois vraies brillantes. Tu entres dans la légende du préau.","m-6 c4","Du papier alu. Tu viens de découvrir le commerce."],
 ["Garder ta carte","c4 +carte","Tu la ranges dans une boîte. La boîte dans un carton. Le carton au grenier."]]],
['cabane',8,11,'parc',"{A} a trouvé un coin parfait pour une cabane. Il y a déjà une planche.",[
 ["Construire tout l'été","A14 m10 s3 +cabane","Un toit, une règle : pas d'adultes. Vous jurez d'y revenir à soixante ans."],
 ["Faire les plans d'abord","A6 c6 +cabane","Des plans superbes. Il manque juste la cabane. Vous dormez quand même sous la planche."]]],
['club',7,10,'ecole',"Forum des associations. {M} dit : « Une seule activité, et tu finis l'année. »",[
 ["Le foot","s6 r3 %spo14","Tu cours tous dans le même sens. Le mauvais."],
 ["Le piano","c5 %mus14","« Au clair de la lune », 400 fois. Les voisins déménagent."],
 ["Le judo","s5 m3 %spo10","Tu apprends d'abord à tomber. Ça servira."],
 ["Le théâtre","r9 %ecr6","Tu pleures sur commande. {M} regrette déjà."]]],
['colo',8,12,'plage',"La colo. Deux semaines, une valise étiquetée, aucun parent.",[
 ["Tout tenter","m9 r7 s2","Tu reviens avec un accent, une cicatrice et onze meilleurs amis."],
 ["Écrire à la maison tous les jours","M10 D6 %ecr6","Quatorze lettres. {M} les garde dans la table de nuit."],
 ["Faire le mur",.5,"m10 r6","Vous voyez la mer la nuit. Personne n'a jamais su.","m-4 r5","Vous êtes tombés sur le directeur, en pyjama à dinosaures."]]],
['lettre',10,10,'ecole',"La maîtresse vous fait écrire une lettre à votre « vous » de 40 ans.",[
 ["« J'espère que tu rigoles encore »","m5 %ecr5 +lettre","Tu colles l'enveloppe avec beaucoup trop de salive."],
 ["« Tu as intérêt à avoir un lama »","m7 +lettre","Tu joins un dessin du lama. Pour qu'il n'y ait pas d'erreur."]]],
['delegue',9,13,'ecole',"Élection des délégués. {A} t'a inscrit sur la liste sans te prévenir.",[
 ["Promettre des frites tous les jours","r","r9 m7","Score soviétique. La cantine sert des haricots, mais l'espoir est là.","r2 m-4","Battu par quelqu'un qui promettait aussi du ketchup."],
 ["Voter pour {A}","A9 r2","Il gagne avec deux voix : la tienne et la sienne."]]],
['piscine',7,12,'ecole',"Piscine avec la classe. Tu as oublié ton maillot.",[
 ["Prendre celui des objets trouvés","m-4 s4 r2","Il est jaune. Il est grand. Il a vécu."],
 ["Dire que tu as une verrue","c2 m3","Tu passes l'heure dans les gradins avec quatorze autres verrues."]]],
['sixieme',11,11,'lycee',"Sixième. Ton cartable pèse neuf kilos et toi trente-deux.",[
 ["Suivre {A} partout","A8 m4","Vous vous perdez ensemble. C'est déjà mieux."],
 ["Demander ton chemin aux troisièmes",.4,"r8 m5","Ils t'adoptent. Tu as des gardes du corps.","m-5 c2","Ils t'envoient à la piscine sur le toit. Il n'y a pas de piscine."],
 ["Apprendre le plan par cœur","c7","Tu deviens le GPS du collège."]]],
['harcel',11,14,'lycee',"Dans le couloir, trois élèves s'acharnent sur Théo. Tout le monde regarde ses chaussures.",[
 ["T'interposer","r9 m5 s-2 +theo","Ta voix tremble, mais tu ne bouges pas. Ils partent. Théo te dit merci avec les yeux."],
 ["Aller chercher un adulte","c4 r3 m4 +theo","La CPE arrive en courant. Ça s'arrête, pour de bon."],
 ["Regarder tes chaussures aussi","m-9","Elles sont sales. Tu y penseras longtemps."]]],
['volcan',10,13,'lycee',"Exposé sur les volcans. {A} a mis « un peu plus » de vinaigre que prévu.",[
 ["Continuer comme si c'était voulu","r","r7 c4 m7","18/20. Le plafond, lui, a eu moins.","r2 m-4 c2","Le prof évacue la salle, puis l'étage."],
 ["Te cacher derrière la maquette","m2 A4","La maquette n'existe plus. Toi, on te voit très bien."]]],
['tel',11,13,'salon',"Ton premier téléphone. {M} a une liste de 24 règles.",[
 ["Signer sans lire","m7 c-3","Tu viens d'accepter de vider le lave-vaisselle jusqu'en 2060."],
 ["Négocier la règle 7","c6 r4","Une heure gagnée le samedi. Une carrière diplomatique s'ouvre."]]],
['frange',12,15,'chambre',"23 h, salle de bain, des ciseaux. Tu veux changer de tête.",[
 ["Couper",.3,"r9 m8","Incroyable. Trois personnes te copient.","r-5 m-6","Tu portes un bonnet jusqu'en mai."],
 ["Poser les ciseaux","c5","Une voix du futur te remercie."]]],
['vacances',9,14,'route',"Départ en vacances. Neuf heures de route, une seule prise, et {D} qui connaît « un raccourci ».",[
 ["Lancer un karaoké","M6 D6 m8","Même {D} chante. Faux, mais avec le cœur."],
 ["Demander « on arrive quand ? »","D-5 m2","127 fois. Un record familial encore debout."],
 ["Dormir","s5","Tu te réveilles dans une ferme. Le raccourci."]]],
['lavage',12,15,'rue',"Tu veux de l'argent. Tu as un seau, une éponge et une rue pleine de voitures.",[
 ["Laver les voitures","e90 s3 r4","90 € et le dos d'une personne de 60 ans."],
 ["Embaucher {A}","e60 A-4 c6","Tu ne touches pas une éponge. Il commence à parler de syndicat."]]],
['groupe',13,15,'soiree',"{A} a une batterie. Toi, tu as « l'oreille ». Vous montez un groupe : Les Tongs Sauvages.",[
 ["Répéter tous les mercredis","A10 %mus12 m8 +groupe","Vous avez une seule chanson. Elle dure onze minutes."],
 ["Dessiner le logo","%ecr6 A5 m5 +groupe","Le logo est bien meilleur que la musique."]]],
['brevet',14,14,'lycee',"Le brevet. {D} répète que « ça ne compte pas », mais il t'a acheté quatre stylos.",[
 ["Réviser à fond","c","c7 m7 +brevet","Mention. {D} fait semblant de ne pas pleurer.","c4 m1 +brevet","Tu l'as, de justesse. Les quatre stylos ont servi."],
 ["Y aller au talent",.6,"m8 r3 +brevet","Tu l'as ! Le talent existe.","m-6","Tu ne l'as pas. Le talent se repose."]]],
['seconde',15,15,'lycee',"Premier jour de seconde. {A} est tout seul dans la cour avec son sandwich triangle. Le groupe populaire te fait signe.",[
 ["Manger avec {A}","A14 m4","Il te donne la moitié du sandwich. Thon-crudités. Évidemment."],
 ["Rejoindre les populaires","r7 A-12","Tu ris une heure à des blagues que tu ne comprends pas."],
 ["Réviser au CDI","c7 r-2","La documentaliste connaît déjà ton prénom."]]],
/* Adulte */
['vaseback',28,45,'salon',"{M} fait du tri et sort le vase de mamie. On voit la colle. « Je l'ai toujours su, tu sais. »",[
 ["Éclater de rire","M14 m9 -vase","Elle aussi. « C'est ton père qui avait cassé le premier. »"],
 ["Nier encore","m2 M4 c1","« Quel vase ? » Elle le met à la poubelle en souriant."]],{f:'vase',k:'Le vase de mamie'}],
['carteback',25,50,'salon',"Au grenier, ta vieille carte brillante. Un collectionneur t'en propose une somme ridicule. Ridiculement haute.",[
 ["Vendre","e3800 m6","3 800 €. À la récré, on te traitait de peureux."],
 ["La garder","m9","Tu la remets dans la boîte. La boîte dans le carton."]],{f:'carte',k:"La carte que tu n'avais pas échangée"}],
['theoback',28,55,'hopital',"Aux urgences pour une cheville. Le médecin lève les yeux de ton dossier. C'est Théo, du collège.",[
 ["« On se connaît, non ? »","m14 s10 r4","« Tu ne sais pas ce que tu as changé ce jour-là. » Il s'occupe de toi lui-même."]],{f:'theo',k:'Le couloir du collège'}],
['groupeback',35,55,'soiree',"{A} t'appelle : la fête de la musique cherche un groupe. « Les Tongs Sauvages. Une dernière fois. »",[
 ["Remonter sur scène",.7,"A14 m15 %mus10","La chanson de onze minutes. Le public chante la fin.","A10 m8 s-3","Un câble lâche, {A} continue a cappella. C'était pire. C'était génial."],
 ["Ce n'est plus de ton âge","A-9 m-5","Il joue tout seul. Il t'envoie la vidéo. Il y a trois personnes et un chien."]],{f:'groupe',k:'Les Tongs Sauvages'}],
['lettreback',40,41,'salon',"Une enveloppe toute collante arrive. C'est ton écriture. Tu avais dix ans.",[
 ["La lire","m12 +lama","Tu ris, puis tu ne ris plus, puis tu ris encore. Tu réponds au dos."],
 ["Appeler ta vieille maîtresse","r6 m9","Elle a 81 ans et se souvient de tout. Surtout de ta salive."]],{f:'lettre',k:'Ta lettre à toi-même'}],
['ikea',22,45,'salon',"Une armoire suédoise, 64 vis, une notice sans un mot. {P} dit : « Pas besoin de la notice. »",[
 ["Suivre la notice","c4 P-3 m3","L'armoire tient. Le couple aussi, en silence."],
 ["Faire confiance","P7 m4 s-1","Il reste onze vis. Vous n'en reparlerez jamais."],
 ["Laisser en carton","m2 P2","Le carton fait une très bonne table."]]],
['belleme',24,50,'salon',"Dîner chez la mère de {P}. Elle a fait des tripes. « J'espère que tu aimes ça. »",[
 ["En reprendre deux fois","P9 s-3 r5","Tu en auras à chaque repas jusqu'à la fin de tes jours."],
 ["Dire la vérité",.5,"P6 r4 m4","Silence. Puis elle : « Moi non plus, je déteste ça. »","P-7 m-4","Elle range les tripes. Et ta photo."]]],
['reunion',24,60,'bureau',"Une réunion pour préparer la réunion de préparation. Tu as dit « oui » sans écouter.",[
 ["Demander l'ordre du jour","c4 r4","Personne ne l'a. La réunion se termine. On te remercie dans l'ascenseur."],
 ["Dessiner des chats","m6 %ecr3","Dix-sept chats. L'un ressemble à ton chef."],
 ["Prendre la parole au hasard","r","r7 m5 x:perf","Ta phrase devient la stratégie de l'année.","r-4 m-3","Tu viens de te porter volontaire pour le rapport."]],{j:'job'}],
['burn',28,58,'bureau',"Tu réponds à des mails à 23 h 40. Ton œil gauche clignote tout seul.",[
 ["Poser une semaine","m12 s9 e-600","Au bout de trois jours, tu entends les oiseaux. Ils étaient là depuis le début."],
 ["Tenir encore un peu","s-12 m-10 e1500 x:perf","Prime de fin d'année. Tu la dépenses en ostéo."],
 ["En parler à ta cheffe",.6,"m8 r4","Elle ferme la porte et dit : « Moi aussi. » Vous réorganisez tout.","m-5","Elle te propose un atelier « respiration en visio »."]],{j:'job'}],
['arnaque',25,75,'salon',"Un SMS : « Votre colis est bloqué. Cliquez ici. » Tu attends justement un colis.",[
 ["Cliquer","e-480 m-7","480 € envolés. Le colis arrive le lendemain."],
 ["Répondre une énorme bêtise","m7","Tu échanges trente messages avec l'escroc. Il s'appelle Bastien. Il doute."],
 ["Bloquer","c3","Rien ne se passe. C'est le but."]]],
['heritage',30,60,'mairie',"Un notaire t'écrit : une grand-tante inconnue t'a légué « tout son bien ».",[
 ["Accepter",.55,"e12500 m8","12 500 € et une collection de cuillères.","e-900 m2","Un âne. Tu paies les frais. Il s'appelle Notaire."],
 ["Refuser","c2","On ne saura jamais. Enfin si : ton cousin roule en décapotable."]]],
['marathon',25,55,'parc',"Au bureau, tout le monde court le marathon. On t'a déjà fait un t-shirt.",[
 ["T'entraîner six mois","s14 m8 %spo15","Tu passes la ligne. Tu en parleras à des inconnus."],
 ["Y aller sans entraînement","s-9 m5 r4","Au kilomètre 12, un monsieur déguisé en banane te porte."],
 ["Tenir la buvette","r6 m6","Tu sauves 400 vies avec des quartiers d'orange."]]],
['potager',30,65,'jardin',"Tu plantes des courgettes. Six pieds. On t'avait dit : un seul.",[
 ["Les offrir à tout le quartier","r9 m5","Les gens éteignent la lumière quand tu passes."],
 ["Cuisiner 40 kilos","s7 %cui14","Gâteau, gratin, confiture. {A} demande grâce."]]],
['voisine',30,70,'rue',"Ta voisine de 88 ans porte ses courses au quatrième. L'ascenseur est en panne depuis 2019.",[
 ["L'aider chaque semaine","r8 m8 s4 +voisine","Elle te paie en tartes et en potins de 1962."],
 ["Harceler le syndic","c4 r5 m4","L'ascenseur remarche. On parle de te donner une rue."],
 ["Prendre l'escalier de service","m-6","Tu l'entends s'arrêter au deuxième pour souffler."]]],
['voisineback',40,80,'mairie',"Le notaire encore. Ta voisine t'a laissé une boîte à biscuits. Elle pèse lourd.",[
 ["L'ouvrir","e6400 m12 -voisine","6 400 €, en billets repassés, et un mot : « Pour l'ascenseur. »"]],{f:'voisine',k:'Les courses du quatrième'}],
['radar',22,70,'route',"Un flash. 54 au lieu de 50. Tu chantais.",[
 ["Payer tout de suite","e-90 m-3","La photo est plutôt réussie."],
 ["Contester",.25,"m9 c3","Victoire ! C'était la voiture de derrière. Tu fais encadrer le courrier.","e-180 m-5","Majorée. Et ils t'envoient la photo en plus grand."]],{f:'permis'}],
['chanson',26,60,'soiree',"Karaoké du comité d'entreprise. On scande ton prénom.",[
 ["Une ballade déchirante","r","r9 m9 %mus5","Ta cheffe pleure. Le DRH allume un briquet.","r-2 m-3","L'alarme incendie se déclenche. Un hasard, paraît-il."],
 ["Débrancher discrètement la sono","c4 m4","On ne saura jamais qui. {A} te soupçonnera toujours."]]],
['podcast',22,45,'chambre',"{A} veut lancer un podcast avec toi. Le thème : « des trucs ».",[
 ["Enregistrer","A9 r5 %fol900 m6","Onze auditeurs, dont {M} sur trois appareils. Puis ça décolle."],
 ["Écouter seulement","A3 c1","L'épisode 1 dure quatre heures. Tu es cité six fois."]]],
['demenag',25,55,'rue',"{A} déménage samedi. Cinquième étage. Il a « presque tout emballé ».",[
 ["Venir avec un diable","A12 s-3 m4","Rien n'est emballé. Rien. Vous finissez à 2 h, avec des pizzas par terre."],
 ["Avoir mal au dos","A-8 m-2","Il te croise au foot le lendemain."]]],
['perte',30,60,'bureau',"Ta boîte « se réinvente ». En clair, ton poste disparaît.",[
 ["Négocier le départ","c","e14000 m-3 x:vire","Tu sors avec un beau chèque et une agrafeuse.","e4000 m-9 x:vire","Tu sors avec l'agrafeuse."],
 ["Proposer un nouveau poste","r","m9 x:perf","« C'est exactement ce qu'on cherchait. » Tu inventes le titre dans l'ascenseur.","m-9 e3000 x:vire","Ils aiment l'idée. Ils la donnent à quelqu'un d'autre."]],{j:'job'}],
['chasseur',28,55,'bureau',"Un chasseur de têtes t'appelle : « Profil rare. » Il s'est trompé de prénom.",[
 ["Écouter l'offre",.6,"e3500 m7 x:perf","Tu restes, mais ton chef apprend l'histoire. Prime immédiate.","m-2","C'était pour vendre des piscines. En Bretagne."],
 ["Raccrocher","m2","Il rappelle. Il a trouvé le bon prénom. Ce n'est pas le tien."]],{j:'job'}],
['quarante',40,40,'soiree',"40 ans. {A} a organisé une surprise. Tu l'as vu acheter 60 ballons hier.",[
 ["Jouer la surprise","A8 r7 m10","Tu portes la main au cœur. On te propose un rôle au théâtre municipal."],
 ["Partir seul marcher en montagne","s6 c5 m7","Un lever de soleil, un sandwich, un bilan. Plutôt bon, le bilan."]]],
['crise',42,54,'route',"Tu regardes une moto. La moto te regarde.",[
 ["L'acheter","e-7500 m13 s-2","Tu mets douze minutes à enfiler la combinaison. Tu es une légende."],
 ["Apprendre la poterie","m7 %ecr7","Tout le monde reçoit un bol. Ils ne tiennent pas l'eau."],
 ["Dormir dessus","s4 c2","La moto est partie. Tu la croises parfois. Tu hoches la tête."]]],
['cousin',28,60,'salon',"Repas de famille. Ton oncle pose sa fourchette : « On peut plus rien dire. » Puis il dit tout.",[
 ["Débattre","c5 m-5 r3","Trois heures. Personne ne change d'avis. Le fromage est bon."],
 ["Lancer « Qui veut du dessert ? »","r8 m6","On te doit la paix. {M} te glisse la plus grosse part."]]],
['photo',30,70,'parc',"Un touriste te tend son appareil. Derrière lui, le coucher de soleil parfait.",[
 ["Prendre 40 photos","m5 r4","Tu l'as fait reculer deux fois. Il t'envoie une carte postale chaque Noël."],
 ["Lui demander d'en prendre une de toi","m8","C'est ta plus belle photo. Tu l'utiliseras trente ans."]]],
['benev',30,72,'rue',"L'association du coin cherche quelqu'un « deux heures par mois ».",[
 ["Dire oui","r9 m11 s-2","Deux heures par jour. Tu n'as jamais regretté."],
 ["Donner 50 €","e-50 m4","Tu reçois un stylo. Il ne marche pas, mais il est sincère."]]],
['fete',30,65,'rue',"Fête des voisins. Tu apportes quoi ?",[
 ["Ton plat signature","r6 %cui6 m6","On te demande la recette. Tu réponds « ce qu'il faut »."],
 ["Des chips","m3","Vingt-deux personnes ont apporté des chips. C'est une belle soirée."]]],
['ados',35,60,'salon',"{E} claque la porte : « Tu comprends rien ! » Le cadre du couloir tombe.",[
 ["Attendre, puis frapper doucement","E13 m4","Vous parlez jusqu'à minuit, assis par terre."],
 ["Claquer une porte aussi","E-7 m2","Elle claque moins bien. Tu manques d'entraînement."],
 ["Glisser un mot sous la porte","E9 %ecr3","Le mot revient avec une note : 14/20."]],{ek:[13,17]}],
['ecoleE',26,60,'ecole',"La maîtresse te convoque : {E} vend des mots d'excuse. Avec ta signature.",[
 ["Gronder {E}","E-4 c3","Tu hoches la tête gravement. La signature était vraiment bien faite."],
 ["Demander le prix","E10 m8","2 €. Tu es fier. Tu ne le diras à personne."]],{ek:[8,13]}],
['nuitE',22,55,'chambre',"3 h 12. {E} ne dort pas. Donc personne ne dort.",[
 ["Bercer en chantant","E11 s-4 %mus3","Tu as chanté le jingle d'une banque. Ça a marché."],
 ["Un tour en voiture","E7 e-20 s-3","Tu connais maintenant tous les ronds-points du département."],
 ["Attendre que ça passe","E-3 s-5 m-3","Ça passe. À 6 h 58."]],{ek:[0,1]}],
['spectE',26,55,'ecole',"Spectacle de {E}. Même jour que ta réunion la plus importante de l'année.",[
 ["Aller au spectacle","E16 m9","{E} joue l'arbre. Immobile onze minutes. Tu pleures comme une fontaine."],
 ["Aller à la réunion","E-12 e1200 m-7 x:perf +rate","On te montre la vidéo. {E} te cherche dans la salle."]],{ek:[4,9]}],
['rateback',45,75,'salon',"{E} raconte son enfance à table. « Toi, t'étais au travail. » Personne ne mâche.",[
 ["Demander pardon","E18 m6 -rate","Un long silence. « C'est bon. Mais tu viens voir le mien. » {E} a aussi un arbre à jouer."],
 ["Expliquer","E-6 m-6","C'était vrai. Ça ne change rien."]],{f:'rate',k:'Le spectacle manqué',ek:[18,60]}],
['permisE',38,65,'route',"Conduite accompagnée avec {E}. Tu freines à sa place depuis le siège passager.",[
 ["Respirer","E10 m4","Tu comprends enfin ton père."],
 ["Reprendre le volant","E-6 s2","Tu as dit « à ton âge ». Tu as dit « à ton âge » !"]],{ek:[16,19]}],
['departE',40,70,'rue',"{E} quitte la maison. Le coffre est plein. Il manque ta bonne casserole.",[
 ["Aider à porter","E10 m-3 s2","Tu rentres. La maison fait un bruit bizarre : aucun."],
 ["Glisser 500 € dans un livre","E15 e-500 m5","Appel deux mois plus tard : « J'ai ouvert le livre. »"]],{ek:[18,26]}],
['couples',28,60,'salon',"{P} et toi parlez surtout de poubelles, ces temps-ci.",[
 ["Un week-end surprise","P16 e-450 m9","Un petit hôtel, du brouillard, zéro poubelle."],
 ["Un jeu de cartes et du vin","P10 m6","{P} triche. Comme au premier jour."],
 ["Sortir les poubelles","P-6","C'était le jour du verre."]]],
['malP',45,80,'hopital',"{P} passe la nuit en observation à l'hôpital. Rien de grave, « a priori ».",[
 ["Dormir sur la chaise","P18 s-4 m3","Le « a priori » était le bon. Vous partagez une compote à 6 h."],
 ["Rentrer te reposer","P-5 m-6 s2","Tu ne dors pas du tout."]]],
/* Troisième âge */
['cinquante',50,50,'jardin',"Un courrier : « Vous avez 50 ans, faites votre bilan de santé. » L'enveloppe est très joyeuse.",[
 ["Y aller","s13 m-1","Du cholestérol et des compliments. Moins de cholestérol que de fromage, surtout."],
 ["Le mettre sur la pile","s-7 m2","La pile a son propre code postal."]]],
['lunettes',45,60,'salon',"Tu lis le menu à bout de bras. Ton bras devient trop court.",[
 ["Des lunettes","r3 c3 m2 e-180","Le monde a des feuilles. Les arbres ont des feuilles !"],
 ["Un bras plus long","m4 r-2","Tu commandes au hasard. Encore des tripes."]]],
['petitE',48,85,'hopital',"{E} te met un bébé dans les bras. Il a ton nez. Pauvre petit.",[
 ["Pleurer","E12 m18 +papi","Tu promets d'être raisonnable. Tu as déjà acheté un poney en bois."],
 ["Faire une grimace","E10 m16 +papi","Premier sourire. « C'est un gaz », dit la sage-femme. Jalouse."]],{ek:[24,50]}],
['papiback',55,90,'parc',"Ton petit-enfant te demande : « C'était comment, avant les téléphones ? »",[
 ["Raconter, en exagérant","m12 r5","Tu as combattu un ours. Tu as tenu tête au directeur. L'ours était le directeur."],
 ["Lui montrer la cabane, la vraie","m14 s4","Il préfère la cabane au téléphone. Pendant onze minutes."]],{f:'papi',k:'Le bébé à ton nez'}],
['cabaneback',60,72,'parc',"{A} t'attend devant chez toi avec une planche sous le bras. « On avait dit soixante ans. »",[
 ["Y aller","A20 m22 s2","Les arbres sont plus grands. Vous aussi, un peu. La règle tient toujours : pas d'adultes."]],{f:'cabane',k:'Le serment de la cabane'}],
['arbreback',66,90,'jardin',"Le cerisier de ton grand-père est immense. Une branche craque sous les fruits.",[
 ["T'asseoir dessous","m18 s4","« Il sera grand quand tu seras vieux. » Il avait raison sur les deux points."],
 ["En planter un autre","m14 s5 E8","Tu creuses. Quelqu'un de petit t'arrose les pieds. Tu siffles."]],{f:'arbre',k:'Le cerisier'}],
['ordi',62,88,'salon',"L'ordinateur dit « mise à jour ». Tu n'as rien demandé.",[
 ["Accepter","c4 m-3","Tout a changé de place. Même l'heure."],
 ["Suivre un cours à la médiathèque","c9 r5 m5","Tu codes un site pour ton club de belote. Il est plus rapide que celui des impôts."],
 ["Débrancher","m6","Le silence. Puis un livre."]]],
['belote',62,92,'soiree',"Tournoi de belote. René gagne depuis onze ans. René triche.",[
 ["Le battre à la loyale","c","m12 r8 c4","Dix de der. René pose ses cartes. La salle se lève, lentement.","m-2 r3","René gagne. René sourit. René reviendra."],
 ["Tricher mieux que lui","m9 r-3","Vous vous regardez. Il sait. Naissance d'une grande amitié."]]],
['danse',62,90,'soiree',"Thé dansant du dimanche. Quelqu'un te tend la main.",[
 ["Danser","s8 m12 r5","Ta hanche proteste. Ton cœur vote pour."],
 ["Garder les manteaux","m3 r3","Tu sais tout sur tout le monde en une heure."]]],
['chute',68,95,'salon',"Le tapis. Ce tapis. On t'avait prévenu pour ce tapis.",[
 ["Appeler à l'aide","s-5 r3","Quatre pompiers, deux cafés. Ils reviennent le mardi, pour les biscuits."],
 ["Te relever comme si de rien","s-10 m3","Personne n'a vu. Sauf le chat. Il parlera."]]],
['memo',64,90,'chambre',"Tu retrouves une boîte de photos. Tu es sur la moitié, et tu ris sur presque toutes.",[
 ["Écrire tes mémoires","%ecr20 m12 c6","312 pages. Le chapitre sur la colle est le meilleur."],
 ["Appeler {A}","A15 m12","Trois heures au téléphone. « Tu te souviens de… » Oui. De tout."]]],
['jeunes',65,92,'rue',"Deux ados sont assis sur ton muret. Ils ont l'air de préparer quelque chose.",[
 ["Leur crier dessus","m3 r-3","C'est sorti tout seul. Tu es devenu ce voisin."],
 ["T'asseoir avec eux","m10 r8","Ils préparaient un exposé sur les volcans. Tu as des choses à dire."]]],
['mer',68,95,'plage',"Tu te lèves à cinq heures, sans raison. Tu as envie de voir la mer.",[
 ["Y aller","m16 s3","Il n'y a que toi et un chien. Vous regardez dans la même direction."],
 ["Te recoucher","s4","Tu en rêves. C'est presque pareil."]]],
['centaine',90,99,'jardin',"Un journaliste local te demande le secret de ta longévité.",[
 ["« Un carré de chocolat par jour »","m10 r7","Rupture de stock dans tout le canton."],
 ["« M'occuper de mes affaires »","m12 r5","C'est en une. Encadré. Souligné."]]],
['cent',100,100,'mairie',"Cent ans. La maire te remet une médaille, un bouquet et un discours beaucoup trop long.",[
 ["L'interrompre pour le gâteau","m20 r10","Ovation. Cent bougies. Les pompiers du mardi sont là, au cas où."]]]
];
const LIEU={cite:'rue',appart:'salon',boulot:'bureau'};
/* Métiers : id, nom, niveau requis (0 rien, 1 bac ou CAP, 2 bac+2/3, 3 bac+5, 4 médecine), filières, salaire net annuel de départ, stress, talent requis */
const JOB=[
['caisse','Caisse au supermarché',0,'',16500,4],['livreur','Livraison à vélo',0,'',14800,5],['service','Service en restaurant',0,'',17200,5],['chantier','Chantiers du bâtiment',0,'',19500,6],['ferme','Travail à la ferme',0,'',17000,4],
['boulange','Boulangerie',1,'cuisine',20500,4],['garage','Mécanique auto',1,'meca',20800,3],['vente','Vente en boutique',1,'',18600,3],['pompier','Pompiers',1,'',22500,6],['immo','Agence immobilière',1,'',21000,5],['police','Gendarmerie',1,'',23500,6],
['cuisine','Cuisine gastronomique',1,'cuisine',22000,7],['compta','Comptabilité',2,'com',25500,3],['prof','Prof des écoles',2,'lettres sci',24000,5],['soin','Soins infirmiers',2,'soin',25500,7],['dev','Développement web',2,'sci com',29000,4],['graph','Design graphique',2,'art com',23500,3],['presse','Journalisme',2,'lettres droit',22500,5],['rh','Recrutement',2,'com droit lettres',26000,4],
['inge','Ingénierie',3,'sci',37000,5],['avocat','Cabinet d\'avocats',3,'droit',39000,8],['conseil','Conseil en stratégie',3,'com sci',44000,9],['cherche','Recherche scientifique',3,'sci',30000,4],['pilote','Pilotage de ligne',3,'sci',58000,6],['medecin','Médecine',4,'med',68000,8],
['foot','Football professionnel',0,'',120000,5,'spo',75],['musique','Scène et musique',0,'',24000,4,'mus',60],['auteur','Écriture de romans',0,'',19000,2,'ecr',60],['influence','Création de contenu',0,'',32000,5,'fol',20000],['etoile','Chef étoilé',0,'',62000,8,'cui',75]
];
const GRADE=['à l\'essai','en poste','senior','responsable','direction'];
/* Études : id, nom, durée, niveau obtenu, filière, bac requis, coût annuel */
const ETU=[['cap_c','CAP cuisine et pain',2,1,'cuisine',0,0],['cap_m','CAP mécanique',2,1,'meca',0,0],['bts','BTS commerce en alternance',2,2,'com',1,-5000],['lettres','Fac de lettres',3,2,'lettres',1,300],['droit','Droit, jusqu\'au master',5,3,'droit',1,300],['sci','École d\'ingénieurs',5,3,'sci',1,1200],['com','École de commerce',5,3,'com',1,9000],['art','Beaux-arts',3,2,'art',1,600],['soin','École de soins infirmiers',3,2,'soin',1,400],['med','Médecine',9,4,'med',1,400]];
/* Logements : id, nom, loyer annuel (location) ou prix (achat) */
const LOC=[['l1','Studio de 14 m²',6000,0],['l2','Deux-pièces avec balcon',9600,4],['l3','Quatre-pièces lumineux',15000,7]];
const IMMO=[['studio','Studio en ville',98000,2],['vill','Maison de village',135000,6],['t3','Trois-pièces',215000,6],['pav','Pavillon avec jardin',285000,9],['mer','Villa face à la mer',780000,14],['chat','Petit château à retaper',1450000,16]];
const AUTO=[['scoot','Scooter d\'occasion',900,250,14],['old','Citadine de 2009',2400,900,18],['comp','Compacte récente',15500,1300,18],['van','Van aménagé',27000,1700,18],['sport','Voiture de sport',82000,4800,18]];
const BIZ=[['truck','Camion à pizzas',12000,'cui'],['appli','Appli mobile',8000,'c'],['studio','Studio de musique',18000,'mus'],['gym','Salle de sport',45000,'spo'],['agence','Agence de com',5000,'r'],['resto','Restaurant',70000,'cui']];
/* Activités : id, nom, âges, prix, lieu, [[effets, texte]…] */
const ACT=[
['jouer','Jouer dehors',3,12,0,'parc',[["s6 m6 %spo3","Tu rentres avec un genou vert et un caillou exceptionnel."],["m8 r3","Tu inventes un jeu. Les règles changent toutes les trois minutes."],["s-2 m7","Tu es tombé d'un arbre. L'arbre va bien."]]],
['dessin','Dessiner',2,14,0,'chambre',[["m5 c3 %ecr3 M3","{M} l'accroche au frigo. C'est un cheval. Ou {D}."],["m3 M-3","Une fresque. Sur le mur. Au feutre indélébile."]]],
['tele','Regarder des dessins animés',2,12,0,'salon',[["m6 c-2","Tu connais 41 génériques par cœur."],["m5 c1","C'était un documentaire sur les loutres. Tu ne parles plus que de ça."]]],
['betise','Faire une bêtise',3,15,0,'chambre',[["m9 r2","Farine, ventilateur. La cuisine est un paysage de montagne."],["m4 M-5 D-4","Tu as « coiffé » le chien. Privé de dessert pendant une semaine."],["m8 c3","Le sucre dans la salière. {D} finit son œuf sans rien dire."]]],
['lire','Lire',5,120,0,'chambre',[["c7 m2","Tu finis le livre à 2 h du matin, sous la couette."],["c5 %ecr5","Tu corriges mentalement la fin. La tienne est meilleure."],["c4 s2","Tu t'endors page 9, mais avec élégance."]]],
['reviser','Travailler ses cours',6,30,0,'chambre',[["c9 m-2","Ça rentre. Par le côté, mais ça rentre."],["c6 m-3","Trois heures dont deux à tailler des crayons."]],'etu ecole college lycee'],
['sport','Faire du sport',10,90,0,'parc',[["s8 m3 %spo8","Tu transpires, tu souffres, tu en redemandes."],["s6 %spo6","Un pigeon te double. Tu accélères."],["s-3 %spo4","Une cheville tourne. Mais quel style."]]],
['musique','Jouer de la musique',6,110,0,'chambre',[["%mus9 m4","Tes doigts trouvent enfin le bon accord."],["%mus7 c2","Le voisin applaudit. Ou alors il tape au mur."]]],
['ecrire','Écrire',9,110,0,'chambre',[["%ecr9 m3 c2","Deux pages. Tu en gardes une phrase. Elle est très bonne."],["%ecr6 m-1","La page blanche te bat, 3 à 0."]]],
['cuisiner','Cuisiner',9,110,25,'salon',[["%cui9 m5","Même la sauce est réussie. Tu prends une photo."],["%cui6 s-2","L'alarme incendie valide la cuisson."]]],
['reseaux','Poster des vidéos',14,80,0,'chambre',[["%fol400 r2","Petit succès. On t'écrit « première »."],["%fol4500 m7","Une vidéo explose ! Tu relis tous les commentaires. Erreur."],["m-4 %fol60","14 vues. Dont toi, 9 fois."]]],
['sortir','Sortir avec des amis',14,95,40,'soiree',[["m8 r5 A6 s-2","Vous refaites le monde. Il était mieux avant minuit."],["m6 r4 A5","Une table bancale, des fous rires, l'addition divisée au centime."]]],
['mediter','Méditer',16,120,0,'parc',[["m7 s3","Dix minutes sans penser à rien. Enfin, à presque rien."],["m4 s2","Tu t'es endormi. Le corps savait."]]],
['medecin','Aller chez le médecin',18,120,30,'hopital',[["s12","« Continuez comme ça. » Tu ne sais pas comme quoi, mais tu continues."],["s16 m-2","Pris à temps. Heureusement que tu es venu."]]],
['psy','Parler à un psy',16,120,60,'salon',[["m13","Tu parles 45 minutes. Il dit « hmm ». Tout s'éclaire."],["m9 c3","Tu comprends un truc. Un gros."]]],
['benevole','Faire du bénévolat',15,95,0,'rue',[["m9 r5","On te dit merci douze fois. Tu les comptes."],["m7 r6 s-1","Tu portes 200 cartons de pâtes. Tu dors comme un bébé."]]],
['ticket','Jouer au loto',18,120,20,'rue',[["m-1","Zéro bon numéro. C'est presque un talent."],["m-1","Perdu. Le buraliste te plaint, professionnellement."],["m2 e12","12 € ! Tu calcules : tu es à moins 340 depuis janvier."],["m-1","Perdu. Statistiquement, c'était prévu."]]],
['plage','Vacances à la mer',18,110,700,'plage',[["m13 s5","Tu lis trois livres. Tu en finis un."],["m11 s-2","Tu as mis de la crème partout sauf sur les pieds."]]],
['monde','Grand voyage',18,85,3800,'route',[["m18 c6 r5","Tu reviens avec des épices, des histoires et un petit accent agaçant."],["m16 c5","Une panne en plein désert. Le meilleur souvenir du voyage."]]]
];
for(const a of ACT)a.nom=a.splice(1,1)[0]; // reste : id, min, max, prix, lieu, issues, statuts
/* Brèves : la petite phrase de l'année */
const BR=[
[0,2,["Tu dors, tu manges, tu recommences. L'emploi du temps parfait.","Tu découvres tes pieds. Quelle histoire.","Tu ris pour la première fois. C'était {D} qui se cognait.","Tu as mis une télécommande dans ta bouche. Et la clé. Et la clé des voisins."]],
[3,5,["Tu demandes « pourquoi ? » 312 fois par jour.","Tu veux devenir pompier. Ou dinosaure.","Tu refuses de mettre un manteau. Tu gagnes. Tu as froid.","Tu apprends à faire tes lacets, dans ton style.","Tu racontes un rêve de 40 minutes au petit-déjeuner."]],
[6,10,["Tu perds un gant. Toujours le même.","Tu connais les tables jusqu'à 6. Après, c'est l'aventure.","Tu passes l'été pieds nus.","Tu gagnes la course en sac. Contestée.","Tu construis un barrage dans le caniveau. Il tient.","Tu échanges ton goûter contre une bille. Mauvaise affaire, belle bille."]],
[11,17,["Tu grandis de sept centimètres. Tes pantalons, non.","Ta voix fait des choses.","Tu dors jusqu'à 14 h. Un travail à plein temps.","Tu as un avis sur tout. Il change le jeudi.","Tu passes la soirée au téléphone avec {A}, que tu as vu toute la journée.","Tu écoutes la même chanson 600 fois.","Le miroir et toi, vous négociez."]],
[18,29,["Tu manges des pâtes. Encore. Avec du beurre, c'est fête.","Tu découvres le prix de la lessive.","Tu apprends que les ampoules ne se changent pas seules.","Tu te couches à 4 h, puis à 23 h. Quelque chose a changé.","Tu as une plante. Elle tient bon.","Tu appelles {M} pour savoir comment on lave un pull.","Tu supprimes une appli, puis tu la réinstalles.","Tu dis « il faut qu'on se voie » à neuf personnes."]],
[30,44,["Tu te surprends à aimer un aspirateur.","Tu dis « on ne va pas tarder » à 22 h.","Tu as une opinion sur les robinets.","Le 15 août, tu parles déjà de la rentrée.","Tu plies un sac de courses en triangle. Voilà.","Tu tries tes câbles. Tu les gardes tous.","Tu entends ta chanson préférée dans une radio « souvenirs ».","Tu te lèves du canapé avec un petit bruit."]],
[45,63,["Tu commentes la météo avec expertise.","Tu fais la vaisselle avant de partir en vacances.","Tu dis « de mon temps ». Tu t'arrêtes net.","Tu achètes du bon fromage. Le vrai luxe.","Tu réponds « OK. » avec un point. On s'inquiète.","Ton dos a des prévisions météo plus fiables que la télé.","Tu regardes un chantier. Longtemps."]],
[64,120,["Tu te réveilles à 5 h 30. Pour rien. Avec plaisir.","Tu nourris un merle. Il a des exigences.","Tu gardes les bocaux. Tous les bocaux.","Tu lis le journal à voix haute, à personne.","Tu fais des mots croisés au stylo. Sans peur.","Tu racontes une histoire que tout le monde connaît. On écoute quand même.","Tu passes l'après-midi sur un banc. Il s'est passé énormément de choses.","Tu mets un pull en juillet. Par principe."]]
];
const SUCCES=[
['ne','Bienvenue','Venir au monde',s=>1],['bac','Reçu au rattrapage de la vie','Avoir le bac',s=>'bac' in s.f],['master','Grosse tête','Finir un bac+5',s=>s.edu.n>=3],['doc','Docteur maboul','Finir médecine',s=>s.edu.n>=4],
['amour','Papillons','Tomber amoureux',s=>s.P.some(p=>p.k==='couple')],['marie','La mairie est complète','Se marier',s=>'mariage' in s.f],['enf','Nuits blanches','Avoir un enfant',s=>s.P.some(p=>p.k==='enfant')],['trois','Le monospace','Avoir trois enfants',s=>s.P.filter(p=>p.k==='enfant').length>2],
['animal','Poils partout','Adopter un animal',s=>s.P.some(p=>p.k==='animal')],['proprio','Taxe foncière','Devenir propriétaire',s=>s.biens.some(b=>b.t==='immo')],['chateau','La vie de château','Acheter le château',s=>s.biens.some(b=>b.id==='chat')],['bolide','Vroum','Acheter la voiture de sport',s=>s.biens.some(b=>b.id==='sport')],
['cent','Premier zéro','Avoir 100 000 €',s=>fortune(s)>=1e5],['million','Sept chiffres','Valoir un million',s=>fortune(s)>=1e6],['rouge','Très rouge','Être à 5 000 € de découvert',s=>s.e<=-5000],['patron','Le bureau du fond','Atteindre la direction',s=>s.job&&s.job.g>=4],
['biz','Sa petite entreprise','Lancer une entreprise',s=>'biz' in s.f],['foot','Tous ensemble','Devenir pro au foot',s=>s.job&&s.job.id==='foot'],['star','Rappel !','Vivre de la musique',s=>s.job&&s.job.id==='musique'],['plume','Rayon nouveautés','Vivre de ses romans',s=>s.job&&s.job.id==='auteur'],['folo','Tout le monde te connaît','100 000 abonnés',s=>(s.sk.fol||0)>=1e5],
['karma','Boomerang','Voir 5 choix revenir',s=>(s.back||0)>=5],['karma2','Mémoire longue','Voir 10 choix revenir',s=>(s.back||0)>=10],['cabane','Pas d\'adultes','Tenir le serment de la cabane',s=>s.vu.includes('cabaneback')],['cerise','Le temps des cerises','Revoir le cerisier',s=>s.vu.includes('arbreback')],
['zen','Rien ne te touche','Moral à 100 après 40 ans',s=>s.age>40&&s.m>=100],['retraite','Mots croisés','Partir à la retraite',s=>'retraite' in s.f],['ami','Colle à la menthe','Garder ton ami d\'enfance jusqu\'à 70 ans',s=>s.age>=70&&s.P.some(p=>p.k==='ami'&&p.v&&p.rel>=50)],['cent2','Centenaire','Vivre 100 ans',s=>s.age>=100],['suite','La relève','Continuer avec ton enfant',s=>s.gen>1]
];
const EV1=[
['bac',18,18,'lycee',"Le bac. Le sujet de philo : « Peut-on être heureux sans wifi ? »",[
 ["Répondre sérieusement","c","c5 m8 +bac","Tu l'as ! Ta famille a imprimé le relevé de notes.","m-8","Raté. Ta tante dit que « ce n'est qu'un papier ». Elle l'a encadré, le sien."],
 ["Tout miser sur l'oral",.65,"m7 r3 +bac","Le jury a ri deux fois. Mention « sympathique ».","m-7","Le jury n'a pas ri. Pas une fois."],
 ["Regarder la copie du voisin",.5,"m3 +bac +triche","Bac en poche. Tu dors un peu moins bien.","m-12 c-3","Le voisin avait faux partout. Et le surveillant a tout vu."]]],
['pote',16,17,'lycee',"{A} se fait accuser d'avoir cassé le distributeur. Tu sais que ce n'est pas lui.",[
 ["Prendre sa défense","A16 m4 +loyal","La CPE te croit. {A} te doit une fière chandelle."],
 ["Te taire","m-5 A-22 +trahi","Il prend trois jours d'exclusion. Il t'a regardé tout du long."],
 ["Dire que c'était toi","A20 c-3 m-2 +loyal","Deux heures de colle et une réputation de légende."]]],
['sac',16,19,'cite',"Un grand du quartier te tend un sac : « Garde-moi ça deux jours, pose pas de questions. » Il y a 200 € avec.",[
 ["Refuser poliment","m3 s2","« T'inquiète. » Il a l'air presque déçu de ne pas être déçu."],
 ["Accepter","e200 m-6 +sac","Tu dors deux nuits avec un œil ouvert."],
 ["Dire que ta mère fouille tout","r4 m4","Argument imparable. Même lui a peur de ta mère."]]],
['video',15,19,'cite',"Ta vidéo où tu glisses devant la boulangerie fait 800 000 vues.",[
 ["Assumer et en refaire",.6,"r8 m8 e150 +viral","La boulangère te demande de retomber pour la promo du samedi.","s-7 m-4 +viral","La deuxième chute était moins drôle. Et plus longue."],
 ["Tout supprimer","m-3","Trop tard. Tu es déjà un sticker."],
 ["Changer de boulangerie","m2 s2","Les croissants sont meilleurs ici, en plus."]]],
['stage',15,16,'boulot',"Stage de découverte : le cabinet du cousin ou un vrai resto en plein service ?",[
 ["Le cousin, tranquille","m3 c-1","Une semaine à trier des trombones par émotion."],
 ["Le resto","s-3 c5 r4 +resto","Tu as pleuré pour un oignon, puis pour de vrai. Le chef t'a serré la main."]]],
['mamie',15,19,'appart',"Ta grand-mère veut t'apprendre sa recette secrète. {A} t'attend pour un foot.",[
 ["Rester avec mamie","m7 r4 +recette","Pas de quantités. « Tu mets ce qu'il faut. » Tu notes : « ce qu'il faut »."],
 ["Aller au foot","s5 r3","Vous perdez 9 à 1. Beau but de ta part, contre ton camp."]]],
['crush',15,18,'lycee',"{B} s'assoit à côté de toi. Il restait pourtant douze places.",[
 ["Lancer la discussion","r","m9 r6 +crush","Vous parlez jusqu'à la fermeture du bus. Oui, du bus.","m-5","Tu as dit « bonne chance » au lieu de « bonjour »."],
 ["Faire semblant de lire","c1 m-2","Ton livre était à l'envers."],
 ["Envoyer un message le soir",.55,"m7 r4 +crush","Réponse en 4 minutes. Tu as relu la conversation 40 fois.","m-4","« Vu à 21 h 14. »"]]],
['maths',15,17,'lycee',"Contrôle de maths demain. {A} t'écrit : « Ce soir, tournoi. »",[
 ["Réviser","c8 m-2","15/20. Le prof écrit « enfin »."],
 ["Tournoi","m7 c-4 r3","Finale jusqu'à 3 h. Tu as rendu ta copie avec le nom de ton personnage."]]],
['conduite',16,17,'route',"Conduite accompagnée avec ton père. Il freine à ta place depuis le siège passager.",[
 ["Garder ton calme","s2 c4 +conduite","3 000 km et 3 000 soupirs plus tard, tu gères."],
 ["Le laisser reprendre le volant","r3 m-2","Il est ravi. Tu n'as rien appris, sauf des gros mots."]]],
['marche',15,18,'cite',"Un voisin cherche quelqu'un pour le marché, le samedi à 5 h.",[
 ["Y aller","e350 s-2 r4","Tu sais maintenant crier « elle est belle ma tomate » en trois tons."],
 ["Dormir","s5 m3","Un sommeil d'une qualité professionnelle."]]],
['prof',15,17,'lycee',"Ton prof de français dit que tu écris bien et te propose un concours.",[
 ["Participer","c","c5 m8 e100 +plume","Deuxième prix : 100 € et un dictionnaire de 4 kilos.","c4 m-1 +plume","Pas de prix, mais le jury a écrit « voix singulière »."],
 ["Refuser","m-2","« Dommage », dit-il avec des yeux de chien mouillé."]]],
['chien',15,20,'cite',"Un chien te suit depuis l'arrêt de bus. Il a l'air de te connaître.",[
 ["L'adopter","m10 e-150 s3 +chien x:chien","Tes parents ont dit non. Puis ils l'ont appelé Jean-Claude."],
 ["Trouver son maître","r6 e30 m3","Une dame en larmes te donne 30 € et un pot de confiture."],
 ["Changer de trottoir","m-4","Il change de trottoir aussi. Puis il abandonne."]]],
['voyagesco',16,17,'route',"Voyage scolaire en Italie. Le car part dans une heure, tu n'as pas fait ta valise.",[
 ["Partir comme ça","m8 r6 s-2","Cinq jours, un t-shirt, des souvenirs à vie."],
 ["Rester","e80 m-4","Tu regardes leurs stories en mangeant des pâtes. Des françaises."]]],
/* Jeune adulte */
['permis',18,22,'route',"Examen du permis. L'inspecteur s'appelle Gérard et ne sourit pas.",[
 ["Conduire prudemment",.6,"m10 e-400 +permis","Permis obtenu ! Gérard a presque cligné des yeux.","m-7 e-400","Raté pour « excès de prudence ». Prochaine date : dans cinq mois."],
 ["Lui faire la conversation","r","m9 r3 e-400 +permis","Il te raconte son divorce. Tu as ton permis.","m-7 e-400","« Regardez la route. » C'est tout ce qu'il a dit."]],{n:'permis conduite'}],
['permis2',18,20,'route',"Examen du permis. Avec tous ces kilomètres aux côtés de ton père, plus rien ne te fait peur.",[
 ["Y aller en confiance",.9,"m10 e-200 +permis","Du premier coup. Ton père dit que c'est grâce à lui.","m-5 e-200","Une priorité à droite sournoise. Ton père dit que ce n'est pas grâce à lui."]],{f:'conduite',n:'permis',k:'Tes heures de conduite servent'}],
['coloc',18,22,'appart',"Un studio de 9 m² à 620 €, ou une coloc avec trois inconnus et un furet.",[
 ["Le studio","e-900 m2 c2 x:loc","Tu peux cuisiner, dormir et te doucher sans te lever."],
 ["La coloc","e-450 r9 m4 +coloc x:loc","Le furet s'appelle Monsieur le Préfet. Il a la meilleure chambre."],
 ["Rester chez tes parents","e400 m-3","Le frigo est plein. Ta liberté, moins."]]],
['caf',18,30,'appart',"La CAF te réclame un document que la CAF t'a envoyé.",[
 ["Appeler","m-6 e180","1 h 40 d'attente. Vivaldi. Mais tu touches ton aide."],
 ["Aller sur place","r3 e180 s-1","Tu attends avec le numéro 212. Ils en sont au 9. Tu te fais une amie de 74 ans."],
 ["Laisser tomber","m2 e-180","La paix intérieure coûte 180 €."]]],
['crypto',18,30,'soiree',"{A} te parle d'une crypto « qui ne peut que monter ». Elle s'appelle RacletteCoin.",[
 ["Mettre 300 €",.25,"e1100 m9","Contre toute logique, la raclette monte. Tu vends à temps.","e-300 m-6","Le fondateur est parti avec la caisse. Et avec l'appareil à raclette."],
 ["Mettre 300 € sur un livret","e310 m-1 +epargne","300 € de placés, 10 € d'intérêts. {A} te trouve « vieux »."],
 ["Rien du tout","c2","Il t'envoie des graphiques jusqu'à Noël."]]],
['pret',18,21,'cite',"{A} a besoin de 250 €. Il dit « je te rends ça vendredi ». Il ne précise pas quel vendredi.",[
 ["Lui prêter","e-250 A10 +pret","Il te serre fort. Ton compte aussi se serre."],
 ["Refuser","A-9 m-2","Il comprend. Enfin, il dit qu'il comprend."]]],
['amende',18,30,'route',"Dans le train, ta carte de réduction est expirée depuis hier.",[
 ["Expliquer calmement","r","m4 r2","Le contrôleur soupire et te laisse filer.","e-60 m-4","« Le règlement, c'est le règlement. » 60 €."],
 ["Te cacher aux toilettes",.45,"m5","Quarante minutes d'apnée. Respect.","e-110 m-7","Il attendait devant. Avec un sourire."]]],
['resto2',18,30,'boulot',"Le chef de ton stage de troisième a ouvert son resto. Il se souvient de toi et cherche quelqu'un.",[
 ["Faire des extras","e900 s-4 r4","Tu ne pleures plus pour les oignons."],
 ["Lui recommander {A}","r7 m3","{A} brûle un torchon, mais il reste."]],{f:'resto',k:'Ton stage au resto'}],
['tatouage',18,30,'soiree',"Il est 2 h. Quelqu'un a une machine à tatouer et « presque » son diplôme.",[
 ["Un petit dessin",.5,"m7 +tattoo","C'est plutôt réussi. Une hirondelle. Ou une virgule.","m-3 s-5 +tattoo","C'était censé être un lion. C'est un lion pour toi."],
 ["Rentrer dormir","s5 m1","Demain, tu seras la seule personne à ne rien regretter."]]],
['sport',18,30,'cite',"Salle de sport : 19,99 € par mois, engagement jusqu'à la retraite.",[
 ["T'inscrire et y aller","s11 e-240 m4","Tu dis maintenant « séance » et « prot' »."],
 ["T'inscrire et ne pas y aller","e-240 m-3","Tu es ce qu'ils appellent un client idéal."],
 ["Courir dehors","s7 m3","Gratuit. Un pigeon t'a doublé."]]],
['partiel',18,20,'lycee',"Partiels dans trois jours. Tu ouvres le cours pour la première fois. Il est beau.",[
 ["Tout apprendre en trois jours","c","c7 s-4 m4","Ça passe. Tu oublieras tout avant lundi.","c2 s-5 m-6","Rattrapages. En juin. Il fera 34 degrés."],
 ["Créer un groupe de révision","c5 r6","Deux heures de révision, sept heures de pizza. Ça marche."]],{j:'etu'}],
['patronalt',18,30,'boulot',"Ta cheffe te présente en réunion comme « l'expert ». Tu es là depuis neuf jours.",[
 ["Improviser",.55,"c5 m9 r5","Tu dis « synergie » deux fois. On t'applaudit.","m-6 c3","Tu dis « synergie » six fois. On te demande de définir."],
 ["Dire la vérité","r6 c3","Ils rient. Ta cheffe te respecte un peu plus."]],{j:'job'}],
['cv',19,30,'appart',"Ton CV est un peu vide. Tu pourrais ajouter « anglais courant ».",[
 ["L'ajouter","e200 m2 +cvmenti","Ça t'ouvre des portes. En anglais, on dit « doors »."],
 ["Rester honnête","c3 m2","« Anglais : scolaire. » Au moins, c'est vrai."],
 ["Apprendre pour de vrai","c8 e-80 m-1","Six mois de séries sans sous-titres. Tu rêves avec un accent."]]],
['cvback',20,34,'boulot',"« On a un client de Londres en ligne. Tu parles anglais couramment, c'est bien ça ? »",[
 ["Prendre l'appel",.35,"m9 r4 e300","« Yes. Absolutely. Interesting. » Contrat signé. Personne ne sait de quoi.","m-9 r-4","Tu as dit « I am hot » et « see you never »."],
 ["Avouer","m-3 c4","Silence. Puis ta cheffe avoue que son CV dit « piano »."],
 ["Simuler une panne de wifi","m4","Tu fais « kchhh » avec la bouche. Oscar."]],{f:'cvmenti',k:'Ton CV te rattrape'}],
['boss',21,34,'boulot',"Entretien d'embauche. La porte s'ouvre. Ton futur chef, c'est {A}. Celui que tu avais laissé se faire punir au lycée.",[
 ["T'excuser pour de bon",.65,"m8 A25 e900 -trahi","« J'attendais ça depuis des années. » Il te serre la main et te prend.","m-6","« Merci. On vous rappellera. » Il t'a vouvoyé."],
 ["Faire comme si de rien n'était","m-8 r-4","Il te demande de citer un moment où tu as manqué de courage."]],{f:'trahi',k:'Le distributeur du lycée'}],
['loyalback',20,34,'boulot',"{A} monte sa boîte. « T'as été là pour moi au lycée. Je veux que tu en sois. »",[
 ["Le rejoindre","m9 e1200 r6 j:boite","Le bureau est un garage. Le garage est à sa mère. C'est parfait."],
 ["Rester à ta place, mais l'aider","r7 e300","Tu lui trouves son premier client. Il t'appelle « parrain »."]],{f:'loyal',k:"Tu l'avais défendu"}],
['sacback',18,30,'cite',"Le grand du quartier est de retour. « Le sac que t'avais gardé… il manquait un truc dedans. »",[
 ["Nier en bloc",.5,"m-3","Il te fixe. Puis il retrouve le truc dans sa poche.","e-400 m-9","« On va dire 400 et on n'en parle plus. »"],
 ["En parler à tes parents","m2 r3 -sac","Ta mère descend. Elle remonte. Le problème n'existe plus."]],{f:'sac',k:'Le sac de tes jeunes années'}],
['viralback',19,30,'soiree',"En soirée, quelqu'un crie : « Mais c'est la glissade de la boulangerie ! »",[
 ["Refaire la chute","m8 r9 s-2","Standing ovation. On t'invite partout pendant un mois."],
 ["Dire que c'est ton cousin","m-1","Ton cousin commence à recevoir des messages."]],{f:'viral',k:'Ta vidéo a la vie longue'}],
['pretback',20,34,'cite',"Un vendredi, enfin. {A} t'apporte une enveloppe.",[
 ["L'ouvrir",.7,"e400 m9 r5","250 € et 150 € « pour l'attente ». Il n'avait pas oublié.","e20 m-2 r2","20 €, un bon pour un kebab et un mot : « la suite vendredi »."],
 ["Lui dire de garder l'argent","r11 m6","Il ne dit rien. C'est la première fois."]],{f:'pret',k:"L'argent prêté à ton pote"}],
['recetteback',21,34,'appart',"Mamie fatigue. Pour le repas de famille, tout le monde te regarde : tu es la seule personne à connaître la recette.",[
 ["Cuisiner pour vingt","c","m12 r10","Silence à table. Ton oncle pleure. Mamie hoche la tête : « Il manque du sel. »","m6 r7","Trop de ce qu'il faut. Mamie reprend trois fois, par amour."],
 ["Commander des pizzas","m-7 r-5","Mamie mange sa pizza au couteau, en te regardant."]],{f:'recette',k:'La recette de mamie'}],
['crushback',20,34,'soiree',"Sur un quai de gare, {B}. Six ans après, le même sourire. Et une valise.",[
 ["Proposer un café","r","m13 r9 x:coupleB","Vous ratez trois trains. Exprès.","m-3 r3","Son mec s'appelle Kévin. Il est adorable, en plus."],
 ["Saluer de loin","m-5","Tu y penseras en faisant la vaisselle."]],{f:'crush',solo:1,k:'Le banc du lycée'}],
['chienback',20,34,'appart',"Jean-Claude, ton chien, a mangé ton contrat. Et une chaussure. La gauche.",[
 ["Le gronder","m-1 c1","Il te regarde. Tu t'excuses."],
 ["En faire une vidéo","r6 m7 e120","Jean-Claude a plus d'abonnés que toi. Il le sait."]],{f:'chien',k:'Le chien du bus'}],
['tattooback',21,34,'boulot',"Un client important fixe ton tatouage. « C'est un poulet ? »",[
 ["« Oui, je suis dans la volaille »",.6,"e500 m6 r4","Lui aussi ! Il te commande tout.","m-4","Un froid s'installe. Un froid de chambre froide."],
 ["Remonter ta manche","m-2","C'était dans l'autre sens."]],{f:'tattoo',k:'Le tatouage de 2 h du matin'}],
['tricheback',20,34,'boulot',"Un collègue te reconnaît : c'est à côté de lui que tu as passé le bac. « T'avais recopié même mon prénom. »",[
 ["Lui offrir le déjeuner","e-40 r7 m3 -triche","Il s'appelle toujours pareil. Toi, tu te souviens du prénom, maintenant."],
 ["Changer de sujet","m-4 r-3","« Et sinon, la météo… » Il pleut."]],{f:'triche',k:'La copie du voisin'}],
['plumeback',20,34,'appart',"Ton ancien prof de français t'écrit : une maison d'édition cherche de jeunes voix. Il a pensé à toi.",[
 ["Envoyer un texte","c","m12 e700 c4","Ton nouveau texte est publié ! Ta mère en a acheté onze exemplaires.","m2 c5","Refus, mais avec une lettre à la main. Tu la gardes."],
 ["Pas le temps","m-5","Le fichier s'appelle toujours « roman_final_3 »."]],{f:'plume',k:'Le concours du lycée'}],
['colocback',20,34,'appart',"Monsieur le Préfet, le furet de la coloc, a disparu la veille de l'état des lieux.",[
 ["Le chercher toute la nuit","r9 m5 s-3","Il dormait dans le four. Éteint. La coloc pleure de joie."],
 ["Laisser les autres chercher","r-6 s3","Le furet revient. Il ne te salue plus."]],{f:'coloc',k:'La coloc au furet'}],
['collegue',19,30,'boulot',"Un collègue vole ton yaourt au frigo commun depuis des semaines.",[
 ["Laisser un mot passif-agressif","m4 r-3","« À la personne qui se reconnaîtra ». Quatre personnes s'excusent."],
 ["Apporter des yaourts pour tous","e-15 r8 m3","Tu es élu délégué sans avoir été candidat."],
 ["Mettre de la moutarde dedans","m8 r-2","Un cri à 12 h 40. Justice."]],{j:'job'}],
['augment',20,34,'boulot',"Tu veux une augmentation. Ton chef a déjà la tête de quelqu'un qui n'a pas de budget.",[
 ["Venir avec des chiffres","c","e1300 m9","« Bon. D'accord. » Tu sors en marchant normalement. Puis tu cours.","m-4 c2","« On en reparle en septembre. » On est en octobre."],
 ["Attendre qu'il y pense","m-5","Il a pensé à un baby-foot."]],{j:'job'}],
['client',20,34,'boulot',"Ton premier gros client veut « un truc simple, pour hier, et pas cher ».",[
 ["Accepter","e900 s-6 m-2","Quatorze allers-retours. Version finale : la première."],
 ["Poser tes conditions",.55,"e1500 m8","Il respecte. Il double même la commande.","m-3","Il est parti chez son neveu."]],{j:'boite'}],
['rdvemploi',19,30,'boulot',"Rendez-vous à l'agence pour l'emploi. On te propose « dompteur ou comptable ».",[
 ["Comptable",.7,"e1000 m3 c4 j:cdi","CDI. Tu découvres que tu aimes les tableaux.","m-3 e300 j:boulot","Finalement c'est un mi-temps. Mais c'est un début."],
 ["Dompteur","m8 s-4 e500 j:boulot","C'était un parc animalier. Tu domptes des chèvres."]],{j:'rien'}],
['voisin',19,30,'appart',"Ton voisin du dessus apprend la batterie. Il débute. Beaucoup.",[
 ["Monter discuter","r7 m3","Il t'offre un café. Tu joues maintenant du triangle dans son groupe."],
 ["Taper au plafond","m-3 s-1","Il croit que tu l'accompagnes."],
 ["Acheter des bouchons","e-12 s4","Le silence. Tu rates aussi ton réveil."]]],
['sante',19,30,'appart',"Mal de dos. Tu as vingt ans et des poussières, et tu fais « aïe » en t'asseyant.",[
 ["Voir un médecin","s9 e-30","« Il faut bouger. » Rendez-vous obtenu en seulement deux mois."],
 ["Demander à internet","m-7","D'après un forum, tu es une chaise."]]],
['mariage',20,34,'soiree',"Mariage de ta cousine. On te demande un discours, là, maintenant.",[
 ["Improviser avec le cœur","r","m9 r9","Même le traiteur a pleuré.","m-4 r2","Tu as cité son ex. Deux fois."],
 ["Lancer une chenille","m7 r6 s2","Une chenille de 80 personnes. Elle a traversé le parking."]]],
['voyage',20,34,'route',"{A} t'appelle : « Billets à 29 €. Lisbonne. On part dans six heures. »",[
 ["Partir","m12 A12 e-350","Vous dormez dans un hall, mais avec vue."],
 ["Être raisonnable","e100 m-5","Tu reçois une photo de lui avec un pastel. Et une chaise vide."]]],
['voiture',20,34,'route',"Une voiture à 1 500 €. « Jamais eu de problème », dit le vendeur, en laissant tourner le moteur.",[
 ["L'acheter",.5,"e-1500 m10 r3","Elle démarre tous les matins. Tu lui as donné un prénom.","e-2100 m-8","Elle a démarré une fois. Pour venir."],
 ["Demander le contrôle technique","c4 m1","Il se souvient soudain d'un rendez-vous."]],{f:'permis',k:'Ton permis sert enfin'}],
['couple2',22,34,'appart',"{P} propose d'emménager ensemble. Question centrale : qui garde son canapé ?",[
 ["Le sien","m9 P12","Il est moche. Tu y es bien."],
 ["Le tien","m6 P6","Victoire. Tu dors parfois dessus."],
 ["Chacun chez soi, pour l'instant","m2 P-5","« Pour l'instant » fait beaucoup de travail dans cette phrase."]],{}],
['bilan',23,34,'soiree',"Réunion des anciens du lycée. Quelqu'un demande : « Et toi, tu fais quoi maintenant ? »",[
 ["Dire la vérité","m7 r6","Il répond : « Franchement, pareil. » Vous riez longtemps."],
 ["Enjoliver un peu",.5,"m4 r2","« Consultant ». Personne n'ose demander en quoi.","m-6 r-3","Ta cousine était juste derrière toi."]]]
];
const EV=[...EV0,...EV1].map(([id,lo,hi,w,t,c,o={}])=>({id,lo,hi,w:LIEU[w]||w,t,c,...o}));
