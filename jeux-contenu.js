// ===== LES JEUX DE SÉBASTIEN : tout ce qui se modifie facilement =====
// Garde bien les guillemets " " et les virgules. Une ligne = un élément.

window.TITRE = "Les jeux de Sébastien";

// ---------- DESSINE ET DEVINE ----------
window.MOTS = {
  facile: ["chat","maison","soleil","vélo","sapin","poisson","banane","lunettes","parapluie","escargot","fleur","bateau","pizza","chapeau","fantôme","avion","serpent","guitare","champignon","tortue","étoile","cœur","ballon","clé","carotte","papillon","bougie","glace","camion","araignée"],
  moyen: ["bonhomme de neige","pompier","château fort","girafe","moulin à vent","crocodile","tracteur","église","barbecue","trompette","kangourou","tour Eiffel","sirène","pirate","montgolfière","baguette magique","camping","footballeur","igloo","squelette","aspirateur","frites","dinosaure","brosse à dents","plongeur","facteur","ruche","cadenas","trottinette","toboggan"],
  difficile: ["galette des rois","embouteillage","mariage","coup de soleil","somnambule","chasse au trésor","karaoké","carnaval","gueule de bois","père Noël","mal de dents","élections","marché aux puces","contrôle technique","fil dentaire","bouchon de champagne","saut à l'élastique","avalanche","ronflement","magicien","orchestre","feu d'artifice","course en sac","chaise musicale","déménagement","photo de famille","pique-nique","cauchemar","vol à voile","télésiège"]
};

// ---------- LE BLUFF ----------
// q : la question   r : la vraie réponse   aussi : autres façons de l'écrire
// b : fausses réponses de secours          plus : le petit commentaire à la fin
window.BLUFF = [
  {q:"Quel est l'animal national de l'Écosse ?", r:"La licorne", aussi:["licorne"], b:["Le mouton à tête noire","Le blaireau"], plus:"Elle figure sur les armoiries royales d'Écosse."},
  {q:"En 1386, à Falaise en Normandie, qui a été jugé puis pendu en place publique ?", r:"Une truie", aussi:["un cochon","cochon","truie"], b:["Un épouvantail","Le bourreau lui-même"], plus:"Les procès d'animaux existaient bel et bien au Moyen Âge."},
  {q:"Avant la gomme en caoutchouc, avec quoi effaçait-on le crayon ?", r:"De la mie de pain", aussi:["mie de pain","du pain","pain"], b:["Un bout de couenne","De la cendre humide"]},
  {q:"Quelle forme ont les crottes du wombat ?", r:"Des cubes", aussi:["cube","carré","carrées","cubique"], b:["Des étoiles","Des anneaux"], plus:"C'est son intestin qui leur donne cette forme."},
  {q:"En 1816, le docteur Laennec invente le stéthoscope. En quoi était le tout premier ?", r:"En papier roulé", aussi:["papier","un rouleau de papier","un cahier roulé"], b:["En corne de vache","En os de poulet"]},
  {q:"Que collectionne un tyrosémiophile ?", r:"Les étiquettes de fromage", aussi:["étiquettes de fromage","boîtes de fromage"], b:["Les tickets de métro","Les tire-bouchons"]},
  {q:"Que collectionne un glycophile ?", r:"Les emballages de sucre", aussi:["les sucres","sachets de sucre","morceaux de sucre"], b:["Les empreintes digitales","Les boules à neige"]},
  {q:"En Suisse, on n'a pas le droit de posséder un seul individu de cet animal : il s'ennuierait. Lequel ?", r:"Le cochon d'Inde", aussi:["cochon d'inde","cobaye"], b:["La poule","Le poisson rouge"]},
  {q:"En 1783 à Versailles, un coq, un canard et quel autre animal s'envolent en montgolfière ?", r:"Un mouton", aussi:["mouton"], b:["Un singe","Le chien du roi"]},
  {q:"Que fabriquait Nintendo à ses débuts, en 1889 ?", r:"Des cartes à jouer", aussi:["cartes à jouer","jeux de cartes","cartes"], b:["Des éventails","Des baguettes"]},
  {q:"À l'origine, le papier bulle devait servir de…", r:"Papier peint", aussi:["tapisserie","du papier peint"], b:["Rideau de douche","Matelas de camping"]},
  {q:"En Angleterre, au temps des usines, en quoi consistait le métier de « knocker-up » ?", r:"Réveiller les gens en tapant aux fenêtres", aussi:["réveiller les gens","réveilleur"], b:["Assommer les rats","Enfoncer les pavés"]},
  {q:"En anglais, comment appelle-t-on un groupe de corbeaux ?", r:"Un meurtre", aussi:["meurtre","murder"], b:["Un parlement","Un complot"], plus:"« A murder of crows »."},
  {q:"Que mesure l'échelle de Bristol ?", r:"La consistance des selles", aussi:["les selles","le caca","les crottes"], b:["La force des ronflements","La hauteur des marées"]},
  {q:"Comment s'appelle le petit embout rigide au bout d'un lacet ?", r:"Un ferret", aussi:["ferret"], b:["Un piquot","Une aiguillette"]},
  {q:"Sur ton corps, qu'appelle-t-on la lunule ?", r:"La demi-lune blanche de l'ongle", aussi:["demi-lune de l'ongle","le blanc de l'ongle"], b:["Le creux du menton","Le pli du coude"]},
  {q:"Que veut dire « callipyge » ?", r:"Qui a de belles fesses", aussi:["belles fesses","qui a de grosses fesses"], b:["Qui écrit très mal","Qui marche en canard"], plus:"Comme la célèbre Vénus callipyge."},
  {q:"Qu'est-ce que l'apocoloquintose ?", r:"La transformation en citrouille", aussi:["transformation en citrouille","se transformer en citrouille"], b:["La peur de la fin du monde","L'art de couper le melon"], plus:"Le mot vient d'une moquerie de Sénèque contre l'empereur Claude."},
  {q:"De quoi a peur une personne coulrophobe ?", r:"Des clowns", aussi:["clown","les clowns"], b:["Des courants d'air","Des couleuvres"]},
  {q:"De quoi a peur une personne hexakosioihexekontahexaphobe ?", r:"Du nombre 666", aussi:["666","le chiffre 666","le nombre 666"], b:["Des mots trop longs","Des nids d'abeilles"]},
  {q:"En 1932, l'armée australienne part en guerre contre un animal… et échoue. Lequel ?", r:"L'émeu", aussi:["émeu","les émeus","émeus"], b:["Le lapin","Le crapaud"]},
  {q:"Le casu marzu est un fromage sarde. Que contient-il de très particulier ?", r:"Des asticots vivants", aussi:["asticots","des vers","vers"], b:["Du sable de plage","De l'encre de seiche"]},
  {q:"En Finlande, un célèbre championnat du monde consiste à courir en portant…", r:"Sa femme", aussi:["femme","son épouse","une femme"], b:["Une porte de sauna","Un renne empaillé"]},
  {q:"Aux Jeux olympiques de 1896, quelle récompense recevait le vainqueur ?", r:"Une médaille d'argent", aussi:["médaille d'argent","argent"], b:["Une chèvre","Un an d'huile d'olive"], plus:"Avec un rameau d'olivier. L'or pour le premier est venu ensuite."},
  {q:"Le drapeau du Mozambique montre un livre, une houe et…", r:"Une kalachnikov", aussi:["kalachnikov","un fusil","fusil","ak 47"], b:["Une noix de cajou","Une crevette"]},
  {q:"En 1896, combien de temps a duré la guerre entre le Royaume-Uni et Zanzibar ?", r:"Environ 40 minutes", aussi:["40 minutes","38 minutes","45 minutes"], b:["3 jours","Une nuit"]},
  {q:"Au carnaval de Dunkerque, que jette-t-on à la foule depuis le balcon de la mairie ?", r:"Des harengs", aussi:["harengs","hareng","des harengs fumés"], b:["Des gaufres","Des parapluies"]},
  {q:"De quelle couleur est la peau de l'ours polaire, sous ses poils ?", r:"Noire", aussi:["noir"], b:["Rose","Bleu clair"]},
  {q:"Que garde-t-on dans le grand coffre-fort creusé dans une montagne du Svalbard, en Norvège ?", r:"Des graines", aussi:["graines","semences","des semences"], b:["Du chocolat","Des timbres"]},
  {q:"Quel aliment servait de monnaie chez les Aztèques ?", r:"Les fèves de cacao", aussi:["cacao","le cacao","fèves de cacao"], b:["Le maïs soufflé","Le piment séché"]}
];

// ---------- BUZZER (dans les Duels rapides) ----------
// La PREMIÈRE réponse est toujours la bonne, l'écran les mélange tout seul.
window.BUZZER = [
  ["Combien de côtés a un hexagone ?","6","5","7","8"],
  ["Quelle est la capitale de l'Australie ?","Canberra","Sydney","Melbourne","Perth"],
  ["Quel instrument a 88 touches ?","Le piano","L'accordéon","L'orgue","Le clavecin"],
  ["Dans quel département se trouve Arras ?","Le Pas-de-Calais","Le Nord","La Somme","L'Aisne"],
  ["Quelle planète est la plus proche du Soleil ?","Mercure","Vénus","Mars","Jupiter"],
  ["Combien de joueurs par équipe sur un terrain de foot ?","11","10","12","9"],
  ["Qui a peint la Joconde ?","Léonard de Vinci","Michel-Ange","Raphaël","Botticelli"],
  ["Combien font 7 fois 8 ?","56","54","63","48"],
  ["Quel est le petit de la chèvre ?","Le chevreau","Le faon","L'agneau","Le cabillaud"],
  ["En quelle année l'homme a-t-il marché sur la Lune ?","1969","1965","1972","1959"],
  ["Quel fruit sert à faire le guacamole ?","L'avocat","Le citron vert","Le kiwi","La poire"],
  ["Quel est le plus grand océan ?","Le Pacifique","L'Atlantique","L'océan Indien","L'Arctique"],
  ["Combien y a-t-il de cases sur un échiquier ?","64","100","81","49"],
  ["Quel métal est liquide à température ambiante ?","Le mercure","Le plomb","L'étain","Le zinc"],
  ["Combien de cordes a un violon ?","4","5","6","3"],
  ["Quel est le cri du cerf ?","Il brame","Il glapit","Il blatère","Il hulule"],
  ["Quelle est la monnaie du Japon ?","Le yen","Le yuan","Le won","Le baht"],
  ["Combien de pattes a une araignée ?","8","6","10","12"],
  ["Quel animal est le plus rapide sur terre ?","Le guépard","Le lion","L'antilope","Le cheval"],
  ["Qui a écrit Les Misérables ?","Victor Hugo","Émile Zola","Honoré de Balzac","Alexandre Dumas"],
  ["Dans quel pays se trouve le Machu Picchu ?","Le Pérou","Le Mexique","La Bolivie","Le Chili"],
  ["Combien de minutes dans deux heures et demie ?","150","130","140","160"],
  ["Quelle famille d'instruments compte le cor ?","Les cuivres","Les bois","Les cordes","Les percussions"],
  ["Quel est le plus long fleuve de France ?","La Loire","Le Rhône","La Seine","La Garonne"]
];
