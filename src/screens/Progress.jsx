import { useState } from 'react';
import { useStore, todayISO } from '../lib/store.js';
import { LineChart, Icon, useToast } from '../components/ui.jsx';
import { byId, fmt, num, level, sessionsFor } from '../lib/coach.js';

const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };

export default function Progress({ go }) {
  const { profile, weights, sessions, meals, custom, addWeight, deleteWeight } = useStore();
  const [kg, setKg] = useState('');
  const [toast, show] = useToast();
  const current = weights.length ? weights[weights.length - 1].kg : profile.startKg;
  const lost = profile.startKg - current;
  const toGo = current - profile.goalKg;
  const pct = Math.max(0, Math.min(100, (lost / (profile.startKg - profile.goalKg)) * 100));

  const days = [...new Set(sessions.map((s) => s.date))];
  const last28 = days.filter((d) => d >= daysAgo(27)).length;
  const proteinDays = Object.entries(meals.reduce((a, m) => { a[m.date] = (a[m.date] || 0) + (num(m.p) || 0); return a; }, {}))
    .filter(([d, p]) => d >= daysAgo(6) && p >= profile.protein).length;

  const exIds = [...new Set(sessions.map((s) => s.exId))];
  const strength = exIds.map((id) => {
    const e = byId(id, custom); if (!e) return null;
    const list = sessionsFor(id, sessions);
    const first = num(list[0].sets[0]?.w) || 0; const last = num(list[list.length - 1].sets[0]?.w) || 0;
    return { e, first, last, n: list.length, lvl: level(e, sessions), date: list[list.length - 1].date };
  }).filter(Boolean).sort((a, b) => b.date.localeCompare(a.date));

  const save = (ev) => {
    ev.preventDefault();
    const v = num(kg);
    if (!(v > 30 && v < 300)) { show('Bitte ein gültiges Gewicht eingeben'); return; }
    addWeight(v); setKg(''); show('Gewicht gespeichert');
  };

  return (
    <>
      <div><p className="small muted">Dein Weg zu {profile.goalKg} kg</p><h1>Fortschritt</h1></div>

      <div className="card col">
        <div className="row between">
          <div className="col" style={{ gap: 2 }}><span className="tiny muted">AKTUELL</span><span style={{ fontFamily: 'Space Grotesk', fontSize: 34, fontWeight: 700 }}>{fmt(current)} kg</span></div>
          <div className="col" style={{ gap: 2, textAlign: 'right' }}><span className="tiny muted">SCHON GESCHAFFT</span><span style={{ fontFamily: 'Space Grotesk', fontSize: 22, fontWeight: 700, color: '#2BFF6A' }}>{lost > 0 ? '−' + fmt(lost) : fmt(0)} kg</span></div>
        </div>
        <div className="progress" aria-label={`${Math.round(pct)} Prozent des Ziels`}><div style={{ width: pct + "%", background: "linear-gradient(90deg,#00C853,#2BFF6A)" }} /></div>
        <p className="small muted">{toGo > 0 ? `Noch ${fmt(toGo)} kg bis zum Ziel. Gut sind 0,5 bis 1 kg pro Woche.` : 'Ziel erreicht! Stark.'}</p>
        <LineChart points={weights.map((w) => ({ date: w.date, v: w.kg }))} unit="kg" emptyText="Trag dein Gewicht ein, dann siehst du hier deine Kurve." />
      </div>

      <form className="card row" onSubmit={save} style={{ gap: 10 }}>
        <label className="field" style={{ flex: 1 }}>GEWICHT HEUTE (KG)<input className="input" inputMode="decimal" value={kg} onChange={(e) => setKg(e.target.value)} placeholder={fmt(current)} /></label>
        <button className="btn" style={{ alignSelf: 'flex-end' }}>Speichern</button>
      </form>
      <p className="tiny muted">Tipp: Wieg dich morgens nach dem Aufstehen, immer unter gleichen Bedingungen.</p>

      <div className="grid2">
        <div className="card col" style={{ gap: 4 }}><span className="tiny muted">TRAININGSTAGE (4 WOCHEN)</span><span style={{ fontFamily: 'Space Grotesk', fontSize: 28, fontWeight: 700 }}>{last28}</span><span className="tiny muted">Ziel: 12 bis 16</span></div>
        <div className="card col" style={{ gap: 4 }}><span className="tiny muted">EIWEISSZIEL (7 TAGE)</span><span style={{ fontFamily: 'Space Grotesk', fontSize: 28, fontWeight: 700 }}>{proteinDays}/7</span><span className="tiny muted">Tage mit {profile.protein} g</span></div>
      </div>

      <p className="label">Kraftentwicklung</p>
      {strength.length === 0 && <div className="empty">Sobald du Sätze einträgst, siehst du hier, wie du stärker wirst.</div>}
      {strength.map(({ e, first, last, n, lvl }) => (
        <button key={e.id} className="listbtn" style={{ justifyContent: "space-between" }} onClick={() => go('training/uebung/' + encodeURIComponent(e.id))}>
          <div className="col" style={{ gap: 2, textAlign: 'left' }}><span style={{ fontWeight: 600 }}>{e.name}</span><span className="tiny muted">{n}× trainiert · Level {lvl}</span></div>
          <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, color: last > first ? '#2BFF6A' : '#E4E4E7' }}>{e.step ? `${fmt(first)} → ${fmt(last)} kg` : `Level ${lvl}`}</span>
        </button>
      ))}

      {weights.length > 0 && <>
        <p className="label">Gewichtseinträge</p>
        <div className="card" style={{ padding: 0 }}>
          <table className="table"><tbody>
            {weights.slice().reverse().slice(0, 30).map((w) => (
              <tr key={w.date}>
                <td>{new Date(w.date).toLocaleDateString('de-DE')}{w.date === todayISO() ? ' (heute)' : ''}</td>
                <td style={{ fontWeight: 600 }}>{fmt(w.kg)} kg</td>
                <td style={{ width: 40 }}><button className="sq" style={{ border: 'none', width: 36, height: 36, color: '#71717A' }} aria-label="Eintrag löschen" onClick={() => deleteWeight(w.date)}><Icon.trash /></button></td>
              </tr>
            ))}
          </tbody></table>
        </div>
      </>}
      {toast}
    </>
  );
}
