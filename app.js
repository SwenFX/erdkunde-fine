'use strict';
/* ================= Inhalte (geprüft, Stand Dez. 2026) ================= */
const EXAM = new Date(2026, 11, 16); // 16.12.2026
const LAENDER = [ // Bundesland, Landeshauptstadt
  ['Baden-Württemberg','Stuttgart'],['Bayern','München'],['Berlin','Berlin'],['Brandenburg','Potsdam'],
  ['Bremen','Bremen'],['Hamburg','Hamburg'],['Hessen','Wiesbaden'],['Mecklenburg-Vorpommern','Schwerin'],
  ['Niedersachsen','Hannover'],['Nordrhein-Westfalen','Düsseldorf'],['Rheinland-Pfalz','Mainz'],['Saarland','Saarbrücken'],
  ['Sachsen','Dresden'],['Sachsen-Anhalt','Magdeburg'],['Schleswig-Holstein','Kiel'],['Thüringen','Erfurt']];
const LNAMES = LAENDER.map(l => l[0]);
const STADTSTAATEN = ['Berlin','Hamburg','Bremen'];
const NACHBARN_DE = ['Dänemark','Polen','Tschechien','Österreich','Schweiz','Frankreich','Luxemburg','Belgien','Niederlande'];
// Die 10 Großstädte aus dem Suchsel im Heft. Einwohner gerundet (Stand Ende 2025).
const GROSS = [
  {n:'Berlin', bl:'Berlin', lon:13.40, lat:52.52, mio:true,  ew:'rund 3,7 Millionen'},
  {n:'Hamburg', bl:'Hamburg', lon:9.99, lat:53.55, mio:true, ew:'rund 1,9 Millionen'},
  {n:'München', bl:'Bayern', lon:11.58, lat:48.14, mio:true, ew:'rund 1,5 Millionen'},
  {n:'Köln', bl:'Nordrhein-Westfalen', lon:6.96, lat:50.94, mio:true, ew:'rund 1 Million'},
  {n:'Frankfurt', bl:'Hessen', lon:8.68, lat:50.11, mio:false, ew:'rund 760.000'},
  {n:'Düsseldorf', bl:'Nordrhein-Westfalen', lon:6.77, lat:51.23, mio:false, ew:'rund 620.000'},
  {n:'Leipzig', bl:'Sachsen', lon:12.37, lat:51.34, mio:false, ew:'rund 620.000'},
  {n:'Stuttgart', bl:'Baden-Württemberg', lon:9.18, lat:48.78, mio:false, ew:'rund 610.000'},
  {n:'Dortmund', bl:'Nordrhein-Westfalen', lon:7.47, lat:51.51, mio:false, ew:'rund 600.000'},
  {n:'Essen', bl:'Nordrhein-Westfalen', lon:7.01, lat:51.46, mio:false, ew:'rund 570.000'}];
const BWSTADT = [
  {n:'Mannheim', lon:8.47, lat:49.49, why:'Mannheim liegt ganz im Norden, wo der Neckar in den Rhein fließt.'},
  {n:'Heidelberg', lon:8.69, lat:49.40, why:'Heidelberg liegt am Neckar, gleich neben Mannheim.'},
  {n:'Karlsruhe', lon:8.40, lat:49.01, why:'Karlsruhe liegt im Westen, nah am Rhein.'},
  {n:'Stuttgart', lon:9.18, lat:48.78, why:'Stuttgart ist die Landeshauptstadt und liegt am Neckar.'},
  {n:'Tübingen', lon:9.06, lat:48.52, why:'Tübingen liegt in der Mitte von Baden-Württemberg, am Neckar.'},
  {n:'Ulm', lon:9.99, lat:48.40, why:'Ulm liegt ganz im Osten an der Donau, an der Grenze zu Bayern.'},
  {n:'Freiburg', lon:7.85, lat:47.99, why:'Freiburg liegt im Südwesten am Schwarzwald.'}];
const BWNACHBAR = [
  {n:'Rheinland-Pfalz', art:'Bundesland', lay:'states'}, {n:'Hessen', art:'Bundesland', lay:'states'},
  {n:'Bayern', art:'Bundesland', lay:'states'}, {n:'Frankreich', art:'Land', lay:'countries'},
  {n:'Schweiz', art:'Land', lay:'countries'}, {n:'Österreich', art:'Land', lay:'countries'}];
const MEERE = {Nordsee:[6.9,54.55], Ostsee:[12.0,54.72]};

const TOPICS = [
  {id:'laender', g:'de', name:'Bundesländer', sub:'Wo liegt welches Land?', ic:'🗺️', col:'#2f6bff', bg:'#e3ecff'},
  {id:'haupt', g:'de', name:'Landeshauptstädte', sub:'16 Hauptstädte', ic:'🏛️', col:'#7a48f0', bg:'#efe8ff'},
  {id:'nachbarn', g:'de', name:'Nachbarländer & Meere', sub:'9 Nachbarn, 2 Meere', ic:'🧭', col:'#0fa3b1', bg:'#e0f7f9'},
  {id:'flagge', g:'de', name:'Flagge & Wappen', sub:'Schwarz-Rot-Gold', ic:'<span class="miniflag"></span>', col:'#e0402f', bg:'#ffe9e5'},
  {id:'landschaft', g:'de', name:'Landschaften', sub:'Tiefland, Mittelgebirge, Alpen', ic:'⛰️', col:'#1fae5b', bg:'#e3f8ea'},
  {id:'gross', g:'de', name:'Großstädte', sub:'Die 10 Städte aus deinem Heft', ic:'🏙️', col:'#ff8a3d', bg:'#fff0e3'},
  {id:'steck', g:'bw', name:'Steckbrief', sub:'Baden-Württemberg kurz', ic:'📋', col:'#2f6bff', bg:'#e3ecff'},
  {id:'bwnach', g:'bw', name:'Nachbarn von BW', sub:'3 Bundesländer, 3 Länder', ic:'🤝', col:'#0fa3b1', bg:'#e0f7f9'},
  {id:'bwstadt', g:'bw', name:'Städte in BW', sub:'Auf der Karte finden', ic:'📍', col:'#e0402f', bg:'#ffe9e5'},
  {id:'wasser', g:'bw', name:'Flüsse & Seen', sub:'Rhein, Neckar, Donau …', ic:'🌊', col:'#1d8fe0', bg:'#e2f2ff'},
  {id:'berge', g:'bw', name:'Berge', sub:'Feldberg & Co.', ic:'🏔️', col:'#7a48f0', bg:'#efe8ff'},
  {id:'bekannt', g:'bw', name:'Dafür ist BW bekannt', sub:'Spätzle, Fasnet …', ic:'🕰️', col:'#ff8a3d', bg:'#fff0e3'}];

/* ================= Helfer ================= */
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[rnd(a.length)];
const others = (pool, not, n) => shuffle(pool.filter(x => x !== not)).slice(0, n);
const mc = (text, answer, pool, extra = {}) => ({kind:'mc', text, answer, options: shuffle([answer, ...others(pool, answer, 3)]), ...extra});
const mcFix = (text, answer, wrongs, extra = {}) => ({kind:'mc', text, answer, options: shuffle([answer, ...wrongs]), ...extra});
const typ = (text, answer, prefix, extra = {}) => ({kind:'type', text, answer, prefix: prefix ?? answer[0], ...extra});
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ================= Aufgaben ================= */
// Jede Aufgabe: id, Thema, q(lvl) liefert eine Frage. Ab Stufe 1 kommen auch Schreib-Aufgaben.
const ITEMS = [];
const add = (t, id, q) => ITEMS.push({t, id: t + ':' + id, q});
const vary = (lvl, easy, hard) => (lvl >= 1 && hard.length && Math.random() < 0.5) ? pick(hard)() : pick(easy)();

// Bundesländer: Lage
LAENDER.forEach(([l]) => add('laender', l, lvl => vary(lvl, [
  () => ({kind:'tap', text:`Tippe auf ${l}!`, map:{w:'de', layer:'states', target:l}, why: lageWhy(l)}),
  () => mc('Welches Bundesland ist orange?', l, LNAMES, {map:{w:'de', hl:l}, why: lageWhy(l)})
], [
  () => typ('Wie heißt das orange Bundesland? Schreib es richtig!', l, l[0], {map:{w:'de', hl:l}, why: lageWhy(l)})
])));
function lageWhy(l) {
  const w = {
    'Baden-Württemberg':'Baden-Württemberg ist unser Land, ganz im Südwesten.', 'Bayern':'Bayern ist das größte Bundesland, ganz im Südosten.',
    'Berlin':'Berlin ist ein Stadtstaat mitten in Brandenburg.', 'Brandenburg':'Brandenburg liegt im Osten und umschließt Berlin.',
    'Bremen':'Bremen ist ein Stadtstaat und liegt mitten in Niedersachsen (zwei Teile: Bremen und Bremerhaven).',
    'Hamburg':'Hamburg ist ein Stadtstaat im Norden, an der Elbe.', 'Hessen':'Hessen liegt in der Mitte, nördlich von Baden-Württemberg.',
    'Mecklenburg-Vorpommern':'Mecklenburg-Vorpommern liegt im Nordosten an der Ostsee.', 'Niedersachsen':'Niedersachsen ist groß und liegt im Nordwesten an der Nordsee.',
    'Nordrhein-Westfalen':'Nordrhein-Westfalen liegt im Westen. Dort wohnen die meisten Menschen.', 'Rheinland-Pfalz':'Rheinland-Pfalz liegt im Westen, nördlich von Baden-Württemberg.',
    'Saarland':'Das Saarland ist das kleine Land ganz im Westen, an Frankreich.', 'Sachsen':'Sachsen liegt im Osten, an Polen und Tschechien.',
    'Sachsen-Anhalt':'Sachsen-Anhalt liegt in der Mitte vom Osten, zwischen Niedersachsen und Brandenburg.',
    'Schleswig-Holstein':'Schleswig-Holstein ist das nördlichste Land, zwischen Nordsee und Ostsee.', 'Thüringen':'Thüringen liegt in der Mitte von Deutschland.'};
  return w[l];
}
add('laender', 'anzahl', () => mcFix('Wie viele Bundesländer hat Deutschland?', '16', ['12', '9', '20'], {why:'Deutschland hat 16 Bundesländer.'}));
add('laender', 'stadtstaaten', () => ({kind:'multi', text:'Welche drei Bundesländer sind Stadtstaaten (Stadt und Land zugleich)?', answers:STADTSTAATEN,
  options: shuffle([...STADTSTAATEN, 'München', 'Köln', 'Saarland']), why:'Berlin, Hamburg und Bremen sind Städte und gleichzeitig Bundesländer.'}));

// Landeshauptstädte
const CAPS = LAENDER.map(l => l[1]);
LAENDER.forEach(([l, c]) => add('haupt', l, lvl => {
  const why = STADTSTAATEN.includes(l) ? `${l} ist ein Stadtstaat: Stadt und Bundesland heißen gleich.` : `Die Landeshauptstadt von ${l} ist ${c}.`;
  return vary(lvl, [
    () => mc(`Was ist die Landeshauptstadt von ${l}?`, c, CAPS, {map:{w:'de', hl:l}, why}),
    () => mc(`${c} ist die Landeshauptstadt von …`, l, LNAMES, {why})
  ], [
    () => typ(`Schreib die Landeshauptstadt von ${l}:`, c, c[0], {map:{w:'de', hl:l}, why})
  ]);
}));
add('haupt', 'de', () => mcFix('Was ist die Hauptstadt von ganz Deutschland?', 'Berlin', ['Bonn', 'München', 'Frankfurt'], {why:'Berlin ist die Hauptstadt von Deutschland.'}));

// Nachbarländer & Meere
NACHBARN_DE.forEach(n => add('nachbarn', n, lvl => vary(lvl, [
  () => ({kind:'tap', text:`Tippe auf das Nachbarland ${n}!`, map:{w:'de', layer:'countries', target:n}, why: nachbarWhy(n)}),
  () => mc('Welches Nachbarland ist orange?', n, NACHBARN_DE, {map:{w:'de', hl:n}, why: nachbarWhy(n)})
], [
  () => typ('Wie heißt das orange Nachbarland?', n, n[0], {map:{w:'de', hl:n}, why: nachbarWhy(n)})
])));
function nachbarWhy(n) {
  return {Dänemark:'Dänemark liegt im Norden.', Polen:'Polen liegt im Osten.', Tschechien:'Tschechien liegt im Osten, an Sachsen und Bayern.',
    Österreich:'Österreich liegt im Süden, an Bayern.', Schweiz:'Die Schweiz liegt im Süden, an Baden-Württemberg.',
    Frankreich:'Frankreich liegt im Südwesten.', Luxemburg:'Luxemburg ist das kleine Land im Westen.',
    Belgien:'Belgien liegt im Westen.', Niederlande:'Die Niederlande liegen im Nordwesten.'}[n];
}
Object.keys(MEERE).forEach(m => add('nachbarn', m, lvl => vary(lvl, [
  () => ({kind:'tap', text:`Wo ist die ${m}? Tippe auf den Kreis!`, map:{w:'de', layer:'seas', target:m}, why:'Die Nordsee ist links oben (Nordwesten), die Ostsee rechts oben (Nordosten).'}),
], [
  () => typ(`Wie heißt das Meer im ${m === 'Nordsee' ? 'Nordwesten' : 'Nordosten'} von Deutschland?`, m, m[0], {map:{w:'de', seaHl:m}, why:'Nordsee im Westen, Ostsee im Osten.'})
])));
add('nachbarn', 'anzahl', () => mcFix('Wie viele Nachbarländer hat Deutschland?', '9', ['6', '12', '4'],
  {why:'Neun Nachbarn: Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande.'}));

// Flagge & Wappen
add('flagge', 'streifen', () => ({kind:'order', flag:true, text:'Male die deutsche Flagge! Tippe die Farben von oben nach unten.',
  items:['Schwarz', 'Rot', 'Gold'], extra:['Blau', 'Weiß', 'Grün'], why:'Oben Schwarz, in der Mitte Rot, unten Gold.'}));
add('flagge', 'farben', lvl => vary(lvl, [
  () => mcFix('Die Nationalfarben Deutschlands sind …', 'Schwarz, Rot, Gold', ['Rot, Weiß, Blau', 'Schwarz, Weiß, Rot', 'Grün, Weiß, Rot'], {why:'Schwarz, Rot, Gold – genau in dieser Reihenfolge.'})
], [
  () => mcFix('Welche Reihenfolge stimmt bei der Flagge (oben nach unten)?', 'Schwarz – Rot – Gold', ['Rot – Schwarz – Gold', 'Gold – Rot – Schwarz', 'Schwarz – Gold – Rot'], {why:'Schwarz oben, Rot in der Mitte, Gold unten.'})
]));
add('flagge', 'wo', () => mcFix('Die Nationalfarben findest du auch in der …', 'Flagge', ['Hymne', 'Uhr', 'Karte'], {why:'Die Flagge ist schwarz-rot-gold.'}));
add('flagge', 'adler', lvl => vary(lvl, [
  () => mcFix('Das deutsche Wappen zeigt einen schwarzen …', 'Adler', ['Löwen', 'Bären', 'Hirsch'], {why:'Auf dem Wappen ist ein schwarzer Adler.'})
], [
  () => typ('Das deutsche Wappen zeigt einen schwarzen …', 'Adler', 'A', {why:'Ein schwarzer Adler. (Adler schreibt man mit „dl“.)'})
]));
add('flagge', 'rot', () => mcFix('Der Adler hat rote …', 'Füße (Krallen) und Schnabel', ['Flügel und Augen', 'Federn und Schwanz', 'Ohren und Krone'],
  {why:'Füße, Schnabel und Zunge des Adlers sind rot.'}));
add('flagge', 'name', lvl => vary(lvl, [
  () => mcFix('Wie heißt der Adler im Wappen?', 'Bundesadler', ['Landesadler', 'Königsadler', 'Steinadler'], {why:'Er heißt Bundesadler.'})
], [
  () => typ('Wie heißt der Adler im Wappen?', 'Bundesadler', 'Bundes', {why:'Bundesadler.'})
]));
add('flagge', 'grund', () => mcFix('Der Bundesadler ist abgebildet auf einem goldenen …', 'Grund (Hintergrund)', ['Berg', 'Turm', 'Teller'],
  {why:'Der Adler sitzt auf goldenem Grund, also auf einem goldgelben Schild.'}));

// Landschaften
add('landschaft', 'vielf', () => mcFix('Die Landschaft in Deutschland ist sehr …', 'vielfältig', ['langweilig', 'gleich', 'eintönig'], {why:'Vielfältig heißt: ganz verschieden – Meer, Wälder und hohe Berge.'}));
add('landschaft', 'teile', () => mcFix('In wie viele große Landschaften kann man Deutschland einteilen?', '3', ['2', '5', '16'],
  {why:'Drei: Norddeutsches Tiefland, Mittelgebirge, Alpen und Alpenvorland.'}));
add('landschaft', 'reihe', () => ({kind:'order', text:'Bring die Landschaften in die richtige Reihenfolge – von Norden nach Süden!',
  items:['Norddeutsches Tiefland', 'Mittelgebirge', 'Alpen und Alpenvorland'], why:'Oben im Norden ist es flach, in der Mitte gibt es Mittelgebirge, im Süden die Alpen.'}));
const LS = ['Norddeutsches Tiefland', 'Mittelgebirge', 'Alpen und Alpenvorland'];
[['flach', 'Hier ist es sehr flach. Es liegt an Nordsee und Ostsee und hat viele Inseln.', LS[0]],
 ['wald', 'Hier gibt es viele Laub- und Nadelwälder und mittelhohe Berge.', LS[1]],
 ['hoch', 'Hier sind die höchsten Berge Deutschlands, zum Beispiel die Zugspitze.', LS[2]]
].forEach(([id, d, a]) => add('landschaft', id, () => mcFix(`Welche Landschaft ist das? „${d}“`, a, LS.filter(x => x !== a),
  {why:`Das ist ${a === LS[1] ? 'die Mittelgebirgszone' : a === LS[0] ? 'das Norddeutsche Tiefland' : 'das Gebiet der Alpen und des Alpenvorlands'}.`})));
add('landschaft', 'tief', lvl => vary(lvl, [
  () => mcFix('Wie heißt die Landschaft ganz im Norden?', 'Norddeutsches Tiefland', ['Norddeutsches Hochland', 'Nordgebirge', 'Alpenvorland'], {why:'Norddeutsches Tiefland – tief heißt: flach und niedrig.'})
], [
  () => typ('Die Landschaft im Norden heißt: Norddeutsches …', 'Tiefland', 'T', {why:'Norddeutsches Tiefland.'})
]));
add('landschaft', 'zugspitze', lvl => vary(lvl, [
  () => mcFix('Wie heißt der höchste Berg Deutschlands?', 'Zugspitze', ['Feldberg', 'Brocken', 'Belchen'], {why:'Die Zugspitze in den Alpen ist der höchste Berg Deutschlands.'})
], [
  () => typ('Der höchste Berg Deutschlands heißt …', 'Zugspitze', 'Z', {why:'Zugspitze.'})
]));
add('landschaft', 'zughoch', () => mcFix('Wie hoch ist die Zugspitze ungefähr?', '2.962 Meter', ['1.493 Meter', '962 Meter', '8.848 Meter'], {why:'Die Zugspitze ist 2.962 Meter hoch – fast 3.000 Meter!'}));
add('landschaft', 'zugwo', () => mcFix('In welchem Bundesland liegt die Zugspitze?', 'Bayern', ['Baden-Württemberg', 'Sachsen', 'Hessen'], {why:'Die Zugspitze liegt in Bayern, ganz im Süden.'}));
add('landschaft', 'schwarzwald', () => mcFix('Zu welcher Landschaft gehört der Schwarzwald?', 'Mittelgebirge', ['Norddeutsches Tiefland', 'Alpen', 'Nordsee-Küste'],
  {why:'Der Schwarzwald ist ein Mittelgebirge mit vielen Wäldern.'}));

// Großstädte
const GN = GROSS.map(c => c.n);
GROSS.forEach(c => add('gross', c.n, lvl => vary(lvl, [
  () => mc(`In welchem Bundesland liegt ${c.n}?`, c.bl, LNAMES, {why:`${c.n} liegt in ${c.bl}.`}),
  () => ({kind:'tap', text:`Tippe auf den Punkt von ${c.n}!`, map:{w:'de', layer:'cities', cities:GROSS, target:c.n}, why:`${c.n} liegt in ${c.bl}.`}),
  () => mc('Welche Stadt ist der orange Punkt?', c.n, GN, {map:{w:'de', cities:GROSS, cityHl:c.n}, why:`Das ist ${c.n} in ${c.bl}.`})
], [
  () => mcFix(`Hat ${c.n} mehr als 1 Million Einwohner?`, c.mio ? 'Ja' : 'Nein', [c.mio ? 'Nein' : 'Ja'], {why:`${c.n} hat ${c.ew} Einwohner.`})
])));
add('gross', 'mio', () => ({kind:'multi', text:'Welche Städte haben mehr als 1 Million Einwohner? Tippe alle an!', answers:['Berlin', 'Hamburg', 'München', 'Köln'],
  options: shuffle(['Berlin', 'Hamburg', 'München', 'Köln', 'Frankfurt', 'Stuttgart']), why:'Nur vier: Berlin, Hamburg, München und Köln.'}));
add('gross', 'groesste', () => mcFix('Welche ist die größte Stadt Deutschlands?', 'Berlin', ['Hamburg', 'München', 'Köln'], {why:'Berlin hat rund 3,7 Millionen Einwohner.'}));
add('gross', 'berlinew', () => mcFix('Wie viele Einwohner hat Berlin ungefähr?', 'rund 3,7 Millionen', ['rund 370.000', 'rund 37 Millionen', 'rund 1 Million'], {why:'Berlin hat rund 3,7 Millionen Einwohner.'}));
add('gross', 'zweite', () => mcFix('Welche Stadt ist die zweitgrößte in Deutschland?', 'Hamburg', ['München', 'Köln', 'Stuttgart'], {why:'Hamburg mit rund 1,9 Millionen, dann München mit rund 1,5 Millionen.'}));
add('gross', 'nrw', () => mcFix('Welches Bundesland hat vier der zehn großen Städte (Köln, Düsseldorf, Dortmund, Essen)?', 'Nordrhein-Westfalen',
  ['Bayern', 'Hessen', 'Niedersachsen'], {why:'Köln, Düsseldorf, Dortmund und Essen liegen alle in Nordrhein-Westfalen.'}));

// Steckbrief BW
add('steck', 'jahr', lvl => vary(lvl, [
  () => mcFix('In welchem Jahr wurde Baden-Württemberg gegründet?', '1952', ['1949', '1990', '1871'], {why:'Am 25. April 1952.'})
], [
  () => typ('Gründungsjahr von Baden-Württemberg:', '1952', '19', {why:'1952.'})
]));
add('steck', 'ew', () => mcFix('Wie viele Menschen wohnen ungefähr in Baden-Württemberg?', 'rund 11 Millionen', ['rund 1 Million', 'rund 110 Millionen', 'rund 3 Millionen'], {why:'Etwa 11 Millionen Menschen.'}));
add('steck', 'flaeche', () => mcFix('Wie groß ist Baden-Württemberg?', 'rund 35.750 km²', ['rund 2.020 km²', 'rund 3.575 km²', 'rund 357.000 km²'],
  {why:'Baden-Württemberg ist rund 35.750 Quadratkilometer groß (km²). Das ist das drittgrößte Bundesland.'}));
add('steck', 'lage', () => ({kind:'mc', layout:'compass', text:'Wo liegt Baden-Württemberg in Deutschland?', answer:'Südwesten',
  options:['Nordwesten', 'Norden', 'Nordosten', 'Westen', 'Osten', 'Südwesten', 'Süden', 'Südosten'], map:{w:'de', hl:'Baden-Württemberg'}, why:'Baden-Württemberg liegt im Südwesten – unten links.'}));
add('steck', 'haupt', lvl => vary(lvl, [
  () => mcFix('Wie heißt die Landeshauptstadt von Baden-Württemberg?', 'Stuttgart', ['Karlsruhe', 'Freiburg', 'Mannheim'], {why:'Stuttgart.'})
], [
  () => typ('Landeshauptstadt von Baden-Württemberg:', 'Stuttgart', 'St', {why:'Stuttgart – mit „tt“ und „rt“ am Ende.'})
]));
add('steck', 'stgtew', () => mcFix('Wie viele Einwohner hat Stuttgart ungefähr?', 'rund 600.000', ['rund 60.000', 'rund 6 Millionen', 'rund 6.000'],
  {why:'Stuttgart hat rund 600.000 Einwohner (genauer: etwa 610.000 bis 630.000).'}));
add('steck', 'karte', () => ({kind:'tap', text:'Tippe auf Baden-Württemberg!', map:{w:'de', layer:'states', target:'Baden-Württemberg'}, why:'Baden-Württemberg liegt unten links, im Südwesten.'}));

// Nachbarn von BW
BWNACHBAR.forEach(b => add('bwnach', b.n, lvl => vary(lvl, [
  () => ({kind:'tap', text:`Tippe auf ${b.art === 'Land' ? 'das Nachbarland' : 'das Nachbarbundesland'} ${b.n}!`, map:{w:'bw', layer:b.lay, target:b.n}, why: bwNachWhy(b.n)}),
  () => mc('Welcher Nachbar ist orange?', b.n, BWNACHBAR.map(x => x.n), {map:{w:'bw', hl:b.n}, why: bwNachWhy(b.n)})
], [
  () => typ('Wie heißt der orange Nachbar? Schreib ihn richtig!', b.n, b.n[0], {map:{w:'bw', hl:b.n}, why: bwNachWhy(b.n)})
])));
function bwNachWhy(n) {
  return {'Rheinland-Pfalz':'Rheinland-Pfalz liegt im Nordwesten von BW.', Hessen:'Hessen liegt im Norden von BW.',
    Bayern:'Bayern liegt im Osten von BW. (Bayern schreibt man mit „ay“!)', Frankreich:'Frankreich liegt im Westen, auf der anderen Seite vom Rhein.',
    Schweiz:'Die Schweiz liegt im Süden.', Österreich:'Österreich grenzt im Südosten über den Bodensee an Baden-Württemberg.'}[n];
}
add('bwnach', 'laender', () => ({kind:'multi', text:'Welche Nachbarn von BW sind Länder (Staaten) und keine Bundesländer?', answers:['Frankreich', 'Schweiz', 'Österreich'],
  options: shuffle(BWNACHBAR.map(x => x.n)), why:'Nachbarländer: Frankreich, Schweiz, Österreich. Nachbarbundesländer: Rheinland-Pfalz, Hessen, Bayern.'}));
add('bwnach', 'kein', () => mcFix('Welches Bundesland ist KEIN Nachbar von Baden-Württemberg?', 'Sachsen', ['Bayern', 'Hessen', 'Rheinland-Pfalz'],
  {why:'Sachsen liegt weit weg im Osten. Nachbarn von BW sind Rheinland-Pfalz, Hessen und Bayern.'}));

// Städte in BW
const BWN = BWSTADT.map(s => s.n);
BWSTADT.forEach(s => add('bwstadt', s.n, lvl => vary(lvl, [
  () => ({kind:'tap', text:`Tippe auf den Punkt von ${s.n}!`, map:{w:'bw', layer:'cities', cities:BWSTADT, target:s.n}, why:s.why}),
  () => mc('Welche Stadt ist der orange Punkt?', s.n, BWN, {map:{w:'bw', cities:BWSTADT, cityHl:s.n}, why:s.why})
], [
  () => typ('Wie heißt die Stadt am orangen Punkt?', s.n, s.n[0], {map:{w:'bw', cities:BWSTADT, cityHl:s.n}, why:s.why})
])));

// Flüsse & Seen
const FLUSS = [['Rhein', 'R'], ['Neckar', 'N'], ['Donau', 'D'], ['Kinzig', 'Ki'], ['Kocher', 'Ko'], ['Jagst', 'J']];
const FLUSSWHY = {Rhein:'Der Rhein ist die Grenze zu Frankreich und zur Schweiz.', Neckar:'Der Neckar fließt durch Stuttgart, Tübingen und Heidelberg.',
  Donau:'Die Donau beginnt bei Donaueschingen und fließt durch Ulm.', Kinzig:'Die Kinzig fließt durch den Schwarzwald zum Rhein.',
  Kocher:'Der Kocher fließt in den Neckar.', Jagst:'Die Jagst fließt in den Neckar.'};
FLUSS.forEach(([f, p]) => add('wasser', f, lvl => vary(lvl, [
  () => mc(`Welcher Fluss in Baden-Württemberg beginnt mit „${p}“?`, f, FLUSS.map(x => x[0]).filter(x => !x.startsWith(p[0]) || x === f).concat(['Elbe', 'Main']), {why:FLUSSWHY[f]})
], [
  () => typ('Ergänze den Fluss in Baden-Württemberg:', f, p, {why:FLUSSWHY[f]})
])));
add('wasser', 'bodensee', lvl => vary(lvl, [
  () => mcFix('Wie heißt der größte See in Baden-Württemberg?', 'Bodensee', ['Schluchsee', 'Federsee', 'Titisee'], {why:'Der Bodensee ist der größte See in Baden-Württemberg.'})
], [
  () => typ('Der größte See heißt:', 'Bodensee', 'B', {why:'Bodensee.'})
]));
add('wasser', 'donauquelle', () => mcFix('Aus welchen zwei Flüssen entsteht die Donau?', 'Brigach und Breg', ['Rems und Murr', 'Kocher und Jagst', 'Rhein und Neckar'],
  {why:'„Brigach und Breg bringen die Donau zuweg.“ Sie fließen bei Donaueschingen zusammen.'}));
add('wasser', 'grenze', () => mcFix('Welcher Fluss ist die Grenze zu Frankreich?', 'Rhein', ['Neckar', 'Donau', 'Kocher'], {why:'Der Rhein trennt Baden-Württemberg und Frankreich.'}));
add('wasser', 'stuttgart', () => mcFix('Welcher Fluss fließt durch Stuttgart?', 'Neckar', ['Rhein', 'Donau', 'Jagst'], {why:'Der Neckar fließt durch Stuttgart.'}));
add('wasser', 'muendung', () => mcFix('Kocher und Jagst fließen in den …', 'Neckar', ['Rhein', 'Bodensee', 'Donau'], {why:'Kocher und Jagst münden in den Neckar, der Neckar fließt in Mannheim in den Rhein.'}));
add('wasser', 'seen', () => ({kind:'multi', text:'Welche davon sind Seen? Tippe alle Seen an!', answers:['Federsee', 'Schluchsee', 'Illmensee'],
  options: shuffle(['Federsee', 'Schluchsee', 'Illmensee', 'Rems', 'Breg', 'Brigach']), why:'Seen: Federsee, Schluchsee, Illmensee. Flüsse: Rems, Breg, Brigach.'}));
add('wasser', 'bodenseeland', () => mcFix('An welche Länder grenzt der Bodensee?', 'Deutschland, Österreich, Schweiz', ['Deutschland, Frankreich, Schweiz', 'Deutschland, Polen, Österreich', 'nur Deutschland'],
  {why:'Am Bodensee treffen sich Deutschland, Österreich und die Schweiz.'}));

// Berge
add('berge', 'feldberg', lvl => vary(lvl, [
  () => mcFix('Wie heißt der höchste Berg in Baden-Württemberg?', 'Feldberg', ['Belchen', 'Zugspitze', 'Schauinsland'], {why:'Der Feldberg im Schwarzwald ist der höchste Berg in Baden-Württemberg.'})
], [
  () => typ('Der höchste Berg in Baden-Württemberg heißt:', 'Feldberg', 'F', {why:'Feldberg.'})
]));
add('berge', 'hoehe', lvl => vary(lvl, [
  () => mcFix('Wie hoch ist der Feldberg?', '1.493 Meter', ['2.962 Meter', '1.149 Meter', '493 Meter'], {why:'Der Feldberg ist 1.493 Meter hoch.'})
], [
  () => typ('Wie hoch ist der Feldberg? (nur die Zahl)', '1493', '', {why:'1.493 Meter.', num:true})
]));
add('berge', 'gebirge', () => mcFix('In welchem Gebirge liegt der Feldberg?', 'Schwarzwald', ['Alpen', 'Schwäbische Alb', 'Odenwald'], {why:'Der Feldberg liegt im Schwarzwald.'}));
add('berge', 'vergleich', () => mcFix('Welcher Berg ist höher?', 'Zugspitze', ['Feldberg'], {why:'Die Zugspitze (2.962 m) ist viel höher als der Feldberg (1.493 m). Sie ist der höchste Berg Deutschlands.'}));
add('berge', 'belchen', () => mcFix('Wie hoch ist der Belchen?', '1.414 Meter', ['1.493 Meter', '2.414 Meter', '414 Meter'], {why:'Der Belchen im Schwarzwald ist 1.414 Meter hoch.'}));
add('berge', 'schauinsland', () => mcFix('Wie hoch ist der Schauinsland bei Freiburg?', '1.284 Meter', ['2.840 Meter', '128 Meter', '1.493 Meter'], {why:'Der Schauinsland ist 1.284 Meter hoch.'}));
add('berge', 'reihe', () => ({kind:'order', text:'Ordne die Berge: der höchste zuerst!', items:['Feldberg', 'Belchen', 'Schauinsland'],
  why:'Feldberg 1.493 m, Belchen 1.414 m, Schauinsland 1.284 m.'}));
add('berge', 'weitere', () => ({kind:'multi', text:'Welche Berge liegen im Schwarzwald? Tippe alle an!', answers:['Feldberg', 'Belchen', 'Schauinsland', 'Herzogenhorn'],
  options: shuffle(['Feldberg', 'Belchen', 'Schauinsland', 'Herzogenhorn', 'Zugspitze', 'Brocken']), why:'Feldberg, Belchen, Schauinsland und Herzogenhorn liegen im Schwarzwald. Die Zugspitze ist in den Alpen, der Brocken im Harz.'}));

// Dafür ist BW bekannt (die 9 Wörter aus dem Suchsel)
const BEK = [
  ['Stuttgart', 'Die Landeshauptstadt von Baden-Württemberg'],
  ['Maultaschen', 'Gefüllte Nudeltaschen – ein schwäbisches Lieblingsessen'],
  ['Spätzle', 'Schwäbische Eiernudeln, zum Beispiel als Käsespätzle'],
  ['Rhein', 'Großer Fluss an der Grenze zu Frankreich'],
  ['Kuckucksuhr', 'Eine Uhr aus dem Schwarzwald, aus der ein Vogel ruft'],
  ['Bodensee', 'Der größte See'],
  ['Fasnet', 'Die schwäbisch-alemannische Fastnacht mit Holzmasken'],
  ['Feldberg', 'Der höchste Berg'],
  ['Schwarzwald', 'Großes Waldgebirge im Südwesten']];
BEK.forEach(([w, h]) => add('bekannt', w, lvl => vary(lvl, [
  () => mc(`Rätsel: ${h}. Was ist gemeint?`, w, BEK.map(x => x[0]), {why:`${w}: ${h}.`})
], [
  () => typ(`Rätsel: ${h}. Schreib das Wort!`, w, w[0], {why:`${w}.`})
])));
add('bekannt', 'neun', () => ({kind:'multi', text:'Wofür ist Baden-Württemberg bekannt? Tippe alle richtigen an!', answers:['Maultaschen', 'Spätzle', 'Kuckucksuhr', 'Fasnet'],
  options: shuffle(['Maultaschen', 'Spätzle', 'Kuckucksuhr', 'Fasnet', 'Zugspitze', 'Nordsee']), why:'Maultaschen, Spätzle, Kuckucksuhr und Fasnet. Zugspitze und Nordsee gehören nicht zu BW.'}));

/* ================= Speicher ================= */
const KEY = 'erdkunde-fine-v1';
let ST = JSON.parse(localStorage.getItem(KEY) || '{}');
ST.lv = ST.lv || {}; ST.seen = ST.seen || {}; ST.days = ST.days || {}; ST.best = ST.best || {}; if (ST.sound === undefined) ST.sound = true;
const save = () => localStorage.setItem(KEY, JSON.stringify(ST));
const today = () => new Date().toISOString().slice(0, 10);
const lvl = id => ST.lv[id] || 0;
const topicItems = t => ITEMS.filter(i => i.t === t);
const progress = items => items.length ? items.reduce((s, i) => s + Math.min(lvl(i.id), 3), 0) / (items.length * 3) : 0;

/* ================= Töne ================= */
let AC;
function beep(ok) {
  if (!ST.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [659, 880, 1175] : [330, 262];
    notes.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * 0.09;
      o.type = ok ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.25);
    });
  } catch (e) {}
}

/* ================= Karten ================= */
function P(w, lon, lat) {
  const [lon0, lat0, k, latc] = MAPS[w].proj;
  return [(lon - lon0) * Math.cos(latc * Math.PI / 180) * k, (lat0 - lat) * k];
}
const VB = {de:[500, 640], bw:[545, 615]};
const HUBS = {Berlin:[13.40, 52.50], Hamburg:[10.0, 53.55], Bremen:[8.80, 53.08]};

// opts: w, hl, cities, cityHl, layer, seaHl, marks{name:'ok'|'bad'}
function mapSVG(o) {
  const M = MAPS[o.w], [W, H] = VB[o.w], de = o.w === 'de', marks = o.marks || {};
  const fillOf = (name, base) => o.paint && o.paint[name] ? o.paint[name] : marks[name] === 'ok' ? '#3fcf7c' : marks[name] === 'bad' ? '#ff9b5c' : o.hl === name ? '#ffb020' : base;
  const tapC = o.layer === 'countries', tapS = o.layer === 'states';
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="${de ? '#bfe0ff' : '#e6e9f0'}"/>`;
  const tint = ['#e4e8f1', '#ebe7f3', '#e3eeea', '#efe9e2']; let k = 0;
  for (const [n, d] of Object.entries(M.countries))
    s += `<path d="${d}" fill="${fillOf(n, tint[k++ % 4])}" stroke="#aab4cb" stroke-width="1" stroke-linejoin="round" ${tapC ? `data-n="${n}"` : ''}/>`;
  // Stadtstaaten zuletzt zeichnen, sonst decken Brandenburg und Niedersachsen Berlin und Bremen zu
  const order = Object.entries(M.states).sort(([a], [b]) => STADTSTAATEN.includes(a) - STADTSTAATEN.includes(b));
  for (const [n, d] of order) {
    const isBW = n === 'Baden-Württemberg';
    const base = de ? (STADTSTAATEN.includes(n) ? '#d6e2ff' : '#ffffff') : (isBW ? '#ffffff' : '#f3efe4');
    s += `<path d="${d}" fill="${fillOf(n, base)}" stroke="#6f80a8" stroke-width="${de ? 1.1 : 1.4}" stroke-linejoin="round" ${tapS || tapC ? `data-n="${tapS ? n : ''}"` : ''}/>`;
  }
  // Bodensee
  s += `<path d="${M.lake}" fill="#bfe0ff" stroke="#8fbfe8" stroke-width="1" pointer-events="none"/>`;
  // Stadtstaaten sind winzig: immer ein Umriss-Kreis, damit man sie findet; farbig, wenn gefragt oder markiert
  if (de) for (const [n, [a, b]] of Object.entries(HUBS)) {
    const [x, y] = P('de', a, b);
    s += (o.hl === n || marks[n])
      ? `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${fillOf(n, '#ffb020')}" stroke-width="5" pointer-events="none"/>`
      : `<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="#3b4a75" stroke-width="2.5" pointer-events="none"/>`;
  }
  if (tapS && de) for (const [n, [a, b]] of Object.entries(HUBS)) { const [x, y] = P('de', a, b); s += `<circle cx="${x}" cy="${y}" r="16" fill="transparent" data-n="${n}"/>`; }
  if (de && (o.layer === 'seas' || o.seaHl)) for (const [n, [a, b]] of Object.entries(MEERE)) {
    const [x, y] = P('de', a, b), f = marks[n] === 'ok' ? '#3fcf7c' : marks[n] === 'bad' ? '#ff9b5c' : o.seaHl === n ? '#ffb020' : '#fff';
    s += `<circle cx="${x}" cy="${y}" r="22" fill="${f}" stroke="#2f6bff" stroke-width="3" ${o.layer === 'seas' ? `data-n="${n}"` : ''}/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="900" fill="#2f6bff" pointer-events="none">?</text>`;
  }
  if (o.hubs) for (const [a, b] of Object.values(HUBS)) { const [x, y] = P('de', a, b); s += `<circle cx="${x}" cy="${y}" r="6" fill="#e03131" stroke="#fff" stroke-width="2"/>`; }
  if (o.labels) for (const [t, a, b] of o.labels) {
    const [x, y] = P(o.w, a, b), lines = t.split('|'), fs = de ? 12.5 : 19;
    s += `<text x="${x}" y="${y - (lines.length - 1) * fs * 0.55}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="#1f2a44" stroke="#fff" stroke-width="4" paint-order="stroke" pointer-events="none">${lines.map((l, k) => `<tspan x="${x}" dy="${k ? fs * 1.1 : 0}">${l}</tspan>`).join('')}</text>`;
  }
  if (o.cities) for (const c of o.cities) {
    const [x, y] = P(o.w, c.lon, c.lat), hl = o.cityHl === c.n, m = marks[c.n] || (o.cityNames ? 'name' : '');
    const f = m === 'ok' ? '#22b35e' : m === 'bad' ? '#ff8a3d' : hl ? '#ffb020' : '#2f6bff';
    s += `<circle cx="${x}" cy="${y}" r="${hl || (m && m !== 'name') ? 11 : 8}" fill="${f}" stroke="#fff" stroke-width="3" ${hl ? 'class="pulse"' : ''} pointer-events="none"/>`;
    if (m && m !== 'name') s += `<text x="${x}" y="${y - 16}" text-anchor="middle" font-size="${de ? 17 : 20}" font-weight="900" fill="#1f2a44" stroke="#fff" stroke-width="4" paint-order="stroke" pointer-events="none">${c.n}</text>`;
  }
  return s + '</svg>';
}
function svgPoint(svg, ev) { const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }


/* ================= Merkzettel ================= */
const LAB_DE = [['Baden-|Württemberg', 9.0, 48.6], ['Bayern', 11.5, 49.0], ['Berlin', 13.4, 52.71], ['Branden-|burg', 13.4, 51.95], ['Bremen', 8.8, 53.29],
  ['Hamburg', 10.0, 53.75], ['Hessen', 9.0, 50.55], ['Mecklenburg-|Vorpommern', 12.4, 53.75], ['Nieder-|sachsen', 9.4, 52.6], ['Nordrhein-|Westfalen', 7.55, 51.55],
  ['Rheinland-|Pfalz', 7.35, 50.0], ['Saar-|land', 6.95, 49.45], ['Sachsen', 13.3, 51.05], ['Sachsen-|Anhalt', 11.7, 52.05], ['Schleswig-|Holstein', 9.6, 54.25], ['Thüringen', 11.0, 50.85]];
const LAB_NB = [['Dänemark', 9.3, 55.05], ['Polen', 14.75, 52.75], ['Tschechien', 13.9, 49.95], ['Österreich', 12.9, 47.55], ['Schweiz', 8.3, 47.42],
  ['Frankreich', 6.6, 48.6], ['Luxemburg', 6.0, 49.95], ['Belgien', 5.85, 50.55], ['Nieder-|lande', 6.15, 52.45], ['Nordsee', 7.1, 54.45], ['Ostsee', 12.4, 54.75]];
const LAB_BW = [['Rheinland-|Pfalz', 7.8, 49.75], ['Hessen', 8.95, 49.85], ['Bayern', 10.35, 49.0], ['Frank-|reich', 7.5, 48.4], ['Schweiz', 8.5, 47.5],
  ['Öster-|reich', 10.15, 47.48], ['Baden-|Württemberg', 9.2, 48.95], ['Bodensee', 9.35, 47.78]];
const PASTEL = ['#ffd8a8', '#c3e6ff', '#d3f5c4', '#f9d0f0', '#fff1a6', '#d9d0ff', '#ffc9c9', '#c8f2ec'];
const paintAll = names => Object.fromEntries(names.map((n, k) => [n, PASTEL[k % PASTEL.length]]));
const ul = a => '<ul class="facts">' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
const LEARN = {
  laender: () => ({map:{w:'de', labels:LAB_DE, paint:{...paintAll(LNAMES), Berlin:'#ff6b6b', Hamburg:'#ff6b6b', Bremen:'#ff6b6b'}, hubs:true}, html: ul(['Deutschland hat <b>16 Bundesländer</b>.',
    '<b>Stadtstaaten</b> sind Stadt und Land zugleich: <b>Berlin, Hamburg, Bremen</b>.', 'Wir wohnen in <b>Baden-Württemberg</b>, ganz im Südwesten.',
    'Das größte Bundesland ist <b>Bayern</b>, das kleinste Flächenland ist das <b>Saarland</b>.', 'Achtung beim Schreiben: <b>Bayern</b> mit „ay“, <b>Nordrhein-Westfalen</b> mit „h“ und „W“.'])}),
  haupt: () => ({html: '<table class="tab">' + LAENDER.map(([l, c]) => `<tr><td>${l}</td><td>➜</td><td><b>${c}</b></td></tr>`).join('') + '</table>' +
    ul(['Die Hauptstadt von ganz Deutschland ist <b>Berlin</b>.'])}),
  nachbarn: () => ({map:{w:'de', labels:LAB_NB}, html: ul(['Deutschland hat <b>9 Nachbarländer</b>:', 'Norden: <b>Dänemark</b>', 'Osten: <b>Polen</b> und <b>Tschechien</b>',
    'Süden: <b>Österreich</b> und <b>Schweiz</b>', 'Westen: <b>Frankreich</b>, <b>Luxemburg</b>, <b>Belgien</b>, <b>Niederlande</b>', 'Meere im Norden: <b>Nordsee</b> (links) und <b>Ostsee</b> (rechts).'])}),
  flagge: () => ({html: '<div class="flag" style="max-width:240px;margin-bottom:14px"><i style="background:#1b1b1b"></i><i style="background:#dd0000"></i><i style="background:#ffce00"></i></div>' +
    ul(['Die Nationalfarben sind <b>Schwarz, Rot, Gold</b>.', 'Sie sind auch in der <b>Flagge</b>: oben Schwarz, Mitte Rot, unten Gold.',
      'Das Wappen zeigt einen <b>schwarzen Adler</b> mit <b>roten Füßen (Krallen) und rotem Schnabel</b>.', 'Der Adler heißt <b>Bundesadler</b>.', 'Er ist auf einem <b>goldenen Grund</b> (goldgelber Schild) abgebildet.'])}),
  landschaft: () => ({html: ul(['Die Landschaft in Deutschland ist sehr <b>vielfältig</b>. Es gibt <b>3 große Teile</b>:',
    '🏝️ <b>Norddeutsches Tiefland</b> (Norden): sehr flach, an Nordsee und Ostsee, viele Inseln.',
    '🌲 <b>Mittelgebirge</b> (Mitte): viele Laub- und Nadelwälder, mittelhohe Berge. Auch der <b>Schwarzwald</b> ist ein Mittelgebirge.',
    '🏔️ <b>Alpen und Alpenvorland</b> (Süden): die höchsten Berge. Die <b>Zugspitze</b> (2.962 m) in Bayern ist der höchste Berg Deutschlands.'])}),
  gross: () => ({map:{w:'de', cities:GROSS, cityNames:true, labels:GROSS.map(c => [c.n, c.lon + (c.n === 'Essen' ? -0.55 : c.n === 'Düsseldorf' ? -0.6 : c.n === 'Dortmund' ? 0.75 : c.n === 'Köln' ? -0.1 : 0), c.lat + (c.n === 'Köln' ? -0.22 : 0.18)])},
    html: '<table class="tab">' + GROSS.map(c => `<tr><td><b>${c.n}</b></td><td>${c.bl}</td><td>${c.ew}</td></tr>`).join('') + '</table>' +
    ul(['Mehr als <b>1 Million</b> Einwohner haben nur 4 Städte: <b>Berlin, Hamburg, München, Köln</b>.', '<b>Berlin</b> ist die größte Stadt.', '4 der 10 Städte liegen in <b>Nordrhein-Westfalen</b>: Köln, Düsseldorf, Dortmund, Essen.'])}),
  steck: () => ({map:{w:'de', hl:'Baden-Württemberg'}, html: '<table class="tab">' + [['Gründungsjahr', '1952 (25. April)'], ['Einwohner', 'rund 11 Millionen'],
    ['Größe', 'rund 35.750 km²'], ['Lage', 'im Südwesten'], ['Landeshauptstadt', 'Stuttgart'], ['Einwohner Stuttgart', 'rund 600.000']].map(([a, b]) => `<tr><td>${a}</td><td><b>${b}</b></td></tr>`).join('') + '</table>'}),
  bwnach: () => ({map:{w:'bw', labels:LAB_BW}, html: ul(['Nachbar<b>bundesländer</b>: <b>Rheinland-Pfalz</b>, <b>Hessen</b>, <b>Bayern</b>.',
    'Nachbar<b>länder</b>: <b>Frankreich</b>, <b>Schweiz</b>, <b>Österreich</b> (über den Bodensee).'])}),
  bwstadt: () => ({map:{w:'bw', cities:BWSTADT, cityNames:true, labels:BWSTADT.map(c => [c.n, c.lon + (c.n === 'Mannheim' ? -0.25 : c.n === 'Heidelberg' ? 0.5 : 0), c.lat + (c.n === 'Heidelberg' ? -0.07 : 0.07)])},
    html: ul(BWSTADT.map(c => `<b>${c.n}</b>: ${c.why}`))}),
  wasser: () => ({html: ul(['Flüsse: <b>R</b>hein, <b>N</b>eckar, <b>D</b>onau, <b>Ki</b>nzig, <b>Ko</b>cher, <b>J</b>agst.', 'Der <b>Rhein</b> ist die Grenze zu Frankreich und zur Schweiz.',
    'Der <b>Neckar</b> fließt durch Stuttgart, Tübingen und Heidelberg und in Mannheim in den Rhein.', '<b>Kocher</b> und <b>Jagst</b> fließen in den Neckar.',
    '<b>Brigach und Breg bringen die Donau zuweg</b> – bei Donaueschingen.', 'Weitere Flüsse: <b>Rems</b>, Breg, Brigach.',
    'Der größte See ist der <b>Bodensee</b>. Dort treffen sich Deutschland, Österreich und die Schweiz.', 'Weitere Seen: <b>Federsee</b>, <b>Schluchsee</b>, <b>Illmensee</b>.'])}),
  berge: () => ({html: '<table class="tab">' + [['Feldberg', '1.493 m', '⭐ höchster Berg in BW'], ['Herzogenhorn', '1.415 m', ''], ['Belchen', '1.414 m', ''], ['Schauinsland', '1.284 m', 'bei Freiburg']]
    .map(([a, b, c]) => `<tr><td><b>${a}</b></td><td>${b}</td><td>${c}</td></tr>`).join('') + '</table>' +
    ul(['Alle diese Berge liegen im <b>Schwarzwald</b>.', 'Zum Vergleich: Die <b>Zugspitze</b> (2.962 m) in den Alpen ist der höchste Berg Deutschlands.'])}),
  bekannt: () => ({html: ul(BEK.map(([w, h]) => `<b>${w}</b> – ${h}`))}),
};
function learn(t) {
  hideFb();
  const tp = TOPICS.find(x => x.id === t), L = LEARN[t]();
  app.innerHTML = `<div class="qtop"><button class="xbtn" id="x">✕</button><div style="font-weight:900;font-size:22px">📖 Merkzettel</div></div>
  <div class="qcard"><span class="qtag">${tp.name}</span><div class="qtext">Schau dir alles in Ruhe an!</div>
  <div class="qbody">${L.map ? `<div class="mapbox">${mapSVG(L.map)}</div>` : ''}<div class="answers learn">${L.html}</div></div>
  <button class="okbtn" id="go" style="width:100%;margin-top:18px">Ich bin bereit – los geht's! 🚀</button></div>`;
  $('#x').onclick = home; $('#go').onclick = () => start(t);
  window.scrollTo(0, 0);
}

/* ================= Ansichten ================= */
const app = $('#app');
let R = null; // laufende Runde

function daysLeft() { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((EXAM - t) / 864e5); }
function home() {
  R = null; hideFb();
  const all = progress(ITEMS), d = daysLeft(), done = ST.days[today()] || 0;
  const countdown = d > 1 ? `Noch ${d} Tage bis zur Erdkundearbeit` : d === 1 ? 'Morgen ist die Erdkundearbeit – du schaffst das!' : d === 0 ? 'Heute ist die Arbeit – viel Glück, Fine! 🍀' : 'Weiter üben macht schlau!';
  const card = t => {
    const p = progress(topicItems(t.id)), full = p >= 0.999;
    return `<button class="topic" data-t="${t.id}">${full ? '<span class="medal">🏅</span>' : ''}<div class="ic" style="background:${t.bg}">${t.ic}</div>
      <h3>${t.name}</h3><div class="sub">${t.sub}</div><div class="bar"><i style="width:${Math.round(p * 100)}%;background:${t.col}"></i></div>
      <span class="learnbtn" data-l="${t.id}">📖 Merkzettel</span></button>`;
  };
  app.innerHTML = `
  <div class="hero"><div class="globe">🌍</div>
    <h1>Hallo Fine!</h1><p>Wir erkunden Deutschland und Baden-Württemberg.</p>
    <div class="row"><span class="pill">📅 ${countdown}</span><span class="pill">💪 Heute: ${done} Fragen</span></div>
    <div class="bigbar"><i style="width:${Math.round(all * 100)}%"></i></div>
    <p style="font-weight:800;margin-top:8px">${Math.round(all * 100)} % vom ganzen Stoff geschafft ${all >= 0.999 ? '– du bist ein Erdkunde-Profi! 🏆' : ''}</p>
    <button class="soundbtn" id="snd">${ST.sound ? '🔊' : '🔇'}</button>
  </div>
  <div class="actions">
    <button class="bigbtn b-green" id="go"><span class="ic">🚀</span><span>Weiterlernen<small>Ich suche dir das Passende aus</small></span></button>
    <button class="bigbtn b-purple" id="exam"><span class="ic">📝</span><span>Probearbeit<small>20 Fragen aus allem</small></span></button>
  </div>
  <div class="sec"><span class="miniflag"></span> Deutschland</div><div class="grid">${TOPICS.filter(t => t.g === 'de').map(card).join('')}</div>
  <div class="sec">🦁 Baden-Württemberg</div><div class="grid">${TOPICS.filter(t => t.g === 'bw').map(card).join('')}</div>
  <p style="text-align:center;color:var(--muted);font-size:14px;margin-top:30px">Jede Frage ist geschafft, wenn du sie 3-mal richtig hast. Fehler kommen öfter dran – so lernst du sie!</p>`;
  app.querySelectorAll('.topic').forEach(b => b.onclick = ev => {
    const t = b.dataset.t;
    if (ev.target.dataset.l || progress(topicItems(t)) === 0) learn(t); else start(t);
  });
  $('#go').onclick = () => { const t = TOPICS.slice().sort((a, b) => progress(topicItems(a.id)) - progress(topicItems(b.id)))[0]; start(t.id); };
  $('#exam').onclick = () => start('exam');
  $('#snd').onclick = () => { ST.sound = !ST.sound; save(); home(); };
  window.scrollTo(0, 0);
}

function chooseItems(pool, n) {
  // Schwächste zuerst, lange nicht gesehen zuerst, mit etwas Zufall
  const scored = shuffle(pool).map(i => ({i, s: Math.min(lvl(i.id), 3) * 10 + (ST.seen[i.id] ? 1 : 0) + Math.random() * 4}));
  scored.sort((a, b) => a.s - b.s);
  return scored.slice(0, n).map(x => x.i);
}
function start(t) {
  const exam = t === 'exam';
  let items;
  if (exam) { // aus jedem Thema mindestens eine Frage
    items = shuffle(TOPICS.flatMap(tp => chooseItems(topicItems(tp.id), 2))).slice(0, 20);
  } else items = chooseItems(topicItems(t), 10);
  R = {t, exam, queue: items.map(i => ({i})), pos: 0, right: 0, total: items.length, firstTry: 0, streak: 0, before: exam ? progress(ITEMS) : progress(topicItems(t)), marks: []};
  next();
}

function next() {
  hideFb();
  if (R.pos >= R.queue.length) return finish();
  const e = R.queue[R.pos];
  e.q = e.q || e.i.q(lvl(e.i.id));
  renderQ(e.q);
}

function stepsBar() {
  return R.queue.map((e, k) => `<i class="${k < R.pos ? (e.ok ? 'ok' : 'bad') : k === R.pos ? 'now' : ''}"></i>`).join('');
}
function topicName(id) { return (TOPICS.find(t => t.id === id) || {}).name; }

function renderQ(q) {
  const e = R.queue[R.pos];
  app.innerHTML = `<div class="qtop"><button class="xbtn" id="x">✕</button><div class="steps">${stepsBar()}</div></div>
  <div class="qcard"><span class="qtag">${R.exam ? '📝 Probearbeit · ' : ''}${topicName(e.i.t)}</span>
    <div class="qtext">${esc(q.text)}</div><div class="qbody" id="qb"></div><div class="streak" id="stk">${R.streak >= 3 ? `🔥 ${R.streak} richtig hintereinander!` : ''}</div></div>`;
  $('#x').onclick = () => { if (confirm('Runde beenden? Dein Fortschritt ist gespeichert.')) home(); };
  const qb = $('#qb');
  if (q.map) qb.insertAdjacentHTML('beforeend', `<div class="mapbox" id="mb">${mapSVG(q.map)}</div>`);
  ({mc: renderMC, tap: renderTap, type: renderType, order: renderOrder, multi: renderMulti})[q.kind](q, qb);
  window.scrollTo(0, 0);
}

function renderMC(q, qb) {
  const box = document.createElement('div');
  if (q.layout === 'compass') {
    box.className = 'answers'; const g = document.createElement('div'); g.className = 'compass';
    const order = ['Nordwesten', 'Norden', 'Nordosten', 'Westen', null, 'Osten', 'Südwesten', 'Süden', 'Südosten'];
    g.innerHTML = order.map(o => o ? `<button class="opt" data-v="${o}">${o}</button>` : '<div class="mid">🧭</div>').join('');
    box.appendChild(g);
  } else {
    box.className = 'answers';
    box.innerHTML = q.options.map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('');
  }
  qb.appendChild(box);
  box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const ok = b.dataset.v === q.answer;
    box.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.v === q.answer) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    answer(ok, q.answer, q);
  });
}

function renderTap(q, qb) {
  const mb = $('#mb'); let done = false;
  const hint = document.createElement('div'); hint.className = 'answers';
  hint.innerHTML = `<div class="hint">👆 Tippe direkt auf die Karte.</div>`;
  qb.appendChild(hint);
  const bind = () => {
    const svg = mb.querySelector('svg');
    svg.addEventListener('click', ev => {
      if (done) return;
      let n;
      if (q.map.layer === 'cities') {
        const p = svgPoint(svg, ev); let best = 1e9;
        for (const c of q.map.cities) { const [x, y] = P(q.map.w, c.lon, c.lat), d = Math.hypot(x - p.x, y - p.y); if (d < best) { best = d; n = c.n; } }
        if (best > 45) return;
      } else {
        n = ev.target.dataset && ev.target.dataset.n;
        if (!n) return;
      }
      done = true;
      const ok = n === q.map.target, marks = {[q.map.target]: 'ok'};
      if (!ok) marks[n] = 'bad';
      mb.innerHTML = mapSVG({...q.map, marks});
      answer(ok, q.map.target, q, ok ? '' : `Du hast ${n} angetippt.`);
    });
  };
  bind();
}

const norm = s => s.toLowerCase().replace(/\s+/g, ' ').replace(/[.‐–]/g, '-').replace(/ ?- ?/g, '-').trim();
function lev(a, b) {
  const d = Array.from({length: a.length + 1}, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function renderType(q, qb) {
  const box = document.createElement('div'); box.className = 'answers';
  box.innerHTML = `<div class="typerow"><b>${esc(q.prefix)}</b><input id="ti" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" ${q.num ? 'inputmode="numeric"' : ''}></div>
    <div class="hint">${q.prefix ? 'Der Anfang steht schon da. Schreib den Rest!' : 'Schreib die Antwort.'}</div><button class="okbtn" id="tok">Prüfen ✓</button>`;
  qb.appendChild(box);
  const inp = $('#ti'), go = () => {
    const raw = inp.value.trim(); if (!raw) { inp.focus(); return; }
    let full = q.prefix + raw;
    if (q.num) full = full.replace(/[.\s]/g, '');
    // falls sie das Wort komplett tippt, obwohl der Anfang schon da ist
    if (q.prefix && norm(raw).startsWith(norm(q.prefix)) && norm(raw).length >= norm(q.answer).length - 1) full = raw;
    inp.disabled = true; $('#tok').disabled = true;
    const a = norm(q.answer), g = norm(full);
    if (g === a) return answer(true, q.answer, q);
    const near = a.length > 4 && lev(a, g) <= 2;
    answer(false, q.answer, q, near ? `Fast! Du hast „${full}“ geschrieben. Schau genau, wie man es schreibt.` : `Du hast „${full}“ geschrieben.`);
  };
  $('#tok').onclick = go; inp.onkeydown = ev => { if (ev.key === 'Enter') go(); };
  setTimeout(() => inp.focus(), 50);
}

const COLORS = {Schwarz:'#1b1b1b', Rot:'#dd0000', Gold:'#ffce00', Blau:'#2f6bff', Weiß:'#ffffff', Grün:'#1fae5b'};
function renderOrder(q, qb) {
  const box = document.createElement('div'); box.className = 'answers'; qb.appendChild(box);
  const chosen = [], opts = shuffle(q.items.concat(q.extra || []));
  let wrong = false;
  const draw = () => {
    if (q.flag) {
      box.innerHTML = `<div class="flag">${q.items.map((_, k) => chosen[k] ? `<i style="background:${COLORS[chosen[k]]}"></i>` : `<i>${k + 1}</i>`).join('')}</div>
      <div class="chips">${opts.map(o => `<button class="chip" data-v="${o}" style="background:${COLORS[o]};color:${['Gold', 'Weiß'].includes(o) ? '#1f2a44' : '#fff'}" ${chosen.includes(o) ? 'disabled' : ''}>${o}</button>`).join('')}</div>`;
    } else {
      box.innerHTML = `<div class="slots">${q.items.map((_, k) => `<div class="slot ${chosen[k] ? 'filled' : ''}">${k + 1}. ${chosen[k] ? esc(chosen[k]) : ''}</div>`).join('')}</div>
      <div class="hint" style="margin-top:6px">Tippe die Wörter in der richtigen Reihenfolge an:</div>
      ${opts.map(o => `<button class="opt" data-v="${esc(o)}" ${chosen.includes(o) ? 'disabled style="opacity:.35"' : ''}>${esc(o)}</button>`).join('')}`;
    }
    box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
      if (chosen.length >= q.items.length) return;
      const v = b.dataset.v, k = chosen.length;
      chosen.push(v);
      if (v !== q.items[k]) wrong = true;
      draw();
      if (chosen.length === q.items.length) answer(!wrong, q.items.join(' – '), q);
    });
  };
  draw();
}

function renderMulti(q, qb) {
  const box = document.createElement('div'); box.className = 'answers';
  box.innerHTML = q.options.map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('') + `<button class="okbtn" id="mok">Fertig ✓</button>`;
  qb.appendChild(box);
  const sel = new Set();
  box.querySelectorAll('.opt').forEach(b => b.onclick = () => { const v = b.dataset.v; sel.has(v) ? sel.delete(v) : sel.add(v); b.classList.toggle('sel'); });
  $('#mok').onclick = () => {
    if (!sel.size) return;
    const ok = sel.size === q.answers.length && q.answers.every(a => sel.has(a));
    box.querySelectorAll('.opt').forEach(b => {
      b.disabled = true; const v = b.dataset.v, should = q.answers.includes(v);
      b.classList.remove('sel'); if (should) b.classList.add('right'); else if (sel.has(v)) b.classList.add('wrong');
    });
    $('#mok').disabled = true;
    answer(ok, q.answers.join(', '), q);
  };
}

const PRAISE = ['Super, Fine!', 'Klasse gemacht!', 'Richtig – du bist spitze!', 'Genau so!', 'Wow, du kannst das!', 'Volltreffer!', 'Bravo, Erdkunde-Profi!', 'Stark, Fine!', 'Jawoll!'];
const PRAISE_E = ['🎉', '⭐', '🌟', '🥳', '👏', '💪', '🏆', '😄'];
const COMFORT = ['Nicht schlimm!', 'Fast!', 'Kein Problem!', 'Gleich hast du es!', 'Das üben wir nochmal!'];

function answer(ok, correct, q, extra = '') {
  const e = R.queue[R.pos], id = e.i.id, first = !e.again;
  e.ok = ok;
  ST.seen[id] = Date.now();
  ST.days[today()] = (ST.days[today()] || 0) + 1;
  if (ok) { ST.lv[id] = Math.min(lvl(id) + 1, 3); R.right++; R.streak++; if (first) R.firstTry++; }
  else {
    ST.lv[id] = Math.max(lvl(id) - 1, 0); R.streak = 0;
    // Fehler kommt in dieser Runde nochmal dran (neue Frage zum selben Stoff)
    if (!e.again) R.queue.splice(Math.min(R.pos + 3, R.queue.length), 0, {i: e.i, again: true});
  }
  save(); beep(ok);
  const lvNow = lvl(id), mastered = ok && lvNow === 3;
  const fb = $('#fb'); fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
  $('#fbEmo').textContent = ok ? pick(PRAISE_E) : '🤗';
  $('#fbTitle').textContent = ok ? pick(PRAISE) + (mastered ? ' Das sitzt! 🏅' : '') : `${pick(COMFORT)} Richtig ist: ${correct}`;
  $('#fbText').textContent = [extra, q.why].filter(Boolean).join(' ');
  $('#fbNext').onclick = () => { R.pos++; next(); };
  $('#fbNext').focus();
}
function hideFb() { $('#fb').className = 'fb'; }

function finish() {
  hideFb();
  const n = R.total, f = R.firstTry, ratio = f / n;
  const stars = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : 1;
  const after = R.exam ? progress(ITEMS) : progress(topicItems(R.t));
  const key = R.t; ST.best[key] = Math.max(ST.best[key] || 0, stars); save();
  const title = stars === 3 ? 'Fantastisch, Fine! 🏆' : stars === 2 ? 'Richtig gut, Fine! 🌟' : 'Gut geübt, Fine! 💪';
  const msg = R.exam
    ? `Du hast ${f} von ${n} Fragen beim ersten Versuch gewusst.${stars === 3 ? ' Du bist bereit für die Arbeit!' : ' Übe die Themen mit kurzen Balken noch ein bisschen.'}`
    : `Du hast ${f} von ${n} Fragen beim ersten Versuch gewusst. ${after > R.before ? `Dein Balken ist gewachsen: ${Math.round(R.before * 100)} % → ${Math.round(after * 100)} %!` : 'Jede Runde macht dich schlauer!'}`;
  app.innerHTML = `<div class="qcard endcard"><div class="stars">${[0, 1, 2].map(k => `<span class="${k < stars ? '' : 'off'}">⭐</span>`).join('')}</div>
    <h2>${title}</h2><p>${msg}</p>
    ${R.exam ? '' : `<div class="bar" style="max-width:420px;margin:16px auto;height:18px"><i style="width:${Math.round(after * 100)}%;background:${TOPICS.find(t => t.id === R.t).col}"></i></div>`}
    <div class="endbtns"><button class="okbtn" id="again">Nochmal 🔁</button><button class="ghost" id="back">Zur Übersicht</button></div></div>`;
  $('#again').onclick = () => start(R.t);
  $('#back').onclick = home;
  if (stars >= 2) confetti();
}
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti';
  const cols = ['#2f6bff', '#ffc233', '#22b35e', '#ff8a3d', '#9a6bff', '#e0402f'];
  for (let k = 0; k < 90; k++) {
    const i = document.createElement('i');
    i.style.left = Math.random() * 100 + 'vw'; i.style.background = pick(cols);
    i.style.animationDuration = 2 + Math.random() * 2 + 's'; i.style.animationDelay = Math.random() * 0.6 + 's';
    c.appendChild(i);
  }
  document.body.appendChild(c); setTimeout(() => c.remove(), 5000);
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
home();
