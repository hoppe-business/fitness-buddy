import { useState } from 'react';
import { useStore } from '../lib/store.js';
import { QUESTS, RANKS, QUEST_TIPS, questExercise, imagesOf } from '../data/exercises.js';
import { ExerciseMedia, Icon } from '../components/ui.jsx';

export default function Quests() {
  const { quest, completeQuest, undoQuest } = useStore();
  const [open, setOpen] = useState(null);
  const done = QUESTS.reduce((a, p) => a + quest[p.id], 0);
  const rankIdx = Math.min(Math.floor(done / 5), 4);
  const xp = done * 50;
  const pct = rankIdx < 4 ? ((xp - rankIdx * 250) / 250) * 100 : 100;

  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="card accent col" style={{ background: 'linear-gradient(135deg,#1B3A25 0%,#111214 75%)' }}>
        <div className="row between">
          <div><p className="label green">Sidequest · Calisthenics</p><h2 style={{ marginTop: 2 }}>Rang {rankIdx + 1}: {RANKS[rankIdx]}</h2></div>
          <div className="num" style={{ width: 52, height: 52, borderRadius: 26, border: '2px solid #2BFF6A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, color: '#2BFF6A' }}>{rankIdx + 1}</div>
        </div>
        <div>
          <div className="row between tiny"><span>{xp} XP</span><span>{rankIdx < 4 ? `Nächster Rang: ${RANKS[rankIdx + 1]} bei ${(rankIdx + 1) * 250} XP` : 'Höchster Rang erreicht'}</span></div>
          <div className="progress" style={{ height: 8, marginTop: 6 }}><div style={{ width: pct + '%', background: 'linear-gradient(90deg,#00B84A,#3DFF78)' }} /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 4 }}>{RANKS.map((r, i) => <span key={r} style={{ fontSize: 10, textAlign: 'center', color: i <= rankIdx ? '#2BFF6A' : '#71717A' }}>{r}</span>)}</div>
      </div>

      <p className="label">Skill-Pfade</p>
      {QUESTS.map((p) => {
        const i = quest[p.id]; const isOpen = open === p.id; const finished = i >= p.steps.length;
        const cur = p.steps[Math.min(i, p.steps.length - 1)];
        const ex = questExercise(p, cur);
        return (
          <div key={p.id} className="card" style={{ padding: 0, overflow: 'hidden', borderColor: isOpen ? '#2BFF6A' : undefined }}>
            <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : p.id)} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 14px', border: 'none', background: 'none', color: 'inherit', textAlign: 'left' }}>
              <span className="row between" style={{ width: '100%' }}><span style={{ fontWeight: 600 }}>{p.name}</span><span className="tiny muted">{Math.min(i, p.steps.length)} / {p.steps.length}</span></span>
              <span className="row" style={{ width: '100%', gap: 0 }} aria-hidden="true">
                {p.steps.map((s, k) => (
                  <span key={k} style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                    <span style={{ width: 22, height: 22, borderRadius: 11, flexShrink: 0, background: k < i ? '#2BFF6A' : 'transparent', border: '2px solid ' + (k <= i ? '#2BFF6A' : '#3F3F46') }} />
                    <span style={{ flex: 1, height: 2, background: k === p.steps.length - 1 ? 'transparent' : k < i ? '#2BFF6A' : '#3F3F46' }} />
                  </span>
                ))}
              </span>
              <span className="small" style={{ color: '#D4D4D8' }}>Aktuell: {finished ? 'Pfad gemeistert' : cur[1]}</span>
            </button>
            {isOpen && (
              <div className="col" style={{ borderTop: '1px solid #26272B', padding: 14, gap: 10 }}>
                {p.steps.map((s, k) => (
                  <div key={s[0]} className="row between small"><span style={{ color: k < i ? '#2BFF6A' : k === i ? '#fff' : '#71717A' }}>{k + 1}. {s[1]}</span><span style={{ color: k < i ? '#2BFF6A' : k === i ? '#fff' : '#71717A' }}>{k < i ? 'geschafft' : k === i ? 'aktive Quest' : 'gesperrt'}</span></div>
                ))}
                {!finished && (
                  <div className="col" style={{ background: '#131416', border: '1px dashed #2BFF6A', borderRadius: 12, padding: 12, gap: 10 }}>
                    <span className="tiny green" style={{ fontWeight: 600 }}>QUEST</span>
                    <ExerciseMedia images={imagesOf(ex)} pose={p.pose} name={cur[1]} />
                    <span className="small" style={{ lineHeight: 1.45 }}>Schaffe <b>{cur[2]}</b> {cur[1]} mit sauberer Technik. {QUEST_TIPS[cur[0]]}</span>
                    <span className="tiny muted">Training bis dahin: {cur[3]}, 90 s Pause. {i + 1 < p.steps.length ? 'Schaltet frei: ' + p.steps[i + 1][1] + '.' : 'Damit meisterst du den Pfad.'}</span>
                    <button className="btn small" onClick={() => completeQuest(p.id, p.steps.length)}>Quest geschafft · +50 XP</button>
                  </div>
                )}
                {i > 0 && <button className="btn ghost small" onClick={() => undoQuest(p.id)}>Letzte Stufe zurücksetzen</button>}
              </div>
            )}
          </div>
        );
      })}

      <div className="card col">
        <p className="label">Quest-Training · {RANKS[rankIdx]}</p>
        <p className="small" style={{ lineHeight: 1.45 }}>2 Einheiten pro Woche, z. B. Dienstag und Samstag, je ca. 35 min. 5 min Aufwärmen, dann je Pfad deine aktive Quest-Übung, 90 s Pause. Für Ziehen und Dips brauchst du Stange und Barren: im Studio oder in einem Calisthenics-Park.</p>
        {QUESTS.filter((p) => quest[p.id] < p.steps.length).map((p) => {
          const s = p.steps[quest[p.id]];
          return <div key={p.id} className="row between small" style={{ padding: '6px 0', borderTop: '1px solid #26272B' }}><span>{s[1]}</span><span className="muted" style={{ whiteSpace: 'nowrap' }}>{s[3]}</span></div>;
        })}
        <p className="tiny muted" style={{ lineHeight: 1.45 }}>Regel: Schaffst du die Quest-Vorgabe sauber, ist die Stufe geschafft und die nächste startet leichter. Bei deinem Startgewicht beginnen Drücken und Ziehen bewusst mit leichten Varianten, das schont Schultern und Ellbogen.</p>
      </div>

      <div className="row" style={{ border: '1px dashed #3F3F46', borderRadius: 16, padding: 14, color: '#A1A1AA', alignItems: 'flex-start' }}>
        <Icon.lock style={{ flexShrink: 0 }} />
        <div className="col" style={{ gap: 2 }}><span className="small" style={{ fontWeight: 600, color: '#D4D4D8' }}>Weitere Sidequests</span><span className="tiny">Später erweiterbar, z. B. „5 km am Stück laufen“ oder „100 km Gravelbike im Monat“.</span></div>
      </div>
    </div>
  );
}
