import { CATALOG, GROUPS, MAIN_GROUPS } from '../data/exercises.js';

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
