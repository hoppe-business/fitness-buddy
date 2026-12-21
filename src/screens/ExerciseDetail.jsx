import { useMemo, useState } from 'react';
import Model from 'react-body-highlighter';
import { useStore, todayISO } from '../lib/store.js';
import { allExercises, byId, plateau, staleExercise, swapOptions, dayOfExercise, recommendation, suggest, level, sessionsFor, tonnage, fmt, num, unitSuffix, repLabel } from '../lib/coach.js';
import { muscles, imagesOf, guideOf, alternativesOf, MUSCLE_DE, MUSCLE_MAP } from '../data/exercises.js';
import { ExerciseMedia, Accordion, LineChart, Icon, useToast } from '../components/ui.jsx';

export default function ExerciseDetail({ id, back, go }) {
  const { custom, sessions } = useStore();
  const e = byId(id, custom);
  const [tab, setTab] = useState('training');
  if (!e) return <><button className="back" onClick={back}><Icon.back />Zurück</button><div className="empty">Diese Übung gibt es nicht mehr.</div></>;
  return (
    <>
      <button className="back" onClick={back}><Icon.back />Zurück</button>
      <ExerciseMedia images={imagesOf(e)} pose={e.pose} name={e.name} />
      <div>
        <p className="tiny muted">{e.group} · {e.where}</p>
        <h2 style={{ marginTop: 2 }}>{e.name}</h2>
      </div>
      <div className="seg" role="tablist">
        {[['training', 'Training'], ['info', 'Info'], ['stats', 'Statistiken']].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>
      {tab === 'training' && <LogTab key={e.id} e={e} go={go} />}
      {tab === 'info' && <InfoTab e={e} go={go} custom={custom} />}
      {tab === 'stats' && <StatsTab key={e.id} e={e} sessions={sessions} />}
    </>
  );
}

function LogTab({ e, go }) {
  const { sessions, saveSession, plan, custom, replaceInPlan } = useStore();
  const [swapOpen, setSwapOpen] = useState(false);
  const stale = !plateau(e, sessions) && staleExercise(e, sessions);
  const stuck = plateau(e, sessions) || stale;
  const pday = dayOfExercise(e.id, plan);
  const swaps = pday ? swapOptions(e, allExercises(custom), plan[pday.id], pday.where) : [];
  const today = todayISO();
  const rec = recommendation(e, sessions, today);
  const saved = sessions.find((s) => s.exId === e.id && s.date === today);
  const [rows, setRows] = useState(() => saved ? saved.sets.map((s) => ({ w: String(s.w), r: String(s.r), ok: true })) : [0, 1, 2].map(() => ({ w: String(rec.w), r: '', ok: false })));
  const [toast, show] = useToast();
  const upd = (i, p) => setRows(rows.map((x, j) => (j === i ? { ...x, ...p } : x)));
  const okRows = rows.filter((x) => x.ok && x.r !== '');
  const nxt = okRows.length ? suggest(e, num(okRows[0].w) || 0, okRows.map((x) => num(x.r) || 0)) : null;
  const lvl = level(e, sessions);
  const last = rec.last;
  const wLabel = e.unit === 'kg' || e.w > 0 ? 'KG' : 'ZUSATZ KG';

  const finish = () => {
    if (!okRows.length) { show('Hake mindestens einen Satz ab.'); return; }
    saveSession(e.id, okRows.map((x) => ({ w: num(x.w) || 0, r: num(x.r) || 0 })));
    show('Gespeichert. Stark!');
  };

  return (
    <div className="col" style={{ gap: 12 }}>
      <div className="grid2" style={{ gap: 10 }}>
        <div className="card flat"><p className="tiny muted">LETZTES MAL</p><p style={{ marginTop: 4, fontWeight: 600 }}>{last ? (num(last.sets[0].w) > 0 ? fmt(num(last.sets[0].w)) + ' kg · ' : '') + last.sets.map((s) => s.r).join(' / ') + unitSuffix(e) : 'Noch kein Eintrag'}</p></div>
        <div className="card accent"><p className="tiny green">HEUTE EMPFOHLEN</p><p style={{ marginTop: 4, fontWeight: 600 }}>{(rec.first ? 'Start: ' : '') + (rec.w > 0 ? fmt(rec.w) + ' kg · ' : '') + '3 × ' + e.lo + '–' + e.hi + unitSuffix(e)}</p></div>
      </div>
      <div className="setrow tiny muted" style={{ padding: '0 2px' }}><span>SATZ</span><span>{wLabel}</span><span>{repLabel(e).toUpperCase()}</span><span /></div>
      {rows.map((x, i) => (
        <div className="setrow" key={i}>
          <span className="num" style={{ fontSize: 16, fontWeight: 700, color: x.ok ? '#2BFF6A' : '#fff' }}>{i + 1}</span>
          <input className="input" inputMode="decimal" aria-label={`Gewicht Satz ${i + 1}`} value={x.w} onChange={(ev) => upd(i, { w: ev.target.value })} />
          <input className="input" inputMode="numeric" aria-label={`${repLabel(e)} Satz ${i + 1}`} placeholder={String(e.hi)} value={x.r} onChange={(ev) => upd(i, { r: ev.target.value })} />
          <button className={'sq' + (x.ok ? ' on' : '')} aria-pressed={x.ok} aria-label={`Satz ${i + 1} erledigt`} onClick={() => upd(i, { ok: !x.ok, r: x.r === '' && !x.ok ? String(e.hi) : x.r })} style={{ color: x.ok ? '#0A0A0B' : '#52525B' }}><Icon.check /></button>
        </div>
      ))}
      <div className="row">
        <button className="btn dashed small" style={{ flex: 1 }} onClick={() => setRows(rows.concat({ w: rows.length ? rows[rows.length - 1].w : String(rec.w), r: '', ok: false }))}>+ Satz</button>
        {rows.length > 1 && <button className="btn dashed small" style={{ flex: 1 }} onClick={() => setRows(rows.slice(0, -1))}>− Satz</button>}
      </div>
      <div className="card flat row" style={{ alignItems: 'flex-start' }}>
        <Icon.trend style={{ color: '#2BFF6A', flexShrink: 0 }} />
        <div className="col" style={{ gap: 2 }}>
          <span className="tiny muted">NÄCHSTES MAL · LEVEL {nxt && nxt.up ? `${lvl} → ${lvl + 1}` : lvl}</span>
          <span className="small" style={{ lineHeight: 1.4 }}>{nxt ? nxt.msg : 'Trag deine Sätze ein und hake sie ab, dann berechne ich dein Gewicht fürs nächste Mal.'}</span>
        </div>
      </div>
      <button className="btn" onClick={finish}>{saved ? 'Änderungen speichern' : 'Übung abschließen'}</button>
      {pday && (stuck || swapOpen) && (
        <div className={'card col' + (stuck ? ' accent' : '')} style={{ gap: 8 }}>
          <p className="label" style={{ color: stuck ? '#2BFF6A' : undefined }}>{stuck ? 'Coach: Zeit für Abwechslung' : 'Übung tauschen'}</p>
          {stuck && <p className="small" style={{ lineHeight: 1.45 }}>{stale ? 'Du machst diese Übung seit gut 6 Wochen.' : 'Seit 3 Einheiten kein Fortschritt.'} Ein neuer Reiz für {e.group} bringt dich weiter. Passend für {pday.label} ({pday.where}):</p>}
          {swaps.length === 0 && <p className="small muted">Keine passende Alternative gefunden.</p>}
          {swaps.map((c) => (
            <button key={c.id} className="listbtn" style={{ minHeight: 52, justifyContent: 'space-between' }} onClick={() => { replaceInPlan(e.id, c.id); go('training/uebung/' + c.id); }}>
              <span className="col" style={{ gap: 2 }}><span style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</span><span className="tiny muted">{c.where}</span></span>
              <span className="small green" style={{ fontWeight: 600 }}>Tauschen</span>
            </button>
          ))}
        </div>
      )}
      {pday && !stuck && !swapOpen && <button className="btn ghost small" onClick={() => setSwapOpen(true)}>Übung im Plan tauschen</button>}
      {toast}
    </div>
  );
}

function InfoTab({ e, go, custom }) {
  const g = guideOf(e);
  const m = muscles(e);
  const data = [
    { name: 'Primär', muscles: [...new Set(m.primary.flatMap((x) => MUSCLE_MAP[x] || []))], frequency: 2 },
    { name: 'Sekundär', muscles: [...new Set(m.secondary.flatMap((x) => MUSCLE_MAP[x] || []))].filter((x) => !m.primary.flatMap((y) => MUSCLE_MAP[y] || []).includes(x)), frequency: 1 }
  ];
  const list = m.primary.concat(m.secondary).map((x) => MUSCLE_DE[x] || x);
  const alts = alternativesOf(e, allExercises(custom));
  const body = { bodyColor: '#3F3F46', highlightedColors: ['#1E7A3E', '#2BFF6A'], style: { width: '100%' }, svgStyle: { width: '100%', height: 'auto' } };
  return (
    <div className="col" style={{ gap: 12 }}>
      <div className="card">
        <p className="label" style={{ marginBottom: 10 }}>Zielmuskulatur</p>
        <div className="row" style={{ alignItems: 'center', gap: 14 }}>
          <div style={{ width: 64 }}><Model data={data} type="anterior" {...body} /></div>
          <div style={{ width: 64 }}><Model data={data} type="posterior" {...body} /></div>
          <ol className="steps" style={{ flex: 1, paddingLeft: 18 }}>
            {list.map((x, i) => <li key={x} style={{ color: i < m.primary.length ? '#fff' : '#A1A1AA' }}>{x}</li>)}
          </ol>
        </div>
      </div>
      <div className="card">
        <p className="label" style={{ marginBottom: 10 }}>Wie</p>
        <ul className="bullets">{g.how.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <Accordion items={[
        alts.length ? { key: 'alt', title: 'Alternative Übungen', body: <div className="col" style={{ gap: 8 }}>{alts.map((a) => <button key={a.id} className="listbtn" style={{ minHeight: 48 }} onClick={() => go('training/uebung/' + a.id)}><span style={{ flex: 1 }}>{a.name}</span><span className="tiny muted">{a.where}</span></button>)}</div> } : null,
        { key: 'eq', title: 'Equipment', body: <p className="small">{g.equipment}</p> },
        g.setup ? { key: 'set', title: 'Setup', body: <p className="small" style={{ lineHeight: 1.45 }}>{g.setup}</p> } : null,
        { key: 'exec', title: 'Genaue Ausführung', body: <ol className="steps">{g.steps.map((s) => <li key={s}>{s}</li>)}</ol> },
        { key: 'tip', title: 'Tipp', body: <p className="small" style={{ lineHeight: 1.45 }}>{g.tip}</p> }
      ]} defaultOpen={g.setup ? ['set'] : []} />
      {e.fedb && <p className="tiny dim">Fotos und Muskeldaten: free-exercise-db.</p>}
    </div>
  );
}

const RANGES = [['28', '4 Wochen'], ['91', '3 Monate'], ['all', 'Alles']];
const METRICS = [['w', 'Gewicht'], ['sets', 'Sätze'], ['ton', 'Tonnage'], ['reps', 'Wdh.']];

function StatsTab({ e, sessions }) {
  const { deleteSession } = useStore();
  const [range, setRange] = useState('28');
  const [metric, setMetric] = useState(e.unit === 'kg' || e.w > 0 ? 'w' : 'reps');
  const list = useMemo(() => {
    const all = sessionsFor(e.id, sessions);
    if (range === 'all') return all;
    const from = new Date(Date.now() - Number(range) * 86400000).toISOString().slice(0, 10);
    return all.filter((s) => s.date >= from);
  }, [e.id, sessions, range]);
  const val = (s) => metric === 'w' ? Math.max(...s.sets.map((x) => num(x.w) || 0)) : metric === 'sets' ? s.sets.length : metric === 'ton' ? tonnage(s) : s.sets.reduce((a, x) => a + (num(x.r) || 0), 0);
  const unit = metric === 'w' || metric === 'ton' ? 'kg' : '';
  const points = list.map((s) => ({ date: s.date, v: val(s) }));
  const best = list.length ? Math.max(...list.map((s) => Math.max(...s.sets.map((x) => num(x.w) || 0)))) : 0;
  return (
    <div className="col" style={{ gap: 12 }}>
      <div className="chips">{RANGES.map(([k, l]) => <button key={k} className="chip" aria-pressed={range === k} onClick={() => setRange(k)}>{l}</button>)}</div>
      <div className="chips">{METRICS.map(([k, l]) => <button key={k} className="chip" style={{ fontWeight: 400 }} aria-pressed={metric === k} onClick={() => setMetric(k)}>{l}</button>)}</div>
      <div className="card">
        <div className="row between" style={{ marginBottom: 8 }}><span className="small">{METRICS.find(([k]) => k === metric)[1]} je Einheit</span>{best > 0 && <span className="tiny muted">Bestwert {fmt(best)} kg</span>}</div>
        <LineChart points={points} unit={unit} emptyText="Noch keine Einträge in diesem Zeitraum. Trag im Reiter „Training“ deine Sätze ein." />
      </div>
      {list.length > 0 && (
        <div className="card" style={{ padding: '6px 14px' }}>
          <table className="table">
            <thead><tr><th>Datum</th><th>Sätze</th><th aria-label="Löschen" /></tr></thead>
            <tbody>
              {list.slice().reverse().map((s) => (
                <tr key={s.id}>
                  <td>{new Date(s.date).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' })}</td>
                  <td>{s.sets.map((x) => (num(x.w) > 0 ? fmt(num(x.w)) + ' × ' : '') + x.r + unitSuffix(e)).join(' · ')}</td>
                  <td style={{ width: 40 }}><button className="sq" style={{ border: 'none', width: 36, height: 36, color: '#71717A' }} aria-label="Eintrag löschen" onClick={() => { if (window.confirm('Diesen Eintrag löschen?')) deleteSession(s.id); }}><Icon.trash /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
