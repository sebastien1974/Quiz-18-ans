// ============================================================
//  LES 40 QUESTIONS DU QUIZ DE NOËL
//  Pour corriger un texte : modifiez seulement ce qui est entre
//  les guillemets droits "…", sans toucher aux virgules.
//
//  qui : la ou les personnes concernées (100 points pour elles et
//        pour leur moitié, 150 pour les autres). "noel" = 200 points.
//  a   : les 4 réponses, LA PREMIÈRE EST TOUJOURS LA BONNE
//        (elles sont mélangées automatiquement à l'écran).
//  vf  : true = la bonne réponse est « Vrai », false = « Faux ».
//  n   : le petit commentaire affiché avec la réponse.
// ============================================================
window.QUESTIONS = [
  // ---------- AURIANE (6) ----------
  { qui: ["auriane"], q: "Comment s'appelle le doudou lapin d'Auriane ?",
    a: ["Pilou", "Panpan", "Carotte", "Civet à la moutarde"], n: "Pilou va bien, merci pour lui." },
  { qui: ["auriane"], q: "Quand elle était petite, où la famille a-t-elle réussi à perdre Auriane ?",
    a: ["Au Futuroscope", "Au parc Astérix", "Au marché de Noël d'Arras", "Au rayon surgelés de chez Leclerc"], n: "On l'a retrouvée. Enfin… on a retrouvé quelqu'un." },
  { qui: ["auriane"], q: "Comment s'appellent les trois cochons d'Inde d'Auriane ?",
    a: ["Plume, Aristide et Céleste", "Plume, Gaston et Céleste", "Riri, Fifi et Loulou", "Chipo, Merguez et Raclette"], n: "Aucun d'eux n'est au menu ce soir, promis." },
  { qui: ["auriane"], q: "Quelle phrase historique Maëva, sa copine de lycée, a-t-elle dite à Auriane ?",
    a: ["« Que Dieu te guide ! »", "« Que la Force soit avec toi ! »", "« Tu me dois cinq euros ! »", "« Rends-moi mon chargeur ! »"], n: "Un GPS aurait aussi fait l'affaire." },
  { qui: ["auriane"], q: "En équitation, Auriane montait sur Tornado, comme Zorro.",
    vf: false, n: "Faux : elle montait sur Ashka. Sans cape ni épée." },
  { qui: ["auriane"], q: "Auriane a fait son service civique dans un café associatif d'Arras appelé « La planque ».",
    vf: true, n: "Une planque, avec un frère gendarme : il fallait oser." },

  // ---------- BASTIEN (6) ----------
  { qui: ["bastien"], q: "Dans un café d'Arras, pendant un match de foot, comment Bastien a-t-il cassé la télé ?",
    a: ["D'un coup de poing dans l'écran", "En lançant sa chaussure", "En sautant de joie sur le comptoir", "En jouant une fausse note à la clarinette"], n: "L'arbitre n'a rien senti. La télé, si." },
  { qui: ["bastien"], q: "De qui Bastien a-t-il reçu une lettre d'amour enflammée ?",
    a: ["D'une prisonnière", "D'une collègue", "De sa prof de clarinette", "De la Mère Noël"], n: "Elle avait tout son temps pour écrire. Respire, Julie !" },
  { qui: ["bastien"], q: "Petit, quel était l'un des jeux préférés de Bastien avec son frère Gabin ?",
    a: ["L'enrouler dans une couette et le jeter dans l'escalier", "L'enfermer dans le coffre à jouets", "Le déguiser en renne", "L'échanger contre des cartes Pokémon"], n: "Voilà pourquoi Gabin sait plonger aussi bien dans ses buts." },
  { qui: ["bastien", "auriane"], q: "Bastien et Auriane ont failli mettre le feu à la maison pendant que leurs parents étaient partis voter.",
    vf: true, n: "Vrai, en faisant brûler du coton. Le taux de participation était… chaud." },
  { qui: ["bastien"], q: "Où Bastien a-t-il fait son école de sous-officier de gendarmerie ?",
    a: ["À Tulle", "À Rochefort", "À Saint-Tropez", "À Poudlard"], n: "Rochefort, c'était pour l'école de gendarme adjoint." },
  { qui: ["bastien"], q: "Comme tout bon gendarme, Bastien a un chien qui s'appelle Rex.",
    vf: false, n: "Faux : c'est Willy. Sauvez Willy !" },

  // ---------- GABIN (5) ----------
  { qui: ["gabin"], q: "Gabin a le permis mais pas de voiture. Laquelle a-t-il commandée au Père Noël dans ses rêves ?",
    a: ["Une Clio 6 verte", "Une Clio 6 rouge", "Une Peugeot 207 grise", "Le traîneau, avec les options"], n: "Regarde bien sous le sapin, Gabin. Non, plus bas. Non, rien." },
  { qui: ["gabin"], q: "Qu'est-ce que Gabin aime distribuer en cours de maths ?",
    a: ["Des cartons rouges", "Des bonnes réponses", "Des papillotes", "Des autographes"], n: "Pythagore : deuxième avertissement, expulsé." },
  { qui: ["gabin"], q: "Gabin a déjà lancé en arrière Hoxane, le chien de sa sœur.",
    vf: true, n: "Vrai. Rassurez-vous : Hoxane va bien !" },
  { qui: ["gabin"], q: "Au réveillon, que ne faut-il surtout pas servir à Gabin ?",
    a: ["Des choux de Bruxelles", "De la bûche à la vanille", "De la tarte au flan", "Une deuxième part de bûche à la vanille"], n: "Ni choux de Bruxelles, ni chou tout court." },
  { qui: ["gabin"], q: "Au SC Saint-Nicolas, Gabin joue avant-centre.",
    vf: false, n: "Faux : il est gardien de but. Saint Nicolas offre des cadeaux, Gabin jamais." },

  // ---------- SÉBASTIEN (6) ----------
  { qui: ["sebastien"], q: "Quelle a été la première voiture de Sébastien ?",
    a: ["Une Renault 18 gris métallisé", "Une Peugeot 205 rouge", "Une Citroën BX blanche", "Un traîneau d'occasion, 4 rennes fiscaux"], n: "Gris métallisé, s'il vous plaît : c'était la classe." },
  { qui: ["sebastien"], q: "Enfant, quel vêtement de Sébastien a pris feu à cause d'un briquet ?",
    a: ["Un gilet en laine orange", "Un pull de Noël avec un renne", "Un bonnet à pompon vert", "Une cape de Superman"], n: "Un orange déjà très flamboyant à l'origine." },
  { qui: ["sebastien"], q: "Comment s'appelle l'ours en peluche de Sébastien, offert par sa sœur Christelle ?",
    a: ["Neuneuil", "Nounours", "Patapouf", "Monsieur le Maire"], n: "Neuneuil n'a jamais été élu, mais il a sa voix au conseil." },
  { qui: ["sebastien"], q: "Pendant combien d'années Sébastien a-t-il dirigé la chorale « La Cécilienne » ?",
    a: ["20 ans", "10 ans", "5 ans", "Trois minuits chrétiens"], n: "Vingt ans à demander aux ténors de chanter moins fort." },
  { qui: ["sebastien"], q: "Sébastien a joué dans une troupe de théâtre qui s'appelait « Les meilleurs pour le pire ».",
    vf: true, n: "Vrai. Et aussi au « Grenier ». Il ne manquait que la cave." },
  { qui: ["sebastien"], q: "Pour réveiller la maison le matin de Noël, Sébastien peut jouer du trombone.",
    vf: false, n: "Faux : il joue du cor. Le résultat au réveil est le même." },

  // ---------- AURORE (6) ----------
  { qui: ["aurore"], q: "Quelle a été la première voiture personnelle d'Aurore ?",
    a: ["Une Ford Fiesta violette", "Une Renault Twingo verte", "Une Fiat Panda jaune", "Une citrouille tirée par Loucky"], n: "Violette ! On la retrouvait facilement sur le parking." },
  { qui: ["aurore"], q: "Enfant, comment Aurore s'est-elle fait un lumbago ?",
    a: ["En mettant ses chaussettes", "En faisant le grand écart", "En portant le sapin", "En soulevant une bûche au beurre"], n: "Un sport extrême, la chaussette." },
  { qui: ["aurore"], q: "Aurore sait faire le grand écart.",
    vf: true, n: "Vrai ! Une démonstration ? Non ? Après le dessert, alors." },
  { qui: ["aurore"], q: "Quelle pâtisserie fait craquer Aurore ?",
    a: ["Les Merveilleux de Fred", "Les macarons à la rose", "Les éclairs au café", "Le chou de Bruxelles à la chantilly"], n: "Fred, si tu nous regardes : merci." },
  { qui: ["aurore"], q: "À qui appartenait la portière de voiture qu'Aurore a défoncée ?",
    a: ["Aux grands-parents de Maxence", "Au voisin d'en face", "Au directeur de chez Leclerc", "Au Père Noël, garé en double file"], n: "Maxence est resté le copain de Bastien. Belle preuve d'amitié." },
  { qui: ["aurore"], q: "Dans l'orchestre familial, Aurore joue du triangle.",
    vf: false, n: "Faux : elle ne joue d'aucun instrument. Il faut bien un public !" },

  // ---------- JOLAN (5) ----------
  { qui: ["jolan"], q: "Quel élevage étonnant Jolan possède-t-il ?",
    a: ["Des fourmis", "Des escargots", "Des phasmes", "Des rennes nains d'Alsace"], n: "Des milliers d'invitées, et aucune n'aide à débarrasser." },
  { qui: ["jolan"], q: "Qu'est-il arrivé aux valises de Jolan près du lycée Robespierre, à Arras ?",
    a: ["Elles ont explosé", "Elles ont été volées", "Elles sont reparties seules en Alsace", "Loucky les a mangées"], n: "Conseil d'ami : ne lui confiez pas vos bagages." },
  { qui: ["jolan"], q: "Jolan a déjà été arrêté ! Au bout de combien de temps l'a-t-on relâché ?",
    a: ["Une heure", "Cinq minutes", "Une nuit entière", "Il est toujours recherché, chut…"], n: "Une heure et puis s'en va. Bastien, range tes menottes." },
  { qui: ["jolan"], q: "Jolan est un vrai Ch'ti pur jus.",
    vf: false, n: "Faux : il est alsacien ! Mais il apprend une expression d'ici chaque mois. On n'est pas à ça près !" },
  { qui: ["jolan"], q: "Quelle surprise Alya, le chat de Jolan, a-t-il réservée à tout le monde ?",
    a: ["On le croyait femelle, c'est un mâle", "Il aboie", "Il ne miaule qu'en alsacien", "Il a mangé toutes les fourmis"], n: "Alya assume très bien son prénom." },

  // ---------- NOËL (6) ----------
  { qui: "noel", q: "Quel renne du Père Noël est célèbre pour son nez rouge ?",
    a: ["Rodolphe", "Tornade", "Comète", "Loucky, avec un faux nez"], n: "Rodolphe, né en 1939. Il ne fait pas son âge." },
  { qui: "noel", q: "Quelle ville se surnomme la « Capitale de Noël » ?",
    a: ["Strasbourg", "Lille", "Reims", "Avesnes-le-Comte"], n: "Strasbourg… pour l'instant. Avantage Jolan !" },
  { qui: "noel", q: "Dans quelle ville se trouve le secrétariat du Père Noël de La Poste ?",
    a: ["Libourne", "Limoges", "Lourdes", "Saint-Nicolas-lez-Arras"], n: "À Libourne, en Gironde. Plus d'un million de lettres par an !" },
  { qui: "noel", q: "Quel jour fête-t-on la Saint-Nicolas ?",
    a: ["Le 6 décembre", "Le 1er décembre", "Le 13 décembre", "Le jour où Gabin arrête un penalty"], n: "Le 6 décembre, avec coquilles et chocolat chaud." },
  { qui: "noel", q: "« Vive le vent » se chante sur l'air de la chanson américaine « Jingle Bells ».",
    vf: true, n: "Vrai. L'air a été composé au XIXe siècle par James Pierpont." },
  { qui: "noel", q: "C'est Coca-Cola qui a inventé le costume rouge du Père Noël.",
    vf: false, n: "Faux : il s'habillait déjà en rouge avant les publicités de 1931, qui l'ont surtout rendu célèbre." }
];
