// Base de cas, seconde partie : de 2024 à fin 2026.
export default [
{
  id: 'bangladesh-2024', nom: 'La révolution de juillet', court: 'Bangladesh', pays: 'Bangladesh', debut: 2024, fin: 2024, lat: 23.8, lon: 90.4,
  region: 'Asie', issue: 'tombe', apres: 'repris', fiab: 'solide', dispute: true,
  declencheur: 'Rétablissement de quotas dans la fonction publique',
  forme: 'Blocages étudiants, puis marche de masse sur Dacca',
  bilan: 'De 650 à 1 400 morts. Le chiffre le plus élevé est celui de l’enquête finale de l’ONU, en février 2025.', min: 650, max: 1400,
  recit: `Au départ, des étudiants contestent un système de quotas qui réserve une partie des emplois publics. La police et les milices du parti au pouvoir tirent. La revendication change : il faut que Sheikh Hasina parte. Le 5 août 2024, après quinze ans de pouvoir, elle s'enfuit en Inde.

Le prix Nobel Muhammad Yunus dirige la transition. Un tribunal condamne Hasina à mort par contumace en novembre 2025. Aux élections de février 2026, dont son parti est exclu, l'alliance menée par le BNP, l'ancienne opposition, obtient 212 sièges. Le parti créé par les étudiants en obtient 6.

Fin 2026, la violence remonte, et l'armée conserve des pouvoirs de police jusqu'en juin 2027.`,
  lecon: `La rue ouvre la porte. Ceux qui ont déjà des sections locales, de l'argent et des candidats passent les premiers.`,
  doute: `Une première note de l'ONU parlait de 650 morts. L'enquête complète est montée jusqu'à 1 400. Une de nos synthèses citait encore l'ancien chiffre.`,
  src: [['Rapport d’enquête de l’ONU, février 2025', 'https://bangladesh.un.org/en/289108-bangladesh-un-report-finds-brutal-systematic-repression-protests-calls-justice-serious'], ['Bangladesh election results 2026, Al Jazeera', 'https://www.aljazeera.com/news/2026/2/13/bangladesh-election-results-2026-who-won-who-lost-whats-next']], synth: ['Anatomie', 'Dynamique', 'Sociologie', 'Histoire', 'Étude']
},
{
  id: 'kenya-2024', nom: 'Occupy Parliament', court: 'Kenya', pays: 'Kenya', debut: 2024, fin: null, lat: -1.29, lon: 36.82,
  region: 'Afrique subsaharienne', issue: 'cede', apres: 'inchange', fiab: 'solide', dispute: true,
  declencheur: 'Projet de loi de finances 2024, qui taxe des produits courants',
  forme: 'Mobilisation sans chef sur les réseaux, entrée dans le Parlement',
  bilan: '60 morts en juin et juillet 2024, puis 65 en juin et juillet 2025.', min: 60, max: 125,
  recit: `En juin 2024, une génération qui n'a jamais milité lit le projet de budget, le traduit dans les langues locales et le démonte en ligne. Le 25 juin, la foule entre dans le Parlement. Le président William Ruto retire le texte et remanie son gouvernement, où il fait entrer des opposants.

Il reste en place. Les enlèvements de militants se multiplient. En juin et juillet 2025, les marches anniversaires sont réprimées plus durement encore. En 2026, la hausse des carburants relance la contestation.`,
  lecon: `Une victoire rapide sur un texte ne protège pas ceux qui l'ont obtenue.`,
  doute: `Une synthèse attribue 65 morts à l'année 2024. C'est une erreur : ce décompte, établi par l'autorité de contrôle de la police, porte sur 2025. Pour 2024, la commission nationale des droits humains en compte 60.`,
  src: [['Kenya 2024, Amnesty International', 'https://www.ecoi.net/en/document/2124738.html'], ['IPOA says 65 killed in June, July protests, The Standard, 2025', 'https://standardmedia.co.ke/national/article/2001525152/ipoa-says-65-killed-in-june-july-protests']], synth: ['Anatomie', 'Comprendre', 'Sociologie', 'Histoire', 'Étude']
},
{
  id: 'mozambique-2024', nom: 'La colère après le vote', court: 'Mozambique', pays: 'Mozambique', debut: 2024, fin: 2025, lat: -25.97, lon: 32.57,
  region: 'Afrique subsaharienne', issue: 'tenu', apres: 'inchange', fiab: 'correct', dispute: true,
  declencheur: 'Résultats contestés de l’élection du 9 octobre 2024',
  forme: 'Grèves, concerts de casseroles, blocages, émeutes',
  bilan: 'De 300 à 400 morts selon les sources.', min: 300, max: 400,
  recit: `Le Frelimo gouverne le Mozambique depuis l'indépendance, en 1975. Quand son candidat Daniel Chapo est déclaré vainqueur, l'opposant Venâncio Mondlane crie à la fraude. Les observateurs européens signalent eux aussi des altérations injustifiées des résultats.

La police tire à balles réelles pendant des semaines. Chapo est investi en janvier 2025. En mars, il rencontre Mondlane et promet des mesures d'apaisement. Le procès de l'opposant se poursuit pourtant fin 2026.`,
  lecon: `Quand un parti se confond avec l'État depuis cinquante ans, police, justice et commission électorale tiennent ensemble.`,
  doute: ``,
  src: [['2024–2025 Mozambican protests, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2024%E2%80%932025_Mozambican_protests']], synth: ['Histoire']
},
{
  id: 'coree-2024', nom: 'La nuit de la loi martiale', court: 'Corée du Sud', pays: 'Corée du Sud', debut: 2024, fin: 2025, lat: 37.57, lon: 126.98,
  region: 'Asie', issue: 'tombe', apres: 'nouveau', fiab: 'correct', dispute: false,
  declencheur: 'Proclamation de la loi martiale par le président Yoon, le 3 décembre 2024',
  forme: 'Foule devant l’Assemblée, rassemblements hebdomadaires aux bâtons lumineux',
  bilan: 'Aucun mort.', min: 0, max: 0,
  recit: `À 22 h 27, le président Yoon Suk Yeol annonce la loi martiale à la télévision. Des habitants accourent devant l'Assemblée nationale et gênent les soldats pendant que les députés entrent pour voter. À 1 h 02, ils annulent la décision par 190 voix contre 0.

Yoon est destitué par le Parlement le 14 décembre, puis définitivement par la Cour constitutionnelle le 4 avril 2025. Lee Jae-myung est élu en juin. En février 2026, Yoon est condamné à la prison à vie pour insurrection.`,
  lecon: `La rue a gagné parce que des institutions ont tenu : un parlement qui vote, une cour qui juge, des soldats peu zélés.`,
  doute: ``,
  src: [['2024 South Korean martial law crisis, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2024_South_Korean_martial_law_crisis']], synth: ['Anatomie']
},
{
  id: 'serbie-2024', nom: 'Des plénums au pouvoir', court: 'Serbie', pays: 'Serbie', debut: 2024, fin: 2026, lat: 44.8, lon: 20.46,
  region: 'Europe', issue: 'tombe', apres: 'nouveau', fiab: 'solide', dispute: false,
  declencheur: 'Effondrement de l’auvent de la gare de Novi Sad : 16 morts',
  forme: 'Facultés occupées, décisions en plénum, blocages, marches à travers le pays, puis liste électorale',
  bilan: 'Les 16 victimes de la gare. La répression a fait des blessés et de nombreuses arrestations.',
  recit: `Le 1er novembre 2024, l'auvent d'une gare tout juste rénovée tombe sur des voyageurs. Pour beaucoup de Serbes, c'est la corruption qui tue. Les étudiants occupent leurs facultés et décident de tout en assemblée, sans chef et sans parti.

Le Premier ministre démissionne en janvier 2025. Le mouvement ne s'arrête pas. Il réclame des élections et présente sa propre liste. Le 25 octobre 2026, avec 68,89 % de participation, la Liste étudiante obtient 53,69 % des voix et 140 sièges sur 250. Le parti d'Aleksandar Vučić en garde 103.

Le 27 décembre, leur candidat Radomir Saičić est élu président avec environ 85 % des voix, dans un scrutin boycotté par l'ancien pouvoir et marqué par une faible participation, autour de 33 %.`,
  lecon: `Un mouvement sans chef peut gagner une élection. Il lui a fallu deux ans, une organisation patiente et un objectif clair.`,
  doute: `Gagner n'est pas gouverner. La liste réunit des opinions très diverses, sur le Kosovo et sur la Russie notamment. Le nouveau gouvernement n'est pas encore formé.`,
  src: [['2026 Serbian parliamentary election, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2026_Serbian_parliamentary_election'], ['Saicic won Serbia presidency, AP, 28 décembre 2026', 'https://www.wsls.com/news/world/2026/12/28/early-official-tally-confirms-student-candidate-saicic-won-serbia-presidency/']], synth: ['Anatomie', 'Comprendre', 'Dynamique', 'Histoire', 'Sociologie']
},
{
  id: 'georgie-2024', nom: 'L’avenue Roustavéli', court: 'Géorgie', pays: 'Géorgie', debut: 2024, fin: null, lat: 41.7, lon: 44.8,
  region: 'Europe', issue: 'tenu', apres: 'inchange', fiab: 'correct', dispute: false,
  declencheur: 'Loi sur les « agents étrangers », puis gel des négociations d’adhésion à l’Union européenne',
  forme: 'Rassemblement quotidien devant le Parlement de Tbilissi',
  bilan: 'Près de 400 arrestations dans les dix premiers jours. 90 prisonniers politiques selon Transparency International Georgia.',
  recit: `Le 28 novembre 2024, le parti Rêve géorgien suspend les négociations avec l'Union européenne jusqu'à fin 2028. Des manifestants se rassemblent devant le Parlement. Deux ans plus tard, ils y viennent encore, mais bien moins nombreux : le dernier rassemblement de plusieurs milliers de personnes remonte au 26 mai 2026.

Entre-temps, le pouvoir a interdit de se couvrir le visage, relevé les amendes et emprisonné des chefs de l'opposition. Il demande l'interdiction des cinq principaux partis adverses.`,
  lecon: `Un pouvoir peut choisir l'usure : des amendes et des procès, plutôt qu'un bain de sang qui réveillerait tout le monde.`,
  doute: ``,
  src: [['Two years of protest, The Insider, 2026', 'https://theins.press/en/politics/299146']], synth: ['Anatomie']
},
{
  id: 'turquie-2025', nom: 'L’arrestation du maire', court: 'Turquie', pays: 'Turquie', debut: 2025, fin: null, lat: 41.0, lon: 28.98,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'tenu', apres: 'inchange', fiab: 'correct', dispute: false,
  declencheur: 'Arrestation d’Ekrem İmamoğlu, maire d’Istanbul et principal rival du président',
  forme: 'Rassemblements quotidiens, campus mobilisés, boycotts',
  bilan: 'Environ 2 000 arrestations.',
  recit: `Le 19 mars 2025, la police arrête le maire d'Istanbul quelques jours avant sa désignation comme candidat à la présidentielle. Des centaines de milliers de personnes sortent malgré les interdictions. Son parti revendique 2,2 millions de participants à un meeting, un chiffre que la presse ne confirme pas.

Ekrem İmamoğlu est resté en prison. Le président Recep Tayyip Erdoğan n'a pas cédé.`,
  lecon: `Emprisonner un rival au grand jour est un pari. Il réussit tant que la police, les juges et les grands médias suivent.`,
  doute: ``,
  src: [['2025 Turkish protests, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2025_Turkish_protests']], synth: ['Anatomie', 'Sociologie']
},
{
  id: 'indonesie-2025', nom: 'La colère contre les députés', court: 'Indonésie', pays: 'Indonésie', debut: 2025, fin: null, lat: -6.2, lon: 106.8,
  region: 'Asie', issue: 'cede', apres: 'acquis', fiab: 'solide', dispute: true,
  declencheur: 'Hausse des indemnités de logement des députés',
  forme: 'Manifestations, émeutes, drapeaux du manga One Piece',
  bilan: 'Au moins 10 morts et des milliers d’arrestations.', min: 10, max: 10,
  recit: `Le 25 août 2025, des manifestants dénoncent à Jakarta une prime de logement qui porte les revenus des députés à environ trente fois le salaire médian. Quelques jours plus tard, un véhicule de police écrase un chauffeur de moto-taxi. Les émeutes gagnent d'autres villes.

Le 31 août, le président Prabowo Subianto annule la hausse. Le 8 septembre, il remplace cinq ministres, dont celle des Finances. Il reste au pouvoir, et de nouvelles marches ont lieu en 2026.`,
  lecon: `Un pouvoir habile lâche vite sur le symbole pour garder l'essentiel.`,
  doute: `Une de nos synthèses classe l'Indonésie parmi les « renversements de régime ». C'est faux : le président n'a pas quitté le pouvoir. Il y a eu un recul et un remaniement.`,
  src: [['Indonesia, août 2025, International IDEA', 'https://www.idea.int/democracytracker/report/indonesia/august-2025'], ['Prabowo replaces five ministers, Al Jazeera, 2025', 'https://www.aljazeera.com/news/2025/9/9/indonesian-president-prabowo-replaces-five-ministers-after-deadly-protests']], synth: ['Anatomie', 'Sociologie', 'Dynamique', 'Étude']
},
{
  id: 'timor-2025', nom: 'Les 65 voitures', court: 'Timor-Leste', pays: 'Timor-Leste', debut: 2025, fin: 2025, lat: -8.55, lon: 125.57,
  region: 'Asie', issue: 'cede', apres: 'acquis', fiab: 'correct', dispute: false,
  declencheur: 'Achat de 65 voitures neuves pour les députés, pour 4 millions de dollars',
  forme: 'Trois jours de manifestations étudiantes à Dili',
  bilan: 'Aucun mort signalé.', min: 0, max: 0,
  recit: `Dans l'un des pays les plus pauvres d'Asie, chaque député devait recevoir un véhicule neuf. Les étudiants manifestent du 15 au 17 septembre 2025. Le Parlement annule l'achat. Il met aussi fin aux pensions des anciens députés.`,
  lecon: `Une demande précise, un coût visible, une décision réversible : les conditions d'une victoire rapide.`,
  doute: ``,
  src: [['Gen Z protests, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Gen_Z_protests']], synth: ['Dynamique', 'Étude']
},
{
  id: 'nepal-2025', nom: 'La révolte Discord', court: 'Népal', pays: 'Népal', debut: 2025, fin: 2026, lat: 27.7, lon: 85.32,
  region: 'Asie', issue: 'tombe', apres: 'nouveau', fiab: 'solide', dispute: true,
  declencheur: 'Blocage de 26 réseaux sociaux, sur fond de colère contre les « enfants de » qui étalent leur fortune',
  forme: 'Manifestation de lycéens et d’étudiants, puis incendies du Parlement et de ministères',
  bilan: '76 morts et plus de 2 500 blessés.', min: 76, max: 76,
  recit: `Le 8 septembre 2025, des jeunes, certains en uniforme scolaire, marchent sur le Parlement à Katmandou. La police tire. Au moins 19 personnes meurent ce jour-là. Le lendemain, le pays s'embrase, le Parlement brûle, et le Premier ministre K. P. Sharma Oli démissionne.

L'armée impose le couvre-feu et négocie. Sur la messagerie Discord, des milliers de participants débattent et désignent une juge retraitée connue pour sa probité, Sushila Karki. Elle dirige le gouvernement jusqu'aux élections.

Le 5 mars 2026, le parti de Balendra Shah, ancien rappeur et maire de Katmandou, remporte 182 sièges sur 275.`,
  lecon: `Six mois entre l'incendie et les urnes : une date d'élection rapide et une figure acceptée par tous ont évité le vide.`,
  doute: `Le total de 76 morts est stable. Les causes ne le sont pas. Le bilan de l'armée, repris par nos synthèses, compte 22 manifestants tués. La commission d'enquête attribue, selon les comptes rendus de presse, 42 ou 51 morts aux tirs de la police. Elle recommande de poursuivre l'ancien Premier ministre.`,
  src: [['Rapport de la commission Karki, Nepal News, 2026', 'https://english.nepalnews.com/s/explainers/what-the-900-page-karki-commission-report-reveals-about-the-deadly-september-8-9-2025-gen-z-uprising/'], ['51 protesters died from police firing, Khabarhub, 2026', 'https://english.khabarhub.com/2026/26/541007/'], ['Ex-rapper Balendra Shah sweeps to power, Al Jazeera, 2026', 'https://www.aljazeera.com/news/2026/3/12/ex-rapper-balendra-shah-sweeps-to-power-in-nepal-landslide-election-victory']], synth: ['Anatomie', 'Dynamique', 'Histoire', 'Étude', 'Sociologie']
},
{
  id: 'maroc-2025', nom: 'GenZ 212', court: 'Maroc', pays: 'Maroc', debut: 2025, fin: 2025, lat: 34.0, lon: -6.84,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'cede', apres: 'acquis', fiab: 'solide', dispute: false,
  declencheur: 'Mort de plusieurs femmes enceintes dans le même hôpital public d’Agadir',
  forme: 'Rassemblements décidés sur Discord, dans plusieurs dizaines de villes',
  bilan: 'Au moins 3 morts, tous à Lqliâa, près d’Agadir. De 1 000 à 2 400 arrestations selon les sources.', min: 3, max: 3,
  recit: `« Les stades sont là, mais où sont les hôpitaux ? » Le slogan vise les chantiers de la Coupe du monde 2030. À partir du 27 septembre 2025, un collectif anonyme, GenZ 212, appelle à manifester pour la santé et l'école.

La réponse est double. Le gouvernement augmente de 16 % les dépenses de santé et d'éducation pour 2026. La justice, elle, condamne lourdement : jusqu'à vingt ans de prison en première instance.`,
  lecon: `Concéder d'une main et punir de l'autre : la combinaison évite d'avoir à parler du régime lui-même.`,
  doute: ``,
  src: [['Morocco: Protests Met with Repression, Human Rights Watch, 2025', 'https://www.hrw.org/news/2025/10/15/morocco-protests-met-with-repression-violence'], ['Gen Z protests, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Gen_Z_protests']], synth: ['Anatomie', 'Dynamique', 'Étude']
},
{
  id: 'madagascar-2025', nom: '« Nous voulons de la lumière »', court: 'Madagascar', pays: 'Madagascar', debut: 2025, fin: 2025, lat: -18.9, lon: 47.5,
  region: 'Afrique subsaharienne', issue: 'tombe', apres: 'repris', fiab: 'solide', dispute: false,
  declencheur: 'Coupures d’eau et d’électricité',
  forme: 'Marches de la jeunesse d’Antananarivo, rejointes par une unité de l’armée',
  bilan: 'Au moins 22 morts dans les premiers jours selon l’ONU.', min: 22, max: 22,
  recit: `Le 25 septembre 2025, des jeunes manifestent contre les coupures. Le président Andry Rajoelina renvoie son gouvernement, sans effet. Le 11 octobre, l'unité militaire Capsat rejoint les manifestants. C'est elle qui avait porté Rajoelina au pouvoir seize ans plus tôt. Il fuit le pays, et le colonel Michael Randrianirina prend sa place.

Un an après, l'eau et l'électricité manquent toujours. Une présidentielle est promise pour fin 2027. Des manifestants qui réclamaient des réformes plus rapides ont été arrêtés en avril 2026.`,
  lecon: `Le soldat qui vous rejoint n'est pas forcément votre allié. Le politiste Mark Beissinger a un mot pour ce cas : la *coupvolution*.`,
  doute: ``,
  src: [['A year after military power grab, The Standard, 2026', 'https://standardmedia.co.ke/africa/article/2001558338/a-year-after-military-power-grab-madagascar-awaits-change'], ['At least 22 dead, UN says, PBS, 2025', 'https://www.pbs.org/newshour/amp/world/violent-response-to-youth-led-protests-in-madagascar-leave-at-least-22-dead-u-n-says']], synth: ['Anatomie', 'Dynamique', 'Histoire', 'Étude', 'Sociologie']
},
{
  id: 'perou-2025', nom: 'La génération sans retraite', court: 'Pérou', pays: 'Pérou', debut: 2025, fin: 2025, lat: -12.05, lon: -77.04,
  region: 'Amériques', issue: 'tombe', apres: 'repris', fiab: 'correct', dispute: false,
  declencheur: 'Loi obligeant les plus de 18 ans à cotiser à un fonds de pension',
  forme: 'Marches de jeunes, de transporteurs et d’artistes contre le Congrès et l’insécurité',
  bilan: 'Un manifestant tué par balle et plus d’une centaine de blessés, dont 89 policiers.', min: 1, max: 1,
  recit: `En septembre 2025, une réforme des retraites met la jeunesse dans la rue. Elle y trouve d'autres colères : le crime organisé, la corruption, le souvenir des dizaines de morts de 2022 et 2023. Le Congrès destitue la présidente Dina Boluarte en octobre, puis écarte son remplaçant, José Jerí, en février 2026.

En juin 2026, l'élection présidentielle est remportée par Keiko Fujimori, fille de l'ancien président autoritaire Alberto Fujimori.`,
  lecon: `Changer de président ne coûte rien à un Congrès discrédité. C'est même une manière de se protéger.`,
  doute: `Le Congrès a destitué Dina Boluarte pour des raisons qui dépassent les manifestations. On ne peut pas attribuer sa chute à la seule rue.`,
  src: [['2025 Peruvian protests, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2025_Peruvian_protests'], ['Keiko Fujimori officially declared winner, Al Jazeera, 2026', 'https://www.aljazeera.com/news/2026/7/3/keiko-fujimori-officially-declared-winner-of-peru-presidential-race']], synth: ['Anatomie', 'Dynamique']
},
{
  id: 'bulgarie-2025', nom: 'Le budget de trop', court: 'Bulgarie', pays: 'Bulgarie', debut: 2025, fin: 2026, lat: 42.7, lon: 23.32,
  region: 'Europe', issue: 'tombe', apres: 'nouveau', fiab: 'correct', dispute: false,
  declencheur: 'Projet de budget 2026 et corruption',
  forme: 'Rassemblements devant le Parlement, à Sofia et dans les grandes villes',
  bilan: 'Aucun mort signalé.', min: 0, max: 0,
  recit: `Fin novembre 2025, un projet de budget cristallise la colère contre un système jugé captif de quelques oligarques. Les cortèges passent d'environ 20 000 personnes à plus de 100 000 en deux semaines. Le gouvernement retire son texte, puis démissionne le 11 décembre.

Les élections d'avril 2026 sont gagnées par Bulgarie progressiste, le parti de l'ancien président Roumen Radev.`,
  lecon: `Dans un régime parlementaire, une coalition fragile peut tomber en trois semaines, sans violence.`,
  doute: `La relève n'est pas issue du mouvement. Une figure déjà connue a profité de l'élan.`,
  src: [['2025 Bulgarian budget protests, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2025_Bulgarian_budget_protests']], synth: ['Histoire', 'Sociologie']
},
{
  id: 'iran-2025', nom: 'L’hiver rouge', court: 'Iran', pays: 'Iran', debut: 2025, fin: 2026, lat: 35.7, lon: 51.4,
  region: 'Moyen-Orient et Afrique du Nord', issue: 'tenu', apres: 'inchange', fiab: 'solide', dispute: true,
  declencheur: 'Effondrement du rial, inflation, pénuries d’eau et d’énergie',
  forme: 'Grève des commerçants du bazar, puis soulèvement dans les 31 provinces',
  bilan: 'De 3 117 morts (pouvoir iranien) à plus de 36 500 (Iran International). 7 007 morts sont vérifiés un par un par l’ONG HRANA.', min: 3117, max: 36500,
  recit: `Le 28 décembre 2025, des commerçants de Téhéran baissent leur rideau. En quelques jours, tout le pays bouge, et l'on réclame la fin de la République islamique. Le 8 janvier 2026, le pouvoir coupe Internet. Puis il tire.

L'essentiel des tués meurt en deux jours. Les restrictions du réseau durent jusqu'à la fin mai. Au 22 décembre 2026, au moins 39 personnes ont été exécutées en lien avec ces manifestations et 136 risquent de l'être, selon l'ONG Iran Human Rights.

En septembre 2026, la mission d'enquête de l'ONU conclut à des crimes contre l'humanité. Le régime a survécu à la révolte, puis à la guerre avec les États-Unis et Israël et à la mort du guide suprême Ali Khamenei.`,
  lecon: `Ni l'ampleur ni le courage ne suffisent quand les forces armées restent unies, prêtes à tuer en masse et à l'abri des regards.`,
  doute: `L'écart entre les bilans va de 1 à 12, et la coupure d'Internet en est la cause directe. Notre conseil : citer 7 007 comme un plancher vérifié, 3 117 comme la version du pouvoir, et présenter les chiffres supérieurs à 30 000 comme des estimations non auditées.`,
  src: [['How Iran’s deadliest protests unfolded, RFE/RL, 2026', 'https://www.rferl.org/a/iran-january-deadly-protests-anniversary/33923427.html'], ['UN mission: crimes against humanity, The National, 2026', 'https://www.thenationalnews.com/news/mena/2026/09/17/un-mission-says-iran-protest-crackdown-amounted-to-crimes-against-humanity/'], ['2026 Iran massacres, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2026_Iran_massacres']], synth: ['Anatomie', 'Histoire', 'Étude', 'Dynamique']
},
{
  id: 'belgique-2025', nom: 'Contre l’Arizona', court: 'Arizona', pays: 'Belgique', debut: 2025, fin: null, lat: 50.85, lon: 4.35,
  region: 'Europe', issue: 'tenu', apres: 'encours', fiab: 'solide', dispute: false, ajout: true,
  declencheur: 'Réformes des pensions, du chômage et de l’indexation des salaires',
  forme: 'Grèves et manifestations nationales, puis lycéens et étudiants francophones',
  bilan: 'Aucun mort. Une quinzaine de policiers blessés le 14 octobre 2025, et une douzaine de manifestants gravement blessés selon la Ligue des droits humains.', min: 0, max: 0,
  recit: `Le gouvernement fédéral de Bart De Wever, surnommé « Arizona », fait face à une contestation syndicale au long cours. L'année 2025 bat le record de jours de grève : 313 pour 1 000 travailleurs. Le 12 mars 2026, ils sont 80 000 à Bruxelles selon la police et plus de 100 000 selon la FGTB. « Maintenir le cap, c'est notre devoir », répond le Premier ministre. Le 23 novembre, le cortège compte entre 50 000 et 70 000 personnes.

À l'automne, des lycéens et des étudiants de Bruxelles et de Wallonie s'inspirent du mouvement français et visent les économies dans l'enseignement. Le 17 octobre, la police procède à 150 arrestations à Bruxelles et à 45 à Liège, dont 12 mineurs.

Le 12 décembre, le gouvernement démissionne. Ses cinq partis n'ont pas réussi à s'entendre sur le budget. Il expédie depuis les affaires courantes.`,
  lecon: `Beaucoup de monde, souvent, dans un cadre négocié : c'est la force de la tradition syndicale belge. Mais la masse ne suffit pas à faire plier un gouvernement qui s'y attend.`,
  doute: `Le gouvernement est tombé, mais pas sous la pression de la rue. C'est pourquoi nous écrivons qu'il a « tenu » face au mouvement. Le Crisp relève quelques reculs, comme le report du malus sur les pensions en 2026, et une disproportion « flagrante » entre la mobilisation et ses résultats. La FGTB demande maintenant un vrai changement de cap.

Est-ce un « soulèvement » ? Pas au sens strict. Nous l'avons ajouté pour comparer, et parce que nos sources en parlaient très peu.`,
  src: [['Étude du Crisp sur la contestation sociale, La Libre, 22 décembre 2026', 'https://www.lalibre.be/belgique/2026/12/22/larizona-a-declenche-une-contestation-sociale-inedite-par-son-ampleur-et-sa-duree-mais-les-resultats-des-actions-syndicales-sont-limites-VBZRU6SB6VEKFO4OHDWDSGDWZI/'], ['Chute du gouvernement fédéral, RTBF, décembre 2026', 'https://www.rtbf.be/article/chute-du-gouvernement-federal-patronat-syndicats-et-societe-civile-reagissent-11829281'], ['Plus de 60 interpellations le 14 octobre 2025, BX1', 'https://bx1.be/categories/news/plus-de-60-interpellations-ce-14-octobre-des-manifestants-denoncent-des-violences-policieres-jai-du-soigner-des-plaies-ouvertes/'], ['100.000 personnes contre l’Arizona, La Libre, 12 mars 2026', 'https://www.lalibre.be/belgique/societe/2026/03/12/manifestation-nationale-du-12-mars-des-milliers-de-manifestants-affluent-sur-la-petite-ceinture-HRSE4LAJJRECFGXUI3IZPJ3FC4/'], ['Bilan policier du 17 octobre, RTBF', 'https://www.rtbf.be/article/bilan-policier-de-la-manifestation-de-ce-samedi-a-liege-45-arrestations-dont-12-de-mineurs-11802036'], ['Manifestation du 23 novembre, RTBF', 'https://www.rtbf.be/article/direct-manifestation-nationale-du-23-novembre-retour-au-calme-pres-de-la-gare-du-midi-apres-des-affrontements-avec-les-forces-de-l-ordre-11819601']], synth: ['Anatomie']
},
{
  id: 'france-2026', nom: 'L’automne des lycées', court: 'Lycées', pays: 'France', debut: 2026, fin: null, lat: 45.83, lon: 1.26,
  region: 'Europe', issue: 'cede', apres: 'encours', fiab: 'solide', dispute: true,
  declencheur: 'Professeurs manquants, classes surchargées, bâtiments vétustes, puis vie chère',
  forme: 'Blocages de lycées, manifestations, grève du 5 novembre, émeutes en marge',
  bilan: '1 manifestant mort. Plus de 600 élèves, 330 personnels scolaires et 1 000 policiers et gendarmes blessés au 13 décembre.', min: 1, max: 1,
  recit: `Le mouvement naît à Mayotte fin août, puis gagne la métropole le 18 septembre, au lycée Saint-Exupéry de Créteil. Le 1er octobre, plus de 1 000 établissements sont touchés. Les Gilets jaunes et les syndicats s'y joignent.

Le 17 octobre, 550 000 personnes manifestent selon le ministère de l'Intérieur, 800 000 selon les organisateurs. La plupart des cortèges sont calmes. En marge, des commerces sont pillés, et l'hôtel de ville de Limoges est détruit par un incendie volontaire. Le 5 novembre, une grève réunit entre 575 000 et 1,6 million de personnes.

Le gouvernement de Sébastien Lecornu promet des remplaçants, le remplacement de Parcoursup en 2028 et un plan de rénovation des lycées évalué à 4 milliards d'euros. Les organisations lycéennes jugent ces annonces insuffisantes. Les blocages continuent en décembre.`,
  lecon: `Un mouvement parti d'une demande concrète peut changer de nature en un mois. Le pouvoir, lui, préfère vite parler des violences plutôt que des classes.`,
  doute: `Plusieurs chiffres de nos synthèses étaient dépassés. Le départ y est daté du 15 ou du 21 septembre, et la grève du 5 novembre n'y figure pas. Le bilan des policiers blessés est contesté : selon une enquête de Mediapart, il s'agit de contusions dans l'immense majorité des cas. Les dégâts, d'abord estimés à un milliard d'euros, ont été ramenés à environ 207 millions par les assureurs.`,
  src: [['Mouvement lycéen et étudiant de 2026, Wikipédia', 'https://fr.wikipedia.org/wiki/Mouvement_lyc%C3%A9en_et_%C3%A9tudiant_de_2026_en_France'], ['Manifestations du 17 octobre 2026, Wikipédia', 'https://fr.wikipedia.org/wiki/Manifestations_du_17_octobre_2026_en_France'], ['Communiqué de la préfecture de la Haute-Vienne', 'https://www.haute-vienne.gouv.fr/layout/set/print/Actualites/Salle-de-presse/Communiques-de-presse/2026/Mouvement-contestataire-du-17-octobre-2026-a-Limoges'], ['Le bilan ville par ville, Ouest-France', 'https://www.ouest-france.fr/societe/manifestation/violences-du-17-octobre-mairies-incendiees-commerces-pilles-vitrines-brisees-le-bilan-des-degats-en-france-4b203de4-cad7-11f1-b8bc-a46147b584ed']], synth: ['Anatomie', 'Histoire', 'Comprendre']
},
{
  id: 'inde-2026', nom: 'Le parti des cafards', court: 'Inde', pays: 'Inde', debut: 2026, fin: null, lat: 28.6, lon: 77.2,
  region: 'Asie', issue: 'cede', apres: 'encours', fiab: 'correct', dispute: false,
  declencheur: 'Fuite des sujets du concours national de médecine',
  forme: 'Parti satirique en ligne, occupation à New Delhi, grève de la faim',
  bilan: 'Au moins 178 blessés lors de la marche du 20 juillet, selon la police de Delhi.',
  recit: `Le président de la Cour suprême avait comparé de jeunes chômeurs militants à des « cafards ». Le 16 mai 2026, ils créent le Cockroach Janta Party, parodie du parti au pouvoir. La farce devient un mouvement contre la fraude au concours de médecine, qui décide de l'avenir de millions de familles.

Le militant Sonam Wangchuk jeûne vingt-six jours. Le 25 juillet, le ministre de l'Éducation démissionne. À l'automne, la contestation se déplace vers la révision des listes électorales, accusée de priver des citoyens pauvres de leur vote.`,
  lecon: `Retourner une insulte est une arme ancienne. Le rire protège un temps : il est difficile de réprimer une blague.`,
  doute: ``,
  src: [['Cockroach Janta Party, Wikipédia (en)', 'https://en.wikipedia.org/wiki/Cockroach_Janta_Party']], synth: ['Anatomie', 'Comprendre', 'Histoire', 'Étude']
},
{
  id: 'albanie-2026', nom: 'La révolution des flamants roses', court: 'Albanie', pays: 'Albanie', debut: 2026, fin: null, lat: 41.33, lon: 19.82,
  region: 'Europe', issue: 'tenu', apres: 'encours', fiab: 'correct', dispute: true,
  declencheur: 'Projets de complexes de luxe sur un littoral protégé, dont l’île de Sazan',
  forme: 'Défense de l’environnement, puis révolte étudiante contre le gouvernement',
  bilan: 'Plus de 1 000 blessés du côté des manifestants et plus de 160 policiers blessés.', 
  recit: `Le flamant rose vit dans la lagune menacée par un projet touristique soutenu par Jared Kushner, gendre de Donald Trump. Il est devenu l'emblème d'une contestation née début 2026, puis élargie fin mai après des violences de vigiles privés.

En octobre, les étudiants la rejoignent, avec leurs propres demandes sur les conditions et le coût des études. Le Premier ministre Edi Rama, au pouvoir depuis 2013, refuse de partir et fait voter de nouvelles restrictions. Le 10 décembre, Amnesty International dénonce une répression brutale.`,
  lecon: `La défense d'un lieu peut rassembler plus largement qu'un programme politique.`,
  doute: `Une synthèse compte « plus de 300 blessés » : c'est le bilan de la seule journée du 24 octobre.`,
  src: [['2026 Albanian student protests, Wikipédia (en)', 'https://en.wikipedia.org/wiki/2026_Albanian_student_protests']], synth: ['Anatomie', 'Dynamique']
},
{
  id: 'tchequie-2026', nom: 'Letná, encore', court: 'Tchéquie', pays: 'Tchéquie', debut: 2026, fin: null, lat: 50.09, lon: 14.42,
  region: 'Europe', issue: 'tenu', apres: 'encours', fiab: 'correct', dispute: false,
  declencheur: 'Projet de financer les médias publics par le budget de l’État plutôt que par une redevance',
  forme: 'Rassemblement géant sur la plaine de Letná, à Prague',
  bilan: 'Aucun mort.', min: 0, max: 0,
  recit: `Le 15 novembre 2026, à deux jours de l'anniversaire de la révolution de Velours, environ 400 000 personnes selon les organisateurs se retrouvent sur la plaine où leurs parents avaient manifesté en 1989. Elles craignent que le gouvernement d'Andrej Babiš ne mette la main sur la radio et la télévision publiques.

C'est la plus grande manifestation du pays depuis 1989. Le lendemain, le Premier ministre maintient son projet.`,
  lecon: `Le lieu fait partie du message. Se rassembler à Letná, c'est rappeler au pouvoir comment le précédent est tombé.`,
  doute: `Il n'y a pas de comptage officiel. La police dit seulement n'avoir jamais surveillé un rassemblement aussi grand.`,
  src: [['Echoes of 1989 on Letná, Expats.cz, 2026', 'https://www.expats.cz/czech-news/article/echoes-of-1989-on-letna-prague-protest-over-media-funding-draws-400-000'], ['Babiš stands firm, Radio Prague International, 2026', 'https://english.radio.cz/babis-stands-firm-massive-prague-demonstration-challenges-governments-media-8902751']], synth: ['Comprendre', 'Dynamique', 'Sociologie']
}
];
