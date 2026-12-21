import { useState } from 'react';
import { useStore, todayISO } from '../lib/store.js';
import { GROUPS, TRAINING_DAYS, DEFAULT_PLAN } from '../data/exercises.js';
import { allExercises, byId, balance, recommendation, fmt, unitSuffix } from '../lib/coach.js';
import { Icon } from '../components/ui.jsx';
import Quests from './Quests.jsx';
import Wizard from './Wizard.jsx';

function todayDay() {
  const d = TRAINING_DAYS.find((x) => x.weekday === new Date().getDay());
  return d ? d.id : 'mo';
}

export default function Training({ go, sub }) {
  const mode = sub === 'quest' ? 'quest' : 'kraft';
  const [day, setDay] = useState(TRAINING_DAYS.some((d) => d.id === sub) ? sub : todayDay());
  const [view, setView] = useState('plan');
  const [fg, setFg] = useState('Alle');
  const [fw, setFw] = useState('Alle');
  const { plan, custom, sessions, setPlan, resetPlan } = useStore();
  const ids = plan[day] || [];
  const bal = balance(ids, custom);
  const changed = ids.join() !== DEFAULT_PLAN[day].join();
  const today = todayISO();
  const all = allExercises(custom);

  const header = (
    <>
      <div>
        <p className="small muted">{mode === 'quest' ? 'Calisthenics' : 'Dein Plan, selbst zusammengestellt'}</p>
        <h1>{mode === 'quest' ? 'Sidequests' : 'Mein Training'}</h1>
      </div>
      <div className="seg" role="tablist">
        <button role="tab" aria-selected={mode === 'kraft'} onClick={() => go('training/' + day)}>Krafttraining</button>
        <button role="tab" aria-selected={mode === 'quest'} onClick={() => go('training/quest')}>Sidequests</button>
      </div>
    </>
  );
  if (mode === 'quest') return <>{header}<Quests go={go} /></>;
  if (view === 'wizard') return <Wizard day={day} done={() => setView('plan')} />;

  const toggle = (id) => setPlan(day, ids.includes(id) ? ids.filter((x) => x !== id) : ids.concat(id));
  const shown = all.filter((c) => (fg === 'Alle' || c.group === fg) && (fw === 'Alle' || c.where === fw || c.where === 'Studio & Zuhause'));

  return (
    <>
      {header}
      <div className="row" style={{ gap: 8 }}>
        {TRAINING_DAYS.map((d) => (
          <button key={d.id} className="chip" style={{ flex: 1, minHeight: 44 }} aria-pressed={day === d.id} onClick={() => setDay(d.id)}>{d.label}</button>
        ))}
      </div>

      <div className="card col">
        <p className="label">Muskelbalance</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0,1fr))', gap: 6 }}>
          {GROUPS.map((g) => {
            const c = bal.counts[g];
            return (
              <div key={g} className="col" style={{ alignItems: 'center', gap: 6 }}>
                <div style={{ width: '100%', height: 44, background: '#2A2B30', borderRadius: 8, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }} aria-label={`${g}: ${c} Übungen`} role="img">
                  <div style={{ width: '100%', height: (Math.min(c, 3) / 3) * 100 + '%', background: c > 2 ? '#fff' : 'linear-gradient(180deg,#3DFF78,#00B84A)' }} />
                </div>
                <span style={{ fontSize: 10, color: c ? '#fff' : '#71717A' }}>{g === 'Schultern' ? 'Schult.' : g}</span>
              </div>
            );
          })}
        </div>
        <div className="row" style={{ gap: 8 }}><span style={{ width: 8, height: 8, borderRadius: 4, background: bal.ok ? '#2BFF6A' : '#fff', flexShrink: 0 }} /><span className="small">{bal.hint}</span></div>
      </div>

      {view === 'plan' && (
        <div className="col">
          {changed && (
            <div className="row between card flat" style={{ padding: '8px 8px 8px 14px' }}>
              <span className="small">Eigene Auswahl aktiv</span>
              <button className="btn outline small row" style={{ gap: 6 }} onClick={() => resetPlan(day)}><Icon.reset />Vorschlag wiederherstellen</button>
            </div>
          )}
          <p className="tiny muted">Tippe eine Übung an, um Gewicht und Wiederholungen einzutragen.</p>
          {ids.map((id) => {
            const e = byId(id, custom);
            if (!e) return null;
            const r = recommendation(e, sessions, today);
            const done = sessions.some((s) => s.exId === id && s.date === today);
            const load = r.w > 0 ? fmt(r.w) + ' kg' : e.unit === 'bw' ? 'Körpergewicht' : '';
            return (
              <button key={id} className="listbtn" onClick={() => go('training/uebung/' + id)}>
                <span className={'check' + (done ? ' done' : '')}>{done && <Icon.check style={{ color: '#0A0A0B' }} />}</span>
                <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontWeight: 600 }}>{e.name}</span>
                  <span className="tiny muted">{e.group} · 3 × {e.lo}–{e.hi}{unitSuffix(e)}{load ? ' · ' + load : ''}</span>
                </span>
                <span className="tiny" style={{ fontWeight: 600, color: r.first ? '#A1A1AA' : r.change > 0 ? '#2BFF6A' : '#71717A' }}>
                  {r.first ? 'Neu' : r.change > 0 ? '+' + fmt(r.change) + ' kg' : r.change < 0 ? fmt(r.change) + ' kg' : 'gleich'}
                </span>
              </button>
            );
          })}
          <button className="btn dashed" onClick={() => setView('picker')}>Übungen auswählen</button>
        </div>
      )}

      {view === 'picker' && (
        <div className="col" style={{ gap: 8 }}>
          <p className="small muted">Tippe Übungen an, um sie hinzuzufügen oder zu entfernen. Die Balance oben rechnet sofort mit.</p>
          <button className="btn outline" onClick={() => setView('wizard')}>+ Eigene Übung anlegen</button>
          <div className="chips">{['Alle'].concat(GROUPS).map((g) => <button key={g} className="chip" aria-pressed={fg === g} onClick={() => setFg(g)}>{g}</button>)}</div>
          <div className="row" style={{ gap: 6 }}>
            {['Alle', 'Studio', 'Zuhause'].map((g) => <button key={g} className="chip" aria-pressed={fw === g} onClick={() => setFw(g)} style={{ fontWeight: 400 }}>{g}</button>)}
            <span className="tiny muted" style={{ marginLeft: 'auto' }}>{shown.length} von {all.length}</span>
          </div>
          {shown.map((c) => {
            const on = ids.includes(c.id);
            return (
              <button key={c.id} className={'listbtn' + (on ? ' on' : '')} style={{ minHeight: 52 }} aria-pressed={on} onClick={() => toggle(c.id)}>
                <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</span>
                  <span className="tiny muted">{c.group} · {c.where}{c.custom ? ' · eigene' : ''}</span>
                </span>
                <span className="small" style={{ fontWeight: 600, color: on ? '#2BFF6A' : '#A1A1AA' }}>{on ? 'Drin ✓' : '+ Hinzu'}</span>
              </button>
            );
          })}
          <button className="btn" style={{ position: 'sticky', bottom: 0 }} onClick={() => setView('plan')}>Fertig</button>
        </div>
      )}
    </>
  );
}
