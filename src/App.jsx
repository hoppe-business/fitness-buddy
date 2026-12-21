import { useEffect, useState } from 'react';
import Today from './screens/Today.jsx';
import Training from './screens/Training.jsx';
import Food from './screens/Food.jsx';
import Progress from './screens/Progress.jsx';
import ExerciseDetail from './screens/ExerciseDetail.jsx';
import Settings from './screens/Settings.jsx';

const TABS = [['heute', 'Heute'], ['training', 'Training'], ['essen', 'Essen'], ['fortschritt', 'Fortschritt']];

// Einfache Navigation über den Adress-Hash, damit die Zurück-Taste des Handys funktioniert.
function parse() {
  const parts = window.location.hash.replace(/^#\/?/, '').split('/');
  return { tab: TABS.some(([t]) => t === parts[0]) || parts[0] === 'einstellungen' ? parts[0] : 'heute', sub: parts[1] ? decodeURIComponent(parts[1]) : null, extra: parts[2] ? decodeURIComponent(parts[2]) : null };
}

export default function App() {
  const [route, setRoute] = useState(parse());
  useEffect(() => {
    const on = () => { setRoute(parse()); document.querySelector('.main')?.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = (path) => { window.location.hash = '#/' + path; };
  const back = () => (window.history.length > 1 ? window.history.back() : go(route.tab));

  let screen;
  if (route.tab === 'training' && route.sub === 'uebung' && route.extra) screen = <ExerciseDetail id={route.extra} back={back} go={go} />;
  else if (route.tab === 'training') screen = <Training go={go} sub={route.sub} />;
  else if (route.tab === 'essen') screen = <Food go={go} sub={route.sub} />;
  else if (route.tab === 'fortschritt') screen = <Progress go={go} />;
  else if (route.tab === 'einstellungen') screen = <Settings back={back} />;
  else screen = <Today go={go} />;

  return (
    <div className="app">
      <main className="main">{screen}</main>
      <nav className="nav" aria-label="Hauptnavigation">
        {TABS.map(([id, label]) => (
          <button key={id} aria-current={route.tab === id ? 'page' : undefined} onClick={() => go(id)}>
            <span className="bar" />{label}
          </button>
        ))}
      </nav>
    </div>
  );
}
