/* À suivre : chaque année laisse une porte entrouverte. Une petite énigme commence, tu choisis, et la réponse arrive un an, trois ans ou vingt ans plus tard. */
(()=>{
const R=()=>Math.random(),AN=(a,b)=>a+Math.floor(R()*(b-a+1));
/* id, âges, attente [de, à], lieu, titre, texte, ligne « à suivre », choix [libellé, picto, effets, suite], réponses (une par choix) : [texte, effets] ou fonction */
const L=[
['capsule',7,11,[16,24],'ecole','Une boîte sous la cour','La classe enterre une boîte dans la cour. Chacun y glisse une phrase, à lire dans très longtemps.','Une boîte dort sous la cour de ton école',[
 ['« Plus tard, je veux rire tous les jours »','@smiley.y','m4','La maîtresse la lit deux fois. Elle se mouche.'],
 ['Un billet de cinq euros et une énigme','@puzzle-piece.p','c3','Personne ne trouvera la réponse. Toi non plus, tu l\'as déjà oubliée.'],
 ['Un gros mot, très bien écrit','@pencil-simple.g','r3 m3','L\'orthographe est parfaite. C\'est déjà ça.']],[
 [n=>`L'école rouvre la boîte, ${n} ans après. Ta phrase est là, en grosses lettres rondes : « Je veux rire tous les jours. » Tu essaies de te souvenir de ta dernière semaine.`,'m9'],
 [n=>`L'école rouvre la boîte, ${n} ans après. Ton billet de cinq euros est intact. L'énigme aussi : personne n'a trouvé. Un enfant de six ans la résout en regardant le plafond.`,'m7 e5'],
 [n=>`L'école rouvre la boîte, ${n} ans après, devant la mairie, la presse et ta mère. On lit ton mot à voix haute. Il n'a pas vieilli.`,'m10 r4']]],
['lumiere',8,15,[1,1],'rue','La maison d\'en face','La maison d\'en face est vide depuis deux ans. Ce soir, une fenêtre est allumée.','La lumière, dans la maison d\'en face',[
 ['Aller sonner','@bell.y','m2','Personne. Mais quelqu\'un a tondu l\'herbe.'],
 ['Observer depuis ta chambre','@binoculars.b','c2','Elle s\'allume à 19 h. Elle s\'éteint à 23 h. Chaque soir. Tu tiens un carnet.'],
 ['Le raconter à toute l\'école','@megaphone.r','r4','Le lendemain, la maison est hantée. Le jeudi, elle a mangé un livreur.']],[
 ['C\'était un minuteur. L\'ancien voisin l\'a laissé exprès : « Une rue avec une fenêtre éteinte, c\'est triste. » Tu regardes la lumière autrement, maintenant.','m8 c2'],
 ['Ton carnet tenait bon : 19 h, 23 h, sans une faute. C\'était un minuteur. L\'ancien voisin t\'en offre un autre, avec un mot : « Au veilleur de la rue. »','m9 c5'],
 ['Une famille emménage. Leur fille demande pourquoi tout le monde chuchote en passant devant chez elle. Vous riez longtemps. Vous rirez encore.',S0=>{const n=pick(PF);const p=gens('ami',n,S.age+0,62);return[`Elle s'appelle ${n}.`,'m8 r3']}]]],
['merci',13,60,[1,1],'chambre','Un numéro inconnu','Un numéro inconnu t\'écrit : « Merci pour hier. » Hier, tu n\'as rien fait. Tu vérifies. Rien.','Quelqu\'un t\'a dit merci, tu ne sais pas pourquoi',[
 ['« De rien »','@chat-circle.b','m3 r2','« Tu ne sais pas ce que ça a changé. » Puis plus rien.'],
 ['« Qui est-ce ? »','@question.y','c2','Les trois petits points apparaissent. Puis disparaissent. Longtemps.'],
 ['Ne pas répondre','@eye-slash.n','m-1','Tu y penses quand même. Chaque fois que ton téléphone vibre.']],[
 ['Le même numéro : « J\'ai eu mon examen. C\'est toi qui m\'avais tenu la porte, le jour où j\'allais faire demi-tour. » Tu ne te souviens pas de la porte. Tu t\'en souviendras, maintenant.','m12 r3'],
 ['La réponse arrive, un an plus tard : « Tu as souri à une personne qui passait une très mauvaise journée. Elle voulait que tu le saches. » C\'est tout. C\'est énorme.','m12'],
 ['Un an plus tard : « Je m\'étais trompé de numéro. Mais tu n\'as pas dit que c\'était une erreur, alors j\'ai cru que tu avais aimé. » Vous échangez une recette de gâteau.','m8 r2']]],
['bus',19,60,[1,1],'route','Trois chapitres d\'avance','Chaque matin, dans le bus, la même personne lit le même livre que toi. Elle a trois chapitres d\'avance.','L\'inconnu du bus a trois chapitres d\'avance',[
 ['Lire toute la nuit pour la rattraper','@book-open.o','c3 s-2','Tu passes devant de douze pages. Tu tiens ton livre très haut.'],
 ['Glisser un mot page 142','@envelope-simple.y','m3','« Le facteur ment. » Tu as fait tomber ton livre exprès. Vous l\'avez échangé sans le vouloir.'],
 ['Demander la fin','@question.b','m2 r2','« Non. » Puis, en descendant : « Mais vous allez pleurer. »']],[
 null,null,null]],
['cahier',22,65,[2,3],'route','Le cahier du train','Sur un siège du train, un cahier. Un roman, écrit à la main, sans nom. Il s\'arrête au milieu d\'une phrase.','Le roman du train n\'a pas de fin',[
 ['Écrire la fin','@pencil-simple.y','c4 m4','Tu y passes trois dimanches. Puis tu le déposes aux objets trouvés, avec ta fin dedans.'],
 ['Le rapporter aux objets trouvés','@hand-heart.r','m3 r2','Le guichet sent la pluie et les parapluies. On te donne un reçu.'],
 ['Le garder. Il est trop beau','@book.b','m2','Tu le relis chaque hiver. Tu imagines une autre fin à chaque fois.']],[
 ['En librairie, un premier roman. Tu l\'ouvres à la dernière page : c\'est ta fin. Dédicace : « À la personne du train, qui savait comment ça se terminait. » Il y a aussi un chèque.','m16 r8 e2500'],
 ['En librairie, un premier roman. Tu reconnais la première phrase. Dédicace : « À la personne qui l\'a rapporté. » Tu l\'achètes. Tu en achètes quatre.','m13 r3 e-80'],
 ['Une annonce dans le journal : « Cahier perdu, train de 18 h 12. Neuf ans de travail. » Tu y vas en courant. L\'auteur te serre la main sans rien dire, très longtemps.','m7']]],
['graine',14,80,[3,4],'jardin','Patience','Un vieux monsieur te met une graine dans la main. « Patience », dit-il. Et il s\'en va.','Une graine dont tu ignores tout',[
 ['La planter dans un pot, à la fenêtre','@plant.g','m2','Tu l\'arroses. Il ne se passe rien. C\'est peut-être ça, la patience.'],
 ['La planter dehors, et l\'oublier','@tree.g','m1','Tu l\'oublies très bien.'],
 ['La donner à quelqu\'un qui en a besoin','@hand-heart.r','r3 m2','« Patience », dis-tu. Tu trouves ça très élégant.']],[
 ['Le pot a explosé dans la nuit. Dedans, il y avait un citronnier, et il était pressé. Premier citron ce matin. Il est minuscule. Tout le monde veut le voir.','m11 s3'],
 ['Dans le terrain vague, un arbre dépasse les autres. Des enfants ont accroché une balançoire. Tu t\'assois à côté. Tu ne dis à personne que c\'est toi.','m13'],
 ['On te rend ton cadeau : un pot, une pousse, une graine neuve. « À vous, maintenant. » Tu cherches des yeux quelqu\'un à qui la donner.','m10 r4']]],
['mur',16,55,[1,1],'rue','Ton prénom sur un mur','Au bout de ta rue, quelqu\'un a peint ton prénom sur un mur. Avec un cœur.','Ton prénom, sur le mur, avec un cœur',[
 ['Mener l\'enquête','@magnifying-glass.b','c2','Trois suspects. L\'un d\'eux a de la peinture sur les chaussures. C\'est ton facteur.'],
 ['Ajouter « Moi aussi »','@paint-brush.r','m4 r2','Au milieu de la nuit, avec une lampe. Tu cours encore mieux qu\'à dix ans.'],
 ['Changer de trottoir','@footprints.n','m-2','Tu fais un détour de six minutes, chaque jour. Pour un cœur.']],[
 ()=>{const c=S.P.find(p=>p.k==='couple'&&p.v);return c?[`C'était ${c.n}. Un an de silence, un pot de peinture au fond du placard, et un fou rire dans la cuisine. « Tu en as mis, du temps. »`,'m14 P12']:['C\'était pour le bébé du troisième, qui porte ton prénom. Ses parents t\'invitent à son anniversaire. Il te regarde comme si tu étais une célébrité.','m9 r3']},
 ['Sous ton « Moi aussi », une autre main a écrit « Et moi ». Puis une autre. Il y a quarante prénoms, maintenant. La mairie a renoncé à repeindre.','m12 r6'],
 ['Le mur a été repeint. Tu passes devant pour la première fois depuis un an. On devine encore le cœur, dessous. Tu ne fais plus le détour.','m5']]],
['chat',9,85,[1,1],'jardin','18 h 12','Un chat entre chez toi tous les soirs à 18 h 12. Il reste cinq minutes. Puis il s\'en va, comme s\'il avait un autre rendez-vous.','Le chat de 18 h 12',[
 ['Le suivre','@footprints.b','m3','Il te sème au troisième mur. Il se retourne une fois. Il a pitié.'],
 ['Lui donner un nom','@paw-print.o','m4','Tu l\'appelles Ponctuel. Il fait semblant de ne pas aimer.'],
 ['Attacher un mot à son collier','@envelope-simple.y','c2 r2','« À qui es-tu ? » Le lendemain, réponse : « Et vous, qui êtes-vous ? »']],[
 ['Tu as fini par tenir le rythme. Il dîne chez cinq familles et répond à cinq prénoms. Vous êtes tous assis sur le même muret, ce soir. Lui aussi. Il est furieux.','m12 r5'],
 ['À 18 h 12, Ponctuel arrive avec trois chatons derrière lui. Il s\'assoit. Il te regarde. La visite dure un peu plus de cinq minutes.','m13'],
 ['Cinq mots, cinq écritures : le chat a cinq maisons. Vous organisez un dîner. Il arrive à 18 h 12, voit tout le monde ensemble, et repart.','m12 r6']]],
['dette',18,65,[1,1],'cuisine','Sans faute','Quelqu\'un que tu as connu à l\'école te demande 200 €. « Je te rends ça l\'an prochain. Sans faute. »','200 € à te rendre, « sans faute »',[
 ['Prêter 200 €','@coins.y','e-200 m2','Une poignée de main. Pas de papier. Tu entends ta mère soupirer d\'ici.'],
 ['Donner 50 €, sans rien attendre','@hand-heart.r','e-50 m3','« C\'est pas un prêt », dis-tu. Vous êtes soulagés tous les deux.'],
 ['Dire non, gentiment','@hand-palm.b','m-2','« Je comprends. » Vous comprenez tous les deux. C\'est ça, le pire.']],[
 ()=>R()<.62?['Un an jour pour jour, 8 h du matin, on sonne : 200 €, plus 40 € d\'intérêts, plus une tarte. « J\'avais dit sans faute. »','e240 m11 r2']:['Un an jour pour jour, tu reçois une photo. C\'est une chèvre. Au dos : « C\'est grâce à toi. Le lait est offert à vie. » Tu n\'as pas demandé comment.','m9'],
 ['Un an plus tard, 50 € dans une enveloppe, et une phrase : « Tu avais dit que ce n\'était pas un prêt. Alors ce n\'est pas un remboursement. »','e50 m12'],
 ['Tu passes devant une boutique neuve. C\'est la sienne. On te fait signe, à travers la vitre, sans rancune. Le café est excellent. Tu paies le tien deux fois.','m5 e-3']]],
['cle',35,80,[1,2],'maison','Pas maintenant','Dans un tiroir de famille, une petite clé. Une étiquette, une écriture ancienne : « Pas maintenant. »','Une clé, et une étiquette : « Pas maintenant »',[
 ['Chercher la serrure, tout de suite','@key.y','c2 m2','Tu essaies tout : la cave, le piano, un cadenas de vélo. Pas maintenant, disait l\'étiquette.'],
 ['La remettre à sa place','@package.o','m3','Tu refermes le tiroir. Doucement. Tu y penses dans la voiture.'],
 ['La porter autour du cou','@key.p','r3','On te demande ce qu\'elle ouvre. Tu réponds : « Pas maintenant. »']],[
 ['Tu avais cherché partout, sauf derrière l\'horloge. Une boîte. Dedans, une robe, un passeport tamponné onze fois, et une lettre : « J\'ai vécu avant de vous avoir. Vivez aussi. »','m14 c3'],
 ['L\'horloge s\'arrête, et il faut l\'ouvrir. Derrière, une serrure. La clé tourne du premier coup. Une bouteille, deux verres, un mot : « Maintenant. »','m13 r2'],
 ['Une vieille dame te touche le bras, au marché. « Cette clé. Où l\'avez-vous eue ? » Elle ouvre son sac : la boîte est dedans. Elle l\'avait gardée soixante ans, sans la clé.','m15 r4']]],
['photo',28,80,[1,1],'parc','Au fond de la photo','On t\'envoie une photo de mariage. Tu ne connais ni l\'un ni l\'autre. Mais au fond, à gauche, c\'est toi. Dans une ville où tu n\'as jamais mis les pieds.','Quelqu\'un te ressemble, dans une ville inconnue',[
 ['Écrire au photographe','@camera.b','c2','« Drôle de question. Je cherche. »'],
 ['Prendre un billet pour cette ville','@train.g','e-180 m5','Tu montres la photo dans douze cafés. Au treizième, on t\'apporte « comme d\'habitude ».'],
 ['L\'accrocher dans l\'entrée','@image.o','m3','Tes invités te trouvent très bien, ce jour-là. Toi aussi.']],[
 ['Le photographe a retrouvé la personne. Vous vous parlez en vidéo. C\'est toi, avec un accent. Vous riez exactement en même temps.','m12 r2'],
 ['Une carte postale, sans signature : « Petite visite dans ta rue. On m\'a demandé de tes nouvelles. J\'ai dit que j\'allais bien. »','m12'],
 ['On sonne. La personne sur le palier te regarde. Tu te regardes. « Pardon », dit-elle avec ta voix, « je crois que vous avez ma photo dans votre entrée. »','m13 r3']]],
['bouteille',10,85,[2,3],'plage','Une bouteille','Sur la plage, une bouteille. Dedans, un papier : « Si quelqu\'un lit ceci, qu\'il me dise s\'il fait beau. » Une adresse, au Portugal.','Quelqu\'un, au Portugal, veut savoir s\'il fait beau',[
 ['Répondre par la poste','@envelope-simple.b','m4','« Oui. Un peu de vent. » Tu colles trop de timbres, au cas où.'],
 ['Répondre par la mer','@waves.b','m5','Tu remets ta réponse dans la bouteille. C\'est idiot. C\'est parfait.'],
 ['Garder la bouteille','@wine.g','m1','Elle est jolie, sur l\'étagère. Elle attend, un peu.']],[
 ['Réponse du Portugal : « Ici aussi. J\'ai 84 ans, j\'ai envoyé 300 bouteilles. Vous êtes la première personne. » Depuis, vous vous écrivez le temps qu\'il fait.','m15 r3'],
 ['Une dame t\'appelle depuis l\'Irlande. « J\'ai trouvé une bouteille. Il y a deux lettres dedans. Je fais quoi ? » « Vous répondez », dis-tu.','m14 r4'],
 ['La bouteille tombe et se casse. Derrière l\'étiquette, il y avait une deuxième phrase : « Et si vous ne répondez pas, je comprendrai. » Tu écris, ce soir-là. Trois pages.','m8']]],
['loto',20,75,[1,1],'cafe','La tombola du quartier','La boulangère vend des tickets de tombola. Premier lot : « une surprise ». Elle ne veut rien dire. Elle rit déjà.','Le tirage de la tombola du quartier',[
 ['Prendre un ticket, 2 €','@ticket.r','e-2 m1','Numéro 212. Tu le sens bien.'],
 ['Prendre tout le carnet, 60 €','@ticket.y','e-60 r3','La boulangère arrête de rire. Puis recommence, plus fort.'],
 ['Proposer un lot toi-même','@gift.p','m4 r4','Tu offres « une journée avec moi ». Tu regrettes sur le chemin du retour.']],[
 ()=>R()<.4?['Numéro 212 ! La surprise, c\'est un an de croissants. Un par matin. À la porte. Tu manges ton bonheur très régulièrement.','m14 s-1']:['Numéro 213. Un numéro. La boulangère te garde quand même un croissant tous les dimanches, « pour la douleur ».','m7'],
 ['Tu gagnes tous les lots. Tous. Tu passes ton samedi à les redistribuer, un par un, dans l\'immeuble. On n\'avait jamais autant sonné chez les gens.','m13 r7'],
 ['C\'est ta voisine de 91 ans qui a gagné « une journée avec toi ». Elle avait un programme : karting, huîtres, casino. Tu dors deux jours.','m14 s-2 r3']]],
['rdv',24,58,[1,1],'cafe','Même heure, même table','Un café plein. Quelqu\'un te laisse sa chaise et te dit : « Même heure, même table, l\'an prochain ? » Et disparaît.','Même heure, même table, dans un an',[
 ['Dire « d\'accord »','@coffee.o','m4','Tu notes la date sur un ticket de caisse. Tu ranges le ticket trop bien.'],
 ['Noter la date, sans rien promettre','@calendar.b','m2','Tu la notes au crayon. Puis tu repasses au stylo.'],
 ['Rire et passer à autre chose','@smiley-wink.y','m2','Tu en parles à tout le monde, quand même.']],[null,null,null]],
['depart',30,70,[1,2],'bureau','Le carton du bureau','Un collègue part à la retraite et te laisse un carton. « Tu l\'ouvriras quand tu en auras marre. »','Un carton à ouvrir « quand tu en auras marre »',[
 ['L\'ouvrir le jour même','@package.o','c1 m2','Dedans, un autre carton, plus petit. « Déjà ? Non. Pas déjà. »'],
 ['Le glisser sous ton bureau','@package.b','m3','Tu poses les pieds dessus. C\'est étonnamment réconfortant.'],
 ['Le secouer longtemps','@hand.y','m3','Ça fait « cling ». Puis « meuh ».']],[
 ['Tu ouvres le deuxième carton. Une paire de chaussons, une photo de la mer et un numéro de téléphone. « Appelle, on a une place à table. » Tu appelles.','m13'],
 ['Un lundi, tu en as marre. Tu ouvres. Une paire de chaussons, une photo de la mer, un mot : « Va la voir. Ils tiendront bien une semaine. » Ils tiennent.','m14 s4'],
 ['Une clochette, une vache en plastique, un mot : « À faire sonner quand une réunion dure trop. » Tu la fais sonner. On t\'applaudit.','m13 r6']]]];
/* deux histoires qui peuvent changer ta vie pour de bon */
const seul=()=>!S.P.some(p=>p.k==='couple'&&p.v);
const nouveau=(k,rel)=>{const f=k==='couple'?!masc({look:S.look,n:S.nom})?0:1:R()<.5?1:0,n=pick((k==='couple'?f:R()<.5)?PF:PG),a=Math.max(19,Math.min(80,S.age+AN(-3,3))),p=gens(k,n,a,rel);return p&&p.n?p:S.P.at(-1)};
const RENC={
 bus:i=>[`Un an de bus, onze livres en commun. ${['Vous finissez le douzième à la même page, au même feu rouge.','Page 142 du nouveau livre, un mot, une autre écriture : « Le facteur disait la vérité. Café ? »','« J\'avais tort », dit la voix à côté de toi. « C\'est moi qui ai pleuré. »'][i]}`],
 rdv:i=>[`Un an après, même heure. ${['La table est prise, par la même personne. Elle avait commandé deux cafés.','Tu passes « par hasard ». Tu portes ta plus belle chemise. La personne aussi.','Tu passes devant sans y penser. On frappe à la vitre, de l\'intérieur. Deux cafés, dont un froid.'][i]}`]};
const par9=id=>L.find(x=>x[0]===id),px9=p=>({pic:p});
const LIEU={cafe:'cuisine',maison:'salon'};
DLG.sv9=q=>{const e=par9(q.id);return{w:LIEU[e[4]]||e[4],k:e[5],neutre:1,log:'ev',t:e[6],c:e[8].map((c,i)=>Object.assign([c[0],()=>{const d=AN(...e[3]);(S.sv??=[]).push({id:e[0],p:i,a:S.age,y:S.age+d});return[c[3],applique(c[2])]}],px9(c[1])))}};
/* la réponse : la même histoire, plus tard. On te rappelle ce que tu avais fait. */
const DUOS=[[['Garder ça pour toujours','','Ça ne changera rien au monde. Ça change ta journée.','@heart.r'],['Le raconter ce soir, à table',' r2','Tu fais toutes les voix. Personne ne te croit. C\'est encore mieux.','@chat-circle.b']],
[['Le noter quelque part',' c1','Tu retrouveras ce papier dans vingt ans, au fond d\'une poche.','@pencil-simple.y'],['Appeler quelqu\'un, tout de suite',' r2','« Tu ne vas jamais me croire. » On ne te croit pas. On t\'écoute quand même.','@phone.g']],
[['Rester là un moment',' s1','Dix minutes. Peut-être vingt. Tu rates quelque chose. Tant pis.','@coffee.o'],['Rire, sans pouvoir t\'arrêter',' m2','Des gens se retournent. Deux d\'entre eux se mettent à rire aussi. Sans savoir.','@smiley.y']],
[['Prendre une photo',' m1','Elle est floue. C\'est la meilleure de l\'année.','@camera.b'],['N\'en parler à personne',' m2','Il faut bien avoir un secret qui fait du bien.','@lock-simple.p']]];
DLG.sv9b=q=>{const e=par9(q.id),n=Math.max(1,S.age-q.a),il=n>1?`Il y a ${n} ans`:'L\'an dernier',fait=e[8][q.p][0];
 if(RENC[e[0]]){const t=RENC[e[0]](q.p)[0],s=seul()&&S.age>=19;return{w:LIEU[e[4]]||e[4],k:`${il} : ${e[5].toLowerCase()}`,neutre:1,log:'ev',t,c:[...(s?[Object.assign(['Rester jusqu\'à la fermeture',()=>{const p=nouveau('couple',64);note(`${p.n} entre dans ta vie. Tout est parti de : « ${e[7]} ».`,'cle');S.eR=p.i;return[`« Au fait, c'est ${p.n}. » « Au fait, c'est ${S.nom}. » Vous riez. Dehors, il fait nuit depuis longtemps.`,applique('m16 r3')]}],px9('@heart.r'))]:[]),Object.assign(['Commander la même chose',()=>{const p=nouveau('ami',66);note(`${p.n} entre dans ta vie. Tout est parti de : « ${e[7]} ».`,'cle');return[`« ${p.n}. » « ${S.nom}. » Vous avez déjà des sujets pour dix ans.`,applique('m11 r4')]}],px9('@coffee.o')),Object.assign(['Sourire, et laisser ça parfait','m8','Il y a des histoires qui n\'ont pas besoin de suite. Celle-là en fait partie. Tu la raconteras bien.'],px9('@smiley.y'))]}}
 let r=e[9][q.p];if(typeof r==='function')r=r(n);let t=r[0],fx=r[1];if(typeof t==='function')t=t(n);if(typeof fx==='function'){const z=fx();t+=' '+z[0];fx=z[1]}
 return{w:LIEU[e[4]]||e[4],k:`${il} : ${fait[0]==='«'?fait:fait[0].toLowerCase()+fait.slice(1)}`,neutre:1,log:'ev',t,c:DUOS[(S.gr+q.a+q.p*3+e[0].length)%DUOS.length].map(([l,g,t,ic])=>Object.assign([l,fx+g,n>5&&l[3]==='r'?'Tu commences par « il y a très longtemps ». Tout le monde se tait.':t],px9(ic)))}};
/* ---------- une lettre à la personne que tu seras */
DLG.let9=()=>({w:'chambre',k:'Une lettre pour plus tard',neutre:1,t:'Ta prof de français distribue des enveloppes. « Écrivez une phrase à la personne que vous serez à quarante ans. Je les posterai. Je tiens toujours parole. »',log:'ev',c:[Object.assign(['Écrire ta phrase',()=>{page='let9';return null}],px9('@pencil-simple.y')),Object.assign(['« N\'oublie pas de rire »',()=>poste('N\'oublie pas de rire')],px9('@smiley.y')),Object.assign(['« Tu as un bateau, j\'espère »',()=>poste('Tu as un bateau, j\'espère')],px9('@sailboat.b'))]});
const poste=t=>{S.let9={t,a:S.age};note(`Une lettre, pour toi, à quarante ans : « ${t} ».`,'cle');return[`Tu fermes l'enveloppe. Tu écris ton nom, puis « 40 ans ». Ça te paraît impossible.`,applique('m4 c2')]};
FEU.let9=()=>`<span class="tag">Une lettre pour plus tard</span><p class="q">Une seule phrase. Tu la recevras à quarante ans.</p><div class="nln"><input id="let9i" maxlength="70" autocomplete="off" enterkeyhint="done" placeholder="Cher moi…" aria-label="Ta phrase"><button class="go" data-a="let9k">Fermer l'enveloppe</button></div>`;
A.let9k=()=>{let t=($('let9i')?.value||'').trim().replace(/[<>"«»]/g,'').replace(/[.\s]+$/,'').slice(0,70);if(!t){$('let9i')?.focus();return 1}t=t[0].toUpperCase()+t.slice(1);page='';const r=poste(t);dire(r[0],r[1],'chambre')};
DLG.let9b=()=>{const l=S.let9;return{w:'salon',k:`${S.nom}, ${S.age} ans`,neutre:1,log:'ev',t:`Une enveloppe, au milieu des factures. Ton écriture d'il y a ${S.age-l.a} ans. Une phrase : « ${l.t}. » Tu t'assois.`,c:[Object.assign(['La relire à voix haute',()=>{S.let9=null;return['Ta voix est plus basse que dans ton souvenir. La phrase, elle, n\'a pas changé.',applique('m14')]}],px9('@quotes.y')),Object.assign(['Répondre',()=>{S.let9=null;return['« Ça va. Pas comme prévu. Mieux, par endroits. » Tu ne sais pas où la poster. Tu la ranges avec la première.',applique('m12 c3')]}],px9('@pencil-simple.g')),Object.assign(['Appeler ta prof de français',()=>{S.let9=null;return['Elle a 81 ans. « J\'en ai posté 1 400 », dit-elle. « Vous êtes la quatrième personne à m\'appeler. » Vous parlez deux heures.',applique('m13 r4')]}],px9('@phone.b'))]}};
/* ---------- un pari, vérifié sur ta vraie vie */
const PARI=[['En couple','@heart.r',()=>!seul()],['Avec un animal','@paw-print.o',()=>S.P.some(p=>p.k==='animal'&&p.v)],['Avec un métier que j\'aime','@briefcase.b',()=>!!S.job&&S.m>55],['Très loin d\'ici, dans un autre pays','@island.g',()=>!chezO()],['Avec un enfant','@baby.p',()=>S.P.some(p=>p.k==='enfant')]];
DLG.par9=q=>{const p=par(q.i);return{w:'soiree',k:'Le pari',neutre:1,log:'ev',t:`« Dans cinq ans, tu seras où ? » demande ${p?.n||'un ami'}. « Dis une chose. Une seule. On parie un dîner. »`,c:q.o.map(j=>Object.assign([PARI[j][0],()=>{(S.sv??=[]).push({id:'pari',j,i:q.i,a:S.age,y:S.age+5});return['Vous crachez dans vos mains. Vous le regrettez aussitôt. Vous les serrez quand même.',applique('m5')]}],px9(PARI[j][1])))}};
DLG.par9b=q=>{const p=par(q.i),n=p?.v?p.n:'Ton pote',v=PARI[q.j][2]();return{w:'cuisine',k:'Il y a cinq ans, un pari',neutre:1,log:'ev',t:v?`« ${PARI[q.j][0]} », tu avais dit. ${n} fait le tour de ta vie, soupire, et sort sa carte bleue. Tu avais raison.`:`« ${PARI[q.j][0]} », tu avais dit. ${n} ne dit rien. ${n} commande le plat le plus cher de la carte. Tu as perdu. Mais regarde tout ce qui est arrivé à la place.`,c:v?[Object.assign(['Prendre deux desserts','m12 r2','Un pour toi. Un pour la personne que tu étais.'],px9('@cake.r')),Object.assign(['Parier encore cinq ans',()=>{(S.sv??=[]).push({...q,d:undefined,id:'pari',a:S.age,y:S.age+5});return['« Pareil, dans cinq ans ? » « Pareil. » Cette fois, pas de crachat.',applique('m10')]}],px9('@handshake.b'))]:[Object.assign(['Payer avec le sourire','e-90 m9','Le dessert arrive avec deux cuillères.'],px9('@coins.y')),Object.assign(['Quitte ou double, dans cinq ans',()=>{(S.sv??=[]).push({...q,d:undefined,id:'pari',a:S.age,y:S.age+5});return['« Tu vas perdre encore. » « On verra. » C\'est exactement pour ça qu\'on continue.',applique('m8')]}],px9('@handshake.b'))]}};
/* ---------- chaque année : une réponse arrive, ou une porte s'ouvre */
const an0=annee;annee=function(...z){const r=an0.apply(this,z);try{if(!S||S.fin||S.pris>0)return r;const a=S.age;S.sv??=[];S.sV??=[];
 const du=S.sv.find(x=>x.y<=a);if(du){S.sv.splice(S.sv.indexOf(du),1);if(S.q.length>1&&S.q.at(-1).d==='ev')S.q.pop();S.q.push({...du,d:du.id==='pari'?'par9b':par9(du.id)?'sv9b':DLG[du.id]?du.id:'sv9b'});return r}
 if(a>=40&&S.let9){if(S.q.length>1&&S.q.at(-1).d==='ev')S.q.pop();S.q.push({d:'let9b'});return r}
 if(a>=15&&a<=17&&!S.let9&&!S.f.let9&&(a>15||R()<.4)&&S.q.length<4){S.f.let9=1;if(S.q.length>1&&S.q.at(-1).d==='ev')S.q.pop();S.q.push({d:'let9'});return r}
 if(S.q.length>1)return r;
 if(a>=20&&a<=58&&!S.f.pari&&R()<.09){const f=S.P.filter(p=>p.k==='ami'&&p.v)[0];if(f){S.f.pari=a;const o=PARI.map((_,i)=>i).filter(i=>!PARI[i][2]()).sort(()=>R()-.5).slice(0,3);if(o.length>2){S.q.push({d:'par9',i:f.i,o});return r}}}
 const court=S.sv.filter(x=>x.y-a<=3).length;if(court<1&&R()<.5){const E=L.filter(e=>a>=e[1]&&a<=e[2]&&!S.sV.includes(e[0])&&!(e[0]==='depart'&&!S.job));if(E.length){const e=pick(E);S.sV.push(e[0]);S.q.push({d:'sv9',id:e[0]})}}}catch(e){console.warn('suivre',e)}return r};
/* ---------- la ligne « à suivre », sur l'accueil */
const attend=()=>{const a=S.age,Q=[...(S.sv||[])].sort((x,y)=>x.y-y.y),o=[];const s=Q.find(x=>x.y-a<=4&&x.id!=='pari');if(s)o.push([par9(s.id)?.[7],'@hourglass-medium.y']);
 const e=S.P.find(p=>p.k==='enfant'&&p.v&&[0,1,5,9,17].includes(p.a));if(e)o.push([[`${e.n} va bientôt marcher`,`${e.n} cherche son premier mot`,,,,`${e.n} aura six ans, et veut un vélo`,,,,`${e.n} aura dix ans. Déjà.`,,,,,,,,`${e.n} aura dix-huit ans`][e.a],'@baby.b']);
 const p=Q.find(x=>x.id==='pari'&&x.y-a<=2);if(p)o.push(['Un pari, et un dîner en jeu','@handshake.b']);if(S.let9&&a>=37&&a<40)o.push(['Une lettre t\'attend, quelque part','@envelope-simple.y']);if([17,29,39,49,59,69,79,89,99].includes(a))o.push([`L'an prochain, tu as ${a+1} ans`,'@cake.r']);if(!o.length){const l=Q.find(x=>x.y-a>4&&x.id!=='pari');if(l&&a%3===0)o.push([par9(l.id)?.[7],'@hourglass-medium.y'])}
 return o.filter(x=>x[0])[0]};
globalThis.attend9=attend;
const vue0=vue;vue=function(){vue0();document.querySelector('.sui9')?.remove();if(!S||S.fin||page||S.q.length||S.res||S.tab!=='vie'||S.age<1)return;const x=attend();if(!x)return;const t=$('titre')||document.querySelector('.ti9'),j=document.querySelector('.ja21');if(!j)return;const d=document.createElement('p');d.className='sui9';d.innerHTML=`${px(x[1])}<span><small>À suivre</small>${esc(x[0])}</span>`;j.before(d)};
Object.assign(TIE18,{let9:'Une lettre pour plus tard',let9b:'La lettre de tes 17 ans',par9:'Le pari',par9b:'Un pari à vérifier'});
const eta0=etat9;etat9=function(){eta0();if(page==='let9')document.body.dataset.e='ev'};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target?.id==='let9i'){e.preventDefault();e.stopPropagation();if(A.let9k()!==1)vue()}});
if(S||page)vue();
})();
