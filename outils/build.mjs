// Construit le site statique dans docs/ à partir de contenu/ et statique/.
// Aucune dépendance : node outils/build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import cas1 from '../contenu/cas-1.mjs';
import cas2 from '../contenu/cas-2.mjs';
import idees from '../contenu/idees-recues.mjs';
import glossaire from '../contenu/glossaire.mjs';
import corrections from '../contenu/corrections.mjs';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
const SORTIE = join(RACINE, 'docs');
const SITE = 'https://ouaisfieu.github.io/up/';
const NOM = 'Soulèvements';
const MAJ = '28 décembre 2026';
const MAJ_ISO = '2026-12-28';

const lire = (p) => readFileSync(join(RACINE, p), 'utf8');
const carte = JSON.parse(lire('contenu/fond-de-carte.json'));
const biblio = JSON.parse(lire('contenu/bibliotheque.json'));

// ---------- Vocabulaire de la base ----------

const ISSUES = {
  tombe: { nom: 'Tombé', phrase: 'Le pouvoir est tombé', groupe: 'Le pouvoir est tombé' },
  cede: { nom: 'A cédé', phrase: 'Le pouvoir a cédé sur une demande', groupe: 'Il a cédé sur une demande' },
  tenu: { nom: 'A tenu', phrase: 'Le pouvoir a tenu', groupe: 'Il a tenu' }
};
const APRES = {
  nouveau: 'Une relève élue a gouverné',
  repris: 'D’autres ont pris la place',
  guerre: 'La guerre',
  acquis: 'Des gains ont duré',
  inchange: 'Rien d’essentiel n’a changé',
  encours: 'Trop tôt pour le dire'
};
const REGIONS = ['Europe', 'Asie', 'Moyen-Orient et Afrique du Nord', 'Afrique subsaharienne', 'Amériques'];

const cas = [...cas1, ...cas2].sort((a, b) => a.debut - b.debut);
verifier(cas);
const parId = new Map(cas.map((c) => [c.id, c]));
const compter = (f) => cas.filter(f).length;
const NOMBRES = {
  total: cas.length,
  tombe: compter((c) => c.issue === 'tombe'),
  nouveau: compter((c) => c.issue === 'tombe' && c.apres === 'nouveau'),
  biblio: biblio.length
};

function verifier(liste) {
  const vus = new Set();
  for (const c of liste) {
    const pb = [];
    for (const k of ['id', 'nom', 'court', 'pays', 'debut', 'declencheur', 'forme', 'bilan', 'recit', 'lecon']) if (!c[k]) pb.push(`${k} manquant`);
    if (vus.has(c.id)) pb.push('identifiant en double');
    vus.add(c.id);
    if (!ISSUES[c.issue]) pb.push(`issue inconnue : ${c.issue}`);
    if (!APRES[c.apres]) pb.push(`apres inconnu : ${c.apres}`);
    if (!REGIONS.includes(c.region)) pb.push(`région inconnue : ${c.region}`);
    if (!['solide', 'correct'].includes(c.fiab)) pb.push(`fiab inconnue : ${c.fiab}`);
    if (!c.src?.length) pb.push('aucune source');
    if (pb.length) throw new Error(`${c.id ?? '?'} : ${pb.join(', ')}`);
  }
}

// ---------- Texte ----------

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nu = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').replace(/ ([.,)])/g, '$1').trim();
const nombre = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const variables = (s) => s.replace(/\{\{n:(\w+)\}\}/g, (_, k) => {
  if (!(k in NOMBRES)) throw new Error(`Nombre inconnu : ${k}`);
  return NOMBRES[k];
});

// Typographie française : espaces insécables et apostrophes, hors balises et scripts.
function typographie(html) {
  return html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/).map((m, i) => i % 2 ? m : m
    .replace(/(\p{L})'(?=\p{L}|\d|«|$)/gu, '$1’')
    .replace(/« /g, '«\u00a0')
    .replace(/ ([:;?!»%€])/g, '\u00a0$1')
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')).join('');
}

function enLigne(s) {
  return esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => lien(u, t))
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
const lien = (u, t) => /^https?:/.test(u) ? `<a href="${u}" rel="noopener">${t}</a>` : `<a href="@/${u}">${t}</a>`;
const paragraphes = (s) => variables(s).trim().split(/\n\s*\n/).map((p) => `<p>${enLigne(p.trim())}</p>`).join('\n');
const ancre = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Markdown réduit : titres, paragraphes, listes, tableaux, encadrés et {{blocs}}.
function markdown(texte) {
  const sortie = [];
  const blocs = variables(texte).trim().split(/\n\s*\n/);
  for (let i = 0; i < blocs.length; i++) {
    const b = blocs[i].trim();
    const lignes = b.split('\n');
    let m;
    if ((m = b.match(/^(#{2,3}) (.+)$/))) sortie.push(`<h${m[1].length} id="${ancre(m[2])}">${enLigne(m[2])}</h${m[1].length}>`);
    else if ((m = b.match(/^\{\{(?:chart:)?(\w+)\}\}$/))) {
      if (!BLOCS[m[1]]) throw new Error(`Bloc inconnu : ${m[1]}`);
      sortie.push(BLOCS[m[1]]());
    } else if (b.startsWith(':::retenir')) sortie.push(`<aside class="pancarte"><h2>À retenir</h2><p>${enLigne(lignes.slice(1).filter((l) => l !== ':::').join(' '))}</p></aside>`);
    else if (b.startsWith('|')) sortie.push(tableau(lignes));
    else if (/^- /.test(b)) sortie.push(liste('ul', b.split(/\n(?=- )/).map((l) => l.slice(2))));
    else if (/^\d+\. /.test(b)) sortie.push(liste('ol', b.split(/\n(?=\d+\. )/).map((l) => l.replace(/^\d+\. /, ''))));
    else sortie.push(`<p>${enLigne(lignes.join(' '))}</p>`);
  }
  return sortie.join('\n');
}
const liste = (type, items) => `<${type}>${items.map((l) => `<li>${enLigne(l.replace(/\n/g, ' '))}</li>`).join('')}</${type}>`;
function tableau(lignes) {
  const cellules = (l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const [tete, , ...corps] = lignes;
  const noms = cellules(tete);
  return `<div class="defile" tabindex="0" role="region" aria-label="Tableau"><table><thead><tr>${noms.map((c) => `<th scope="col">${enLigne(c)}</th>`).join('')}</tr></thead><tbody>${corps.map((l) => `<tr>${cellules(l).map((c, i) => i ? `<td>${enLigne(c)}</td>` : `<th scope="row">${enLigne(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function page(nom) {
  const brut = lire(`contenu/pages/${nom}.md`);
  const [, tete, corps] = brut.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(tete.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  return { ...meta, html: markdown(corps) };
}

// ---------- Morceaux de page ----------

const periode = (c) => c.fin === null ? `depuis ${c.debut}` : c.fin === c.debut ? `${c.debut}` : `${c.debut}-${c.fin}`;
// Inclinaison stable d'une construction à l'autre.
const penche = (id) => ((([...id].reduce((s, x) => (s * 31 + x.charCodeAt(0)) % 997, 7) % 9) - 4) * 0.7).toFixed(1);
const placard = (c) => `<a class="pl pl-${c.issue}" style="--r:${penche(c.id)}deg" href="@/cas/${c.id}.html" title="${esc(c.nom)}, ${periode(c)}"><span>${esc(c.court)}</span></a>`;
const etiquette = (c) => `<span class="et et-${c.issue}">${ISSUES[c.issue].nom}</span>`;
const legende = () => `<ul class="legende" aria-label="Légende des couleurs">${Object.entries(ISSUES).map(([k, v]) => `<li><i class="cle cle-${k}"></i>${v.phrase}</li>`).join('')}</ul>`;

const NAV = [['cas/index.html', 'Les cas'], ['comprendre/index.html', 'Comprendre'], ['idees-recues.html', 'Idées reçues'], ['chiffres.html', 'Chiffres'], ['france-belgique.html', 'France et Belgique'], ['guide.html', 'Guide'], ['recherche.html', 'Rechercher']];

const pagesEcrites = [];
function ecrire(chemin, { titre, description, corps, classe = '', index = true, base = null }) {
  const racine = base ?? '../'.repeat(chemin.split('/').length - 1);
  const section = chemin.split('/')[0];
  const nav = NAV.map(([u, t]) => `<li><a href="@/${u}"${u === chemin ? ' aria-current="page"' : (u.split('/')[0] === section && u.includes('/')) ? ' class="ici"' : ''}>${t}</a></li>`).join('');
  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}${titre === NOM ? '' : ` · ${NOM}`}</title>
<meta name="description" content="${esc(description)}">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#FFD60A">
${index ? `<link rel="canonical" href="${SITE}${chemin.replace(/index\.html$/, '')}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="article"><meta property="og:site_name" content="${NOM}"><meta property="og:locale" content="fr_BE">
<meta property="og:title" content="${esc(titre)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}partage.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="@/icone.svg" type="image/svg+xml">
<link rel="preload" href="@/polices/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="@/style.css">
<script>document.documentElement.classList.add('js')</script>
<script src="@/site.js" defer></script>
</head>
<body class="${classe}" data-racine="@/">
<a class="passer" href="#contenu">Aller au contenu</a>
<header class="tete"><a class="marque" href="@/index.html">${NOM}</a>
<nav aria-label="Navigation principale"><button class="menu" type="button" aria-expanded="false" aria-controls="menu">Menu</button><ul id="menu">${nav}</ul></nav></header>
<main id="contenu">
${corps}
</main>
<footer class="pied"><div>
<p class="marque">${NOM}</p>
<p>Un site pour comprendre pourquoi les peuples se soulèvent, et ce qu'il en reste. Informations vérifiées au ${MAJ}.</p>
<ul><li><a href="@/sources.html">Sources, méthode et corrections</a></li><li><a href="@/bibliotheque.html">Bibliothèque</a></li><li><a href="@/glossaire.html">Glossaire</a></li><li><a href="https://github.com/ouaisfieu/up/issues">Signaler une erreur</a></li></ul>
</div></footer>
</body>
</html>`;
  const fichier = join(SORTIE, chemin);
  mkdirSync(dirname(fichier), { recursive: true });
  writeFileSync(fichier, typographie(html.replaceAll('"@/', `"${racine}`)));
  if (index) pagesEcrites.push({ chemin, titre, description, texte: nu(typographie(corps)) });
}
const bandeau = (titre, chapo, avant = '', apres = '') => `<div class="bandeau"><div>${avant}<h1>${esc(titre).replace(/[^\s>]+-[^\s<]+/g, '<span class="uni">$&</span>')}</h1>${chapo ? `<p class="chapo">${enLigne(chapo)}</p>` : ''}${apres}</div></div>`;

// ---------- Graphiques ----------

const figure = (titre, contenu, note) => `<figure class="graphe"><figcaption>${enLigne(titre)}</figcaption>${contenu}${note ? `<p class="note">${enLigne(note)}</p>` : ''}</figure>`;
const barres = (lignes, max, format = nombre) => `<table class="barres"><tbody>${lignes.map(([nom, v, creux]) => `<tr><th scope="row">${esc(nom)}</th><td><span class="barre${creux ? ' creux' : ''}" style="--v:${(v / max).toFixed(3)}"></span><b>${format(v)}</b></td></tr>`).join('')}</tbody></table>`;
const pct = (v) => `${v} %`;

const BLOCS = {
  succes: () => figure('**Part des grandes campagnes qui atteignent leur but**', barres([['Non violentes, années 1990', 65], ['Non violentes, depuis 2010', 34], ['Violentes, depuis 2010', 8, true]], 100, pct), 'Campagnes visant à renverser un régime ou à libérer un territoire. La source écrit « jusqu’à 65 % » et « moins de 34 % ». [Chenoweth, Journal of Democracy, 2020](https://www.journalofdemocracy.org/articles/the-future-of-nonviolent-resistance-2/).'),
  greves: () => figure('**Jours de grève par an pour 1 000 salariés, moyenne 2014-2023**', barres([['Belgique', 107], ['France, privé seulement', 102, true], ['Allemagne', 21], ['Pays-Bas', 21]], 120), 'Barre claire : le chiffre français ne compte pas le secteur public, il sous-estime donc le total. [Institut WSI, 2025](https://www.wsi.de/data/pm_wsi_2025_09_11.pdf).'),
  coupures: () => figure('**Coupures volontaires d’Internet dans le monde**', barres([['2023', 289], ['2024', 304], ['2025', 313]], 350), '[Access Now, rapports annuels](https://www.accessnow.org/internet-shutdowns-2025/). En 2025, 64 de ces coupures, dans 19 pays, étaient liées à des manifestations.'),
  apres: () => {
    const l = Object.entries(APRES).map(([k, nom]) => [nom, cas.filter((c) => c.issue === 'tombe' && c.apres === k)]).filter(([, x]) => x.length);
    return figure('**Le pouvoir est tombé. Et après ?**', `<dl class="rangs">${l.map(([nom, x]) => `<div><dt><b>${x.length}</b> ${nom}</dt><dd>${x.map(placard).join('')}</dd></div>`).join('')}</dl>`, 'Classement établi par nos soins, à partir de la [base de cas](cas/index.html). Chaque pancarte mène à une fiche.');
  },
  corrections: () => `<div class="defile" tabindex="0" role="region" aria-label="Tableau des corrections"><table class="corrections"><thead><tr><th scope="col">Sujet</th><th scope="col">Ce qui était écrit</th><th scope="col">Ce que nous publions</th></tr></thead><tbody>${corrections.map(([s, a, p, id]) => `<tr><th scope="row">${id ? `<a href="@/cas/${id}.html">${esc(s)}</a>` : esc(s)}</th><td data-l="Avant">${esc(a)}</td><td data-l="Publié">${esc(p)}</td></tr>`).join('')}</tbody></table></div>`,
  volume: () => figure('**Mouvements de protestation recensés dans 101 pays**', barres([['2006-2010', 576], ['2011-2015', 1081], ['2016-2020', 1152]], 1300), 'Comptage à partir de la presse en plusieurs langues. Une partie de la hausse peut venir d’une meilleure couverture. [Ortiz, Burke, Berrada et Saenz Cortés, World Protests](https://ny.fes.de/fileadmin/user_upload/Executive_Summary-World_Protests_EN.pdf).'),
  regions: () => figure('**Où ? Les mêmes 2 809 mouvements, par région**', barres([['Europe et Asie centrale', 806], ['Amérique latine et Caraïbes', 427], ['Asie de l’Est et Pacifique', 378], ['Afrique subsaharienne', 369], ['Amérique du Nord', 281], ['Plusieurs régions à la fois', 239], ['Moyen-Orient et Afrique du Nord', 208], ['Asie du Sud', 101]], 900), 'Tableau repris de la synthèse « Anatomie », d’après la même étude. Les pays pauvres et peu couverts par la presse y sont sous-représentés.'),
  regimes: () => figure('**Où vit la population mondiale en 2025 ?**', barres([['Autocratie fermée', 28], ['Autocratie avec élections', 46], ['Démocratie électorale', 19, true], ['Démocratie libérale', 7, true]], 60, pct), 'Barres pleines : autocraties, 74 % au total. Barres claires : démocraties. [V-Dem, Democracy Report 2026](https://www.v-dem.net/documents/75/V-Dem_Institute_Democracy_Report_2026_lowres.pdf).'),
  bilans: () => {
    const l = cas.filter((c) => c.min > 0 && c.max > c.min).sort((a, b) => b.max / b.min - a.max / a.min);
    const x = (v) => Math.log10(v) / 6 * 100;
    const reperes = [10, 1000, 100000].map((v) => `<i style="--x:${x(v).toFixed(1)}%">${nombre(v)}</i>`).join('');
    return figure('**Du bilan le plus bas au plus élevé, pour un même événement**', `<div class="ecarts"><div class="echelle" aria-hidden="true"><span></span><div>${reperes}</div></div><ul>${l.map((c) => `<li><a href="@/cas/${c.id}.html">${esc(c.court)} <small>${c.debut}</small></a><div><span class="ecart" style="--a:${x(c.min).toFixed(1)}%;--b:${x(c.max).toFixed(1)}%"></span></div><p>de ${nombre(c.min)} à ${nombre(c.max)} morts, soit ${(() => { const r = c.max / c.min; return r < 10 ? r.toFixed(1).replace('.', ',') : Math.round(r); })()} fois plus</p></li>`).join('')}</ul></div>`, 'Échelle logarithmique : chaque repère vaut cent fois le précédent. Les chiffres et leurs auteurs figurent dans chaque fiche.');
  },
  frise: () => {
    const de = 2010, a = 2027;
    const l = cas.filter((c) => c.debut >= de);
    const x = (v) => ((v - de) / (a - de) * 100).toFixed(2);
    return figure('**Combien de temps durent-ils ?**', `<div class="frise"><div class="annees" aria-hidden="true"><span></span><div>${[2010, 2015, 2020, 2025].map((n) => `<i style="--x:${x(n)}%">${n}</i>`).join('')}</div></div><ul>${l.map((c) => `<li><a href="@/cas/${c.id}.html">${esc(c.court)}</a><div><span class="duree d-${c.issue}${c.fin === null ? ' ouvert' : ''}" style="--a:${x(c.debut)}%;--b:${x((c.fin ?? 2026) + 1)}%" title="${esc(c.nom)}, ${periode(c)}"></span></div></li>`).join('')}</ul></div>${legende()}`, 'Années entières, de 2010 à 2026. Les barres qui touchent le bord droit sont des mouvements encore actifs, ou terminés en 2026.');
  }
};

// ---------- Carte ----------

// Projection Equal Earth (Šavrič, Patterson et Jenny, 2018), identique à celle du fond de carte.
function projeter(lon, lat) {
  const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2;
  const l = lon * Math.PI / 180, t = Math.asin(M * Math.sin(lat * Math.PI / 180)), t2 = t * t, t6 = t2 ** 3;
  const x = l * Math.cos(t) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)));
  const y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
  return [carte.x + carte.echelle * x, carte.y - carte.echelle * y];
}
function dessinerCarte() {
  const pts = cas.map((c) => { const [x, y] = projeter(c.lon, c.lat); return { c, x, y, ox: x, oy: y }; });
  const ecart = 17;
  for (let tour = 0; tour < 400; tour++) {
    for (const p of pts) { p.x += (p.ox - p.x) * 0.02; p.y += (p.oy - p.y) * 0.02; }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const p = pts[i], q = pts[j];
      let dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d >= ecart) continue;
      if (d < 0.01) { dx = Math.cos(i); dy = Math.sin(i); d = 1; }
      const k = (ecart - d) / 2 / d;
      p.x -= dx * k; p.y -= dy * k; q.x += dx * k; q.y += dy * k;
    }
  }
  return `<div class="carte defile" tabindex="0" role="region" aria-label="Carte du monde des ${cas.length} soulèvements. La liste qui suit donne les mêmes informations."><svg viewBox="0 20 ${carte.largeur} ${carte.hauteur - 40}" role="img" aria-label="Carte du monde"><path class="terre" d="${carte.trace}"/>${pts.map((p) => `<a href="@/cas/${p.c.id}.html" data-id="${p.c.id}" tabindex="-1"><title>${esc(p.c.nom)}, ${esc(p.c.pays)}, ${periode(p.c)}. ${ISSUES[p.c.issue].phrase}.</title><circle class="zone" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="11"/><circle class="pt pt-${p.c.issue}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="7"/></a>`).join('')}</svg></div>`;
}

// ---------- Construction ----------

rmSync(SORTIE, { recursive: true, force: true });
mkdirSync(SORTIE, { recursive: true });
cpSync(join(RACINE, 'statique'), SORTIE, { recursive: true });
writeFileSync(join(SORTIE, '.nojekyll'), '');

const CHAPITRES = ['pourquoi', 'gagner', 'etat', 'reseaux', 'apres'].map((id) => ({ id, ...page(id) }));
const VERDICTS = { faux: 'Faux', incomplet: 'Incomplet', dispute: 'Disputé' };
const listeChapitres = (niveau) => `<ol class="chapitres">${CHAPITRES.map((c) => `<li><a href="@/comprendre/${c.id}.html"><h${niveau}>${esc(c.titre)}</h${niveau}><p>${esc(c.chapo)}</p></a></li>`).join('')}</ol>`;

// Accueil
const enCours = cas.filter((c) => c.fin === null).reverse();
ecrire('index.html', {
  titre: NOM, classe: 'accueil',
  description: 'Pourquoi les peuples se soulèvent, comment ils gagnent ou perdent, et ce qu’il en reste. ' + cas.length + ' cas, de 869 à 2026, avec leurs sources.',
  corps: `<section class="heros"><div>
<h1>Renverser, et après ?</h1>
<p class="chapo">Pourquoi les peuples se soulèvent, comment ils gagnent ou perdent, et ce qu'il en reste. ${cas.length} soulèvements, de 869 à aujourd'hui.</p>
<div class="choix" role="group" aria-label="Regrouper les pancartes"><button type="button" data-vue="foule" aria-pressed="true">La foule</button><button type="button" data-vue="issue" aria-pressed="false">Sur le moment</button><button type="button" data-vue="apres" aria-pressed="false">Et après ?</button></div>
<div id="pancartes" data-issue='${esc(JSON.stringify(Object.fromEntries(Object.entries(ISSUES).map(([k, v]) => [k, v.groupe]))))}' data-apres='${esc(JSON.stringify(APRES))}'><ul class="foule">${cas.map((c) => `<li data-issue="${c.issue}" data-apres="${c.apres}">${placard(c)}</li>`).join('')}</ul></div>
${legende()}
<p class="sr" id="annonce" aria-live="polite"></p>
</div></section>
<section class="large"><h2>Comprendre en cinq chapitres</h2>${listeChapitres(3)}</section>
<section class="large deux"><div><h2>L'avantage des foules a fondu</h2><p>Les mouvements non violents gagnaient deux fois sur trois dans les années 1990. Aujourd'hui, ils perdent deux fois sur trois. Ils font toujours mieux que les armes.</p><p><a class="suite" href="@/comprendre/gagner.html">Comment la rue gagne, ou perd</a></p></div>${BLOCS.succes()}</section>
<section class="large"><h2>En ce moment</h2><p>${enCours.length} mouvements de notre base étaient encore actifs fin décembre 2026.</p><ul class="lignes">${enCours.map(ligne).join('')}</ul></section>
<section class="noir"><div class="large"><h2>Vous avez sûrement entendu que…</h2><ul class="entendu">${['seuil', 'casse', 'chute'].map((id) => idees.find((i) => i.id === id)).map((i) => `<li><a href="@/idees-recues.html#${i.id}"><q>${esc(i.idee)}</q><span class="verdict">${VERDICTS[i.verdict]}</span></a></li>`).join('')}</ul><p><a class="suite" href="@/idees-recues.html">Les ${idees.length} idées reçues</a></p></div></section>
<section class="large"><h2>Une vidéo de foule arrive sur votre téléphone</h2><p>Sept questions pour la lire sans vous faire avoir. Le guide tient sur deux pages, à imprimer ou à afficher en classe.</p><p><a class="bouton" href="@/guide.html">Ouvrir le guide</a></p></section>`
});

function ligne(c) {
  return `<li data-id="${c.id}" data-issue="${c.issue}" data-region="${esc(c.region)}" data-debut="${c.debut}" data-dispute="${c.dispute ? 1 : 0}" data-t="${esc(ancre(`${c.nom} ${c.court} ${c.pays} ${c.declencheur} ${c.forme}`).replace(/-/g, ' '))}"><a href="@/cas/${c.id}.html"><span class="an">${c.debut}</span><span class="qui"><b>${esc(c.nom)}</b> <span>${esc(c.pays)}</span></span><span class="quoi">${esc(c.declencheur)}</span><span class="fin">${etiquette(c)} <small>${APRES[c.apres]}</small></span></a></li>`;
}

// Base de cas
const option = (v, t) => `<option value="${esc(v)}">${esc(t)}</option>`;
ecrire('cas/index.html', {
  titre: `${cas.length} soulèvements, de 869 à 2026`,
  description: 'La base de cas : déclencheur, forme, bilan, dénouement et suites de chaque soulèvement, avec une carte et des filtres.',
  corps: `${bandeau(`${cas.length} soulèvements, de 869 à 2026`, 'Chaque fiche dit ce qui a mis le feu aux poudres, qui a cédé, ce qu’il en reste et ce que l’on ne sait pas.')}
<section class="large">${dessinerCarte()}${legende()}<p class="note">Les points trop proches sont légèrement écartés pour rester lisibles.</p>
<form class="filtres" hidden><label>Chercher<input type="search" name="q" placeholder="pays, nom, cause"></label><label>Dénouement<select name="issue">${option('', 'Tous')}${Object.entries(ISSUES).map(([k, v]) => option(k, v.phrase)).join('')}</select></label><label>Région<select name="region">${option('', 'Toutes')}${REGIONS.map((r) => option(r, r)).join('')}</select></label><label>Époque<select name="epoque">${option('', 'Toutes')}${option('0-1999', 'Avant 2000')}${option('2000-2019', '2000-2019')}${option('2020-2023', '2020-2023')}${option('2024-2030', 'Depuis 2024')}</select></label><label class="case"><input type="checkbox" name="dispute"> Bilan disputé</label><button type="reset">Tout afficher</button></form>
<p id="compte" aria-live="polite">${cas.length} cas</p>
<ul class="lignes" id="liste">${cas.map(ligne).join('')}</ul>
<p>Base téléchargeable en <a href="@/donnees/cas.json">JSON</a> et en <a href="@/donnees/cas.csv">CSV</a>. Les choix de classement sont expliqués dans <a href="@/sources.html">Sources et méthode</a>.</p></section>`
});

const proches = (c) => cas.filter((x) => x !== c).map((x) => [x, (x.apres === c.apres ? 2 : 0) + (x.issue === c.issue ? 2 : 0) + (x.pays === c.pays ? 3 : 0) + (x.region === c.region ? 1 : 0) - Math.abs(x.debut - c.debut) / 200]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([x]) => x);
cas.forEach((c, i) => {
  const av = cas[i - 1], ap = cas[i + 1];
  ecrire(`cas/${c.id}.html`, {
    titre: `${c.nom}, ${c.pays}, ${periode(c)}`, classe: 'fiche',
    description: `${c.declencheur}. ${ISSUES[c.issue].phrase}. ${APRES[c.apres]}.`,
    corps: `${bandeau(c.nom, '', `<p class="fil"><a href="@/cas/index.html">Les cas</a></p>`, `<p class="lieu">${esc(c.pays)}, ${periode(c)}</p>`)}
<article class="large grille"><div class="texte">
${paragraphes(c.recit)}
<aside class="pancarte"><h2>Ce qu'on peut en tirer</h2><p>${enLigne(c.lecon)}</p></aside>
${c.doute ? `<section class="doute"><h2>${c.dispute ? '<span class="dispute">Bilan disputé</span> ' : ''}Ce qui reste discuté</h2>${paragraphes(c.doute)}</section>` : ''}
<section><h2>Sources</h2><ul>${c.src.map(([t, u]) => `<li>${lien(u, enLigne(t))}</li>`).join('')}</ul>
<p class="note">Fiabilité ${c.fiab === 'solide' ? 'solide : source institutionnelle ou universitaire, ou deux sources indépendantes' : 'correcte : une seule source de presse ou encyclopédique ouverte'}. ${c.ajout ? 'Cas ajouté par nos soins, peu ou pas traité dans les synthèses de départ.' : `Cas traité dans : ${c.synth.join(', ')}.`} <a href="@/sources.html">Notre méthode</a></p></section>
</div>
<dl class="faits"><div><dt>Dénouement</dt><dd><span class="et et-${c.issue}">${ISSUES[c.issue].phrase}</span></dd></div><div><dt>Et après ?</dt><dd>${APRES[c.apres]}</dd></div><div><dt>Déclencheur</dt><dd>${esc(c.declencheur)}</dd></div><div><dt>Forme</dt><dd>${esc(c.forme)}</dd></div><div><dt>Bilan humain</dt><dd>${esc(c.bilan)}</dd></div></dl></article>
<section class="large"><h2>À comparer avec</h2><div class="rangee">${proches(c).map(placard).join('')}</div></section>
<nav class="large voisins" aria-label="Fiches voisines">${av ? `<a rel="prev" href="@/cas/${av.id}.html"><small>Avant, ${av.debut}</small>${esc(av.nom)}</a>` : '<span></span>'}${ap ? `<a rel="next" href="@/cas/${ap.id}.html"><small>Ensuite, ${ap.debut}</small>${esc(ap.nom)}</a>` : ''}</nav>`
  });
});

// Chapitres
ecrire('comprendre/index.html', {
  titre: 'Comprendre', description: 'Cinq chapitres courts sur les soulèvements : causes, chances de succès, réponse de l’État, réseaux sociaux et lendemains.',
  corps: `${bandeau('Comprendre', 'Ce que l’histoire et la sociologie ont établi, ce qu’elles discutent encore. Cinq chapitres, cinq minutes chacun.')}<section class="large">${listeChapitres(2)}</section>`
});
CHAPITRES.forEach((c, i) => {
  const ap = CHAPITRES[i + 1];
  ecrire(`comprendre/${c.id}.html`, {
    titre: c.titre, description: c.chapo,
    corps: `${bandeau(c.titre, c.chapo, '<p class="fil"><a href="@/comprendre/index.html">Comprendre</a></p>')}<article class="large texte">${c.html}</article>
<nav class="large voisins" aria-label="Chapitres voisins">${i ? `<a rel="prev" href="@/comprendre/${CHAPITRES[i - 1].id}.html"><small>Chapitre précédent</small>${CHAPITRES[i - 1].titre}</a>` : '<span></span>'}${ap ? `<a rel="next" href="@/comprendre/${ap.id}.html"><small>Chapitre suivant</small>${ap.titre}</a>` : `<a rel="next" href="@/idees-recues.html"><small>Pour continuer</small>Les idées reçues</a>`}</nav>`
  });
});
for (const [nom, chemin, classe] of [['france-belgique', 'france-belgique.html', ''], ['belges-sages', 'belges-sages.html', ''], ['guide', 'guide.html', 'imprimable'], ['sources', 'sources.html', '']]) {
  const p = page(nom);
  ecrire(chemin, { titre: p.titre, description: p.chapo, classe, corps: `${bandeau(p.titre, p.chapo, '', nom === 'guide' ? '<p><button class="bouton imprimer" type="button" hidden>Imprimer le guide</button></p>' : '')}<article class="large texte">${p.html}</article>` });
}

// Idées reçues
ecrire('idees-recues.html', {
  titre: 'Idées reçues', description: `${idees.length} phrases que l’on entend sur les révoltes, et ce qu’en dit la recherche.`,
  corps: `${bandeau('Idées reçues', `${idees.length} phrases que l’on entend dans les repas de famille et sur les plateaux, et ce qu’en dit la recherche.`)}<div class="large idees">${idees.map((i) => `<article id="${i.id}"><h2><q>${esc(i.idee)}</q></h2><p class="verdict">${VERDICTS[i.verdict]}</p><div>${paragraphes(i.texte)}<p class="note">Source : ${lien(i.src[1], enLigne(i.src[0]))}</p></div></article>`).join('')}</div>`
});

// Chiffres
ecrire('chiffres.html', {
  titre: 'Les chiffres', description: 'Protestations dans le monde, taux de réussite, bilans disputés, coupures d’Internet et régimes politiques, avec leurs limites.',
  corps: `${bandeau('Les chiffres', 'Huit graphiques pour situer un soulèvement parmi les autres. Chacun donne sa source et ce qu’il ne dit pas.')}<article class="large texte graphes">
<h2>On proteste plus</h2><p>Le nombre de mouvements recensés a doublé en quinze ans. Parmi eux, 42 % ont obtenu au moins une partie de ce qu'ils demandaient. Pour 2026, le Carnegie Endowment, qui compte autrement, relève <a href="https://carnegieendowment.org/emissary/2026/12/rising-prices-global-protest-2026">111 nouvelles grandes protestations</a> contre des gouvernements.</p>${BLOCS.volume()}${BLOCS.regions()}
<h2>On gagne moins</h2><p>Ces taux ne concernent que les mouvements qui veulent faire tomber un régime ou libérer un territoire. <a href="@/comprendre/gagner.html">Le chapitre 2</a> explique la chute.</p>${BLOCS.succes()}
<h2>On compte mal les morts</h2><p>Plus un pouvoir ferme l'accès, plus l'écart entre les bilans grandit. Un chiffre isolé ne vaut donc pas grand-chose.</p>${BLOCS.bilans()}
<h2>Dans notre base</h2><p>Ces deux graphiques portent sur les ${cas.length} cas du site. Ils décrivent nos cas et ne permettent pas de calculer un taux de réussite général.</p>${BLOCS.apres()}${BLOCS.frise()}
<h2>Le terrain se ferme</h2><p>Trois personnes sur quatre vivent dans une autocratie, et les coupures d'Internet battent des records.</p>${BLOCS.regimes()}${BLOCS.coupures()}</article>`
});

// Glossaire
ecrire('glossaire.html', {
  titre: 'Glossaire', description: `${glossaire.length} mots pour parler des soulèvements avec précision.`,
  corps: `${bandeau('Glossaire', `${glossaire.length} mots pour parler des soulèvements avec précision.`)}<dl class="large texte glossaire">${[...glossaire].sort((a, b) => a[0].localeCompare(b[0], 'fr')).map(([m, d, id]) => `<div id="${ancre(m)}"><dt>${esc(m)}</dt><dd>${enLigne(d)}${id ? ` <a href="@/cas/${id}.html">Voir ${esc(parId.get(id).nom)}</a>` : ''}</dd></div>`).join('')}</dl>`
});

// Bibliothèque
const familles = [...new Set(biblio.map((b) => b.k))].sort((a, b) => a.startsWith('Rech') ? -1 : b.startsWith('Rech') ? 1 : a.localeCompare(b, 'fr'));
ecrire('bibliotheque.html', {
  titre: 'Bibliothèque', description: `Les ${biblio.length} références citées par les six synthèses de départ, classées et filtrables.`,
  corps: `${bandeau('Bibliothèque', `Les ${biblio.length} références citées par les six synthèses de départ. Nous n’avons pas vérifié chaque lien : les sources que nous avons ouvertes sont celles des fiches et des chapitres.`)}<section class="large"><form class="filtres" hidden><label>Filtrer la bibliothèque<input type="search" name="biblio" placeholder="titre, site"></label></form><p id="compte" aria-live="polite">${biblio.length} références</p>${familles.map((k) => { const l = biblio.filter((b) => b.k === k); return `<details class="famille"><summary>${k} <small>${l.length}</small></summary><ul class="biblio">${l.map((b) => `<li>${lien(esc(b.u), esc(b.t))} <small>${esc(b.h)}</small></li>`).join('')}</ul></details>`; }).join('')}</section>`
});

// Recherche et page introuvable
ecrire('recherche.html', { titre: 'Rechercher', description: 'Chercher dans tout le site.', index: false, corps: `${bandeau('Rechercher', '')}<section class="large"><form class="cherche" role="search" action="recherche.html"><label for="q">Un pays, un mot, une date</label><div><input id="q" name="q" type="search" autocomplete="off"><button class="bouton" type="submit">Chercher</button></div></form><p id="etat" aria-live="polite"></p><ul id="resultats" class="resultats"></ul><noscript><p>La recherche demande JavaScript. Vous pouvez aussi parcourir <a href="@/cas/index.html">les cas</a> et le <a href="@/glossaire.html">glossaire</a>.</p></noscript></section>` });
ecrire('404.html', { titre: 'Page introuvable', description: 'Cette page n’existe pas.', index: false, base: new URL(SITE).pathname, corps: `${bandeau('Page introuvable', 'L’adresse a changé, ou elle n’a jamais existé.')}<section class="large"><p><a class="suite" href="@/index.html">Revenir à l'accueil</a></p><p><a class="suite" href="@/recherche.html">Chercher dans le site</a></p></section>` });

// Données
mkdirSync(join(SORTIE, 'donnees'), { recursive: true });
const export_ = cas.map((c) => ({ id: c.id, nom: c.nom, pays: c.pays, region: c.region, debut: c.debut, fin: c.fin, denouement: ISSUES[c.issue].phrase, apres: APRES[c.apres], declencheur: c.declencheur, forme: c.forme, bilan: c.bilan, morts_min: c.min ?? null, morts_max: c.max ?? null, bilan_dispute: !!c.dispute, fiabilite: c.fiab, latitude: c.lat, longitude: c.lon, url: `${SITE}cas/${c.id}.html`, sources: c.src.map(([, u]) => u) }));
writeFileSync(join(SORTIE, 'donnees/cas.json'), JSON.stringify({ mise_a_jour: MAJ_ISO, cas: export_ }, null, 1));
const csv = (v) => /[",\n]/.test(v = Array.isArray(v) ? v.join(' ') : String(v ?? '')) ? `"${v.replace(/"/g, '""')}"` : v;
writeFileSync(join(SORTIE, 'donnees/cas.csv'), '\ufeff' + [Object.keys(export_[0]).join(','), ...export_.map((c) => Object.values(c).map(csv).join(','))].join('\n') + '\n');
writeFileSync(join(SORTIE, 'donnees/index.json'), JSON.stringify(pagesEcrites.filter((p) => p.chemin !== 'index.html' && p.chemin !== 'cas/index.html' && p.chemin !== 'bibliotheque.html').map((p) => ({ u: p.chemin, t: typographie(p.titre), x: p.texte }))));
writeFileSync(join(SORTIE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pagesEcrites.map((p) => `<url><loc>${SITE}${p.chemin.replace(/index\.html$/, '')}</loc><lastmod>${MAJ_ISO}</lastmod></url>`).join('\n')}\n</urlset>\n`);

// Contrôle des liens internes et des ancres.
const html = readdirSync(SORTIE, { recursive: true }).filter((f) => f.endsWith('.html'));
const connus = new Set(readdirSync(SORTIE, { recursive: true }).map((f) => f.replaceAll('\\', '/')));
const casses = [];
for (const f of html) {
  const t = readFileSync(join(SORTIE, f), 'utf8');
  for (const [, u] of t.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(u)) continue;
    const { pathname, hash } = new URL(u, SITE + f);
    const cible = decodeURIComponent(pathname.slice(new URL(SITE).pathname.length)) || 'index.html';
    if (!connus.has(cible)) casses.push(`${f} -> ${u}`);
    else if (hash && !readFileSync(join(SORTIE, cible), 'utf8').includes(`id="${decodeURIComponent(hash.slice(1))}"`)) casses.push(`${f} -> ${u} (ancre)`);
  }
}
if (casses.length) throw new Error(`Liens internes cassés :\n${casses.join('\n')}`);
console.log(`${html.length} pages, ${cas.length} cas, ${biblio.length} références. Liens internes vérifiés.`);
