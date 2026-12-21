import { FEDB } from './fedb.js';

export const GROUPS = ['Beine', 'Brust', 'Rücken', 'Schultern', 'Arme', 'Rumpf'];
export const MAIN_GROUPS = ['Beine', 'Brust', 'Rücken'];
const W = { S: 'Studio', Z: 'Zuhause', B: 'Studio & Zuhause' };

// [id, Name, Gruppe, Ort, Startgewicht, min Wdh., max Wdh., Steigerung, Einheit, Muster]
// Einheit: undefined = kg, 'bw' = Körpergewicht, 's' = Sekunden, 'm' = Meter
const RAW = [
  ['bp', 'Beinpresse', 'Beine', 'S', 60, 10, 12, 5, null, 'squat'],
  ['gs', 'Goblet Squat', 'Beine', 'Z', 12, 10, 12, 2, null, 'squat'],
  ['rdl', 'Rumänisches Kreuzheben', 'Beine', 'B', 12, 8, 10, 2, null, 'hinge'],
  ['al', 'Ausfallschritte', 'Beine', 'B', 6, 8, 10, 2, null, 'lunge'],
  ['bb', 'Beinbeuger sitzend', 'Beine', 'S', 25, 10, 12, 5, null, 'hinge'],
  ['kb', 'Kniebeuge Langhantel', 'Beine', 'S', 40, 6, 10, 5, null, 'squat'],
  ['fkb', 'Frontkniebeuge', 'Beine', 'S', 30, 6, 10, 5, null, 'squat'],
  ['hs', 'Hackenschmidt-Maschine', 'Beine', 'S', 40, 8, 12, 5, null, 'squat'],
  ['smk', 'Kniebeuge Multipresse', 'Beine', 'S', 30, 8, 12, 5, null, 'squat'],
  ['bs', 'Beinstrecker', 'Beine', 'S', 30, 10, 15, 5, null, 'squat'],
  ['lbb', 'Beinbeuger liegend', 'Beine', 'S', 20, 10, 12, 5, null, 'hinge'],
  ['bss', 'Bulgarian Split Squat', 'Beine', 'B', 4, 8, 12, 2, null, 'lunge'],
  ['su', 'Step-Ups mit Kurzhanteln', 'Beine', 'B', 6, 8, 12, 2, null, 'lunge'],
  ['khk', 'Kniebeuge mit Kurzhanteln', 'Beine', 'B', 8, 10, 15, 2, null, 'squat'],
  ['sumo', 'Sumo-Kniebeuge Kurzhantel', 'Beine', 'B', 12, 10, 15, 2, null, 'squat'],
  ['ral', 'Ausfallschritte rückwärts', 'Beine', 'B', 6, 8, 12, 2, null, 'lunge'],
  ['wal', 'Gehende Ausfallschritte', 'Beine', 'B', 6, 10, 12, 2, null, 'lunge'],
  ['kh', 'Kreuzheben Langhantel', 'Beine', 'B', 40, 5, 8, 5, null, 'hinge'],
  ['khkh', 'Kreuzheben Kurzhanteln', 'Beine', 'B', 12, 8, 12, 2, null, 'hinge'],
  ['ht', 'Hip Thrust Langhantel', 'Beine', 'S', 30, 8, 12, 5, null, 'hinge'],
  ['gb', 'Glute Bridge', 'Beine', 'B', 0, 12, 20, 0, 'bw', 'hinge'],
  ['abd', 'Abduktoren-Maschine', 'Beine', 'S', 30, 12, 15, 5, null, 'squat'],
  ['add', 'Adduktoren-Maschine', 'Beine', 'S', 30, 12, 15, 5, null, 'squat'],
  ['wst', 'Wadenheben stehend', 'Beine', 'B', 8, 12, 20, 2, null, 'squat'],
  ['wsi', 'Wadenheben sitzend', 'Beine', 'S', 20, 12, 20, 5, null, 'squat'],
  ['brp', 'Brustpresse Maschine', 'Brust', 'S', 30, 10, 12, 2.5, null, 'bench'],
  ['fp', 'Bodendrücken Langhantel', 'Brust', 'Z', 25, 8, 10, 2.5, null, 'bench'],
  ['sbd', 'Schrägbankdrücken Kurzhanteln', 'Brust', 'S', 10, 8, 10, 2, null, 'bench'],
  ['ls', 'Liegestütze erhöht', 'Brust', 'Z', 0, 5, 12, 0, 'bw', 'pushup'],
  ['bd', 'Bankdrücken Langhantel', 'Brust', 'S', 30, 6, 10, 2.5, null, 'bench'],
  ['khbd', 'Bankdrücken Kurzhanteln', 'Brust', 'S', 10, 8, 12, 2, null, 'bench'],
  ['sbl', 'Schrägbankdrücken Langhantel', 'Brust', 'S', 25, 6, 10, 2.5, null, 'bench'],
  ['smbd', 'Bankdrücken Multipresse', 'Brust', 'S', 25, 8, 12, 2.5, null, 'bench'],
  ['khbo', 'Bodendrücken Kurzhanteln', 'Brust', 'Z', 10, 8, 12, 2, null, 'bench'],
  ['fly', 'Fliegende Kurzhanteln', 'Brust', 'S', 6, 10, 15, 2, null, 'bench'],
  ['bfm', 'Butterfly-Maschine', 'Brust', 'S', 25, 10, 15, 5, null, 'bench'],
  ['cc', 'Kabelzug-Crossover', 'Brust', 'S', 7.5, 12, 15, 2.5, null, 'bench'],
  ['dip', 'Dips unterstützt', 'Brust', 'S', 0, 5, 12, 0, 'bw', 'pushup'],
  ['lst', 'Liegestütze', 'Brust', 'B', 0, 5, 15, 0, 'bw', 'pushup'],
  ['lz', 'Latzug', 'Rücken', 'S', 35, 10, 12, 5, null, 'pulldown'],
  ['rlh', 'Rudern Langhantel', 'Rücken', 'Z', 25, 8, 10, 2.5, null, 'row'],
  ['rk', 'Rudern am Kabel', 'Rücken', 'S', 35, 10, 12, 5, null, 'row'],
  ['klz', 'Klimmzüge unterstützt', 'Rücken', 'S', 0, 3, 10, 0, 'bw', 'pulldown'],
  ['ekr', 'Einarmiges Kurzhantelrudern', 'Rücken', 'B', 12, 8, 12, 2, null, 'row'],
  ['bgr', 'Brustgestütztes Rudern KH', 'Rücken', 'S', 10, 8, 12, 2, null, 'row'],
  ['tbr', 'T-Bar-Rudern', 'Rücken', 'S', 20, 8, 12, 5, null, 'row'],
  ['rm', 'Rudermaschine sitzend', 'Rücken', 'S', 30, 10, 12, 5, null, 'row'],
  ['lze', 'Latzug enger Griff', 'Rücken', 'S', 35, 10, 12, 5, null, 'pulldown'],
  ['sap', 'Überzüge am Kabel', 'Rücken', 'S', 15, 12, 15, 2.5, null, 'pulldown'],
  ['khpo', 'Überzüge Kurzhantel', 'Rücken', 'S', 10, 10, 12, 2, null, 'pulldown'],
  ['hyp', 'Rückenstrecker', 'Rücken', 'S', 0, 10, 15, 0, 'bw', 'hinge'],
  ['sup', 'Superman', 'Rücken', 'B', 0, 10, 15, 0, 'bw', 'plank'],
  ['shr', 'Shrugs Kurzhanteln', 'Rücken', 'B', 14, 10, 15, 2, null, 'curl'],
  ['sd', 'Schulterdrücken Kurzhanteln', 'Schultern', 'B', 8, 10, 12, 2, null, 'overhead'],
  ['fpu', 'Face Pulls', 'Schultern', 'S', 12.5, 12, 15, 2.5, null, 'row'],
  ['sh', 'Seitheben Kurzhanteln', 'Schultern', 'B', 4, 12, 15, 2, null, 'overhead'],
  ['fh', 'Frontheben Kurzhanteln', 'Schultern', 'B', 4, 10, 15, 2, null, 'overhead'],
  ['rf', 'Reverse Flys vorgebeugt', 'Schultern', 'B', 4, 12, 15, 2, null, 'row'],
  ['ap', 'Arnold Press', 'Schultern', 'B', 8, 8, 12, 2, null, 'overhead'],
  ['ohp', 'Schulterdrücken Langhantel stehend', 'Schultern', 'B', 20, 6, 10, 2.5, null, 'overhead'],
  ['sdm', 'Schulterdrückmaschine', 'Schultern', 'S', 20, 8, 12, 5, null, 'overhead'],
  ['shk', 'Seitheben am Kabel', 'Schultern', 'S', 5, 12, 15, 2.5, null, 'overhead'],
  ['rbf', 'Reverse Butterfly', 'Schultern', 'S', 20, 12, 15, 5, null, 'row'],
  ['bc', 'Bizeps-Curls Kurzhanteln', 'Arme', 'B', 8, 10, 12, 2, null, 'curl'],
  ['tk', 'Trizeps-Kickbacks', 'Arme', 'B', 6, 10, 12, 2, null, 'curl'],
  ['lhc', 'Langhantel-Curls', 'Arme', 'B', 15, 8, 12, 2.5, null, 'curl'],
  ['hc', 'Hammer-Curls', 'Arme', 'B', 8, 10, 12, 2, null, 'curl'],
  ['kc', 'Konzentrationscurls', 'Arme', 'B', 6, 10, 12, 2, null, 'curl'],
  ['sbc', 'Schrägbank-Curls', 'Arme', 'S', 6, 10, 12, 2, null, 'curl'],
  ['kac', 'Curls am Kabel', 'Arme', 'S', 15, 10, 15, 2.5, null, 'curl'],
  ['scc', 'Scott-Curls Maschine', 'Arme', 'S', 15, 10, 12, 5, null, 'curl'],
  ['tds', 'Trizepsdrücken am Kabel (Seil)', 'Arme', 'S', 15, 10, 15, 2.5, null, 'curl'],
  ['fr', 'French Press Langhantel', 'Arme', 'B', 10, 8, 12, 2.5, null, 'curl'],
  ['ote', 'Überkopf-Trizepsdrücken Kurzhantel', 'Arme', 'B', 8, 10, 12, 2, null, 'curl'],
  ['els', 'Enge Liegestütze', 'Arme', 'B', 0, 5, 15, 0, 'bw', 'pushup'],
  ['bdi', 'Bankdips', 'Arme', 'B', 0, 8, 15, 0, 'bw', 'pushup'],
  ['pl', 'Plank', 'Rumpf', 'B', 0, 30, 45, 0, 's', 'plank'],
  ['fw', 'Farmer’s Walk', 'Rumpf', 'S', 16, 30, 40, 2, 'm', 'curl'],
  ['ssp', 'Seitstütz', 'Rumpf', 'B', 0, 20, 40, 0, 's', 'plank'],
  ['cr', 'Crunches', 'Rumpf', 'B', 0, 12, 20, 0, 'bw', 'crunch'],
  ['db', 'Dead Bug', 'Rumpf', 'B', 0, 8, 12, 0, 'bw', 'crunch'],
  ['blh', 'Beinheben liegend', 'Rumpf', 'B', 0, 8, 15, 0, 'bw', 'crunch'],
  ['ar', 'Bauchrad kniend', 'Rumpf', 'S', 0, 6, 12, 0, 'bw', 'plank'],
  ['kcr', 'Crunch am Kabel', 'Rumpf', 'S', 25, 12, 15, 5, null, 'crunch'],
  ['pp', 'Pallof Press', 'Rumpf', 'S', 7.5, 10, 12, 2.5, null, 'plank'],
  ['rt', 'Russian Twist mit Kurzhantel', 'Rumpf', 'B', 4, 12, 20, 2, null, 'crunch'],
  ['mc', 'Mountain Climbers', 'Rumpf', 'B', 0, 20, 40, 0, 's', 'plank'],
  ['hkh', 'Hängendes Knieheben', 'Rumpf', 'S', 0, 8, 15, 0, 'bw', 'crunch'],
  ['ksb', 'Seitbeugen Kurzhantel', 'Rumpf', 'B', 10, 12, 15, 2, null, 'crunch']
];

export const CATALOG = RAW.map(([id, name, group, wc, w, lo, hi, step, unit, pose]) => ({
  id, name, group, where: W[wc], w, lo, hi, step, unit: unit || 'kg', pose, fedb: FEDB[id] || null
}));

export const DEFAULT_PLAN = {
  mo: ['bp', 'rdl', 'brp', 'lz', 'sd', 'pl'],
  mi: ['gs', 'fp', 'rlh', 'sd', 'ls', 'bc'],
  fr: ['al', 'rk', 'sbd', 'fpu', 'fw']
};
export const TRAINING_DAYS = [
  { id: 'mo', label: 'Montag', weekday: 1, where: 'Studio' },
  { id: 'mi', label: 'Mittwoch', weekday: 3, where: 'Zuhause' },
  { id: 'fr', label: 'Freitag', weekday: 5, where: 'Studio' }
];

export const PTIPS = {
  squat: ['Füße etwa schulterbreit, Fersen bleiben am Boden.', 'Knie zeigen in Richtung Zehen, nicht nach innen.', 'Rücken gerade, Brust bleibt aufrecht.'],
  lunge: ['Oberkörper aufrecht halten.', 'Vorderes Knie bleibt über dem Fuß.', 'Hinteres Knie kontrolliert Richtung Boden senken.'],
  hinge: ['Bewegung kommt aus der Hüfte: Po nach hinten schieben.', 'Rücken bleibt gerade, Blick leicht nach vorn unten.', 'Gewicht nah am Körper führen, Knie leicht gebeugt.'],
  pushup: ['Körper bildet eine Linie von Kopf bis Fuß.', 'Ellbogen etwa 45° vom Körper, nicht seitlich abspreizen.', 'Kontrolliert ablassen, kräftig hochdrücken.'],
  bench: ['Schulterblätter zusammen und nach unten ziehen.', 'Füße fest am Boden, kein starkes Hohlkreuz.', 'Gewicht langsam ablassen (2 s), dann zügig drücken.'],
  overhead: ['Bauch und Po anspannen, kein Hohlkreuz.', 'Ellbogen unter den Handgelenken.', 'Oben ganz strecken, aber Schultern nicht hochziehen.'],
  pulldown: ['Zuerst die Schultern nach unten ziehen, dann die Arme.', 'Brust raus, Ellbogen Richtung Hüfte führen.', 'Kein Schwung, langsam zurück in die Streckung.'],
  row: ['Rücken gerade, Bauch angespannt.', 'Schulterblätter zuerst zusammenziehen.', 'Ellbogen nah am Körper ziehen.'],
  curl: ['Oberarme bleiben ruhig am Körper.', 'Kein Schwung aus Rücken oder Hüfte.', 'Langsam ablassen, volle Bewegung nutzen.'],
  plank: ['Körper bildet eine gerade Linie.', 'Bauch und Po fest anspannen.', 'Ruhig weiteratmen, nicht die Luft anhalten.'],
  crunch: ['Oberkörper einrollen statt hochreißen.', 'Nacken locker, Blick zur Decke.', 'Unterer Rücken bleibt am Boden.']
};

export const STEPS = {
  squat: ['Stell dich stabil hin, Gewicht gleichmäßig auf dem ganzen Fuß.', 'Atme ein, spann den Bauch an und beuge Knie und Hüfte gleichzeitig.', 'Geh so tief, wie du den Rücken gerade halten kannst.', 'Drück dich über die ganze Fußsohle wieder nach oben und atme dabei aus.'],
  lunge: ['Stell dich aufrecht hin, Gewicht in den Händen oder ohne.', 'Mach einen großen Schritt und senk das hintere Knie Richtung Boden.', 'Beide Knie sind unten etwa 90° gebeugt.', 'Drück dich über die vordere Ferse zurück in den Stand.'],
  hinge: ['Stell dich hüftbreit hin, Knie leicht gebeugt.', 'Schieb die Hüfte nach hinten und neig den Oberkörper mit geradem Rücken nach vorn.', 'Geh so weit, bis du hinten in den Oberschenkeln eine Dehnung spürst.', 'Streck die Hüfte kraftvoll und spann oben den Po an.'],
  pushup: ['Hände etwas breiter als schulterbreit aufsetzen.', 'Körper anspannen, sodass er eine gerade Linie bildet.', 'Langsam absenken, bis die Brust fast aufliegt.', 'Kräftig hochdrücken, ohne dass die Hüfte durchhängt.'],
  bench: ['Leg dich so hin, dass das Gewicht über der Brust ist.', 'Schulterblätter zusammenziehen, Füße fest auf den Boden.', 'Gewicht kontrolliert zur Brust absenken.', 'Zügig nach oben drücken, ohne die Arme ganz durchzustrecken.'],
  overhead: ['Gewicht auf Schulterhöhe, Bauch angespannt.', 'Gerade nach oben drücken, Kopf leicht zurück, dann wieder unter das Gewicht.', 'Oben kurz halten.', 'Kontrolliert zurück auf Schulterhöhe senken.'],
  pulldown: ['Griff fassen, Arme gestreckt, Brust raus.', 'Schultern nach unten ziehen, dann mit den Armen weiterziehen.', 'Zur oberen Brust ziehen, Schulterblätter zusammen.', 'Langsam zurück, bis die Arme wieder gestreckt sind.'],
  row: ['Rücken gerade, Arme gestreckt, Bauch angespannt.', 'Schulterblätter zusammenziehen.', 'Ellbogen nah am Körper nach hinten ziehen.', 'Kurz halten und langsam zurückführen.'],
  curl: ['Aufrecht stehen, Arme lang, Oberarme am Körper.', 'Gewicht nur aus dem Ellbogen bewegen.', 'Oben kurz anspannen.', 'Langsam in die Ausgangsposition zurück.'],
  plank: ['Ellbogen oder Hände unter die Schultern.', 'Körper zu einer geraden Linie anspannen.', 'Position halten und ruhig weiteratmen.', 'Abbrechen, sobald die Hüfte durchhängt.'],
  crunch: ['Rückenlage, Knie angewinkelt oder Beine je nach Übung.', 'Bauch anspannen und den Oberkörper einrollen.', 'Oben kurz halten.', 'Langsam zurück, ohne ganz abzulegen.']
};

export const XTIPS = {
  bp: { set: 'Sitz so einstellen, dass die Knie unten etwa 90° gebeugt sind. Füße schulterbreit mittig auf die Platte.', tip: 'Po und Rücken bleiben am Polster, Knie oben nicht ganz durchstrecken.' },
  brp: { set: 'Sitzhöhe so wählen, dass die Griffe auf Höhe der mittleren Brust sind.', tip: 'Arme vorne nicht ganz durchstrecken.' },
  lz: { set: 'Kniepolster so einstellen, dass die Oberschenkel fest fixiert sind. Griff etwas breiter als schulterbreit.', tip: 'Stange vor dem Körper zur oberen Brust ziehen, nie in den Nacken.' },
  lze: { set: 'Kniepolster fest auf die Oberschenkel, enger Griff.', tip: 'Griff zur oberen Brust ziehen, leicht zurücklehnen.' },
  bb: { set: 'Drehachse der Maschine auf Höhe des Kniegelenks, Fußpolster knapp über der Ferse.', tip: 'Oberschenkelpolster fest, langsam zurückführen.' },
  lbb: { set: 'Knie knapp über das Bankende legen, Drehachse auf Kniehöhe, Polster über der Ferse.', tip: 'Hüfte bleibt auf dem Polster.' },
  bs: { set: 'Rückenlehne so einstellen, dass das Knie auf der Drehachse liegt. Polster vorn am unteren Schienbein.', tip: 'Oben kurz halten, ohne Schwung arbeiten.' },
  hs: { set: 'Schulterpolster fest auflegen, Füße schulterbreit mittig auf die Platte.', tip: 'Nur so tief gehen, wie der Rücken am Polster bleibt.' },
  smk: { set: 'Sicherheitsstopper knapp unter die tiefste Position stellen. Stange zum Lösen drehen.', tip: 'Füße leicht vor der Stange platzieren.' },
  smbd: { set: 'Bank mittig unter die Stange, Sicherheitsstopper knapp über Brusthöhe.', tip: 'Stange zur unteren Brust führen.' },
  sdm: { set: 'Sitz so einstellen, dass die Griffe auf Schulterhöhe sind.', tip: 'Rücken fest an die Lehne.' },
  rm: { set: 'Brustpolster so einstellen, dass du die Griffe mit gestreckten Armen gerade erreichst.', tip: 'Brust bleibt am Polster.' },
  rk: { set: 'Füße auf die Platten, Knie leicht gebeugt, enger Griff.', tip: 'Oberkörper bleibt aufrecht, nicht vor und zurück schaukeln.' },
  bfm: { set: 'Sitz so einstellen, dass die Griffe auf Brusthöhe sind.', tip: 'Ellbogen leicht gebeugt lassen, nicht zu weit nach hinten öffnen.' },
  rbf: { set: 'Brust ans Polster, Griffe auf Schulterhöhe.', tip: 'Arme leicht gebeugt seitlich nach hinten führen.' },
  fpu: { set: 'Seilzug auf Kopfhöhe, Seilgriff.', tip: 'Seil Richtung Gesicht ziehen, Ellbogen bleiben hoch.' },
  tds: { set: 'Seilzug ganz oben, Seilgriff.', tip: 'Ellbogen fest am Körper, unten das Seil leicht auseinanderziehen.' },
  kac: { set: 'Seilzug ganz unten, gerade Stange oder Seil.', tip: 'Ellbogen bleiben am Körper.' },
  scc: { set: 'Sitz so einstellen, dass die Achseln auf der Polsterkante liegen.', tip: 'Unten Arme nicht ganz durchstrecken.' },
  kcr: { set: 'Seilzug oben, Seilgriff, kniend vor der Maschine.', tip: 'Rumpf einrollen, die Hüfte bleibt ruhig.' },
  abd: { set: 'Polster an die Außenseite der Knie, bequeme Startweite.', tip: 'Langsam zurück, Gewicht nicht aufschlagen lassen.' },
  add: { set: 'Polster an die Innenseite der Knie, Startweite nur so weit, wie es angenehm dehnt.', tip: 'Langsam und kontrolliert.' },
  wsi: { set: 'Polster knapp über den Knien auf die Oberschenkel, Fußballen auf die Kante.', tip: 'Ferse ganz absenken und ganz hochdrücken.' },
  cc: { set: 'Beide Seilzüge auf Schulterhöhe oder höher, D-Griffe.', tip: 'Arme leicht gebeugt vor der Brust zusammenführen.' },
  shk: { set: 'Seilzug ganz unten, D-Griff, seitlich zur Maschine stehen.', tip: 'Arm seitlich bis Schulterhöhe heben.' },
  sap: { set: 'Seilzug oben, gerade Stange oder Seil.', tip: 'Arme fast gestreckt in einem Bogen zu den Oberschenkeln ziehen.' },
  pp: { set: 'Seilzug auf Brusthöhe, seitlich zur Maschine stehen.', tip: 'Griff gerade vor die Brust drücken, der Rumpf dreht nicht mit.' },
  rdl: { tip: 'Hanteln nah an den Beinen führen, bis du hinten im Oberschenkel eine Dehnung spürst.' },
  gs: { tip: 'Hantel vor der Brust halten, unten zeigen die Ellbogen zwischen die Knie.' },
  kb: { set: 'Im Rack: Ablagen auf Brusthöhe, Sicherheitsablagen knapp unter die tiefste Position.', tip: 'Stange liegt auf dem oberen Rücken, nicht auf dem Nacken.' },
  kh: { tip: 'Stange startet über dem Mittelfuß und bleibt nah am Körper. Aus den Beinen hochdrücken.' },
  bd: { set: 'Ablage so, dass du die Stange mit fast gestreckten Armen abheben kannst. Sicherheitsablagen nutzen oder Partner fragen.', tip: 'Stange zur unteren Brust führen.' },
  fp: { tip: 'Rückenlage am Boden: Oberarme berühren kurz den Boden, dann hochdrücken. Gut ohne Bank für zuhause.' },
  rlh: { tip: 'Oberkörper etwa 45° vorgebeugt, Stange zum Bauchnabel ziehen.' },
  sd: { tip: 'Hanteln starten auf Ohrhöhe und gehen gerade nach oben.' },
  pl: { tip: 'Ellbogen direkt unter den Schultern, Po weder hoch noch durchhängen.' },
  ls: { tip: 'Hände auf Couch oder Bank, je höher, desto leichter.' },
  al: { tip: 'Großer Schritt nach vorn, dann kräftig zurück in den Stand.' },
  klz: { set: 'An der Klimmzug-Maschine: Gegengewicht wählen, mit dem du die Wiederholungen sauber schaffst. Mehr Gegengewicht = leichter.', tip: 'Kinn über die Stange, unten Arme fast strecken.' },
  dip: { set: 'An der Dip-Maschine: Gegengewicht so wählen, dass 5 saubere Wiederholungen gehen.', tip: 'Nur so tief, wie die Schultern sich gut anfühlen.' }
};

export const EQUIP = {
  'body only': 'Kein Gerät', barbell: 'Langhantel', dumbbell: 'Kurzhanteln', machine: 'Maschine', cable: 'Kabelzug',
  kettlebells: 'Kettlebell', bands: 'Widerstandsband', 'e-z curl bar': 'SZ-Stange', 'exercise ball': 'Gymnastikball', other: 'Sonstiges', 'medicine ball': 'Medizinball', 'foam roll': 'Faszienrolle'
};
export const MUSCLE_DE = {
  abdominals: 'Bauch', abductors: 'Abduktoren', adductors: 'Adduktoren', biceps: 'Bizeps', calves: 'Waden', chest: 'Brust',
  forearms: 'Unterarme', glutes: 'Gesäßmuskeln', hamstrings: 'Hamstrings', lats: 'Latissimus', 'lower back': 'Unterer Rücken',
  'middle back': 'Mittlerer Rücken', neck: 'Nacken', quadriceps: 'Oberschenkel vorn', shoulders: 'Schultern', traps: 'Trapez', triceps: 'Trizeps'
};
// Zuordnung zu den Muskeln der Körperkarte (react-body-highlighter)
export const MUSCLE_MAP = {
  abdominals: ['abs', 'obliques'], abductors: ['abductors'], adductors: ['adductor'], biceps: ['biceps'], calves: ['calves'], chest: ['chest'],
  forearms: ['forearm'], glutes: ['gluteal'], hamstrings: ['hamstring'], lats: ['upper-back'], 'lower back': ['lower-back'],
  'middle back': ['upper-back'], neck: ['neck'], quadriceps: ['quadriceps'], shoulders: ['front-deltoids', 'back-deltoids'], traps: ['trapezius'], triceps: ['triceps']
};
const GROUP_MUSCLES = { Beine: ['quadriceps', 'glutes'], Brust: ['chest', 'triceps'], Rücken: ['lats', 'middle back'], Schultern: ['shoulders'], Arme: ['biceps', 'triceps'], Rumpf: ['abdominals'] };

export function muscles(e) {
  if (e.fedb) return { primary: e.fedb.p, secondary: e.fedb.s };
  return { primary: GROUP_MUSCLES[e.group] || [], secondary: [] };
}
export function imagesOf(e) {
  if (!e.fedb) return [];
  const base = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/' + e.fedb.img + '/';
  return [base + '0.jpg', base + '1.jpg'];
}
export function guideOf(e) {
  const pose = e.pose || 'squat';
  const x = XTIPS[e.id] || {};
  const tips = x.set ? [x.tip, 'Langsam und kontrolliert, ohne Schwung arbeiten.', 'Gewicht am Ende nicht zurückfallen lassen.'] : PTIPS[pose].concat(x.tip ? [x.tip] : []);
  return { how: tips, steps: STEPS[pose], setup: x.set || null, tip: x.tip || PTIPS[pose][0], equipment: e.fedb ? (EQUIP[e.fedb.eq] || e.fedb.eq) : (e.unit === 'bw' ? 'Kein Gerät' : 'Nach Wahl') };
}
export function alternativesOf(e, all) {
  return all.filter((c) => c.id !== e.id && c.group === e.group && c.pose === e.pose).slice(0, 4);
}

// Calisthenics-Sidequest
export const RANKS = ['Rookie', 'Athlet', 'Fortgeschritten', 'Elite', 'Meister'];
export const QUESTS = [
  { id: 'push', name: 'Drücken', pose: 'pushup', steps: [
    ['q_push1', 'Wand-Liegestütze', '3 × 8', '3 × 5–8'], ['q_push2', 'Erhöhte Liegestütze', '3 × 8', '3 × 5–8'], ['q_push3', 'Liegestütze', '3 × 8', '3 × 5–8'],
    ['q_push4', 'Diamond-Liegestütze', '3 × 8', '3 × 5–8'], ['q_push5', 'Pseudo-Planche-Liegestütze', '3 × 8', '3 × 5–8']] },
  { id: 'pull', name: 'Ziehen', pose: 'pulldown', steps: [
    ['q_pull1', 'Scapula-Pulls an der Stange', '3 × 8', '3 × 5–8'], ['q_pull2', 'Schräges Rudern (Australian Rows)', '3 × 8', '3 × 5–8'], ['q_pull3', 'Negative Klimmzüge', '3 × 5', '3 × 3–5, 5 s ablassen'],
    ['q_pull4', 'Klimmzüge', '3 × 8', '3 × 3–8'], ['q_pull5', 'Klimmzüge mit Zusatzgewicht', '3 × 8', '3 × 5–8']] },
  { id: 'dip', name: 'Dips', pose: 'pushup', steps: [
    ['q_dip1', 'Stütz am Barren', '3 × 30 s', '3 × 15–30 s'], ['q_dip2', 'Negative Dips', '3 × 5', '3 × 3–5, 5 s ablassen'], ['q_dip3', 'Barren-Dips', '3 × 8', '3 × 5–8'], ['q_dip4', 'Ring-Dips', '3 × 8', '3 × 5–8']] },
  { id: 'legs', name: 'Beine', pose: 'squat', steps: [
    ['q_legs1', 'Assistierte Kniebeuge', '3 × 8', '3 × 5–8'], ['q_legs2', 'Kniebeuge', '3 × 15', '3 × 10–15'], ['q_legs3', 'Split Squat', '3 × 8 je Bein', '3 × 5–8 je Bein'],
    ['q_legs4', 'Bulgarian Split Squat', '3 × 8 je Bein', '3 × 5–8 je Bein'], ['q_legs5', 'Shrimp Squat (Anfänger)', '3 × 8 je Bein', '3 × 5–8 je Bein']] },
  { id: 'core', name: 'Rumpf', pose: 'plank', steps: [
    ['q_core1', 'Plank', '3 × 60 s', '3 × 30–60 s'], ['q_core2', 'Hollow Body Hold', '3 × 30 s', '3 × 15–30 s'], ['q_core3', 'Bauchrad kniend', '3 × 8', '3 × 5–8'],
    ['q_core4', 'Hängendes Beinheben', '3 × 8', '3 × 5–8'], ['q_core5', 'L-Sit am Barren', '3 × 15 s', '3 × 5–15 s']] }
];
export const QUEST_TIPS = {
  q_push1: 'Hände schulterbreit an die Wand, Körper gerade, Brust zur Wand.', q_push2: 'Hände auf Bank oder Couch. Je niedriger, desto schwerer.',
  q_push3: 'Körper eine Linie, Brust fast zum Boden.', q_push4: 'Hände eng unter der Brust, Daumen und Zeigefinger bilden eine Raute.',
  q_push5: 'Hände auf Hüfthöhe gedreht, Körper nach vorn über die Hände lehnen.',
  q_pull1: 'An der Stange hängen und nur die Schulterblätter nach unten ziehen, Arme bleiben gestreckt.', q_pull2: 'Unter einer hüfthohen Stange, Körper gerade, Brust zur Stange ziehen.',
  q_pull3: 'Mit Sprung oder Kasten oben starten und 5 Sekunden langsam ablassen.', q_pull4: 'Aus dem Hang Kinn über die Stange ziehen, ohne Schwung.', q_pull5: 'Gewicht am Gürtel oder Rucksack, Technik wie beim Klimmzug.',
  q_dip1: 'Auf dem Barren stützen, Schultern weg von den Ohren, Körper ruhig.', q_dip2: 'Oben im Stütz starten und 5 Sekunden langsam absenken.',
  q_dip3: 'Absenken, bis die Oberarme etwa parallel zum Boden sind, dann hochdrücken.', q_dip4: 'Ringe nah am Körper halten, oben die Arme ganz strecken.',
  q_legs1: 'An Türrahmen oder Stange festhalten und tief in die Kniebeuge gehen.', q_legs2: 'Ohne Hilfe, Fersen am Boden, Arme nach vorn.',
  q_legs3: 'Schrittstellung, hinteres Knie zum Boden senken.', q_legs4: 'Hinterer Fuß auf Bank oder Couch, vorderes Bein arbeitet.', q_legs5: 'Ein Bein hinten greifen, auf dem anderen langsam in die Hocke.',
  q_core1: 'Ellbogen unter den Schultern, Körper gerade.', q_core2: 'Rückenlage, unterer Rücken am Boden, Arme und Beine gestreckt anheben.',
  q_core3: 'Kniend das Rad nach vorn rollen, nur so weit, wie der Rücken gerade bleibt.', q_core4: 'Aus dem Hang die gestreckten Beine nach vorn anheben.', q_core5: 'Im Stütz die gestreckten Beine waagerecht halten.'
};
export function questExercise(path, step) {
  const [id, name] = step;
  return { id, name, group: { push: 'Brust', pull: 'Rücken', dip: 'Brust', legs: 'Beine', core: 'Rumpf' }[path.id], pose: path.pose, fedb: FEDB[id] || null, unit: 'bw', where: 'Studio & Zuhause' };
}
