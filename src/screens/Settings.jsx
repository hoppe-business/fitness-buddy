import { useRef, useState } from 'react';
import { useStore, todayISO } from '../lib/store.js';
import { Icon, useToast } from '../components/ui.jsx';
import { num } from '../lib/coach.js';

const FIELDS = [['goalKg', 'WUNSCHGEWICHT KG'], ['kcal', 'KALORIEN PRO TAG'], ['protein', 'EIWEISS G'], ['carbs', 'KOHLENHYDRATE G'], ['fat', 'FETT G'], ['heightCm', 'GRÖSSE CM']];

export default function Settings({ back }) {
  const { profile, setProfile, exportData, importData } = useStore();
  const [form, setForm] = useState(() => Object.fromEntries(FIELDS.map(([k]) => [k, String(profile[k]).replace('.', ',')])));
  const [toast, show] = useToast();
  const file = useRef(null);

  const save = (ev) => {
    ev.preventDefault();
    const patch = {};
    for (const [k] of FIELDS) { const v = num(form[k]); if (!(v > 0)) { show('Bitte alle Felder mit Zahlen füllen'); return; } patch[k] = v; }
    setProfile(patch); show('Gespeichert');
  };

  const download = () => {
    const blob = new Blob([JSON.stringify(exportData(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `fitness-buddy-backup-${todayISO()}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const upload = async (ev) => {
    const f = ev.target.files?.[0]; ev.target.value = '';
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data || typeof data !== 'object' || !data.profile) throw new Error('kein Backup');
      if (!window.confirm('Backup laden? Deine aktuellen Daten auf diesem Gerät werden ersetzt.')) return;
      const { exportedAt, version, ...rest } = data;
      importData(rest);
      setForm(Object.fromEntries(FIELDS.map(([k]) => [k, String(rest.profile[k] ?? '').replace('.', ',')])));
      show('Backup geladen');
    } catch { show('Diese Datei ist kein gültiges Backup'); }
  };

  return (
    <>
      <button className="back" onClick={back}><Icon.back />Zurück</button>
      <h1>Einstellungen</h1>

      <form className="card col" onSubmit={save}>
        <p className="label">Deine Ziele</p>
        <div className="grid2" style={{ gap: 10 }}>
          {FIELDS.map(([k, l]) => <label key={k} className="field">{l}<input className="input" inputMode="decimal" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></label>)}
        </div>
        <p className="tiny muted">Startwerte aus deinem Startplan: 2.350 kcal, 160 g Eiweiß, 260 g Kohlenhydrate, 75 g Fett.</p>
        <button className="btn">Speichern</button>
      </form>

      <div className="card col">
        <p className="label">Daten sichern</p>
        <p className="small muted" style={{ lineHeight: 1.45 }}>Deine Daten liegen nur auf diesem Gerät. Mit einem Backup kannst du sie sichern oder auf ein anderes Gerät übertragen. Lade ab und zu ein Backup herunter, zum Beispiel einmal pro Woche.</p>
        <button className="btn" onClick={download}>Backup herunterladen</button>
        <button className="btn ghost" onClick={() => file.current?.click()}>Backup laden</button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={upload} />
      </div>

      <p className="tiny muted" style={{ lineHeight: 1.5 }}>Lebensmitteldaten: Open Food Facts (ODbL). Übungsfotos und Muskeldaten: free-exercise-db (github.com/yuhonas/free-exercise-db). Muskelkarte: react-body-highlighter. Fitness Buddy · Version 0.3</p>
      {toast}
    </>
  );
}
