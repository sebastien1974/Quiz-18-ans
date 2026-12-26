// ============================================================
//  QUIZ D'HIVER DE LA FAMILLE BERTOUT : JOUEURS ET 40 QUESTIONS
//  Pour corriger un texte : modifiez seulement ce qui est entre
//  les guillemets droits "…", sans toucher aux virgules.
// ============================================================

//  LES PRÉNOMS ACCEPTÉS
//  duo  : sa moitié (100 points aussi quand la question parle d'elle)
//  joue : true = accepté, false = refusé (se coche aussi dans Réglages)
//  qui  : précision affichée seulement si deux joueurs ont le même prénom
window.JOUEURS = [
  { id: "claudie",   nom: "Claudie",   duo: "",          joue: true },
  { id: "sebastien", nom: "Sébastien", duo: "aurore",    joue: true },
  { id: "aurore",    nom: "Aurore",    duo: "sebastien", joue: true },
  { id: "gabin",     nom: "Gabin",     duo: "elsa",      joue: true },
  { id: "elsa",      nom: "Elsa",      duo: "gabin",     joue: true },
  { id: "bastien",   nom: "Bastien",   duo: "julieb",    joue: true },
  { id: "auriane",   nom: "Auriane",   duo: "jolan",     joue: true },
  { id: "christelle",nom: "Christelle",duo: "",          joue: true },
  { id: "nadia",     nom: "Nadia",     duo: "",          joue: true },
  { id: "julien",    nom: "Julien",    duo: "melanie",   joue: true },
  { id: "melanie",   nom: "Mélanie",   duo: "julien",    joue: true },
  { id: "louis",     nom: "Louis",     duo: "",          joue: true },
  { id: "julie",     nom: "Julie",     duo: "",          joue: true,  qui: "fille de Julien" },
  { id: "lilou",     nom: "Lilou",     duo: "",          joue: true },
  { id: "coralie",   nom: "Coralie",   duo: "morgan",    joue: true },
  { id: "morgan",    nom: "Morgan",    duo: "coralie",   joue: true },
  { id: "malo",      nom: "Malo",      duo: "",          joue: true },
  { id: "ambre",     nom: "Ambre",     duo: "",          joue: true },
  { id: "jolan",     nom: "Jolan",     duo: "auriane",   joue: false },
  { id: "julieb",    nom: "Julie",     duo: "bastien",   joue: false, qui: "de Bastien" }
];

//  LES QUESTIONS
//  qui : la ou les personnes concernées ; "noel" = 200 points ; "pdc" = Pas-de-Calais
//  a   : les 4 réponses, LA PREMIÈRE EST TOUJOURS LA BONNE (mélangées à l'écran)
//  vf  : true = la bonne réponse est « Vrai », false = « Faux »
//  e   : le dessin dans la boule à neige      n : le commentaire après la réponse
window.QUESTIONS = [
  // ---------- SÉBASTIEN ----------
  { qui: ["sebastien"], e: "👑", q: "Sébastien est né le même jour qu'un personnage très royal. Lequel ?",
    a: ["Louis XIV", "Napoléon Ier", "Henri IV", "Le Roi Lion"], n: "Un 5 septembre. L'un avait Versailles, l'autre a Avesnes-le-Comte." },
  { qui: ["sebastien"], e: "🐈", q: "Comment s'appelait le chat de Sébastien quand il était enfant ?",
    a: ["Wiskers", "Félix", "Moustache", "Croquette Ier"], n: "Wiskers : déjà bilingue, et toujours à l'heure pour la gamelle." },
  { qui: ["sebastien"], e: "🤕", q: "Enfant, qu'est-ce que Sébastien a reçu sur la tête, porté par sa sœur Nadia ?",
    a: ["Une casserole de lait bouillant", "Un saladier de pâte à crêpes", "Une boule de neige de 3 kilos", "La fève de la galette"], n: "Nadia, on t'aime bien, mais c'est quelqu'un d'autre qui servira le chocolat chaud." },
  { qui: ["sebastien"], e: "🧱", q: "Avant d'accompagner les gens au Département, Sébastien a travaillé dans les matériaux de construction.",
    vf: true, n: "Vrai, chez Chrétien Matériaux : Tincques, Amiens, Carvin, Montigny-en-Gohelle. Le tour de France du parpaing." },

  // ---------- GABIN ----------
  { qui: ["gabin"], e: "🐶", q: "Comment s'appelle le chien de Gabin ?",
    a: ["Lolita", "Praline", "Penalty", "Carton Rouge"], n: "Lolita. Penalty, il préfère les arrêter." },
  { qui: ["gabin"], e: "🎵", q: "De quel instrument Gabin a-t-il pris des cours ?",
    a: ["De la guitare", "De la batterie", "Du cor, comme papa", "De la manette de console"], n: "De la guitare. Pour la manette, il est autodidacte." },
  { qui: ["gabin"], e: "🔮", q: "Gabin est du signe du Lion, d'où la crinière.",
    vf: false, n: "Faux : il est Cancer. Pour un gardien, avoir des pinces, c'est pratique." },
  { qui: ["gabin"], e: "🎮", q: "Comment s'appelle le pote de Gabin ?",
    a: ["Evan", "Ethan", "Enzo", "Sa console"], n: "Evan. La console arrive juste derrière. Ou juste devant, ça dépend des soirs." },

  // ---------- AURORE ----------
  { qui: ["aurore"], e: "👶", q: "Aurore est née dans la même maternité qu'une chanteuse célèbre. Laquelle ?",
    a: ["Louane", "Nolwenn Leroy", "Zaz", "Mariah Carey, un 24 décembre"], n: "Louane, à Sainte-Catherine. La même maternité, mais pas le même micro." },
  { qui: ["aurore"], e: "🛒", q: "Avant de s'occuper des fiches de paie, quel était le métier d'Aurore ?",
    a: ["Hôtesse de caisse chez Leclerc", "Vendeuse chez Les Merveilleux de Fred", "Professeure de grand écart", "Emballeuse de cadeaux au pôle Nord"], n: "Chez Leclerc, avec Virginie. Des tickets de caisse aux bulletins de paie : toujours des chiffres !" },
  { qui: ["aurore"], e: "💍", q: "Quels bijoux font briller les yeux d'Aurore ?",
    a: ["Les Georgettes", "Les Paulettes", "Les Bernadettes", "Les colliers de nouilles"], n: "Les Georgettes. Sébastien, tu as noté pour l'année prochaine ?" },
  { qui: ["aurore"], e: "😋", q: "Un des petits bonheurs d'Aurore, c'est tout simplement du pain avec du beurre.",
    vf: true, n: "Vrai ! Un grand classique. Et la baguette disparaît avant le repas." },

  // ---------- JULIEN ----------
  { qui: ["julien"], e: "🎤", q: "Julien partage son jour d'anniversaire avec une grande voix. Laquelle ?",
    a: ["Céline Dion", "Lara Fabian", "Mylène Farmer", "Le klaxon de sa moto"], n: "Le 30 mars. Pour qu'il t'aime encore, offre-lui un camping-car." },
  { qui: ["julien"], e: "✍️", q: "Julien est un gaucher contrarié.",
    vf: true, n: "Vrai. Contrarié de la main, mais de bonne humeur pour le reste." },
  { qui: ["julien"], e: "🏕️", q: "Pour partir en vacances, qu'est-ce que Julien préfère ?",
    a: ["Le camping-car", "La tente igloo, même en janvier", "Le paquebot de croisière", "Le traîneau, avec attache-caravane"], n: "Le camping-car : comme à la maison, mais on ne retrouve plus rien." },
  { qui: ["julien", "morgan"], e: "⚽", q: "Quel club fait vibrer à la fois Julien et Morgan ?",
    a: ["Le RC Lens", "Le LOSC", "Le Paris Saint-Germain", "Le Curling Club d'Avesnes-le-Comte"], n: "Le RC Lens ! Ceux qui ont répondu le LOSC feront la vaisselle." },

  // ---------- MÉLANIE ----------
  { qui: ["melanie"], e: "💼", q: "Quel est le métier de Mélanie ?",
    a: ["Aide-soignante", "Assistante dentaire", "Ambulancière", "Dresseuse de motards"], n: "Aide-soignante. Avec un mari motard, c'est aussi une assurance." },
  { qui: ["melanie"], e: "🎂", q: "Mélanie est née le même jour que le chanteur Pharrell Williams et… quel célèbre Jules ?",
    a: ["Jules Ferry", "Jules Verne", "Jules César", "Jules, du magasin de vêtements"], n: "Un 5 avril. L'école obligatoire d'un côté, « Happy » de l'autre : tout Mélanie." },
  { qui: ["melanie"], e: "💿", q: "Le père de Mélanie porte le même prénom que le mari de Céline Dion. Lequel ?",
    a: ["René", "Raymond", "Roger", "Titanic"], n: "René ! Et son gendre est né le même jour que Céline. Ça ne s'invente pas." },

  // ---------- CORALIE ----------
  { qui: ["coralie"], e: "🐕", q: "Quel nom très hivernal porte le chien de Coralie ?",
    a: ["Neige", "Flocon", "Glaçon", "Raclette"], n: "Neige. Les jours de flocons, bon courage pour le retrouver." },
  { qui: ["coralie"], e: "💙", q: "Coralie a travaillé à « Fleur bleue », un fleuriste.",
    vf: false, n: "Faux : « Fleur bleue », c'était un pressing. Il y avait un piège, et pas un faux pli." },
  { qui: ["coralie"], e: "🗺️", q: "Dans quel département Coralie a-t-elle vécu, loin des Ch'tis ?",
    a: ["L'Indre-et-Loire", "Le Loir-et-Cher", "Le Maine-et-Loire", "Le Froid-et-Humide"], n: "L'Indre-et-Loire et ses châteaux. Elle est quand même revenue : il manquait les frites." },

  // ---------- MORGAN ----------
  { qui: ["morgan"], e: "🚗", q: "Quelle a été la première voiture de Morgan ?",
    a: ["Une Fiat Punto jaune", "Une Renault Clio blanche", "Une Peugeot 106 rouge", "Une brioche à quatre roues"], n: "Une Punto jaune : même garée dans un champ de colza, il la retrouvait." },
  { qui: ["morgan"], e: "🏭", q: "Où travaille Morgan ?",
    a: ["Chez Brioche Pasquier", "Chez Häagen-Dazs", "Chez Bonduelle", "Chez lui, sur le canapé"], n: "Chez Brioche Pasquier. Les invitations au petit-déjeuner sont ouvertes." },
  { qui: ["morgan"], e: "🩹", q: "Morgan s'est cassé la clavicule en tombant à ski.",
    vf: false, n: "Faux : c'était à moto. Le ski, il n'a pas encore essayé de se le casser." },

  // ---------- CLAUDIE ----------
  { qui: ["claudie"], e: "🎧", q: "Claudie est née le même jour qu'un rappeur américain. Lequel ?",
    a: ["Ice-T", "Eminem", "Snoop Dogg", "MC Mamie"], n: "Ice-T, un 16 février. Yo Claudie, dans la place !" },
  { qui: ["claudie"], e: "🐾", q: "La chienne de Claudie s'appelle Laïka, comme la célèbre chienne envoyée dans l'espace.",
    vf: true, n: "Vrai ! Celle de Claudie a une orbite plus courte : le panier, la gamelle, le panier." },
  { qui: ["claudie"], e: "🍼", q: "Combien d'enfants Claudie a-t-elle eus ?",
    a: ["6", "5", "4", "Une équipe de foot, avec remplaçants"], n: "Six, dont un Maire. Pour tenir la maison, c'est elle qui avait la majorité absolue." },

  // ---------- PAS-DE-CALAIS (6) ----------
  { qui: "pdc", e: "🏛️", q: "Quel grand musée parisien a ouvert une antenne à Lens, en décembre 2012 ?",
    a: ["Le Louvre", "Le musée d'Orsay", "Le Centre Pompidou", "Le musée Grévin, section supporters"], n: "Le Louvre-Lens, inauguré un 4 décembre, le jour de la Sainte-Barbe, patronne des mineurs." },
  { qui: "pdc", e: "🔔", q: "Tout en haut du beffroi d'Arras, on trouve un lion.",
    vf: true, n: "Vrai. Et vu la température là-haut en janvier, il a du mérite." },
  { qui: "pdc", e: "🗣️", q: "« Passe-moi l'wassingue ! » Qu'est-ce que je demande ?",
    a: ["Une serpillière", "Une écharpe", "Une louche", "Un numéro de téléphone"], n: "La serpillière. Indispensable quand les invités rentrent avec de la neige aux pieds." },
  { qui: "pdc", e: "🌬️", q: "Quelle ville de la Côte d'Opale accueille les Rencontres internationales de cerfs-volants ?",
    a: ["Berck", "Wimereux", "Calais", "Avesnes-le-Comte-Plage"], n: "Berck, chaque printemps. En hiver, ce sont les parapluies qui s'envolent." },
  { qui: "pdc", e: "🐠", q: "Dans quelle ville peut-on visiter Nausicaá, le grand aquarium ?",
    a: ["Boulogne-sur-Mer", "Le Touquet", "Étaples", "Au rayon poisson de chez Leclerc"], n: "Boulogne-sur-Mer. Interdiction de venir avec du citron." },
  { qui: "pdc", e: "🎭", q: "Dunkerque et son carnaval se trouvent dans le Pas-de-Calais.",
    vf: false, n: "Faux : Dunkerque est dans le Nord. Mais on veut bien garder les harengs." },

  // ---------- NOËL (6) ----------
  { qui: "noel", e: "🥐", q: "Dans le Nord et le Pas-de-Calais, que représente la coquille de Noël, cette brioche du 25 décembre ?",
    a: ["L'Enfant Jésus emmailloté", "Un bonhomme de neige", "Une coquille Saint-Jacques", "Le Père Noël en sac de couchage"], n: "L'Enfant Jésus dans ses langes. À tremper dans le chocolat chaud. Morgan peut fournir." },
  { qui: "noel", e: "🍽️", q: "En Provence, combien de desserts sert-on à Noël ?",
    a: ["13", "7", "10", "Aucun, Gabin est passé avant"], n: "Treize desserts ! On cherche un cousin provençal pour l'an prochain." },
  { qui: "noel", e: "🎬", q: "Dans « Maman, j'ai raté l'avion », où part la famille en oubliant Kevin à la maison ?",
    a: ["À Paris", "À Londres", "À Rome", "À Saulty"], n: "À Paris. Vérifiez quand même que tout le monde est là ce soir. Recomptez les enfants." },
  { qui: "noel", e: "📻", q: "Qui a rendu célèbre la chanson « Petit Papa Noël » en 1946 ?",
    a: ["Tino Rossi", "Charles Trenet", "Luis Mariano", "La chorale « La Cécilienne »"], n: "Tino Rossi. Et 80 ans plus tard, tout le monde connaît encore les paroles." },
  { qui: "noel", e: "🎅", q: "En Islande, il n'y a pas un Père Noël, mais treize.",
    vf: true, n: "Vrai : treize lutins farceurs qui descendent des montagnes, un par nuit. Imaginez les embouteillages." },
  { qui: "noel", e: "🦌", q: "À Rovaniemi, où l'on peut rendre visite au Père Noël toute l'année, on est en Suède.",
    vf: false, n: "Faux : Rovaniemi est en Finlande, en Laponie. Pensez au gilet. Pas en laine orange, Sébastien." }
];
