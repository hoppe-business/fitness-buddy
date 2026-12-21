import { useEffect, useRef, useState } from 'react';
import { BASICS } from '../data/meals.js';
import { searchFoods, foodByBarcode } from '../lib/off.js';
import { num, fmt } from '../lib/coach.js';
import { Icon } from '../components/ui.jsx';

// Suche + Barcode-Scanner. onAdd bekommt eine fertige Mahlzeit { name, kcal, p, c, f }.
export default function FoodSearch({ mode = 'search', onAdd, onClose }) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [state, setState] = useState('idle');
  const [picked, setPicked] = useState(null);
  const [scan, setScan] = useState(mode === 'scan');

  useEffect(() => {
    const t = q.trim();
    if (t.length < 2) { setResults([]); setState('idle'); return; }
    const local = BASICS.filter((b) => b.name.toLowerCase().includes(t.toLowerCase()));
    setResults(local);
    const ctl = new AbortController();
    const timer = setTimeout(async () => {
      setState('loading');
      try { const off = await searchFoods(t, ctl.signal); setResults(local.concat(off)); setState('done'); }
      catch (e) { if (e.name !== 'AbortError') setState(navigator.onLine ? 'error' : 'offline'); }
    }, 500);
    return () => { clearTimeout(timer); ctl.abort(); };
  }, [q]);

  if (picked) return <Portion food={picked} onAdd={onAdd} back={() => setPicked(null)} />;
  if (scan) return <Scanner onFound={(f) => { setScan(false); setPicked(f); }} onCancel={() => (mode === 'scan' ? onClose() : setScan(false))} />;

  return (
    <div className="card col">
      <div className="row between"><p className="label">Lebensmittel suchen</p><button className="btn small ghost" onClick={onClose}>Schließen</button></div>
      <div className="row" style={{ gap: 8 }}>
        <input className="input" autoFocus placeholder="z. B. Skyr, Hähnchen, Haferflocken" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1 }} />
        <button className="sq" aria-label="Barcode scannen" onClick={() => setScan(true)} style={{ color: '#2BFF6A' }}><Icon.barcode /></button>
      </div>
      {state === 'loading' && <p className="tiny muted">Suche in Open Food Facts …</p>}
      {state === 'error' && <p className="tiny muted">Die Online-Datenbank antwortet gerade nicht. Grundnahrungsmittel findest du trotzdem.</p>}
      {state === 'offline' && <p className="tiny muted">Du bist offline. Es werden nur Grundnahrungsmittel gezeigt.</p>}
      {state === 'done' && results.length === 0 && <p className="tiny muted">Nichts gefunden. Probier einen anderen Begriff oder scanne den Barcode.</p>}
      {results.map((r) => (
        <button key={r.id} className="listbtn" style={{ minHeight: 52, justifyContent: 'space-between' }} onClick={() => setPicked(r)}>
          <span className="col" style={{ gap: 2 }}><span style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</span><span className="tiny muted">pro 100 g: {r.per100.kcal} kcal · {fmt(r.per100.p)} g Eiweiß</span></span>
          {r.source === 'basis' && <span className="tiny green">Basis</span>}
        </button>
      ))}
      <p className="tiny dim">Produktdaten: Open Food Facts (openfoodfacts.org), frei unter ODbL.</p>
    </div>
  );
}

function Portion({ food, onAdd, back }) {
  const [g, setG] = useState(String(food.serving || 100));
  const k = (num(g) || 0) / 100;
  const v = { kcal: Math.round(food.per100.kcal * k), p: Math.round(food.per100.p * k), c: Math.round(food.per100.c * k), f: Math.round(food.per100.f * k) };
  return (
    <div className="card col">
      <button className="back" onClick={back}><Icon.back />Zurück zur Suche</button>
      <h3>{food.name}</h3>
      <label className="field">MENGE IN GRAMM<input className="input" inputMode="decimal" autoFocus value={g} onChange={(e) => setG(e.target.value)} /></label>
      <div className="chips">{[50, 100, 150, 200, 250].concat(food.serving && ![50, 100, 150, 200, 250].includes(food.serving) ? [food.serving] : []).map((x) => <button key={x} className="chip" aria-pressed={num(g) === x} onClick={() => setG(String(x))}>{x} g</button>)}</div>
      <p className="small">{v.kcal} kcal · {v.p} g Eiweiß · {v.c} g KH · {v.f} g Fett</p>
      <button className="btn" disabled={!(num(g) > 0)} onClick={() => onAdd({ name: `${food.name}, ${fmt(num(g))} g`, ...v })}>Eintragen</button>
    </div>
  );
}

function Scanner({ onFound, onCancel }) {
  const video = useRef(null);
  const [msg, setMsg] = useState('Halte den Barcode in den Rahmen.');
  const [code, setCode] = useState('');
  const supported = 'BarcodeDetector' in window;
  const busy = useRef(false);

  const lookup = async (c) => {
    if (busy.current) return; busy.current = true;
    setMsg('Suche Produkt ' + c + ' …');
    try {
      const f = await foodByBarcode(c);
      if (f) onFound(f); else { setMsg('Produkt ' + c + ' ist nicht in der Datenbank. Such es lieber per Name.'); busy.current = false; }
    } catch { setMsg('Keine Verbindung zur Datenbank.'); busy.current = false; }
  };

  useEffect(() => {
    if (!supported) return;
    let stream; let stop = false;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (stop) { stream.getTracks().forEach((t) => t.stop()); return; }
        video.current.srcObject = stream; await video.current.play();
        const det = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
        const loop = async () => {
          if (stop) return;
          try { const r = await det.detect(video.current); if (r[0] && !busy.current) await lookup(r[0].rawValue); } catch { /* weiter */ }
          setTimeout(loop, 250);
        };
        loop();
      } catch { setMsg('Kein Kamerazugriff. Erlaube die Kamera oder tippe die Nummer unter dem Barcode ein.'); }
    })();
    return () => { stop = true; stream?.getTracks().forEach((t) => t.stop()); };
  }, []);

  return (
    <div className="card col">
      <div className="row between"><p className="label">Barcode scannen</p><button className="btn small ghost" onClick={onCancel}>Abbrechen</button></div>
      {supported ? (
        <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', background: '#000', aspectRatio: '4 / 3' }}>
          <video ref={video} playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: '30% 12%', border: '3px solid #2BFF6A', borderRadius: 12 }} />
        </div>
      ) : <p className="small muted">Dieser Browser kann keine Barcodes erkennen. Tipp die Nummer unter dem Barcode ein.</p>}
      <p className="small" role="status">{msg}</p>
      <form className="row" style={{ gap: 8 }} onSubmit={(e) => { e.preventDefault(); if (code.trim().length >= 8) { busy.current = false; lookup(code.trim()); } }}>
        <input className="input" inputMode="numeric" placeholder="Barcode-Nummer" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} style={{ flex: 1 }} />
        <button className="btn small">Suchen</button>
      </form>
    </div>
  );
}
