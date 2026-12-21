import { useState } from 'react';
import { useStore, todayISO } from '../lib/store.js';
import { RECIPES } from '../data/meals.js';
import { Bar, Icon, useToast } from '../components/ui.jsx';
import { num, restOfDay, mealPrefs } from '../lib/coach.js';

export default function Food() {
  const { profile, meals, addMeal, deleteMeal, hiddenRecipes = [], toggleRecipe } = useStore();
  const prefs = mealPrefs(meals, hiddenRecipes);
  const [form, setForm] = useState(null);
  const [filter, setFilter] = useState('Passend');
  const [toast, show] = useToast();
  const today = todayISO();
  const eaten = meals.filter((m) => m.date === today);
  const sum = (k) => eaten.reduce((a, m) => a + (num(m[k]) || 0), 0);
  const left = profile.kcal - sum('kcal'); const leftP = profile.protein - sum('p');
  const visible = RECIPES.filter((r) => !hiddenRecipes.includes(r.id));
  let recs = visible;
  if (filter === 'Passend') recs = visible.filter((r) => r.kcal <= Math.max(left, 200)).sort((a, b) => (prefs.counts[b.id] || 0) - (prefs.counts[a.id] || 0) || b.p / b.kcal - a.p / a.kcal);
  else if (filter === 'Ausgeblendet') recs = RECIPES.filter((r) => hiddenRecipes.includes(r.id));
  else if (filter !== 'Alle') recs = visible.filter((r) => r.when === filter);
  const plan = restOfDay(left, leftP, new Date().getHours(), eaten.map((m) => m.when).filter(Boolean), prefs);
  const add = (m) => { addMeal({ when: m.when, recipeId: m.id, name: m.name, kcal: num(m.kcal) || 0, p: num(m.p) || 0, c: num(m.c) || 0, f: num(m.f) || 0 }); show('Eingetragen'); };

  return (
    <>
      <div><p className="small muted">Heute · {Math.round(sum('kcal'))} von {profile.kcal} kcal</p><h1>Ernährung</h1></div>
      <div className="card col">
        <Bar label="Kalorien" value={sum('kcal')} max={profile.kcal} unit="kcal" color="linear-gradient(90deg,#00C853,#2BFF6A)" />
        <Bar label="Eiweiß" value={sum('p')} max={profile.protein} color="linear-gradient(90deg,#00C853,#2BFF6A)" />
        <Bar label="Kohlenhydrate" value={sum('c')} max={profile.carbs} color="#E4E4E7" />
        <Bar label="Fett" value={sum('f')} max={profile.fat} color="#71717A" />
        <p className="small" style={{ lineHeight: 1.45 }}>{left > 0 ? `Noch ${Math.round(left)} kcal und ${Math.max(0, Math.round(leftP))} g Eiweiß offen.` : 'Tagesziel erreicht. Ab jetzt nur noch Gemüse, Gurke oder Wasser.'}</p>
      </div>

      <p className="label">Heute gegessen</p>
      {eaten.length === 0 && <div className="empty">Noch nichts eingetragen.</div>}
      {eaten.map((m) => (
        <div key={m.id} className="card row between">
          <div className="col" style={{ gap: 2 }}><span style={{ fontWeight: 600 }}>{m.name}</span><span className="tiny muted">{m.kcal} kcal · {m.p} g Eiweiß · {m.c} g KH · {m.f} g Fett</span></div>
          <button className="sq" style={{ border: 'none', color: '#71717A' }} aria-label={`${m.name} löschen`} onClick={() => deleteMeal(m.id)}><Icon.trash /></button>
        </div>
      ))}

      {form ? (
        <form className="card col" onSubmit={(e) => { e.preventDefault(); if (!form.name.trim() || !(num(form.kcal) > 0)) { show('Name und Kalorien angeben'); return; } add(form); setForm(null); }}>
          <p className="label">Mahlzeit erfassen</p>
          <label className="field">NAME<input className="input" autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="z. B. Döner ohne Zwiebeln" /></label>
          <div className="grid2" style={{ gap: 10 }}>
            {[['kcal', 'KALORIEN'], ['p', 'EIWEISS G'], ['c', 'KOHLENHYDRATE G'], ['f', 'FETT G']].map(([k, l]) => (
              <label key={k} className="field">{l}<input className="input" inputMode="decimal" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></label>
            ))}
          </div>
          <p className="tiny muted">Tipp: Die Werte stehen auf der Verpackung oder bei MyFitnessPal.</p>
          <div className="row"><button type="button" className="btn ghost" style={{ flex: 1 }} onClick={() => setForm(null)}>Abbrechen</button><button className="btn" style={{ flex: 2 }}>Eintragen</button></div>
        </form>
      ) : (
        <button className="btn dashed" onClick={() => setForm({ name: '', kcal: '', p: '', c: '', f: '' })}>+ Mahlzeit erfassen</button>
      )}

      {plan && left > 150 && (
        <div className="card accent col" style={{ gap: 8 }}>
          <p className="label" style={{ color: '#2BFF6A' }}>Coach: So passt der Rest des Tages</p>
          {plan.items.map((r) => (
            <div key={r.id} className="row between" style={{ gap: 10 }}>
              <div className="col" style={{ gap: 2 }}><span className="tiny muted">{r.when}</span><span style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</span><span className="tiny muted">{r.kcal} kcal · {r.p} g Eiweiß</span></div>
              <button className="btn small outline" onClick={() => add(r)}>Eintragen</button>
            </div>
          ))}
          <p className="small" style={{ lineHeight: 1.45 }}>Zusammen {plan.kcal} kcal und {plan.p} g Eiweiß. Damit landest du bei etwa {Math.round(sum('kcal') + plan.kcal)} von {profile.kcal} kcal und {Math.round(sum('p') + plan.p)} von {profile.protein} g Eiweiß.</p>
        </div>
      )}

      <p className="label">Gerichtvorschläge</p>
      <div className="chips">{['Passend', 'Frühstück', 'Mittag', 'Abend', 'Snack', 'Alle'].concat(hiddenRecipes.length ? ['Ausgeblendet'] : []).map((f) => <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
      {filter === 'Passend' && <p className="tiny muted">Passt in deine restlichen Kalorien. Deine Lieblingsgerichte und eiweißreiche zuerst.</p>}
      {recs.map((r) => (
        <div key={r.id} className="card col" style={{ gap: 6 }}>
          <span className="tiny green" style={{ fontWeight: 600 }}>{r.when.toUpperCase()}</span>
          <h3>{r.name}</h3>
          <p className="small muted" style={{ lineHeight: 1.45 }}>{r.note}</p>
          <p className="small">{r.kcal} kcal · {r.p} g Eiweiß · {r.c} g KH · {r.f} g Fett</p>
          <div className="row" style={{ gap: 8 }}>
            {!hiddenRecipes.includes(r.id) && <button className="btn small" onClick={() => add(r)}>Eintragen</button>}
            <button className="btn small ghost" onClick={() => toggleRecipe(r.id)}>{hiddenRecipes.includes(r.id) ? 'Wieder vorschlagen' : 'Mag ich nicht'}</button>
            {prefs.counts[r.id] > 1 && <span className="tiny green" style={{ marginLeft: 'auto' }}>{prefs.counts[r.id]}× gegessen</span>}
          </div>
        </div>
      ))}
      <p className="tiny dim">Alle Gerichte ohne Zwiebeln, Tomaten und Fisch. Nährwerte sind Richtwerte.</p>
      {toast}
    </>
  );
}
