// Base de cas, première partie : de 869 à 2023.
// Champs : voir README.md (« Modifier ou ajouter un cas »).
export default [
{
  id: 'zanj-869', nom: 'La révolte des Zanj', court: 'Zanj', pays: 'Irak', debut: 869, fin: 883, lat: 30.5, lon: 47.8,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'tenu', apres: 'inchange', fiab: 'correct', dispute: true,
  declencheur: 'Travail servile dans les marais salants de Bassora, sous un califat abbasside affaibli',
  forme: 'Insurrection armée et État rebelle, avec sa propre capitale',
  bilan: 'Inconnu. Les chroniques médiévales avancent de 300 000 à 2,5 millions de morts, des chiffres que les historiens modernes jugent très exagérés.',
  recit: `En 869, autour de Bassora, Ali ibn Muhammad soulève des captifs africains employés à drainer les marais. On a longtemps résumé l'épisode à une révolte d'esclaves noirs. La coalition est plus large : s'y joignent des affranchis, des paysans, des tribus arabes et des déserteurs de l'armée. Les insurgés prennent Bassora, bâtissent une capitale, al-Mukhtara, et tiennent près de quinze ans.

Le régent al-Muwaffaq l'emporte en 883. Il ne gagne pas seulement par les armes : il pardonne et récompense ceux qui changent de camp, puis les montre à leurs anciens compagnons.`,
  lecon: `Diviser une coalition coûte moins cher que l'écraser. Le procédé a mille ans et sert encore.`,
  doute: `Presque tout ce que l'on sait vient d'un seul auteur, al-Tabari, qui vivait à Bagdad, du côté du pouvoir. Les historiens débattent toujours de la part des esclaves et des personnes libres parmi les insurgés.`,
  src: [['Zanj Rebellion, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Zanj_Rebellion']], synth: ['Histoire']
},
{
  id: 'vendee-1793', nom: 'La guerre de Vendée', court: 'Vendée', pays: 'France', debut: 1793, fin: 1796, lat: 46.9, lon: -1.0,
  region: 'Europe', issue: 'tenu', apres: 'inchange', fiab: 'correct', dispute: true,
  declencheur: 'Levée de 300 000 hommes décidée par la Convention',
  forme: 'Soulèvement paysan devenu guerre civile',
  bilan: 'Environ 200 000 morts, dont 170 000 habitants de la Vendée militaire, soit 20 à 25 % de la population du territoire insurgé.',
  min: 200000, max: 200000,
  recit: `L'exécution de Louis XVI n'avait pas soulevé l'Ouest. C'est la conscription qui met le feu aux poudres, en mars 1793, parce qu'elle paraît épargner la bourgeoisie des villes. Elle s'ajoute à d'autres colères : la vente des biens de l'Église, la monnaie qui s'effondre, les prêtres chassés parce qu'ils refusent de prêter serment.

La défaite militaire est suivie d'une répression de masse : noyades de Nantes, exécutions, « colonnes infernales » dans les campagnes.`,
  lecon: `Un soulèvement populaire n'est pas forcément progressiste. Celui-ci s'est fait contre une révolution.`,
  doute: `L'ordre de grandeur du bilan est assez stable. Le mot pour le dire ne l'est pas : Reynald Secher parle de génocide depuis 1985, Jean-Clément Martin le conteste, faute de politique d'État visant à détruire une population définie.`,
  src: [['Guerre de Vendée, Wikipédia', 'https://fr.wikipedia.org/wiki/Guerre_de_Vend%C3%A9e']], synth: ['Histoire']
},
{
  id: 'commune-1871', nom: 'La Commune de Paris', court: 'Commune', pays: 'France', debut: 1871, fin: 1871, lat: 48.86, lon: 2.35,
  region: 'Europe', issue: 'tenu', apres: 'inchange', fiab: 'solide', dispute: true,
  declencheur: 'Défaite face à la Prusse, siège de Paris, puis tentative de reprendre les canons de la Garde nationale',
  forme: 'Prise du pouvoir municipal, élections, barricades',
  bilan: 'De 5 700 à 20 000 communards tués selon les historiens, et environ 43 000 prisonniers.',
  min: 5700, max: 20000,
  recit: `Du 18 mars au 28 mai 1871, Paris se gouverne seul. En deux mois, la Commune annule les loyers du siège, interdit le travail de nuit dans les boulangeries et verse des pensions aux compagnes non mariées des gardes tués.

L'armée de Versailles entre dans la ville le 21 mai. La Semaine sanglante commence. Des quartiers sont ratissés, des prisonniers fusillés après un jugement sommaire ou sans jugement. Les communards exécutent une centaine d'otages et incendient plusieurs monuments. L'amnistie ne viendra qu'en 1880.`,
  lecon: `Une expérience écrasée en dix semaines peut nourrir un siècle et demi d'imaginaire politique. L'échec militaire ne dit pas tout.`,
  doute: `Nos synthèses s'arrêtaient à la révision de Robert Tombs, qui descend à une fourchette de 5 700 à 7 400 morts. Elles ignoraient la réponse de Michèle Audin (2021) : en ajoutant des registres de cimetières oubliés et les exécutions menées jusqu'à la mi-juin, elle remonte entre 15 000 et 20 000. Le débat reste ouvert.`,
  src: [['Semaine sanglante (1871), Wikipédia', 'https://fr.wikipedia.org/wiki/Semaine_sanglante'], ['Robert Tombs, H-France Salon, 2011', 'https://h-france.net/Salon/Salonvol3no4.pdf'], ['Robert Tombs, The Historical Journal, 2012', 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0018246X12000222']], synth: ['Anatomie', 'Histoire']
},
{
  id: 'belgique-1886', nom: 'Le printemps rouge wallon', court: 'Wallonie', pays: 'Belgique', debut: 1886, fin: 1886, lat: 50.45, lon: 4.4,
  region: 'Europe', issue: 'tenu', apres: 'acquis', fiab: 'solide', dispute: true, ajout: true,
  declencheur: 'Commémoration de la Commune à Liège, le 18 mars, sur fond de crise industrielle et d’hiver rude',
  forme: 'Grèves spontanées, bris de machines, incendies d’usines et de châteaux patronaux',
  bilan: 'Plusieurs dizaines de morts. À Roux, l’armée tue de 10 à 19 grévistes selon les sources.',
  recit: `Le 18 mars 1886, un petit groupe anarchiste appelle à fêter les quinze ans de la Commune à Liège. La foule qui se présente dépasse tout ce qu'il imaginait. En quelques jours, la grève gagne les bassins industriels jusqu'à Charleroi. À Jumet, la verrerie et le château de l'industriel Baudoux sont attaqués.

Le gouvernement envoie le général Van der Smissen avec 9 000 hommes. À Roux, la troupe tire sur la foule. Les verriers Oscar Falleur et Xavier Schmidt, désignés comme meneurs, sont condamnés à vingt ans de travaux forcés, puis libérés deux ans plus tard à condition de quitter le pays.

La peur fait bouger l'État : une commission enquête sur le travail, et les premières lois sociales belges suivent.`,
  lecon: `Une révolte réprimée peut quand même arracher des réformes. Ici, elles viennent après la défaite, et parce qu'il y a eu la peur.`,
  doute: `La RTBF compte 19 morts à Roux le 27 mars. L'encyclopédie anglophone en compte 10, le 29 mars.`,
  src: [['Il y a 140 ans, le massacre de Roux, RTBF, 2026', 'https://www.rtbf.be/article/il-y-a-140-ans-le-massacre-de-roux-dix-neuf-ouvriers-grevistes-tues-par-l-armee-11701115'], ['Belgian strike of 1886, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Belgian_strike_of_1886']], synth: []
},
{
  id: 'belgique-1950', nom: 'La question royale', court: 'Question royale', pays: 'Belgique', debut: 1950, fin: 1950, lat: 50.63, lon: 5.5,
  region: 'Europe', issue: 'tombe', apres: 'acquis', fiab: 'correct', dispute: false, ajout: true,
  declencheur: 'Retour du roi Léopold III, contesté pour son attitude pendant la guerre',
  forme: 'Grèves, sabotages, manifestations interdites',
  bilan: '4 manifestants tués par la gendarmerie à Grâce-Berleur.', min: 4, max: 4,
  recit: `Le 22 juillet 1950, Léopold III rentre en Belgique après une consultation populaire qu'il a gagnée dans l'ensemble du pays, mais perdue en Wallonie. Les grèves et les sabotages se multiplient, surtout dans le sud du pays.

Le dimanche 30 juillet, à Grâce-Berleur, près de Liège, des gendarmes dispersent un rassemblement interdit. Trois hommes sont tués sur le coup, un quatrième meurt de ses blessures. Le pays craint la guerre civile. En quelques jours, le roi accepte de s'effacer au profit de son fils Baudouin.`,
  lecon: `Le seuil de violence qu'un pouvoir peut se permettre dépend du pays et du moment. Ici, quatre morts ont suffi à le faire reculer.`,
  doute: `Le chef des gendarmes a soutenu avoir tiré par accident. L'instruction s'est conclue par un non-lieu en 1955.`,
  src: [['Drame de Grâce-Berleur, La Libre, 2012', 'https://www.lalibre.be/belgique/2012/01/02/drame-de-grace-berleur-le-chef-des-gendarmes-brise-le-silence-P4XXLYFKIVFIXN5XGUTOLUNUPE/'], ['Question royale, Wikipédia', 'https://fr.wikipedia.org/wiki/Question_royale']], synth: []
},
{
  id: 'belgique-1960', nom: 'La grève du siècle', court: 'Grève du siècle', pays: 'Belgique', debut: 1960, fin: 1961, lat: 50.6, lon: 5.7,
  region: 'Europe', issue: 'tenu', apres: 'acquis', fiab: 'correct', dispute: false, ajout: true,
  declencheur: 'La « loi unique », programme d’austérité du gouvernement Eyskens',
  forme: 'Grève générale de cinq à six semaines, manifestations, sabotages',
  bilan: '4 morts.', min: 4, max: 4,
  recit: `Après l'indépendance du Congo, le gouvernement de Gaston Eyskens veut redresser les finances publiques. Le syndicat socialiste hésite, une partie de sa base n'attend pas. À partir de la mi-décembre 1960, environ 700 000 personnes cessent le travail. L'armée est mobilisée. À Liège, la gare des Guillemins est saccagée.

La loi est votée. Mais le gouvernement tombe, et la différence entre une Wallonie en grève et une Flandre qui a repris le travail marque les esprits. Le dirigeant syndical André Renard en tire une revendication : le fédéralisme.`,
  lecon: `La grève perd sur son objet, l'austérité, et déplace la question politique du pays pour des décennies.`,
  doute: ``,
  src: [['Grève générale de l’hiver 1960-1961, Wikipédia', 'https://fr.wikipedia.org/wiki/Gr%C3%A8ve_g%C3%A9n%C3%A9rale_de_l%27hiver_1960-1961'], ['Belgian general strike of 1960–1961, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Belgian_general_strike_of_1960%E2%80%931961']], synth: []
},
{
  id: 'philippines-1986', nom: 'Le Pouvoir du peuple', court: 'Philippines', pays: 'Philippines', debut: 1986, fin: 1986, lat: 14.6, lon: 121.0,
  region: 'Asie', issue: 'tombe', apres: 'nouveau', fiab: 'correct', dispute: false,
  declencheur: 'Fraude à l’élection présidentielle anticipée du 7 février',
  forme: 'Foule désarmée autour de soldats mutins, sur l’avenue EDSA à Manille',
  bilan: 'Une poignée de victimes. Le mouvement est resté comme une révolution presque sans effusion de sang.',
  recit: `Ferdinand Marcos gouverne depuis vingt ans. Après une élection truquée, une partie de l'armée fait défection et se retranche dans deux camps de Manille. Le cardinal Sin appelle la population, à la radio, à venir les protéger. Plus de deux millions de personnes occupent l'avenue EDSA entre le 22 et le 25 février.

Les blindés s'arrêtent devant des civils qui prient. Marcos part en exil, et Corazon Aquino prête serment.`,
  lecon: `La foule n'a pas vaincu l'armée : elle lui a rendu impossible de tirer. C'est l'exemple classique de la défection.`,
  doute: `Le retour de balancier existe aussi sur le temps long : en 2022, le fils de Marcos est élu président.`,
  src: [['People Power Revolution, Wikipédia (en)', 'https://en.wikipedia.org/wiki/People_Power_Revolution']], synth: ['Histoire', 'Étude']
},
{
  id: 'chine-1989', nom: 'Tiananmen', court: 'Chine', pays: 'Chine', debut: 1989, fin: 1989, lat: 39.9, lon: 116.4,
  region: 'Asie', issue: 'tenu', apres: 'inchange', fiab: 'correct', dispute: true,
  declencheur: 'Mort de Hu Yaobang, dirigeant réformateur',
  forme: 'Occupation de la place Tiananmen, grève de la faim étudiante',
  bilan: 'De plusieurs centaines à quelques milliers de morts. Le parti au pouvoir en reconnaît 241.',
  min: 241, max: 1000,
  recit: `Du 15 avril au 4 juin 1989, des étudiants occupent le centre de Pékin et réclament des réformes. Le pouvoir hésite, puis envoie l'armée dans la nuit du 3 au 4 juin.

La sociologue Elizabeth Perry a montré un point souvent oublié : le pouvoir a pris soin de séparer étudiants et ouvriers. Les seconds, plus durement réprimés, ont été retenus dans leurs usines. Les étudiants eux-mêmes tenaient peu à la jonction.`,
  lecon: `Un mouvement enfermé dans un seul milieu social est plus facile à isoler, puis à écraser.`,
  doute: `Aucune enquête indépendante n'a pu avoir lieu. Les Mères de Tiananmen ont identifié 202 victimes une à une. Les archives hospitalières donnent 478 morts, Amnesty International jusqu'à 1 000.`,
  src: [['1989 Tiananmen Square protests and massacre, Wikipédia (en)', 'https://en.wikipedia.org/wiki/1989_Tiananmen_Square_protests_and_massacre'], ['Bennani-Chraïbi et Fillieule, Revue française de science politique, 2012', 'https://shs.cairn.info/revue-francaise-de-science-politique-2012-5-page-767']], synth: ['Étude', 'Comprendre', 'Sociologie']
},
{
  id: 'tunisie-2010', nom: 'La révolution tunisienne', court: 'Tunisie', pays: 'Tunisie', debut: 2010, fin: 2011, lat: 35.0, lon: 9.5,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'tombe', apres: 'nouveau', fiab: 'solide', dispute: false,
  declencheur: 'Immolation du vendeur ambulant Mohamed Bouazizi, à Sidi Bouzid',
  forme: 'Manifestations parties de l’intérieur du pays, relayées par les sections syndicales',
  bilan: '338 morts selon la commission d’enquête tunisienne.', min: 338, max: 338,
  recit: `Le 17 décembre 2010, un vendeur ambulant s'immole après la saisie de sa marchandise. Quatre semaines plus tard, le 14 janvier 2011, le président Ben Ali quitte le pays, lâché par l'armée. C'est le début des soulèvements arabes.

La Tunisie se donne une constitution et des élections libres. Mais l'économie ne suit pas. Élu en 2019, Kaïs Saïed suspend le Parlement en juillet 2021 et concentre les pouvoirs. Il est réélu en octobre 2024 avec 91 % des voix, face à une opposition largement empêchée.`,
  lecon: `Dix ans de démocratie n'ont pas suffi à la rendre irréversible. L'après se joue aussi dans les prix et l'emploi.`,
  doute: `Nous classons ce cas parmi ceux où une relève élue a gouverné, parce que des élections libres ont suivi pendant dix ans. Au vu de la suite, on peut défendre l'inverse.

L'image d'une armée tunisienne restée neutre par légalisme est aujourd'hui contestée. Des travaux récents la décrivent comme un acteur pleinement politique.`,
  src: [['Tunisian revolution, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Tunisian_revolution'], ['2024 Tunisian presidential election, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2024_Tunisian_presidential_election'], ['Report: 338 killed during Tunisia revolution, 2012', 'https://www.foxnews.com/world/report-338-killed-during-tunisia-revolution'], ['La liste officielle des martyrs, Inkyfada, 2021', 'https://inkyfada.com/en/2021/06/25/official-list-martyrs-and-wounded-of-the-revolution-tunisia/']], synth: ['Anatomie', 'Comprendre', 'Étude']
},
{
  id: 'egypte-2011', nom: 'Tahrir', court: 'Égypte', pays: 'Égypte', debut: 2011, fin: 2013, lat: 30.04, lon: 31.24,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'tombe', apres: 'repris', fiab: 'correct', dispute: false,
  declencheur: 'Exemple tunisien, violences policières, chômage',
  forme: 'Occupation de la place Tahrir, au Caire',
  bilan: 'Au moins 846 morts en 2011 selon la commission d’enquête officielle.', min: 846, max: 846,
  recit: `Le 25 janvier 2011, des dizaines de milliers de personnes convergent vers la place Tahrir. Dix-huit jours plus tard, l'armée pousse Hosni Moubarak dehors.

Le 28 janvier, le pouvoir avait coupé Internet dans tout le pays. Selon l'étude de Navid Hassanpour, l'effet a été inverse à celui recherché : privés d'écran, les gens sont sortis voir ce qui se passait, et les rassemblements se sont dispersés dans toute la ville.

L'armée garde la main. En juillet 2013, portée par de nouvelles manifestations géantes, elle renverse Mohamed Morsi, le premier président élu démocratiquement. Le régime d'Abdel Fattah al-Sissi est plus fermé que le précédent.`,
  lecon: `Quand c'est l'armée qui fait tomber le dirigeant, c'est souvent elle qui choisit la suite.`,
  doute: ``,
  src: [['2013 Egyptian coup d’état, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2013_Egyptian_coup_d%27%C3%A9tat'], ['Egyptian revolution cost at least 846 lives, CBS News, 2011', 'https://www.cbsnews.com/news/egyptian-revolution-cost-at-least-846-lives/'], ['Navid Hassanpour, Cambridge University Press', 'https://www.cambridge.org/core/books/leading-from-the-periphery-and-network-collective-action/decentralization-of-revolutionary-unrest-dispersion-hypothesis/A3C8204C560075D08C7C7D30E3106EC2']], synth: ['Dynamique', 'Étude']
},
{
  id: 'bahrein-2011', nom: 'Le soulèvement de la Perle', court: 'Bahreïn', pays: 'Bahreïn', debut: 2011, fin: 2014, lat: 26.2, lon: 50.55,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'tenu', apres: 'inchange', fiab: 'solide', dispute: false,
  declencheur: 'Exemple tunisien et égyptien, discriminations contre la majorité chiite',
  forme: 'Occupation de la place de la Perle, marches géantes',
  bilan: 'Plus de 80 morts en avril 2012, plus de 180 selon des décomptes ultérieurs.', min: 80, max: 182,
  recit: `Mi-février 2011, les manifestants occupent la place de la Perle, à Manama. Rapportées à la population, ces foules sont parmi les plus grandes jamais observées : plus de 6 % des habitants au plus fort du mouvement, selon Erica Chenoweth.

Un mois plus tard, l'Arabie saoudite et les Émirats envoient des renforts. L'état d'urgence est proclamé, la place évacuée et son monument démoli.`,
  lecon: `C'est le contre-exemple décisif de la « règle des 3,5 % ». Une foule immense ne suffit pas si l'armée fait bloc et si des voisins viennent l'aider.`,
  doute: ``,
  src: [['La règle des 3,5 % : mises en garde, Harvard Kennedy School, 2020', 'https://www.hks.harvard.edu/centers/carr/publications/questions-answers-and-some-cautionary-updates-regarding-35-rule'], ['2011 Bahraini uprising, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2011_Bahraini_uprising']], synth: ['Anatomie', 'Dynamique', 'Histoire', 'Étude']
},
{
  id: 'syrie-2011', nom: 'De la révolte à la guerre', court: 'Syrie', pays: 'Syrie', debut: 2011, fin: 2024, lat: 33.5, lon: 36.3,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'tenu', apres: 'guerre', fiab: 'solide', dispute: true,
  declencheur: 'Arrestation et torture d’adolescents à Deraa, dans l’élan des révoltes arabes',
  forme: 'Manifestations pacifiques, puis insurrection armée et guerre internationalisée',
  bilan: 'De 350 000 morts identifiés par l’ONU (2011-2021) à 656 000 selon l’Observatoire syrien des droits de l’homme (2011-2025).',
  min: 350209, max: 656493,
  recit: `En 2011, des cortèges pacifiques demandent des réformes, puis la chute du régime. L'armée tire et assiège des villes. Au printemps 2012, environ 60 000 soldats sur 300 000 ont déserté, mais le noyau loyal à la famille Assad tient bon. La révolte devient une guerre où s'engagent la Russie, l'Iran, la Turquie et les États-Unis.

Le régime tombe treize ans plus tard, le 8 décembre 2024, en onze jours. Ce n'est pas la rue qui l'emporte, c'est une offensive armée menée par le groupe islamiste HTS. Son chef, Ahmed al-Charaa, devient président.

Fin 2026, la violence a reculé et l'espace civique s'est rouvert. Mais des massacres ont visé les communautés alaouite et druze, et la pauvreté reste massive.`,
  lecon: `Une armée qui se fend sans basculer mène plus souvent à la guerre qu'à la victoire.`,
  doute: `Les totaux ne mesurent pas la même chose : l'ONU ne retient que des personnes identifiées et parle elle-même de sous-estimation, l'Observatoire y ajoute des morts non documentées.`,
  src: [['Bilan de la guerre civile syrienne, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Casualties_of_the_Syrian_civil_war'], ['Fall of the Assad regime, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Fall_of_the_Assad_regime']], synth: ['Anatomie', 'Histoire', 'Étude']
},
{
  id: 'gilets-jaunes-2018', nom: 'Les Gilets jaunes', court: 'Gilets jaunes', pays: 'France', debut: 2018, fin: 2020, lat: 47.0, lon: 2.5,
  region: 'Europe', issue: 'cede', apres: 'acquis', fiab: 'correct', dispute: true,
  declencheur: 'Hausse de la taxe sur les carburants',
  forme: 'Occupation de ronds-points, manifestations chaque samedi',
  bilan: '11 morts, presque tous dans des accidents liés aux barrages, et plus de 4 000 blessés parmi les manifestants et les policiers.',
  min: 11, max: 11,
  recit: `Le 17 novembre 2018, 287 700 personnes selon le ministère de l'Intérieur occupent des ronds-points dans toute la France. Beaucoup n'ont jamais manifesté. Les chercheurs Jean-Yves Dormagen et Geoffrey Pion estiment qu'environ trois millions de personnes ont participé à au moins une action.

Les enquêtes de terrain démentent deux clichés. Le mouvement ne se réduit pas à un refus de l'impôt : il parle de fins de mois, de mépris et de dignité au travail. Il ne rejette pas la démocratie : il demande à contrôler ses élus.

Le 10 décembre, Emmanuel Macron annonce des mesures de pouvoir d'achat. La taxe est abandonnée. Le référendum d'initiative citoyenne, lui, n'a jamais été accordé.`,
  lecon: `Sans porte-parole ni organisation, le mouvement a été difficile à récupérer. Il a aussi été difficile à traduire en gains politiques.`,
  doute: `L'une des synthèses compte « 25 800 civils blessés ». Ce chiffre n'a pas de source primaire vérifiable, et nous ne le reprenons pas. Le recensement du journaliste David Dufresne donnait, en avril 2019, 23 personnes éborgnées et 5 mains arrachées.`,
  src: [['Mouvement des Gilets jaunes, Wikipédia', 'https://fr.wikipedia.org/wiki/Mouvement_des_Gilets_jaunes_en_France'], ['Enquête in situ, revue Participations, 2020', 'https://shs.cairn.info/revue-participations-2020-3-page-221']], synth: ['Anatomie', 'Sociologie', 'Étude']
},
{
  id: 'algerie-2019', nom: 'Le Hirak', court: 'Algérie', pays: 'Algérie', debut: 2019, fin: 2021, lat: 36.7, lon: 3.1,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'tombe', apres: 'repris', fiab: 'correct', dispute: false,
  declencheur: 'Candidature d’Abdelaziz Bouteflika à un cinquième mandat',
  forme: 'Marches pacifiques tous les vendredis',
  bilan: 'Un mort, d’une crise cardiaque, et 183 blessés, dont 112 policiers. Plus de 1 200 arrestations en trois jours lors de la présidentielle de décembre.', min: 1, max: 1,
  recit: `Abdelaziz Bouteflika, très malade, ne s'adresse plus au pays depuis des années. En février 2019, l'annonce de sa nouvelle candidature fait descendre des foules immenses dans la rue. Le 2 avril, l'armée obtient sa démission.

Les marches continuent, avec un mot d'ordre : qu'ils partent tous. Le pouvoir attend, organise une présidentielle largement boycottée en décembre 2019, puis profite de la pandémie. Abdelmadjid Tebboune est élu avec 39,88 % de participation officielle, et réélu en 2024.`,
  lecon: `Faire partir un homme n'est pas faire partir un système. L'armée a sacrifié le premier pour sauver le second.`,
  doute: ``,
  src: [['Hirak, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Hirak_(Algeria)']], synth: ['Anatomie', 'Étude']
},
{
  id: 'soudan-2018', nom: 'La révolution soudanaise', court: 'Soudan', pays: 'Soudan', debut: 2018, fin: 2021, lat: 15.6, lon: 32.5,
  region: 'Afrique subsaharienne', issue: 'tombe', apres: 'guerre', fiab: 'solide', dispute: true,
  declencheur: 'Triplement du prix du pain',
  forme: 'Marches, comités de quartier, sit-in devant l’état-major, femmes en première ligne',
  bilan: 'Pour le seul massacre de Khartoum, le 3 juin 2019 : de 87 morts selon l’enquête des militaires à 128 selon d’autres décomptes.', min: 87, max: 128,
  recit: `En avril 2019, après trente ans de pouvoir, Omar el-Béchir est renversé par son armée sous la pression de la rue. Les manifestants restent sur place pour exiger un gouvernement civil. Le 3 juin, les forces de sécurité attaquent leur campement et tuent une centaine de personnes, peut-être davantage.

Un partage du pouvoir est signé en août. Les militaires le rompent par un coup d'État en octobre 2021. En avril 2023, l'armée et les Forces de soutien rapide, alliées la veille, se font la guerre. Plus de 12 millions de personnes ont été déplacées.`,
  lecon: `La révolution avait fait tomber le chef, pas désarmé ses hommes. Tant que deux armées coexistent, aucune transition ne tient.`,
  doute: `Le Soudan figure encore dans des listes de succès de la « règle des 3,5 % ». Tout dépend de la date à laquelle on arrête le compte.`,
  src: [['Sudanese revolution, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Sudanese_revolution'], ['Le massacre de Khartoum, Al Jazeera, 2024', 'https://www.aljazeera.com/news/2024/6/3/what-was-the-khartoum-massacre-marked-by-sudans-activists'], ['The Sudanese revolution seven years on, The Conversation, 2026', 'https://theconversation.com/the-sudanese-revolution-seven-years-on-undone-but-not-defeated-278245']], synth: ['Anatomie', 'Étude', 'Histoire']
},
{
  id: 'chili-2019', nom: 'L’explosion sociale', court: 'Chili', pays: 'Chili', debut: 2019, fin: 2020, lat: -33.45, lon: -70.66,
  region: 'Amériques', issue: 'cede', apres: 'inchange', fiab: 'solide', dispute: false,
  declencheur: 'Hausse du ticket de métro à Santiago',
  forme: 'Fraude collective, émeutes, puis marche de 1,2 million de personnes',
  bilan: '36 morts et plus de 11 000 blessés.', min: 36, max: 36,
  recit: `« Ce ne sont pas 30 pesos, ce sont 30 ans », dit un slogan. En octobre 2019, une hausse du métro fait exploser la colère contre un modèle social hérité de la dictature. Le gouvernement promet une nouvelle constitution. En octobre 2020, 78 % des votants approuvent le principe.

L'assemblée élue est paritaire, jeune, pleine d'indépendants. Le vote était volontaire. En septembre 2022, pour ratifier le texte, il devient obligatoire : six millions d'électeurs de plus se présentent, et 62 % disent non. Un second projet, écrit par la droite radicale, est rejeté à son tour, à près de 56 %, en décembre 2023.

La constitution de 1980 est toujours en vigueur. En 2026, le Chili est présidé par José Antonio Kast, dont le parti avait dominé l'écriture du second projet.`,
  lecon: `Changer la règle du vote entre l'écriture et la ratification a changé le peuple consulté. Les détails de procédure décident du sort des révolutions.`,
  doute: `Une synthèse écrit que 80 % des votants ont approuvé le changement en 2020. Le résultat officiel est de 78,28 %.`,
  src: [['2023 Chilean constitutional referendum, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2023_Chilean_constitutional_referendum'], ['José Antonio Kast, biographie, CIDOB', 'https://www.cidob.org/lider-politico/jose-antonio-kast-rist'], ['Estallido social, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Social_Outburst_(Chile)']], synth: ['Anatomie']
},
{
  id: 'sri-lanka-2022', nom: 'L’Aragalaya', court: 'Sri Lanka', pays: 'Sri Lanka', debut: 2022, fin: 2022, lat: 6.9, lon: 79.85,
  region: 'Asie', issue: 'tombe', apres: 'nouveau', fiab: 'solide', dispute: false,
  declencheur: 'Défaut de paiement, pénuries de carburant, de médicaments et de gaz',
  forme: 'Village protestataire à Colombo, puis occupation du palais présidentiel',
  bilan: 'Une dizaine de morts et plus de 250 blessés.', min: 10, max: 10,
  recit: `*Aragalaya* veut dire « la lutte ». Au printemps 2022, un campement s'installe au bord de la mer à Colombo : repas et eau gratuits, soins, débats. une bibliothèque plus tard. Cinghalais, Tamouls et musulmans s'y côtoient, dans un pays marqué par la guerre civile.

Le 9 mai, le Premier ministre Mahinda Rajapaksa démissionne. Le 9 juillet, la foule entre dans le palais. Son frère Gotabaya, président, s'enfuit quelques jours plus tard. Mais c'est un vétéran, Ranil Wickremesinghe, que le Parlement choisit pour lui succéder. Le mouvement semble confisqué.

Il se poursuit dans les urnes. En 2024, Anura Kumara Dissanayake est élu président, puis sa coalition obtient les deux tiers du Parlement.`,
  lecon: `La conversion s'est faite en deux temps, avec deux ans d'écart. Une victoire volée n'est pas toujours une défaite définitive.`,
  doute: `Le nouveau pouvoir suit pour l'essentiel la politique économique négociée avec le FMI par son prédécesseur. Selon l'International Crisis Group, en avril 2026, le « changement de système » promis tarde.`,
  src: [['Aragalaya, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Aragalaya'], ['Two-thirds majority in Parliament, PBS, 2024', 'https://www.pbs.org/newshour/world/sri-lankas-new-president-with-marxist-leanings-wins-two-thirds-majority-in-parliament']], synth: ['Anatomie', 'Étude', 'Histoire', 'Dynamique']
},
{
  id: 'france-2023', nom: 'Les émeutes après la mort de Nahel', court: 'Nahel', pays: 'France', debut: 2023, fin: 2023, lat: 48.9, lon: 2.2,
  region: 'Europe', issue: 'tenu', apres: 'inchange', fiab: 'correct', dispute: true, ajout: true,
  declencheur: 'Mort de Nahel Merzouk, 17 ans, tué par un policier à Nanterre',
  forme: 'Émeutes nocturnes, incendies de véhicules et de bâtiments publics, pillages',
  bilan: '2 morts, plus de 1 000 blessés, 3 651 interpellations.', min: 2, max: 2,
  recit: `Le 27 juin 2023, un policier tue Nahel Merzouk lors d'un contrôle routier. La version policière parle de légitime défense. Des vidéos la contredisent en grande partie. Les émeutes durent huit jours et gagnent des centaines de communes, puis Bruxelles et Lausanne.

La réponse est surtout pénale : au 1er août, 1 989 condamnations, dont 1 787 à des peines de prison. Les dégâts sont estimés à environ un milliard d'euros.

Il n'y a eu ni négociation, ni interlocuteur, ni réforme d'ampleur de la police.`,
  lecon: `Les mots comptent. Parler d'« émeutes » ou de « révolte » décide déjà si l'on cherche des coupables ou des causes.`,
  doute: `Le nombre de participants est très incertain : de 8 000 à 200 000. Nos six synthèses n'évoquaient ces événements qu'en passant et le signalaient comme un manque. Nous avons ajouté cette fiche.`,
  src: [['Émeutes consécutives à la mort de Nahel Merzouk, Wikipédia', 'https://fr.wikipedia.org/wiki/%C3%89meutes_cons%C3%A9cutives_%C3%A0_la_mort_de_Nahel_Merzouk']], synth: ['Sociologie']
}
];
