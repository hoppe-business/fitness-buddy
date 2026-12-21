import { CATALOG, GROUPS, MAIN_GROUPS, TRAINING_DAYS, alternativesOf as altSamePose } from '../data/exercises.js';
import { RECIPES, allowed, INGREDIENTS } from '../data/meals.js';

export const fmt = (n) => String(Math.round(n * 10) / 10).replace('.', ',');
export const num = (v) => parseFloat(String(v ?? '').replace(',', '.'));
export const unitSuffix = (e) => (e.unit === 's' ? ' s' : e.unit === 'm' ? ' m' : '');
export const repLabel = (e) => (e.unit === 's' ? 'Sekunden' : e.unit === 'm' ? 'Meter' : 'Wdh.');

export function allExercises(custom) { return CATALOG.concat(custom || []); }
export function byId(id, custom) { return allExercises(custom).find((e) => e.id === id); }

export function sessionsFor(exId, sessions) {
  return sessions.filter((s) => s.exId === exId).sort((a, b) => a.date.localeCompare(b.date));
}
export function lastSession(exId, sessions, beforeDate) {
  const list = sessionsFor(exId, sessions).filter((s) => !beforeDate || s.date < beforeDate);
  return list[list.length - 1] || null;
}

// Progressionsregel: alle Sätze am oberen Ende → steigern; mind. 2 Sätze unter dem unteren Ende → reduzieren.
export function suggest(e, w, reps) {
  if (!reps.length) return { w, up: false, msg: '' };
  if (!e.step) {
    const best = Math.max(...reps);
    const nxt = e.unit === 's' ? best + 5 : best + 1;
    return { w, up: reps.every((r) => r >= e.hi), msg: 'Ziel fürs nächste Mal: ' + nxt + unitSuffix(e) + (e.unit === 's' ? '' : ' Wdh.') + ' im besten Satz.' };
  }
  if (reps.every((r) => r >= e.hi)) return { w: w + e.step, up: true, msg: 'Alle Sätze geschafft. Nächstes Mal ' + fmt(w + e.step) + ' kg.' };
  if (reps.filter((r) => r < e.lo).length >= 2) {
    const down = Math.max(w - e.step, 0);
    return { w: down, up: false, msg: 'Heute war es zu schwer. Nächstes Mal ' + fmt(down) + ' kg und wieder aufbauen.' };
  }
  return { w, up: false, msg: 'Bleib bei ' + fmt(w) + ' kg und ziel auf ' + e.hi + unitSuffix(e) + ' in jedem Satz.' };
}

export function recommendation(e, sessions, beforeDate) {
  const last = lastSession(e.id, sessions, beforeDate);
  if (!last) return { w: e.w, first: true, last: null, change: 0 };
  const w = num(last.sets[0]?.w) || 0;
  const s = suggest(e, w, last.sets.map((x) => num(x.r) || 0));
  return { w: s.w, first: false, last, change: s.w - w };
}

export function level(e, sessions) {
  const list = sessionsFor(e.id, sessions);
  if (!list.length) return 1;
  let lvl = 1;
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    const w = num(s.sets[0]?.w) || 0;
    if (suggest(e, w, s.sets.map((x) => num(x.r) || 0)).up) lvl++;
  }
  return lvl;
}

export function balance(ids, custom) {
  const counts = Object.fromEntries(GROUPS.map((g) => [g, 0]));
  ids.forEach((id) => { const e = byId(id, custom); if (e) counts[e.group] += 1; });
  const missing = MAIN_GROUPS.filter((g) => !counts[g]);
  const heavy = GROUPS.filter((g) => counts[g] > 2);
  let hint = 'Ausgewogen: Beine, Brust und Rücken sind dabei.'; let ok = true;
  if (missing.length) { hint = 'Es fehlt noch: ' + missing.join(', ') + '. Füge eine Übung hinzu.'; ok = false; }
  else if (heavy.length) { hint = 'Viel ' + heavy.join(', ') + ' heute. Tausch eine Übung gegen eine andere Gruppe.'; ok = false; }
  else if (ids.length > 7) { hint = 'Mehr als 7 Übungen: Das wird lang. 5–6 reichen.'; ok = false; }
  return { counts, hint, ok };
}

export function tonnage(session) {
  return session.sets.reduce((a, s) => a + (num(s.w) || 0) * (num(s.r) || 0), 0);
}

// ---------- Smarter Coach (Schritt 4) ----------

export const isoDaysAgo = (n, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() - n); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const repsSum = (s) => s.sets.reduce((a, x) => a + (num(x.r) || 0), 0);

// Stillstand: die letzten 3 Einheiten ohne mehr Gewicht und ohne mehr Wiederholungen als die erste davon.
export function plateau(e, sessions) {
  const list = sessionsFor(e.id, sessions).slice(-3);
  if (list.length < 3) return false;
  const w0 = num(list[0].sets[0]?.w) || 0; const r0 = repsSum(list[0]);
  return list.slice(1).every((s) => (num(s.sets[0]?.w) || 0) <= w0 && repsSum(s) <= r0);
}

// Ersatzübung: gleiche Muskelgruppe, passt zum Ort des Tages, noch nicht im Plan. Gleiche Bewegung bevorzugt.
export function swapOptions(e, all, planIds, where) {
  const fits = (c) => !where || c.where === where || c.where === 'Studio & Zuhause';
  const same = altSamePose(e, all).map((c) => c.id);
  return all
    .filter((c) => c.id !== e.id && c.group === e.group && !planIds.includes(c.id) && fits(c))
    .sort((a, b) => (same.includes(b.id) ? 1 : 0) - (same.includes(a.id) ? 1 : 0))
    .slice(0, 3);
}

export function dayOfExercise(id, plan) {
  return TRAINING_DAYS.find((d) => (plan[d.id] || []).includes(id)) || null;
}

// Wochen-Check: Durchschnitt letzte 7 Tage gegen die 7 Tage davor.
export function weightTrend(weights, now = new Date()) {
  const avg = (a, b) => { const l = weights.filter((w) => w.date > isoDaysAgo(b, now) && w.date <= isoDaysAgo(a, now)); return l.length >= 2 ? l.reduce((s, w) => s + w.kg, 0) / l.length : null; };
  const recent = avg(0, 7); const before = avg(7, 14);
  if (recent == null || before == null) return null;
  return { rate: recent - before, recent, before };
}

export function calorieAdvice(weights, profile, now = new Date()) {
  const t = weightTrend(weights, now);
  if (!t) return null;
  if (profile.calAdjustedAt && profile.calAdjustedAt > isoDaysAgo(14, now)) return { ...t, change: 0 };
  let change = 0;
  if (t.rate > -0.25 && profile.kcal > 1900) change = -150;
  else if (t.rate < -Math.max(1.2, t.recent * 0.01)) change = 150;
  return { ...t, change };
}

// Rest-Tagesplan: wählt Gerichte für die restlichen Mahlzeiten, die möglichst genau in die Restkalorien passen und viel Eiweiß bringen.
export function restOfDay(leftKcal, leftP, hour, eatenWhens = [], prefs = {}) {
  const { hidden = [], counts = {}, recipes = RECIPES } = prefs;
  let slots = hour < 10 ? ['Frühstück', 'Mittag', 'Abend'] : hour < 14 ? ['Mittag', 'Abend'] : hour < 20 ? ['Abend'] : [];
  slots = slots.filter((s) => !eatenWhens.includes(s));
  const withSnack = [slots, slots.concat('Snack')];
  let best = null;
  for (const sl of withSnack) {
    if (!sl.length) continue;
    const pools = sl.map((s) => recipes.filter((r) => r.when === s && !hidden.includes(r.id)));
    if (pools.some((pl) => !pl.length)) continue;
    const walk = (i, pick) => {
      if (i === pools.length) {
        const k = pick.reduce((a, r) => a + r.kcal, 0); const p = pick.reduce((a, r) => a + r.p, 0);
        const over = Math.max(0, k - leftKcal);
        const liked = pick.reduce((a, r) => a + Math.min(counts[r.id] || 0, 5), 0);
        const score = Math.abs(leftKcal - k) + over * 2 - Math.min(p, Math.max(leftP, 0)) * 4 - liked * 15;
        if (!best || score < best.score) best = { score, items: pick, kcal: k, p };
        return;
      }
      for (const r of pools[i]) walk(i + 1, pick.concat(r));
    };
    walk(0, []);
  }
  return best;
}

// Tipps für die Coach-Karte auf „Heute“, wichtigste zuerst.
export function coachTips(st, now = new Date()) {
  const { profile, sessions, weights, meals, plan, custom } = st;
  const tips = [];
  const trainedWeek = new Set(sessions.filter((s) => s.date > isoDaysAgo(7, now)).map((s) => s.date)).size;
  if (trainedWeek >= 3) tips.push({ id: 'streak', kind: 'good', text: `${trainedWeek} Trainingstage in den letzten 7 Tagen. Genau so baust du Muskeln auf.` });
  // Stillstand
  const ids = [...new Set(Object.values(plan).flat())];
  for (const id of ids) {
    const e = byId(id, custom);
    if (e && (plateau(e, sessions) || staleExercise(e, sessions))) { tips.push({ id: 'plateau_' + id, kind: 'swap', exId: id, text: plateau(e, sessions) ? `Bei ${e.name} geht es seit 3 Einheiten nicht voran. Zeit für eine neue Übung für ${e.group}.` : `${e.name} machst du jetzt seit gut 6 Wochen. Ein Wechsel setzt einen neuen Reiz für ${e.group}.` }); break; }
  }
  // Kalorien-Check
  const adv = calorieAdvice(weights, profile, now);
  if (adv && adv.change) {
    tips.push({ id: 'kcal', kind: 'kcal', change: adv.change, text: adv.change < 0
      ? `Dein Gewicht ist diese Woche ${adv.rate > 0 ? 'gestiegen' : 'kaum gesunken'} (Wochenschnitt ${fmt(adv.recent)} kg). Ich schlage ${Math.abs(adv.change)} kcal weniger pro Tag vor: ${profile.kcal + adv.change} statt ${profile.kcal}.`
      : `Du nimmst gerade sehr schnell ab (${fmt(Math.abs(adv.rate))} kg pro Woche). Damit deine Muskeln bleiben, iss ${adv.change} kcal mehr: ${profile.kcal + adv.change} pro Tag.` });
  } else if (adv && adv.rate <= -0.25) tips.push({ id: 'trend', kind: 'good', text: `Wochenschnitt ${fmt(adv.recent)} kg, das sind ${fmt(Math.abs(adv.rate))} kg weniger als in der Woche davor. Perfektes Tempo.` });
  // Eiweiß gestern
  const pY = meals.filter((m) => m.date === isoDaysAgo(1, now)).reduce((a, m) => a + (num(m.p) || 0), 0);
  if (pY > 0 && pY < profile.protein * 0.8) tips.push({ id: 'protein', kind: 'food', text: `Gestern waren es nur ${Math.round(pY)} g Eiweiß. Ich stelle dir heute eiweißreichere Gerichte zusammen. Schau unter Essen.` });
  return tips;
}

// Lernt aus deinen Einträgen: wie oft du welches Gericht gegessen hast
export function mealPrefs(meals, hidden = []) {
  const counts = {};
  meals.forEach((m) => { if (m.recipeId) counts[m.recipeId] = (counts[m.recipeId] || 0) + 1; });
  return { counts, hidden };
}

// Rotation: nach 6 Wochen mit derselben Übung einen Wechsel anbieten
export function staleExercise(e, sessions) {
  const list = sessionsFor(e.id, sessions);
  return list.length >= 12 && list[list.length - 12].date >= isoDaysAgo(56) ? true : false;
}

// Gerichte, die zu deinen Vorlieben passen
export function recipePool(st) {
  return RECIPES.filter((r) => !(st.hiddenRecipes || []).includes(r.id) && allowed(r, st.dislikes || [], st.customDislikes || []));
}

export const SLOTS = ['Frühstück', 'Mittag', 'Abend', 'Snack'];

// Wochenplan: pro Tag 4 Mahlzeiten nah am Kalorienziel, viel Eiweiß, möglichst abwechslungsreich
export function buildWeek(pool, profile, counts = {}, startDate = new Date(), days = 7) {
  const bySlot = SLOTS.map((s) => pool.filter((r) => r.when === s));
  if (bySlot.some((l) => !l.length)) return null;
  const used = {}; const out = {}; let prev = [];
  for (let d = 0; d < days; d++) {
    const date = isoDaysAgo(-d, startDate);
    let best = null;
    for (const a of bySlot[0]) for (const b of bySlot[1]) for (const c of bySlot[2]) for (const e of bySlot[3]) {
      const pick = [a, b, c, e];
      const k = pick.reduce((x, r) => x + r.kcal, 0); const p = pick.reduce((x, r) => x + r.p, 0);
      let score = Math.abs(profile.kcal - k) + Math.max(0, profile.protein - p) * 6;
      pick.forEach((r) => { score += (used[r.id] || 0) * 70 + (prev.includes(r.id) ? 200 : 0) - Math.min(counts[r.id] || 0, 5) * 8; });
      score += Math.random() * 30;
      if (!best || score < best.score) best = { score, pick };
    }
    out[date] = Object.fromEntries(SLOTS.map((s, i) => [s, best.pick[i].id]));
    best.pick.forEach((r) => { used[r.id] = (used[r.id] || 0) + 1; });
    prev = best.pick.map((r) => r.id);
  }
  return out;
}

// Einkaufsliste aus dem Wochenplan (ab einem Datum), nach Kategorie gruppiert
export function shoppingList(weekPlan, fromDate) {
  const items = {};
  Object.entries(weekPlan).filter(([d]) => d >= fromDate).forEach(([, slots]) => {
    Object.values(slots).forEach((id) => {
      const r = RECIPES.find((x) => x.id === id); if (!r) return;
      r.ing.forEach(([n, a, u]) => { const k = n + '|' + u; items[k] = items[k] || { name: n, unit: u, amount: 0, cat: INGREDIENTS[n]?.[0] || 'Sonstiges' }; items[k].amount += a; });
    });
  });
  const groups = {};
  Object.entries(items).forEach(([k, it]) => { (groups[it.cat] = groups[it.cat] || []).push({ key: k, ...it }); });
  Object.values(groups).forEach((l) => l.sort((a, b) => a.name.localeCompare(b.name)));
  return groups;
}

export function amountText(a, u) {
  const r = u === 'g' || u === 'ml' ? Math.round(a / 10) * 10 : Math.round(a * 2) / 2;
  if (u === 'g' && r >= 1000) return fmt(r / 1000) + ' kg';
  if (u === 'ml' && r >= 1000) return fmt(r / 1000) + ' l';
  return (r === 0.5 ? '½' : fmt(r)) + ' ' + (u === 'Stück' ? 'Stk.' : u);
}
