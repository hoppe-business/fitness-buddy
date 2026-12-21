import { useState } from 'react';
import { useStore } from '../lib/store.js';
import { GROUPS } from '../data/exercises.js';
import { allExercises, num } from '../lib/coach.js';

const TITLES = ['Wie heißt die Übung?', 'Welche Muskelgruppe trainiert sie?', 'Wo machst du sie?', 'Art und Startwerte', 'Alles richtig?'];
const HELPS = [
  'Ein kurzer, eindeutiger Name, damit du sie in der Liste wiederfindest.',
  'Die Hauptmuskelgruppe. Danach richtet sich die Muskelbalance.',
  'Damit der Filter Studio/Zuhause sie richtig zeigt.',
  'Wähle ein Gewicht, mit dem du die untere Wiederholungszahl sauber schaffst. Die Steigerung nutzt die App, wenn du alle Sätze geschafft hast.',
  'Prüfe deine Angaben. Die Übung wird dem gewählten Trainingstag hinzugefügt.'
];
const POSE = { Beine: 'squat', Brust: 'bench', Rücken: 'row', Schultern: 'overhead', Arme: 'curl', Rumpf: 'plank' };

export default function Wizard({ day, done }) {
  const { custom, addCustom } = useStore();
  const [z, setZ] = useState({ n: 1, name: '', group: '', where: '', kind: '', w: '', lo: '8', hi: '12', step: '2.5', touched: 0 });
  const set = (p) => setZ({ ...z, ...p });
  const isTime = z.kind === 's';
  let err = '';
  if (z.n === 1 && z.name.trim().length < 3) err = 'Bitte mindestens 3 Zeichen eingeben.';
  else if (z.n === 1 && allExercises(custom).some((c) => c.name.toLowerCase() === z.name.trim().toLowerCase())) err = 'Diese Übung gibt es schon in der Liste.';
  else if (z.n === 2 && !z.group) err = 'Bitte eine Muskelgruppe wählen.';
  else if (z.n === 3 && !z.where) err = 'Bitte einen Ort wählen.';
  else if (z.n === 4 && !z.kind) err = 'Bitte die Art wählen.';
  else if (z.n === 4 && z.kind === 'kg' && !(num(z.w) > 0)) err = 'Bitte ein Startgewicht eintragen.';
  else if (z.n === 4 && !(num(z.lo) > 0 && num(z.hi) >= num(z.lo))) err = 'Der Maximalwert muss mindestens so groß sein wie der Minimalwert.';

  const opt = (key, val, label, sub) => (
    <button key={val} className={'listbtn' + (z[key] === val ? ' on' : '')} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2, minHeight: 52 }} aria-pressed={z[key] === val} onClick={() => set({ [key]: val })}>
      <span style={{ fontWeight: 600 }}>{label}</span><span className="tiny muted">{sub}</span>
    </button>
  );
  const create = () => {
    const ex = { id: 'c' + Date.now(), name: z.name.trim(), group: z.group, where: z.where, w: z.kind === 'kg' ? num(z.w) : 0, lo: num(z.lo), hi: num(z.hi),
      step: z.kind === 'kg' ? num(z.step) || 2.5 : 0, unit: z.kind, pose: POSE[z.group], fedb: null, custom: true };
    addCustom(ex, day);
    done();
  };
  const next = () => (err ? set({ touched: z.n }) : z.n === 5 ? create() : set({ n: z.n + 1 }));
  const kindName = { kg: 'Mit Gewicht', bw: 'Körpergewicht', s: 'Auf Zeit' };

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row between"><span className="label">Eigene Übung · Schritt {z.n} von 5</span><button className="btn ghost small" style={{ border: 'none' }} onClick={done}>Abbrechen</button></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 4 }}>{[1, 2, 3, 4, 5].map((i) => <div key={i} style={{ height: 4, borderRadius: 2, background: i <= z.n ? '#2BFF6A' : '#2A2B30' }} />)}</div>
      <h2>{TITLES[z.n - 1]}</h2>
      <p className="small muted" style={{ lineHeight: 1.45 }}>{HELPS[z.n - 1]}</p>

      {z.n === 1 && <label className="field">NAME DER ÜBUNG<input className="input" autoFocus value={z.name} onChange={(e) => set({ name: e.target.value })} placeholder="z. B. Kabel-Rudern einarmig" /></label>}
      {z.n === 2 && <div className="col" style={{ gap: 8 }}>{GROUPS.map((g) => opt('group', g, g, g === 'Rumpf' ? 'Bauch, unterer Rücken' : g === 'Beine' ? 'inkl. Po und Waden' : 'Hauptmuskel'))}</div>}
      {z.n === 3 && <div className="col" style={{ gap: 8 }}>{opt('where', 'Studio', 'Studio', 'Mit Maschinen oder Kabelzug')}{opt('where', 'Zuhause', 'Zuhause', 'Mit Lang-/Kurzhantel oder ohne Geräte')}{opt('where', 'Studio & Zuhause', 'Beides', 'Geht im Studio und zuhause')}</div>}
      {z.n === 4 && (
        <>
          <div className="col" style={{ gap: 8 }}>{opt('kind', 'kg', 'Mit Gewicht', 'Hanteln, Maschine, Kabel')}{opt('kind', 'bw', 'Körpergewicht', 'z. B. Liegestütze, Dips')}{opt('kind', 's', 'Auf Zeit', 'z. B. Halteübungen')}</div>
          {z.kind && (
            <div className="grid2" style={{ gap: 10 }}>
              {z.kind === 'kg' && <label className="field">STARTGEWICHT KG<input className="input" inputMode="decimal" value={z.w} onChange={(e) => set({ w: e.target.value })} /></label>}
              {z.kind === 'kg' && <label className="field">STEIGERUNG KG<input className="input" inputMode="decimal" value={z.step} onChange={(e) => set({ step: e.target.value })} /></label>}
              <label className="field">{isTime ? 'MIN. SEKUNDEN' : 'MIN. WDH.'}<input className="input" inputMode="numeric" value={z.lo} onChange={(e) => set({ lo: e.target.value })} /></label>
              <label className="field">{isTime ? 'MAX. SEKUNDEN' : 'MAX. WDH.'}<input className="input" inputMode="numeric" value={z.hi} onChange={(e) => set({ hi: e.target.value })} /></label>
            </div>
          )}
        </>
      )}
      {z.n === 5 && (
        <div className="card" style={{ padding: '4px 14px' }}>
          {[['Name', z.name.trim()], ['Muskelgruppe', z.group], ['Ort', z.where], ['Art', kindName[z.kind]],
            ['Start', (z.kind === 'kg' ? String(z.w).replace('.', ',') + ' kg · ' : '') + '3 × ' + z.lo + '–' + z.hi + (isTime ? ' s' : ' Wdh.')],
            ['Steigerung', z.kind === 'kg' ? '+' + String(z.step).replace('.', ',') + ' kg, wenn alle Sätze geschafft' : isTime ? '+5 s pro Einheit' : '+1 Wdh. pro Einheit']].map(([k, v]) => (
            <div key={k} className="row between small" style={{ padding: '10px 0', borderBottom: '1px solid #26272B' }}><span className="muted">{k}</span><span style={{ textAlign: 'right' }}>{v}</span></div>
          ))}
        </div>
      )}
      {err && (z.touched === z.n || (z.n === 1 && z.name.length > 0)) && <p className="small">{err}</p>}
      <div className="row">
        <button className="btn ghost" style={{ flex: 1 }} onClick={() => (z.n === 1 ? done() : set({ n: z.n - 1 }))}>{z.n === 1 ? 'Abbrechen' : 'Zurück'}</button>
        <button className="btn" style={{ flex: 2, background: err ? '#2A2B30' : undefined, color: err ? '#71717A' : undefined }} onClick={next}>{z.n === 5 ? 'Übung anlegen' : 'Weiter'}</button>
      </div>
    </div>
  );
}
