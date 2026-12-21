// Gerichte mit Zutaten. Nährwerte sind ungefähre Richtwerte pro Portion.
// Zutaten: [Name, Menge, Einheit]. Einkaufs-Kategorie und Tags stehen in INGREDIENTS.

export const INGREDIENTS = {
  'Skyr': ['Kühlregal', ['Milchprodukte']],
  'Magerquark': ['Kühlregal', ['Milchprodukte']],
  'Hüttenkäse': ['Kühlregal', ['Milchprodukte', 'Käse']],
  'Joghurt': ['Kühlregal', ['Milchprodukte']],
  'Griechischer Joghurt': ['Kühlregal', ['Milchprodukte']],
  'Milch 1,5 %': ['Kühlregal', ['Milchprodukte']],
  'Frischkäse light': ['Kühlregal', ['Milchprodukte', 'Käse']],
  'Mozzarella light': ['Kühlregal', ['Milchprodukte', 'Käse']],
  'Käse light': ['Kühlregal', ['Milchprodukte', 'Käse']],
  'Feta light': ['Kühlregal', ['Milchprodukte', 'Käse']],
  'Kochsahne light': ['Kühlregal', ['Milchprodukte']],
  'Eier': ['Kühlregal', ['Ei']],
  'Kochschinken': ['Fleisch & Wurst', ['Schwein']],
  'Putenbrust-Aufschnitt': ['Fleisch & Wurst', ['Geflügel']],
  'Hähnchenbrust': ['Fleisch & Wurst', ['Geflügel']],
  'Putenbrust': ['Fleisch & Wurst', ['Geflügel']],
  'Putenhack': ['Fleisch & Wurst', ['Geflügel']],
  'Rinderhack mager': ['Fleisch & Wurst', ['Rind']],
  'Rindersteak': ['Fleisch & Wurst', ['Rind']],
  'Schweinefilet': ['Fleisch & Wurst', ['Schwein']],
  'Tofu': ['Kühlregal', ['Soja']],
  'Haferflocken': ['Trockenware', ['Gluten']],
  'Vollkornbrot': ['Brot', ['Gluten']],
  'Vollkorn-Wraps': ['Brot', ['Gluten']],
  'Fladenbrot': ['Brot', ['Gluten']],
  'Vollkorn-Toast': ['Brot', ['Gluten']],
  'Burger-Brötchen Vollkorn': ['Brot', ['Gluten']],
  'Reis': ['Trockenware', []],
  'Vollkornnudeln': ['Trockenware', ['Gluten']],
  'Kartoffeln': ['Obst & Gemüse', []],
  'Süßkartoffeln': ['Obst & Gemüse', []],
  'Couscous': ['Trockenware', ['Gluten']],
  'Kidneybohnen': ['Konserven', ['Hülsenfrüchte']],
  'Kichererbsen': ['Konserven', ['Hülsenfrüchte']],
  'Linsen rot': ['Trockenware', ['Hülsenfrüchte']],
  'Mais': ['Konserven', ['Mais']],
  'Erbsen': ['Tiefkühl', ['Erbsen']],
  'Proteinpulver': ['Sonstiges', ['Milchprodukte']],
  'Proteinriegel': ['Sonstiges', []],
  'Honig': ['Sonstiges', []],
  'Erdnussmus': ['Sonstiges', ['Nüsse']],
  'Nüsse': ['Sonstiges', ['Nüsse']],
  'Kokosmilch light': ['Konserven', ['Kokos']],
  'Pesto': ['Sonstiges', ['Nüsse', 'Knoblauch']],
  'Burgersauce light': ['Sonstiges', []],
  'Sojasauce': ['Sonstiges', ['Soja']],
  'Olivenöl': ['Sonstiges', []],
  'Gemüsebrühe': ['Sonstiges', []],
  'Curry-Gewürz': ['Gewürze', ['Scharfes']],
  'Chili-Gewürz': ['Gewürze', ['Scharfes']],
  'Gyros-Gewürz': ['Gewürze', ['Knoblauch']],
  'Knoblauch': ['Obst & Gemüse', ['Knoblauch']],
  'Kräuter': ['Obst & Gemüse', []],
  'Zimt': ['Gewürze', []],
  'Gurke': ['Obst & Gemüse', ['Gurke']],
  'Paprika': ['Obst & Gemüse', ['Paprika']],
  'Brokkoli': ['Obst & Gemüse', ['Brokkoli']],
  'Zucchini': ['Obst & Gemüse', ['Zucchini']],
  'Champignons': ['Obst & Gemüse', ['Pilze']],
  'Karotten': ['Obst & Gemüse', ['Karotten']],
  'Spinat': ['Obst & Gemüse', ['Spinat']],
  'Salat': ['Obst & Gemüse', []],
  'Avocado': ['Obst & Gemüse', ['Avocado']],
  'Beeren': ['Obst & Gemüse', ['Beeren']],
  'Banane': ['Obst & Gemüse', ['Banane']],
  'Apfel': ['Obst & Gemüse', []],
  'Lachs': ['Fleisch & Wurst', ['Fisch']],
  'Thunfisch': ['Konserven', ['Fisch']],
  'Zwiebeln': ['Obst & Gemüse', ['Zwiebeln']],
  'Tomaten': ['Obst & Gemüse', ['Tomaten']]
};

// Auswählbare „Mag ich nicht“-Gruppen
export const DISLIKE_OPTIONS = ['Zwiebeln', 'Tomaten', 'Fisch', 'Pilze', 'Paprika', 'Brokkoli', 'Zucchini', 'Spinat', 'Karotten', 'Erbsen', 'Mais', 'Avocado', 'Gurke', 'Banane', 'Beeren', 'Hülsenfrüchte', 'Käse', 'Milchprodukte', 'Ei', 'Schwein', 'Rind', 'Geflügel', 'Soja', 'Nüsse', 'Kokos', 'Knoblauch', 'Scharfes', 'Gluten'];
export const DEFAULT_DISLIKES = ['Zwiebeln', 'Tomaten', 'Fisch'];

const R = (id, when, name, kcal, p, c, f, ing, how) => ({ id, when, name, kcal, p, c, f, ing, how });

export const RECIPES = [
  // Frühstück
  R('skyr', 'Frühstück', 'Skyr mit Beeren, Haferflocken und Honig', 450, 40, 55, 6, [['Skyr', 300, 'g'], ['Beeren', 100, 'g'], ['Haferflocken', 40, 'g'], ['Honig', 1, 'TL']], 'Alles in eine Schüssel, fertig.'),
  R('ruehrei', 'Frühstück', 'Rührei auf Vollkornbrot mit Gurke', 480, 30, 35, 22, [['Eier', 3, 'Stück'], ['Vollkornbrot', 2, 'Scheiben'], ['Gurke', 0.5, 'Stück']], 'Eier verquirlen, in der Pfanne stocken lassen, aufs Brot, Gurke dazu.'),
  R('oats', 'Frühstück', 'Protein-Porridge mit Banane', 500, 35, 65, 10, [['Haferflocken', 60, 'g'], ['Milch 1,5 %', 300, 'ml'], ['Proteinpulver', 20, 'g'], ['Banane', 1, 'Stück']], 'Haferflocken in Milch aufkochen, Proteinpulver einrühren, Banane drauf.'),
  R('pancake', 'Frühstück', 'Protein-Pancakes mit Beeren', 470, 38, 55, 10, [['Eier', 2, 'Stück'], ['Haferflocken', 50, 'g'], ['Magerquark', 150, 'g'], ['Banane', 1, 'Stück'], ['Beeren', 80, 'g']], 'Alles außer Beeren pürieren, kleine Pancakes braten, Beeren drauf.'),
  R('brot', 'Frühstück', 'Vollkornbrot mit Hüttenkäse, Putenbrust und Gurke', 420, 38, 40, 10, [['Vollkornbrot', 2, 'Scheiben'], ['Hüttenkäse', 150, 'g'], ['Putenbrust-Aufschnitt', 60, 'g'], ['Gurke', 0.5, 'Stück']], 'Brot mit Hüttenkäse bestreichen, Putenbrust und Gurkenscheiben drauf.'),
  R('overnight', 'Frühstück', 'Overnight Oats mit Apfel und Zimt', 440, 32, 58, 8, [['Haferflocken', 50, 'g'], ['Skyr', 200, 'g'], ['Milch 1,5 %', 100, 'ml'], ['Apfel', 1, 'Stück'], ['Zimt', 1, 'Prise']], 'Am Abend alles mischen, über Nacht in den Kühlschrank.'),
  R('toastei', 'Frühstück', 'Eiertoast mit Schinken und Spinat', 430, 34, 30, 18, [['Vollkorn-Toast', 2, 'Scheiben'], ['Eier', 2, 'Stück'], ['Kochschinken', 50, 'g'], ['Spinat', 50, 'g']], 'Spinat kurz anbraten, Eier dazu, mit Schinken auf den Toast.'),
  R('tofuscramble', 'Frühstück', 'Tofu-Rührei mit Paprika und Brot', 430, 30, 35, 17, [['Tofu', 200, 'g'], ['Paprika', 1, 'Stück'], ['Vollkornbrot', 2, 'Scheiben'], ['Kräuter', 1, 'Handvoll']], 'Tofu zerbröseln, mit Paprika anbraten, würzen, zum Brot essen.'),

  // Mittag
  R('bowl', 'Mittag', 'Hähnchen-Reis-Bowl mit Gurke und Joghurt-Dip', 650, 50, 75, 14, [['Hähnchenbrust', 180, 'g'], ['Reis', 80, 'g'], ['Gurke', 0.5, 'Stück'], ['Paprika', 1, 'Stück'], ['Joghurt', 100, 'g']], 'Reis kochen, Hähnchen braten, Gemüse schneiden, Joghurt mit Salz und Kräutern als Dip.'),
  R('wrap', 'Mittag', 'Putenwrap mit Frischkäse und Gurke', 550, 40, 50, 18, [['Vollkorn-Wraps', 2, 'Stück'], ['Putenbrust', 150, 'g'], ['Frischkäse light', 30, 'g'], ['Salat', 1, 'Handvoll'], ['Gurke', 0.5, 'Stück']], 'Pute anbraten, Wraps mit Frischkäse bestreichen, alles einrollen.'),
  R('nudeln', 'Mittag', 'Vollkornnudeln mit Hähnchen-Sahne-Sauce', 680, 48, 80, 16, [['Vollkornnudeln', 100, 'g'], ['Hähnchenbrust', 150, 'g'], ['Kochsahne light', 100, 'ml'], ['Brokkoli', 150, 'g']], 'Nudeln und Brokkoli kochen, Hähnchen braten, mit Sahne ablöschen, mischen.'),
  R('curry', 'Mittag', 'Hähnchen-Curry mit Reis und Paprika', 640, 48, 78, 13, [['Hähnchenbrust', 160, 'g'], ['Reis', 80, 'g'], ['Paprika', 1, 'Stück'], ['Erbsen', 80, 'g'], ['Kokosmilch light', 150, 'ml'], ['Curry-Gewürz', 1, 'EL']], 'Hähnchen anbraten, Gemüse und Curry dazu, mit Kokosmilch köcheln, zum Reis.'),
  R('kartsalat', 'Mittag', 'Kartoffel-Gurken-Salat mit Putenschnitzel', 580, 46, 55, 18, [['Kartoffeln', 300, 'g'], ['Gurke', 1, 'Stück'], ['Joghurt', 100, 'g'], ['Kräuter', 1, 'Handvoll'], ['Putenbrust', 160, 'g']], 'Kartoffeln kochen, mit Gurke und Joghurt-Kräuter-Dressing mischen, Schnitzel braten.'),
  R('couscous', 'Mittag', 'Couscous-Salat mit Hähnchen, Gurke und Feta', 610, 47, 62, 17, [['Couscous', 70, 'g'], ['Hähnchenbrust', 150, 'g'], ['Gurke', 0.5, 'Stück'], ['Paprika', 1, 'Stück'], ['Feta light', 40, 'g']], 'Couscous mit heißer Brühe quellen lassen, Rest klein schneiden, mischen.'),
  R('reispfanne', 'Mittag', 'Reispfanne mit Putenhack und Gemüse', 620, 45, 70, 16, [['Putenhack', 180, 'g'], ['Reis', 75, 'g'], ['Zucchini', 1, 'Stück'], ['Karotten', 1, 'Stück'], ['Sojasauce', 2, 'EL']], 'Reis kochen, Hack krümelig braten, Gemüse dazu, mit Reis und Sojasauce mischen.'),
  R('linsen', 'Mittag', 'Rote-Linsen-Curry mit Hähnchen', 600, 50, 65, 12, [['Linsen rot', 70, 'g'], ['Hähnchenbrust', 120, 'g'], ['Karotten', 1, 'Stück'], ['Kokosmilch light', 100, 'ml'], ['Curry-Gewürz', 1, 'EL'], ['Spinat', 50, 'g']], 'Linsen mit Karotten in Brühe weich kochen, Kokosmilch und Curry dazu, Hähnchen braten und unterheben.'),
  R('tofubowl', 'Mittag', 'Tofu-Bowl mit Reis und Brokkoli', 600, 35, 70, 18, [['Tofu', 200, 'g'], ['Reis', 80, 'g'], ['Brokkoli', 150, 'g'], ['Sojasauce', 2, 'EL']], 'Tofu würfeln und knusprig braten, Reis und Brokkoli kochen, mit Sojasauce.'),

  // Abend
  R('burgerbowl', 'Abend', 'Burger-Bowl', 650, 45, 60, 22, [['Rinderhack mager', 150, 'g'], ['Kartoffeln', 250, 'g'], ['Gurke', 0.5, 'Stück'], ['Salat', 1, 'Handvoll'], ['Burgersauce light', 2, 'EL']], 'Kartoffelwürfel im Ofen rösten, Hack braten, mit Salat und Gurke anrichten.'),
  R('chili', 'Abend', 'Chili sin Tomate', 600, 45, 55, 18, [['Rinderhack mager', 150, 'g'], ['Kidneybohnen', 120, 'g'], ['Mais', 60, 'g'], ['Paprika', 1, 'Stück'], ['Gemüsebrühe', 200, 'ml'], ['Kochsahne light', 50, 'ml'], ['Chili-Gewürz', 1, 'EL']], 'Hack braten, Gemüse, Bohnen und Gewürz dazu, mit Brühe und Sahne köcheln.'),
  R('ofen', 'Abend', 'Ofenkartoffeln mit Kräuterquark und Hähnchen', 620, 55, 60, 12, [['Kartoffeln', 300, 'g'], ['Magerquark', 250, 'g'], ['Gurke', 0.5, 'Stück'], ['Kräuter', 1, 'Handvoll'], ['Hähnchenbrust', 120, 'g']], 'Kartoffeln im Ofen garen, Quark mit Kräutern und Gurke anrühren, Hähnchen braten.'),
  R('gyros', 'Abend', 'Hähnchen-Gyros-Teller mit Tzatziki', 620, 52, 50, 20, [['Hähnchenbrust', 180, 'g'], ['Gyros-Gewürz', 1, 'EL'], ['Fladenbrot', 0.5, 'Stück'], ['Skyr', 100, 'g'], ['Gurke', 0.5, 'Stück'], ['Knoblauch', 1, 'Zehe'], ['Salat', 1, 'Handvoll']], 'Hähnchen in Streifen mit Gewürz braten, Skyr mit geriebener Gurke und Knoblauch als Tzatziki.'),
  R('omelett', 'Abend', 'Omelett mit Schinken, Paprika und Käse', 520, 42, 10, 34, [['Eier', 4, 'Stück'], ['Kochschinken', 50, 'g'], ['Paprika', 1, 'Stück'], ['Käse light', 30, 'g']], 'Eier verquirlen, mit Paprika und Schinken in die Pfanne, Käse drüber, zuklappen.'),
  R('pizza', 'Abend', 'Wrap-Pizza mit Hähnchen und Paprika', 580, 48, 45, 20, [['Vollkorn-Wraps', 1, 'Stück'], ['Pesto', 1, 'EL'], ['Hähnchenbrust', 150, 'g'], ['Paprika', 1, 'Stück'], ['Mozzarella light', 40, 'g']], 'Wrap mit Pesto bestreichen, belegen, 8 Minuten bei 220 Grad backen.'),
  R('steak', 'Abend', 'Rindersteak mit Süßkartoffel und Brokkoli', 640, 48, 55, 22, [['Rindersteak', 180, 'g'], ['Süßkartoffeln', 250, 'g'], ['Brokkoli', 200, 'g'], ['Olivenöl', 1, 'TL']], 'Süßkartoffel-Spalten im Ofen, Steak scharf anbraten, Brokkoli dämpfen.'),
  R('filet', 'Abend', 'Schweinefilet mit Kartoffeln und Champignons', 600, 50, 50, 18, [['Schweinefilet', 180, 'g'], ['Kartoffeln', 250, 'g'], ['Champignons', 150, 'g'], ['Kochsahne light', 50, 'ml']], 'Filet in Medaillons braten, Pilze mit Sahne zur Sauce, Kartoffeln kochen.'),
  R('burger', 'Abend', 'Fitness-Burger mit Gurke', 600, 45, 50, 22, [['Burger-Brötchen Vollkorn', 1, 'Stück'], ['Rinderhack mager', 150, 'g'], ['Käse light', 20, 'g'], ['Gurke', 0.5, 'Stück'], ['Salat', 1, 'Handvoll'], ['Burgersauce light', 1, 'EL']], 'Patty formen und braten, Brötchen toasten, belegen. Fast Food, nur besser.'),
  R('kichererbsen', 'Abend', 'Kichererbsen-Pfanne mit Hähnchen und Spinat', 590, 50, 50, 17, [['Kichererbsen', 150, 'g'], ['Hähnchenbrust', 130, 'g'], ['Spinat', 100, 'g'], ['Knoblauch', 1, 'Zehe'], ['Joghurt', 80, 'g']], 'Hähnchen anbraten, Kichererbsen und Knoblauch dazu, Spinat zusammenfallen lassen, mit Joghurt.'),

  // Snacks
  R('quark', 'Snack', 'Magerquark mit Gurke und Kräutern', 200, 30, 10, 1, [['Magerquark', 250, 'g'], ['Gurke', 0.5, 'Stück'], ['Kräuter', 1, 'Handvoll']], 'Gurke würfeln, mit Quark und Kräutern verrühren, salzen.'),
  R('shake', 'Snack', 'Proteinshake mit Milch und Banane', 350, 35, 40, 5, [['Proteinpulver', 30, 'g'], ['Milch 1,5 %', 300, 'ml'], ['Banane', 1, 'Stück']], 'Alles in den Mixer oder Shaker.'),
  R('eier', 'Snack', '2 gekochte Eier mit Gurkensticks', 170, 13, 3, 11, [['Eier', 2, 'Stück'], ['Gurke', 0.5, 'Stück']], 'Eier 8 Minuten kochen, Gurke in Sticks schneiden.'),
  R('skyrsnack', 'Snack', 'Skyr mit Zimt und Apfel', 220, 25, 25, 1, [['Skyr', 250, 'g'], ['Apfel', 1, 'Stück'], ['Zimt', 1, 'Prise']], 'Apfel würfeln, mit Skyr und Zimt mischen.'),
  R('riegel', 'Snack', 'Proteinriegel', 200, 20, 20, 7, [['Proteinriegel', 1, 'Stück']], 'Ein Riegel mit mindestens 20 g Eiweiß.'),
  R('huettenk', 'Snack', 'Hüttenkäse mit Gurke und Paprika', 190, 24, 9, 6, [['Hüttenkäse', 200, 'g'], ['Gurke', 0.5, 'Stück'], ['Paprika', 0.5, 'Stück']], 'Gemüse schneiden und dippen.'),
  R('erdnuss', 'Snack', 'Apfel mit Erdnussmus und Skyr-Dip', 280, 18, 28, 11, [['Apfel', 1, 'Stück'], ['Erdnussmus', 15, 'g'], ['Skyr', 120, 'g']], 'Erdnussmus in den Skyr rühren, Apfelspalten dippen.'),
  R('putenroll', 'Snack', 'Putenbrust-Röllchen mit Frischkäse und Gurke', 180, 22, 5, 7, [['Putenbrust-Aufschnitt', 100, 'g'], ['Frischkäse light', 30, 'g'], ['Gurke', 0.5, 'Stück']], 'Aufschnitt mit Frischkäse bestreichen, Gurkenstreifen einrollen.')
];

export function recipeTags(r) {
  return [...new Set(r.ing.flatMap(([n]) => (INGREDIENTS[n] ? INGREDIENTS[n][1] : [])))];
}

// Passt ein Gericht zu den Abneigungen? Freitext wird gegen Zutatennamen geprüft.
export function allowed(r, dislikes = [], customDislikes = []) {
  const tags = recipeTags(r);
  if (dislikes.some((d) => tags.includes(d))) return false;
  const names = r.ing.map(([n]) => n.toLowerCase());
  return !customDislikes.some((c) => c && names.some((n) => n.includes(c.toLowerCase())));
}

export function ingredientText(r) {
  const f = (a) => (a === 0.5 ? '½' : String(a).replace('.', ','));
  return r.ing.map(([n, a, u]) => `${f(a)} ${u === 'Stück' ? '' : u + ' '}${n}`.replace(/\s+/g, ' ')).join(', ');
}

// Grundnahrungsmittel pro 100 g (Richtwerte), damit die Suche auch ohne Internet etwas findet
export const BASICS = [
  ['Hähnchenbrust roh', 110, 23, 0, 1.5], ['Putenbrust roh', 105, 24, 0, 1], ['Rinderhack 5 % Fett roh', 125, 21, 0, 5], ['Rindersteak roh', 135, 22, 0, 5],
  ['Eier (1 Ei ≈ 60 g)', 145, 12.5, 0.7, 10], ['Magerquark', 67, 12, 4, 0.3], ['Skyr natur', 63, 11, 4, 0.2], ['Hüttenkäse', 98, 12, 2.6, 4.3],
  ['Griechischer Joghurt 2 %', 75, 9, 4, 2], ['Milch 1,5 %', 47, 3.4, 4.9, 1.5], ['Käse Gouda', 356, 25, 0, 28], ['Mozzarella light', 160, 19, 1, 9],
  ['Reis gekocht', 130, 2.7, 28, 0.3], ['Reis roh', 350, 7, 78, 0.6], ['Nudeln gekocht', 150, 5.5, 30, 0.9], ['Vollkornnudeln roh', 350, 13, 64, 2.5],
  ['Kartoffeln gekocht', 77, 2, 17, 0.1], ['Süßkartoffel', 86, 1.6, 20, 0.1], ['Haferflocken', 370, 13.5, 59, 7], ['Vollkornbrot (1 Scheibe ≈ 50 g)', 220, 8, 38, 2],
  ['Toastbrot', 260, 8, 48, 3.5], ['Banane', 95, 1.1, 21, 0.3], ['Apfel', 54, 0.3, 12, 0.2], ['Beeren gemischt', 45, 1, 8, 0.4], ['Gurke', 12, 0.6, 1.8, 0.1],
  ['Paprika', 30, 1, 5, 0.3], ['Brokkoli', 34, 3, 3, 0.4], ['Avocado', 160, 2, 1.7, 15], ['Erdnussmus', 600, 25, 13, 49], ['Mandeln', 600, 21, 6, 52],
  ['Olivenöl', 884, 0, 0, 100], ['Butter', 740, 0.7, 0.6, 82], ['Proteinpulver Whey', 380, 75, 8, 5], ['Kidneybohnen abgetropft', 105, 8, 14, 0.5],
  ['Döner Kebab (1 Stück ≈ 350 g)', 215, 11, 20, 10], ['Pizza Margherita', 250, 10, 30, 9], ['Pommes frittiert', 290, 3.4, 36, 15], ['Cheeseburger (1 Stück ≈ 120 g)', 250, 13, 26, 10]
].map(([name, kcal, p, c, f]) => ({ id: 'b_' + name, name, per100: { kcal, p, c, f }, source: 'basis' }));
