/* Les pictos : une seule famille de pictogrammes (Phosphor Icons, MIT), dans nos couleurs. On les écrit avec un caractère ou avec @nom.couleur. */
const hexP=e=>[...e].map(c=>c.codePointAt(0).toString(16)).filter(h=>h!=='fe0f').join('-'),px=(e,c='')=>{if(!e)return'';if(e[0]!=='@'){const h=hexP(e);if(/^1f1[ef].-1f1/.test(h))return`<img class="px dra${c?' '+c:''}" src="p/${h.split('-').map(x=>String.fromCharCode(parseInt(x,16)-0x1f1e6+97)).join('')}.svg" alt="" decoding="async" draggable="false">`;e='@'+(PI9[h]||'dot.n')}const n=e.slice(1,-2);return`<svg class="px p-${e.at(-1)}${c?' '+c:''}" aria-hidden="true"><use href="#i-${n}"/></svg>`};
/* les icônes du jeu */
const IE={liste:'🧾',cochon:'🐷',courbe:'📈',eclair:'⚡',maison:'🏠',tour:'🏢',diamant:'💎',auto:'🚗',carte:'💳',coeur:'💪',ticket:'🎟️',plume:'📝',tel:'📱',chapeau:'👒',avion:'✈️',gens:'👪',patte:'🐾',de:'🎰',balance:'⚖️',masque:'🕶️',sablier:'⏳',poste:'💼',casque:'🎧',ecole:'🎓',urne:'🗳️',outil:'🔧',loupe:'🔍',ballon:'⚽',note:'🎵',pinceau:'🎨',photo:'📷',manette:'🎮',gateau:'🎂',feuille:'🌱',pion:'♟️',montagne:'⛰️',roue:'🛹',etoile:'⭐',aiguille:'🧵',carte2:'🃏',peigne:'💇',canape:'🛋️',coupe2:'🏆',plan:'🗺️',cafe:'☕',halt:'🏋️',feuillu:'🌳',croix:'🏥',cle:'🔑',sac2:'🛍️',train:'🚆',globe:'🌍',bouclier:'🛡️',loi:'📜',grue:'🏗️',main:'✋',cible:'🎯',ciseau:'✂️',reg:'⚙️'};
/* les activités */
const AE={jouer:'🪁',dessin:'🖍️',tele:'📺',betise:'🤪',lire:'📖',reviser:'📚',sport:'🏃',musique:'🎸',ecrire:'✍️',cuisiner:'🍳',reseaux:'🤳',sortir:'🎉',mediter:'🧘',medecin:'🩺',psy:'🛋️',benevole:'🤝',ticket:'🎫',plage:'🏖️',monde:'🌍',cine:'🍿',zoo:'🦁',musee:'🖼️',concert:'🎤',parcatt:'🎢',resto_g:'🍽️',boite:'🪩',spa:'💆',dents:'🦷',nage:'🏊',yoga:'🤸',rando:'🥾',peche:'🎣',echecs:'♟️',langue2:'💬',theatre:'🎭',jeuxv:'🎮',potag:'🌱',brico:'🔨',concours:'🎁',stade2:'🏟️'};
const JE={caisse:'🛒',livreur:'🚴',service:'🍽️',chantier:'👷',ferme:'🐄',boulange:'🥖',garage:'🔧',vente:'🛍️',pompier:'🚒',immo:'🏘️',police:'👮',cuisine:'👨‍🍳',compta:'🧮',prof:'👩‍🏫',soin:'💉',dev:'💻',graph:'🎨',presse:'📰',rh:'🤝',inge:'📐',avocat:'⚖️',conseil:'📊',cherche:'🔬',pilote:'👨‍✈️',medecin:'🩺',foot:'⚽',musique:'🎤',auteur:'📖',influence:'🤳',etoile:'🌟',menage:'🧹',entrepot:'📦',routier:'🚛',accueil:'☎️',taxi:'🚕',peche:'🎣',elec:'💡',coif:'💇',armee:'🪖',agent:'🏛️',creche:'🍼',fleur:'💐',commercial:'🤝',banque:'🏦',kine:'💆',coach:'🏋️',agri:'🚜',social:'🫂',hotel:'🏨',cine:'🎬',video:'🎮',cyber:'🔐',data:'🤖',archi:'🏛️',psycho:'🧠',lycee_p:'🧑‍🏫',juge:'🧑‍⚖️',diplo:'🌐',pharma:'💊',officier:'⚓',finance:'💹',espace:'🛰️',veto:'🐶',chirurgie:'🏥',astro:'🧑‍🚀',acteur:'🎭',stream:'🎧',basket:'🏀',tennis:'🎾',combat:'🥊',course:'🏎️',humour:'🎙️',realis:'🎥',mannequin:'👠',magie:'🪄',dj:'🎛️',chefo:'🎼',radio:'📻',barman:'🍸',pol:'🗳️',securite:'🛡️',facteur:'📬',marin:'🚢',croisiere:'🛳️',bucheron:'🪓',paysage:'🌳',plombier:'🚿',menuis:'🪚',tatou:'🖋️',esthe:'💅',ambul:'🚑',dentiste:'🦷',sagef:'👶',optic:'👓',notaire:'📜',huissier:'📑',enquete:'🕵️',secret:'🕶️',inspecteur:'🧾',trader:'📈',actuaire:'🧮',assur:'☂️',achats:'🌐',produit:'📱',robot:'🦾',nucle:'☢️',defense:'🚀',meteo:'🌦️',archeo:'🏺',musee:'🖼️',biblio:'📚',interp:'🗣️',humani:'🫶',volcan:'🌋',soigneur:'🐘',vigne:'🍇',parfum:'🧴',chocolat:'🍫',cirque:'🎪'},
EE={cap_c:'🥐',cap_m:'🔧',bts:'🤝',lettres:'📚',droit:'⚖️',sci:'⚙️',com:'📊',art:'🎨',soin:'💉',med:'🩺',cap_e:'💡',cap_h:'💇',btsa:'🚜',hotel:'🏨',but:'💻',mi:'🤖',staps:'🏃',psy:'🧠',archi:'📐',iep:'🏛️',journ:'📰',mil:'🪖',pharma:'💊',veto:'🐶',prepa:'📖',gei:'🚀',gec:'💼',mag:'🧑‍⚖️',const:'🎼'},
VE={scoot:'🛵',old:'🚙',comp:'🚗',van:'🚐',sport:'🏎️',velo:'🚲',elecv:'🔌',moto:'🏍️',voil:'⛵',classe:'🚘',heli:'🚁',yacht:'🛥️',jet:'🛩️'},
BE={truck:'🍕',appli:'📱',studio:'🎙️',gym:'🏋️',agence:'📣',resto:'🍽️',bar:'☕',epic:'🥕',garagee:'🔧',ecom:'📦',btp:'🏗️',jeux:'🎮',creche:'🍼',cabinet:'🤝',hotelb:'🛏️',mode:'👗',prod:'🎬',secu:'🔐',transp:'🚚',burger:'🍔',bijx:'💍',solaire:'☀️',hotelg:'🏨',zoo:'🦁',labop:'🧪',casinob:'🎰',club:'⚽'},
OE={paris:'🇫🇷',corse:'🏝️',rome:'🇮🇹',alger:'🇩🇿',lisb:'🇵🇹',maro:'🇲🇦',isla:'🇮🇸',ny:'🇺🇸',jap:'🇯🇵',kenya:'🇰🇪',perou:'🇵🇪',aus:'🇦🇺',ant:'🇦🇶',esp:'🚀'},
PE={foot:'⚽',danse:'💃',guitare:'🎸',chant:'🎤',dessin:'🎨',photo:'📷',jeu:'🎮',theatre:'🎭',patisserie:'🧁',jardin:'🌻',echecs:'♟️',escalade:'🧗',skate:'🛹',astro:'🔭',couture:'🧵',magie:'🪄'},
DE_={metro:'🚇',etal:'🛒',faux:'👜',arn:'🎭',fisc:'🧾',camb:'🏚️',braq:'💎'},NE={chien:'🐕',chat:'🐈',poule:'🐔',lapin:'🐇',tortue:'🐢',cheval:'🐎'},
CE={casq:'🧢',bonn:'🧶',chap:'🎩',pail:'👒',ber:'🎨',fleu:'💐',sol:'🕶️',ron:'👓',ech:'🧣',noe:'🎀',ann:'💛'},
RE={or1:'📿',perle:'🦪',bou:'💎',bag:'💍',diam:'💎',cour:'👑',mon1:'⌚',mon2:'⌚',mon3:'⌚',tab1:'🖼️',tab2:'🖼️',tab3:'🖼️',scul:'🗿',vin:'🍷',bd:'📔',guit:'🎸',mete:'☄️',dino:'🦖',snk:'👟',rolls:'🚘'},
FE={studio:'🏢',vill:'🏡',t3:'🏢',pav:'🏠',mer:'🌊',chat:'🏰',terr:'🟩',park:'🅿️',imm:'🏘️',chalet:'🏔️',hotelp:'🏛️',ile:'🏝️'},
DRA={fr:'🇫🇷',it:'🇮🇹',pt:'🇵🇹',ch:'🇨🇭',ca:'🇨🇦',us:'🇺🇸',ae:'🇦🇪',jp:'🇯🇵',br:'🇧🇷',sn:'🇸🇳',dz:'🇩🇿',es:'🇪🇸',de:'🇩🇪',gb:'🇬🇧',be:'🇧🇪',nl:'🇳🇱',se:'🇸🇪',no:'🇳🇴',ie:'🇮🇪',gr:'🇬🇷',pl:'🇵🇱',ma:'🇲🇦',tn:'🇹🇳',eg:'🇪🇬',ci:'🇨🇮',cm:'🇨🇲',ke:'🇰🇪',za:'🇿🇦',tr:'🇹🇷',in:'🇮🇳',cn:'🇨🇳',kr:'🇰🇷',th:'🇹🇭',vn:'🇻🇳',id:'🇮🇩',sg:'🇸🇬',au:'🇦🇺',nz:'🇳🇿',mx:'🇲🇽',ar:'🇦🇷',co:'🇨🇴'};
/* les coups de main */
const MIE9=['@plant.g','@translate.b','@confetti.k','@dog.m','@screwdriver.o','@gift.r','@pencil-line.y','@microphone-stage.p','@call-bell.y','@palette.p','@person-simple-run.o','@cooking-pot.o','@laptop.b','@microphone.p','@map-trifold.g','@film-slate.n','@math-operations.b','@piano-keys.n'];
/* chaque réponse a son picto, trouvé dans ses mots : début de mot, « _ » pour une espace ou une fin de mot. Le premier qui convient gagne. */
const MOTP=`🐕 gratter derriere_l_oreille
🙅 refus dire_non declin renonc jamais_ non_ ne_pas_y_aller ne_pas_repond ne_pas_lire t_en_passer passer_ton_ pas_le_temps annul ceder_ _pas_pour ne_viens_pas ca_ne_te_regarde
😇 avou dire_la_verite tout_dire dire_ce_que assum reconnai honnet parler_vrai dementi _la_verite tout_reconn
🙏 pardon s_excus t_excus merci_ remerci prier
🤥 mentir nier_ accus invent enjoliv embell pretext faire_semblant faire_comme_si comme_si simul dire_que_ exager improvis trouver_une_excuse
🤫 te_taire se_taire ne_rien_dire discret secret chuchot regarder_ailleurs pour_toi rien_du_tout ne_rien_ silence en_silence
🫣 cacher te_cacher derriere sous_la_table te_glisser
⚖️ avocat procedur justice proces_ contest notaire recommande_ plainte mediation preuves attaquer_en temoign tranche
🚔 police commissariat gendarm
🚒 pompier 
🩺 medecin docteur kine_ psy_ hopital protocole gestes audition soigner operer therap
🍼 bebe nounou creche berc baby triples
🐝 ruche apicult
🐕 chien_ chiens gamelle promener le_promen
🐈 chat_ chats
🐔 poule canard oies
🐄 vache
🐎 cheval poney
🐸 grenouill
🐑 mouton
🦁 lion_
🐾 adopter l_adopter animal
💋 embrass bisou
💘 amour amoureu maria epous premier_rendez la_rose romant
🤗 calin serrer consol caress tendre_les_bras mamie accueill heberg
🍕 pizza
🥞 crepe
🍦 glaces glace_
🍰 gateau dessert tarte_ dragee
🍪 biscuit chocolat bonbon
🍟 frites chips
🍓 fraise framboise abricot pomme_ confiture
🧀 fromage raclette moutarde
🥦 epinard legume lentille brocoli oignon
🥖 pain_ baguette boulanger
🥛 yaourt lait_
🍝 pates
👨‍🍳 cuisin recette plat farine festin dinde menu_ fourneau
🍽️ manger gouter dejeuner diner_ resto repas buffet mordre croquer avaler cantine sandwich couvert fourchette petit_dej lecher gourm
☕ cafe_ the_
🍷 verre_ vin_ apero biere boire_
😴 dormir coucher recoucher sieste reposer repos_ rendormir une_nuit_ fermer_les_yeux lit_
💃 danser danse_ piste
🎤 chanter chante karaoke ballade solo_ duo_ play_back sono_ chorale bababa
🎵 piano violon tuba triangle guitare musique concert disque basse_ fosse gradins
⚽ foot
🏀 ballon
💞 se_battre_pour battre_pour_vous
🥋 judo se_battre le_battre combat bagarre
🏊 natation piscine nager plonger brassards
🚲 velo pedal
🏋️ entrainer t_entrain course_a_pied marathon muscul
🎭 theatre scene_ spectacle clown grimace imiter loucher deguis momie role_ coulisse
♟️ echecs echiquier
🎲 carte_ cartes jouer jeux_ jeu_ bille tournoi tombola tricher chamboule_tout partie_
💻 ordinateur internet wifi appli_ cliquer onglet code_ ecran site_ mail
📸 photo 
🎥 film video enregistr episode montage 
🎨 dessin peindre peinture fresque feutre crayon logo_ tableau teindre fluo poterie
📞 telephon appeler rappeler appel_ raccroch sonner decroch coucou
📱 publier poster commentaire notification bloquer reseaux
✉️ message envoy lettre un_mot mot_ texte_ courrier
✍️ signer contrat ecrire noter liste_ discours poeme carnet copier recopier memoires rediger mots_croises planning rayer
📚 reviser apprendre cours_ devoirs lecon etud ecole classe diplome formation stage maitresse cdi_ tuto bilan anglais italien langue astronom professeur plans
📖 lire_ livre_ livres chapitre notice page_ panneau
🏆 gagner champion defi_ victoire medaill talent_ faire_mieux percer
🏦 invest placer assurance preter emprunt livret banque financ devis geometre agrement
🏷️ vendre vente vide_grenier marche_ stand_ buvette prix_ brocante deux_euro
🛒 acheter racheter commander louer_ friperie faire_des_reserves
💶 € argent payer paye_ pourboire cagnotte augmentation prime_ salaire loyer gratuit centimes compter_ calcul comptable chiffres
🎁 offrir cadeau donner partager distribu transmett leguer apporter rendre_ remettre ramasser
✈️ voyag parachute avion printemps ete_prochain
🏖️ plage mer_ ile_ naviguer bateau a_l_eau maillot
⛰️ montagne neige luge bonhomme auvergne premieres_traces
⛺ camping tente_ cabane cour_
🚆 train_ gare_ bus_ metro
🚗 voiture conduire volant rouler klaxon garage controle_tech depanneu frein permis gps capot
🎉 feter fete_ inviter organis soiree surprise festival voeu chenille anniversaire souffler
🌱 jardin planter arbre fleur plante herbe arroser tondre cueillir deterrer chene
✂️ couper ciseaux coiff cheveux
👕 robe_ vetement manteau chaussure tenue_ costume chaussette bonnet pyjama lunettes manche_ en_noir sac_
🔨 reparer construi bricol outil menuis recoller reconstrui renover travaux refaire atelier fabriqu bassine installer creuser pomper
🔍 chercher enquet verifi indice fouill expert trouver dechiffr controle inspect retrouver ouvrir_ l_ouvrir rouvrir trier allumer lumiere calculer
😂 rire_ ris_ sourire blague humour plaisant betise tarte
😭 pleur sanglot eternuer
😤 crier hurler gronder claquer raler taper frapper exiger reclamer confisqu interdi attaquer harceler bouder pousser lancer_ le_lancer
👂 ecouter
❓ demander question pourquoi conseil avis_ se_mefier te_mefier interview
📣 prevenir alerter signaler protester petition greve mobilis journaliste annoncer bataille blocage
🗳️ voter vote_ elire
💬 parler discut debat expliquer repondre raconter dire_ convaincre parole saluer bonjour conversation interposer signe_ presenter en_face discussion maman papa ecouter lever_le_doigt sujet
🤝 aider aide_ soutenir accompagn defen sauver ensemble avec_ equipe partenariat collegue main_ embaucher recommander benevol echanger confiance arbitr rejoindre recrut connaissance feliciter quartier a_deux
💡 negocier proposer accord_ compromis condition regle idee
💼 travail bureau poste_ patron chef entretien reunion client job_ carriere mission direction rh_ extras
🏠 rentrer maison chez_ studio coloc appartement chambre ranger retraite
🏃 courir fuir partir filer sauter foncer vite_ evader quitter sortir descendre grimper esquiver demi_tour passer_par premier_pas foncer
⏳ attendre patient plus_tard laisser_passer laisser_filer laisser_faire laisser_courir demain prochaine reflech du_temps lundi veiller jusqu_a_l_aube pour_l_instant
🧘 respirer calme doucement lentement raisonnabl prudemment mediter t_asseoir asseoir rester tranquille
🗑️ jeter supprim poubelle effac debranch eteindre detrui laisser_tomber arreter arracher demission vider rincer
👀 regarder observer visiter voir_ admirer surveiller montrer contempler essayer tester passer_les afficher fixer
🔒 garder conserv encadrer
👍 accepter oui_ d_accord bien_sur y_aller particip t_inscrire t_y_ au_bout suivre entrer toucher appuyer continuer tenir recommenc tout_donner encore commencer repeter revenir finir vers_ passer_ aller_ utiliser faire_
🎯 risqu tenter oser pari`.split('\n').map(l=>{const[e,...w]=l.trim().split(' ');return[e,w.map(x=>' '+x.replace(/^_/,'').replace(/_/g,' '))]});
const normP=t=>' '+String(t).replace(/<[^>]*>/g,'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/€/g,' € ').replace(/œ/g,'oe').replace(/[^a-z€ ]+/g,' ').replace(/ +/g,' ').trim()+' ';
const picC=t=>{const n=normP(t);for(const[e,W]of MOTP)for(const w of W)if(n.includes(w))return e;return'👉'};
