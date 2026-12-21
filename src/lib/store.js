import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_PLAN } from '../data/exercises.js';
import { DEFAULT_DISLIKES } from '../data/meals.js';

export const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

const initial = {
  profile: { name: 'Dustin', heightCm: 186, birth: '1992-11-13', male: true, startKg: 119, goalKg: 93, kcal: 2350, protein: 160, carbs: 260, fat: 75, trainTime: '18:00', weighTime: '07:00', calAdjustedAt: null },
  plan: { mo: DEFAULT_PLAN.mo.slice(), mi: DEFAULT_PLAN.mi.slice(), fr: DEFAULT_PLAN.fr.slice() },
  custom: [],
  // Jeder Eintrag: { id, date, exId, sets: [{ w, r }] }
  sessions: [],
  // { date, kg }
  weights: [],
  // { id, date, name, kcal, p, c, f }
  meals: [],
  quest: { push: 0, pull: 0, dip: 0, legs: 0, core: 0 },
  questLog: [],
  dismissed: {},
  hiddenRecipes: [],
  dislikes: DEFAULT_DISLIKES.slice(),
  customDislikes: [],
  // Favoriten: { key, name, kcal, p, c, f, when?, recipeId? }
  favorites: [],
  // { [Datum]: { Frühstück: rezeptId, Mittag, Abend, Snack } }
  weekPlan: {},
  shopChecked: {}
};

export const useStore = create(
  persist(
    (set, get) => ({
      ...initial,
      setPlan: (day, ids) => set((s) => ({ plan: { ...s.plan, [day]: ids } })),
      resetPlan: (day) => set((s) => ({ plan: { ...s.plan, [day]: DEFAULT_PLAN[day].slice() } })),
      addCustom: (ex, day) => set((s) => ({ custom: s.custom.concat(ex), plan: day ? { ...s.plan, [day]: s.plan[day].concat(ex.id) } : s.plan })),
      removeCustom: (id) => set((s) => ({ custom: s.custom.filter((c) => c.id !== id), plan: Object.fromEntries(Object.entries(s.plan).map(([k, v]) => [k, v.filter((x) => x !== id)])) })),
      saveSession: (exId, sets, date = todayISO()) => set((s) => {
        const rest = s.sessions.filter((x) => !(x.exId === exId && x.date === date));
        return { sessions: rest.concat({ id: exId + '_' + date, date, exId, sets }) };
      }),
      deleteSession: (id) => set((s) => ({ sessions: s.sessions.filter((x) => x.id !== id) })),
      addWeight: (kg, date = todayISO()) => set((s) => ({ weights: s.weights.filter((w) => w.date !== date).concat({ date, kg }).sort((a, b) => a.date.localeCompare(b.date)) })),
      deleteWeight: (date) => set((s) => ({ weights: s.weights.filter((w) => w.date !== date) })),
      addMeal: (m, date = todayISO()) => set((s) => ({ meals: s.meals.concat({ ...m, id: 'm' + Date.now(), date }) })),
      deleteMeal: (id) => set((s) => ({ meals: s.meals.filter((m) => m.id !== id) })),
      completeQuest: (path, max) => set((s) => ({ quest: { ...s.quest, [path]: Math.min(s.quest[path] + 1, max) }, questLog: s.questLog.concat({ path, date: todayISO() }) })),
      undoQuest: (path) => set((s) => ({ quest: { ...s.quest, [path]: Math.max(s.quest[path] - 1, 0) } })),
      replaceInPlan: (oldId, newId) => set((s) => ({ plan: Object.fromEntries(Object.entries(s.plan).map(([k, v]) => [k, v.map((x) => (x === oldId ? newId : x))])) })),
      applyCalories: (change) => set((s) => ({ profile: { ...s.profile, kcal: s.profile.kcal + change, carbs: Math.max(80, s.profile.carbs + Math.round(change / 4)), calAdjustedAt: todayISO() } })),
      toggleRecipe: (id) => set((s) => ({ hiddenRecipes: (s.hiddenRecipes || []).includes(id) ? s.hiddenRecipes.filter((x) => x !== id) : (s.hiddenRecipes || []).concat(id) })),
      toggleDislike: (t) => set((s) => ({ dislikes: s.dislikes.includes(t) ? s.dislikes.filter((x) => x !== t) : s.dislikes.concat(t) })),
      addCustomDislike: (t) => set((s) => ({ customDislikes: s.customDislikes.includes(t) ? s.customDislikes : s.customDislikes.concat(t) })),
      removeCustomDislike: (t) => set((s) => ({ customDislikes: s.customDislikes.filter((x) => x !== t) })),
      toggleFavorite: (m) => set((s) => {
        const key = m.recipeId || m.name.toLowerCase();
        return { favorites: s.favorites.some((f) => f.key === key) ? s.favorites.filter((f) => f.key !== key) : s.favorites.concat({ key, name: m.name, kcal: m.kcal, p: m.p, c: m.c, f: m.f, when: m.when, recipeId: m.recipeId }) };
      }),
      setWeekPlan: (plan) => set(() => ({ weekPlan: plan, shopChecked: {} })),
      setPlanMeal: (date, slot, id) => set((s) => ({ weekPlan: { ...s.weekPlan, [date]: { ...(s.weekPlan[date] || {}), [slot]: id } } })),
      toggleShop: (k) => set((s) => ({ shopChecked: { ...s.shopChecked, [k]: !s.shopChecked[k] } })),
      dismissTip: (id) => set((s) => ({ dismissed: { ...(s.dismissed || {}), [id]: todayISO() } })),
      setProfile: (patch) => set((s) => ({ profile: { ...s.profile, ...patch } })),
      importData: (data) => set(() => ({ ...initial, ...data })),
      exportData: () => {
        const { profile, plan, custom, sessions, weights, meals, quest, questLog, hiddenRecipes, dislikes, customDislikes, favorites, weekPlan } = get();
        return { profile, plan, custom, sessions, weights, meals, quest, questLog, hiddenRecipes, dislikes, customDislikes, favorites, weekPlan, exportedAt: new Date().toISOString(), version: 1 };
      }
    }),
    { name: 'fitness-buddy', version: 1, merge: (persisted, current) => ({ ...current, ...persisted, profile: { ...current.profile, ...(persisted?.profile || {}) } }) }
  )
);
