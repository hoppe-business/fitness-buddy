import { useState } from 'react';
import { useStore, todayISO } from '../lib/store.js';
import { RECIPES, DISLIKE_OPTIONS, ingredientText } from '../data/meals.js';
import { Bar, Icon, useToast } from '../components/ui.jsx';
import { num, restOfDay, mealPrefs, recipePool, buildWeek, shoppingList, amountText, SLOTS } from '../lib/coach.js';
import FoodSearch from './FoodSearch.jsx';

const TABS = [['heute', 'Heute'], ['woche', 'Woche'], ['einkauf', 'Einkauf'], ['vorlieben', 'Vorlieben']];
const GRAD = 'linear-gradient(90deg,#00C853,#2BFF6A)';

export default function Food({ go, sub }) {
  const tab = TABS.some(([t]) => t === sub) ? sub : 'heute';
  const [toast, show] = useToast();
  return (
    <>
      <div><p className="small muted">Ernährung</p><h1>Essen</h1></div>
      <div className="seg" role="tablist">
        {TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => go('essen/' + k)}>{l}</button>)}
      </div>
      {tab === 'heute' && <TodayTab show={show} />}
      {tab === 'woche' && <WeekTab show={show} go={go} />}
      {tab === 'einkauf' && <ShopTab go={go} />}
      {tab === 'vorlieben' && <PrefsTab />}
      {toast}
    </>
  );
}

function RecipeCard({ r, children, compact }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card col" style={{ gap: 6 }}>
      <span className="tiny green" style={{ fontWeight: 600 }}>{r.when.toUpperCase()}</span>
      <h3>{r.name}</h3>
      <p className="small">{r.kcal} kcal · {r.p} g Eiweiß · {r.c} g KH · {r.f} g Fett</p>
      {!compact && <p className="small muted" style={{ lineHeight: 1.45 }}>{ingredientText(r)}</p>}
      {open && <p className="small" style={{ lineHeight: 1.45 }}>{compact && <><span className="muted">{ingredientText(r)}</span><br /></>}{r.how}</p>}
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        {children}
        <button className="btn small ghost" onClick={() => setOpen(!open)}>{open ? 'Weniger' : 'Zubereitung'}</button>
      </div>
    </div>
  );
}

function TodayTab({ show }) {
  const st = useStore();
  const { profile, meals, addMeal, deleteMeal, hiddenRecipes = [], toggleRecipe, favorites, toggleFavorite } = st;
  const [panel, setPanel] = useState(null);
  const [form, setForm] = useState({ name: '', kcal: '', p: '', c: '', f: '' });
  const [filter, setFilter] = useState('Passend');
  const today = todayISO();
  const eaten = meals.filter((m) => m.date === today);
  const sum = (k) => eaten.reduce((a, m) => a + (num(m[k]) || 0), 0);
  const left = profile.kcal - sum('kcal'); const leftP = profile.protein - sum('p');
  const pool = recipePool(st);
  const prefs = { ...mealPrefs(meals, hiddenRecipes), recipes: pool };
  const plan = restOfDay(left, leftP, new Date().getHours(), eaten.map((m) => m.when).filter(Boolean), prefs);
  let recs = pool;
  if (filter === 'Passend') recs = pool.filter((r) => r.kcal <= Math.max(left, 200)).sort((a, b) => (prefs.counts[b.id] || 0) - (prefs.counts[a.id] || 0) || b.p / b.kcal - a.p / a.kcal);
  else if (filter !== 'Alle') recs = pool.filter((r) => r.when === filter);
  const add = (m) => { addMeal({ when: m.when, recipeId: m.recipeId || (RECIPES.some((r) => r.id === m.id) ? m.id : undefined), name: m.name, kcal: num(m.kcal) || 0, p: num(m.p) || 0, c: num(m.c) || 0, f: num(m.f) || 0 }); show('Eingetragen'); };
  const isFav = (m) => favorites.some((f) => f.key === (m.recipeId || m.name.toLowerCase()));
  const recent = [];
  meals.slice().reverse().forEach((m) => { if (!recent.some((x) => x.name === m.name) && recent.length < 6) recent.push(m); });

  return (
    <>
      <div className="card col">
        <Bar label="Kalorien" value={sum('kcal')} max={profile.kcal} unit="kcal" color={GRAD} />
        <Bar label="Eiweiß" value={sum('p')} max={profile.protein} color={GRAD} />
        <Bar label="Kohlenhydrate" value={sum('c')} max={profile.carbs} color="#E4E4E7" />
        <Bar label="Fett" value={sum('f')} max={profile.fat} color="#71717A" />
        <p className="small" style={{ lineHeight: 1.45 }}>{left > 0 ? `Noch ${Math.round(left)} kcal und ${Math.max(0, Math.round(leftP))} g Eiweiß offen.` : 'Tagesziel erreicht. Ab jetzt nur noch Gemüse, Gurke oder Wasser.'}</p>
      </div>

      <div className="grid2" style={{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 }}>
        <button className="btn small" onClick={() => setPanel(panel === 'search' ? null : 'search')} style={{ gap: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.search />Suchen</button>
        <button className="btn small outline" onClick={() => setPanel(panel === 'scan' ? null : 'scan')} style={{ gap: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.barcode width="18" height="18" />Scannen</button>
        <button className="btn small ghost" onClick={() => setPanel(panel === 'manual' ? null : 'manual')}>Manuell</button>
      </div>
      {(panel === 'search' || panel === 'scan') && <FoodSearch key={panel} mode={panel} onClose={() => setPanel(null)} onAdd={(m) => { add(m); setPanel(null); }} />}
      {panel === 'manual' && (
        <form className="card col" onSubmit={(e) => { e.preventDefault(); if (!form.name.trim() || !(num(form.kcal) > 0)) { show('Name und Kalorien angeben'); return; } add(form); setForm({ name: '', kcal: '', p: '', c: '', f: '' }); setPanel(null); }}>
          <p className="label">Mahlzeit erfassen</p>
          <label className="field">NAME<input className="input" autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="z. B. Döner ohne Zwiebeln" /></label>
          <div className="grid2" style={{ gap: 10 }}>
            {[['kcal', 'KALORIEN'], ['p', 'EIWEISS G'], ['c', 'KOHLENHYDRATE G'], ['f', 'FETT G']].map(([k, l]) => (
              <label key={k} className="field">{l}<input className="input" inputMode="decimal" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></label>
            ))}
          </div>
          <button className="btn">Eintragen</button>
        </form>
      )}

      {(favorites.length > 0 || recent.length > 0) && (
        <>
          <p className="label">Schnell eintragen</p>
          <div className="chips">
            {favorites.map((f) => <button key={'f' + f.key} className="chip" onClick={() => add(f)} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon.star on style={{ color: '#2BFF6A' }} width="14" height="14" />{f.name}</button>)}
            {recent.filter((m) => !isFav(m)).map((m) => <button key={'r' + m.id} className="chip" onClick={() => add(m)} style={{ fontWeight: 400 }}>{m.name}</button>)}
          </div>
          <p className="tiny dim">Stern = Favorit. Antippen trägt die Mahlzeit sofort ein.</p>
        </>
      )}

      <p className="label">Heute gegessen</p>
      {eaten.length === 0 && <div className="empty">Noch nichts eingetragen.</div>}
      {eaten.map((m) => (
        <div key={m.id} className="card row between" style={{ gap: 6 }}>
          <div className="col" style={{ gap: 2, flex: 1 }}><span style={{ fontWeight: 600 }}>{m.name}</span><span className="tiny muted">{m.kcal} kcal · {m.p} g Eiweiß · {m.c} g KH · {m.f} g Fett</span></div>
          <button className="sq" style={{ border: 'none', color: isFav(m) ? '#2BFF6A' : '#71717A' }} aria-pressed={isFav(m)} aria-label={`${m.name} als Favorit`} onClick={() => toggleFavorite(m)}><Icon.star on={isFav(m)} /></button>
          <button className="sq" style={{ border: 'none', color: '#71717A' }} aria-label={`${m.name} löschen`} onClick={() => deleteMeal(m.id)}><Icon.trash /></button>
        </div>
      ))}

      {plan && left > 150 && (
        <div className="card accent col" style={{ gap: 8 }}>
          <p className="label" style={{ color: '#2BFF6A' }}>Coach: So passt der Rest des Tages</p>
          {plan.items.map((r) => (
            <div key={r.id} className="row between" style={{ gap: 10 }}>
              <div className="col" style={{ gap: 2 }}><span className="tiny muted">{r.when}</span><span style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</span><span className="tiny muted">{r.kcal} kcal · {r.p} g Eiweiß</span></div>
              <button className="btn small outline" onClick={() => add(r)}>Eintragen</button>
            </div>
          ))}
          <p className="small" style={{ lineHeight: 1.45 }}>Damit landest du bei etwa {Math.round(sum('kcal') + plan.kcal)} von {profile.kcal} kcal und {Math.round(sum('p') + plan.p)} von {profile.protein} g Eiweiß.</p>
        </div>
      )}

      <p className="label">Gerichtvorschläge</p>
      <div className="chips">{['Passend', 'Frühstück', 'Mittag', 'Abend', 'Snack', 'Alle'].map((f) => <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
      {filter === 'Passend' && <p className="tiny muted">Passt in deine restlichen Kalorien. Lieblingsgerichte und eiweißreiche zuerst.</p>}
      {recs.length === 0 && <div className="empty">Keine passenden Gerichte. Prüf deine Vorlieben.</div>}
      {recs.map((r) => (
        <RecipeCard key={r.id} r={r}>
          <button className="btn small" onClick={() => add(r)}>Eintragen</button>
          <button className="btn small ghost" onClick={() => { toggleRecipe(r.id); show('Wird nicht mehr vorgeschlagen'); }}>Mag ich nicht</button>
          {prefs.counts[r.id] > 1 && <span className="tiny green">{prefs.counts[r.id]}× gegessen</span>}
        </RecipeCard>
      ))}
      <p className="tiny dim">{RECIPES.length - pool.length > 0 ? `${RECIPES.length - pool.length} Gerichte wegen deiner Vorlieben ausgeblendet. ` : ''}Nährwerte sind Richtwerte.</p>
    </>
  );
}

const weekday = (d) => new Date(d + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' });

function WeekTab({ show, go }) {
  const st = useStore();
  const { profile, weekPlan, setWeekPlan, setPlanMeal, meals, hiddenRecipes = [] } = st;
  const [swap, setSwap] = useState(null);
  const today = todayISO();
  const pool = recipePool(st);
  const dates = Object.keys(weekPlan).filter((d) => d >= today).sort();
  const make = () => {
    const w = buildWeek(pool, profile, mealPrefs(meals, hiddenRecipes).counts);
    if (!w) { show('Zu wenige Gerichte für deine Vorlieben'); return; }
    setWeekPlan(w); show('Neuer Wochenplan erstellt');
  };
  if (!dates.length) return (
    <div className="card col">
      <p className="label">Wochenplan</p>
      <p className="small" style={{ lineHeight: 1.45 }}>Ich stelle dir 7 Tage mit Frühstück, Mittag, Abendessen und Snack zusammen. Jeder Tag trifft ungefähr {profile.kcal} kcal und {profile.protein} g Eiweiß, passend zu deinen Vorlieben. Dazu bekommst du eine fertige Einkaufsliste.</p>
      <button className="btn" onClick={make}>Wochenplan erstellen</button>
    </div>
  );
  return (
    <>
      <div className="row" style={{ gap: 8 }}>
        <button className="btn small outline" style={{ flex: 1 }} onClick={() => { if (window.confirm('Neuen Wochenplan erstellen? Der aktuelle wird ersetzt.')) make(); }}>Neu erstellen</button>
        <button className="btn small" style={{ flex: 1 }} onClick={() => go('essen/einkauf')}>Einkaufsliste</button>
      </div>
      {dates.map((d) => {
        const day = weekPlan[d];
        const rs = SLOTS.map((s) => RECIPES.find((r) => r.id === day[s])).filter(Boolean);
        const k = rs.reduce((a, r) => a + r.kcal, 0); const p = rs.reduce((a, r) => a + r.p, 0);
        return (
          <div key={d} className="card col" style={{ gap: 8 }}>
            <div className="row between"><span style={{ fontWeight: 700 }}>{d === today ? 'Heute' : weekday(d)}</span><span className="tiny muted">{k} kcal · {p} g Eiweiß</span></div>
            {SLOTS.map((s) => {
              const r = RECIPES.find((x) => x.id === day[s]);
              const open = swap && swap.d === d && swap.s === s;
              return (
                <div key={s} className="col" style={{ gap: 6 }}>
                  <button className="listbtn" style={{ minHeight: 48, justifyContent: 'space-between' }} onClick={() => setSwap(open ? null : { d, s })}>
                    <span className="col" style={{ gap: 2 }}><span className="tiny muted">{s}</span><span style={{ fontWeight: 600, fontSize: 14 }}>{r ? r.name : '–'}</span></span>
                    <span className="tiny green">{open ? 'Schließen' : 'Tauschen'}</span>
                  </button>
                  {open && pool.filter((x) => x.when === s && x.id !== day[s]).map((x) => (
                    <button key={x.id} className="listbtn" style={{ minHeight: 44, marginLeft: 16, width: 'calc(100% - 16px)' }} onClick={() => { setPlanMeal(d, s, x.id); setSwap(null); }}>
                      <span className="col" style={{ gap: 2 }}><span style={{ fontSize: 14 }}>{x.name}</span><span className="tiny muted">{x.kcal} kcal · {x.p} g Eiweiß</span></span>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        );
      })}
    </>
  );
}

function ShopTab({ go }) {
  const { weekPlan, shopChecked, toggleShop } = useStore();
  const groups = shoppingList(weekPlan, todayISO());
  const cats = Object.keys(groups);
  if (!cats.length) return <div className="card col"><p className="small">Erstell zuerst einen Wochenplan. Daraus entsteht die Einkaufsliste automatisch.</p><button className="btn" onClick={() => go('essen/woche')}>Zum Wochenplan</button></div>;
  const all = cats.flatMap((c) => groups[c]); const done = all.filter((i) => shopChecked[i.key]).length;
  return (
    <>
      <p className="small muted">Für die restlichen Tage deines Wochenplans · {done} von {all.length} erledigt</p>
      {cats.map((c) => (
        <div key={c} className="card col" style={{ gap: 4 }}>
          <p className="label">{c}</p>
          {groups[c].map((i) => (
            <button key={i.key} className="row" style={{ gap: 12, minHeight: 44, background: 'none', border: 'none', color: 'inherit', textAlign: 'left', padding: 0 }} aria-pressed={!!shopChecked[i.key]} onClick={() => toggleShop(i.key)}>
              <span className={'check' + (shopChecked[i.key] ? ' done' : '')}>{shopChecked[i.key] && <Icon.check style={{ color: '#0A0A0B' }} />}</span>
              <span style={{ flex: 1, textDecoration: shopChecked[i.key] ? 'line-through' : 'none', color: shopChecked[i.key] ? '#71717A' : undefined }}>{i.name}</span>
              <span className="small muted">{amountText(i.amount, i.unit)}</span>
            </button>
          ))}
        </div>
      ))}
      <p className="tiny dim">Gewürze, Salz und Öl hast du meistens schon. Mengen sind gerundet.</p>
    </>
  );
}

function PrefsTab() {
  const st = useStore();
  const { dislikes, toggleDislike, customDislikes, addCustomDislike, removeCustomDislike, hiddenRecipes = [], toggleRecipe } = st;
  const [txt, setTxt] = useState('');
  const pool = recipePool(st);
  return (
    <>
      <div className="card col">
        <p className="label">Das mag ich nicht</p>
        <p className="small muted" style={{ lineHeight: 1.45 }}>Tippe an, was du nicht isst. Gerichte mit diesen Zutaten schlage ich dir nicht mehr vor, auch nicht im Wochenplan.</p>
        <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
          {DISLIKE_OPTIONS.map((d) => <button key={d} className="chip" aria-pressed={dislikes.includes(d)} onClick={() => toggleDislike(d)}>{dislikes.includes(d) ? '✕ ' : ''}{d}</button>)}
        </div>
        <form className="row" style={{ gap: 8 }} onSubmit={(e) => { e.preventDefault(); const t = txt.trim(); if (t) { addCustomDislike(t); setTxt(''); } }}>
          <input className="input" placeholder="Eigenes Lebensmittel, z. B. Kokos" value={txt} onChange={(e) => setTxt(e.target.value)} style={{ flex: 1 }} />
          <button className="btn small">Hinzufügen</button>
        </form>
        {customDislikes.length > 0 && <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>{customDislikes.map((c) => <button key={c} className="chip" aria-pressed onClick={() => removeCustomDislike(c)} aria-label={`${c} entfernen`}>✕ {c}</button>)}</div>}
        <p className="small"><span className="green" style={{ fontWeight: 700 }}>{pool.length}</span> von {RECIPES.length} Gerichten passen zu dir.</p>
      </div>
      {hiddenRecipes.length > 0 && (
        <div className="card col" style={{ gap: 6 }}>
          <p className="label">Ausgeblendete Gerichte</p>
          {hiddenRecipes.map((id) => { const r = RECIPES.find((x) => x.id === id); return r && (
            <div key={id} className="row between"><span className="small">{r.name}</span><button className="btn small ghost" onClick={() => toggleRecipe(id)}>Wieder zeigen</button></div>
          ); })}
        </div>
      )}
    </>
  );
}
