import { useState } from 'react';
import { useStore, todayISO } from '../lib/store.js';
import { Ring, Bar, Icon } from '../components/ui.jsx';
import { TRAINING_DAYS } from '../data/exercises.js';
import { fmt, num, coachTips } from '../lib/coach.js';
import { RECIPES } from '../data/meals.js';

export default function Today({ go }) {
  const st = useStore();
  const { profile, meals, weights, plan, sessions, addWeight, applyCalories, dismissTip, dismissed = {} } = st;
  const [w, setW] = useState('');
  const today = todayISO();
  const eaten = meals.filter((m) => m.date === today);
  const sum = (k) => eaten.reduce((a, m) => a + (num(m[k]) || 0), 0);
  const kcal = sum('kcal'); const p = sum('p');
  const day = TRAINING_DAYS.find((d) => d.weekday === new Date().getDay());
  const doneToday = sessions.filter((s) => s.date === today).length;
  const lastW = weights[weights.length - 1];
  const diff = lastW ? lastW.kg - profile.startKg : 0;
  const missingP = Math.max(0, profile.protein - p);
  const snack = RECIPES.filter((r) => r.when === 'Snack').sort((a, b) => b.p / b.kcal - a.p / a.kcal)[0];
  const dateLabel = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  const tips = coachTips(st).filter((t) => dismissed[t.id] !== today).slice(0, 3);
  const nextDay = TRAINING_DAYS.find((d) => d.weekday > new Date().getDay()) || TRAINING_DAYS[0];

  return (
    <>
      <div className="row between">
        <div><p className="small muted">{dateLabel}</p><h1>Hallo {profile.name}</h1></div>
        <button className="sq" style={{ border: 'none', color: '#A1A1AA' }} aria-label="Einstellungen und Daten" onClick={() => go('einstellungen')}><Icon.gear /></button>
      </div>

      <button className="card row" style={{ gap: 18, textAlign: 'left', color: 'inherit' }} onClick={() => go('essen')} aria-label="Zur Ernährung">
        <Ring value={kcal} max={profile.kcal} label={String(Math.max(0, profile.kcal - Math.round(kcal)))} sub={kcal > profile.kcal ? 'kcal drüber' : 'kcal übrig'} />
        <div className="col" style={{ flex: 1 }}>
          <Bar label="Eiweiß" value={p} max={profile.protein} color="linear-gradient(90deg,#00C853,#2BFF6A)" />
          <Bar label="Kohlenhydr." value={sum('c')} max={profile.carbs} color="#E4E4E7" />
          <Bar label="Fett" value={sum('f')} max={profile.fat} color="#71717A" />
        </div>
      </button>

      {day ? (
        <div className="hero">
          <p className="label" style={{ color: '#0A0A0B' }}>Heutiges Training</p>
          <h2>{day.label} · Ganzkörper</h2>
          <p className="small">{day.where} · {plan[day.id].length} Übungen{doneToday ? ` · ${doneToday} erledigt` : ''}</p>
          <button className="btn dark" style={{ alignSelf: 'flex-start', marginTop: 8 }} onClick={() => go('training/' + day.id)}>{doneToday ? 'Weiter trainieren' : 'Training starten'}</button>
        </div>
      ) : (
        <div className="card accent col">
          <p className="label green">Heute</p>
          <h2>Aktive Erholung</h2>
          <p className="small" style={{ lineHeight: 1.45 }}>Kein Krafttag. Ziel: 8.000 Schritte, gern ein zügiger Spaziergang oder eine lockere Runde mit dem Gravelbike. Nächstes Krafttraining: {nextDay.label}.</p>
          <button className="btn outline small" style={{ alignSelf: 'flex-start' }} onClick={() => go('training/quest')}>Sidequest ansehen</button>
        </div>
      )}

      <div className="grid2">
        <div className="card">
          <p className="tiny muted">Gewicht</p>
          <p className="num" style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>{lastW ? fmt(lastW.kg) + ' kg' : '–'}</p>
          <p className="tiny" style={{ color: diff <= 0 ? '#2BFF6A' : '#A1A1AA', marginTop: 2 }}>{lastW ? (diff <= 0 ? '−' : '+') + fmt(Math.abs(diff)) + ' kg seit Start' : 'Noch nicht gewogen'}</p>
        </div>
        <form className="card col" style={{ gap: 6 }} onSubmit={(e) => { e.preventDefault(); const v = num(w); if (v > 30 && v < 300) { addWeight(v); setW(''); } }}>
          <label className="tiny muted" htmlFor="wq">Heute wiegen</label>
          <div className="row" style={{ gap: 6 }}>
            <input id="wq" className="input" inputMode="decimal" placeholder={lastW ? fmt(lastW.kg) : 'kg'} value={w} onChange={(e) => setW(e.target.value)} />
            <button className="sq on" aria-label="Gewicht speichern" style={{ color: '#0A0A0B' }}><Icon.check /></button>
          </div>
        </form>
      </div>

      {tips.length > 0 && (
        <div className="card col" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 8 }}><Icon.trend style={{ color: '#2BFF6A' }} /><p className="label">Dein Coach</p></div>
          {tips.map((t) => (
            <div key={t.id} className="col" style={{ gap: 8, paddingTop: 10, borderTop: '1px solid #2A2B30' }}>
              <p className="small" style={{ lineHeight: 1.45 }}>{t.text}</p>
              <div className="row" style={{ gap: 8 }}>
                {t.kind === 'swap' && <button className="btn small outline" onClick={() => go('training/uebung/' + t.exId)}>Übung ansehen</button>}
                {t.kind === 'kcal' && <button className="btn small outline" onClick={() => applyCalories(t.change)}>Übernehmen</button>}
                {t.kind === 'food' && <button className="btn small outline" onClick={() => go('essen')}>Gerichte ansehen</button>}
                {t.kind !== 'good' && <button className="btn small ghost" onClick={() => dismissTip(t.id)}>Heute nicht</button>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card row" style={{ alignItems: 'flex-start' }}>
        <Icon.bulb style={{ color: '#2BFF6A', flexShrink: 0 }} />
        <p className="small" style={{ lineHeight: 1.45 }}>
          {missingP > 0
            ? `Dir fehlen noch ${Math.round(missingP)} g Eiweiß. Wie wäre ${snack.name}? Das bringt ${snack.p} g bei ${snack.kcal} kcal.`
            : 'Eiweißziel für heute erreicht. Stark!'}
        </p>
      </div>
    </>
  );
}
