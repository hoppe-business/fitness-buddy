import { useState } from 'react';

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
export const Icon = {
  check: (p) => <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" {...P} strokeWidth="3" {...p}><path d="M5 12l5 5L20 7" /></svg>,
  back: (p) => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><path d="M15 18l-6-6 6-6" /></svg>,
  chevron: ({ open, ...p }) => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}><path d="M6 9l6 6 6-6" /></svg>,
  bulb: (p) => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>,
  reset: (p) => <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" {...P} strokeWidth="2.5" {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" /></svg>,
  trash: (p) => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></svg>,
  gear: (p) => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></svg>,
  trend: (p) => <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg>,
  lock: (p) => <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>,
  barcode: (p) => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M10 8v8M13 8v8M17 8v8" /></svg>,
  star: ({ on, ...p }) => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...P} fill={on ? 'currentColor' : 'none'} {...p}><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z" /></svg>,
  search: (p) => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>,
  plus: (p) => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...P} {...p}><path d="M12 5v14M5 12h14" /></svg>
};

export function Ring({ value, max, size = 120, label, sub }) {
  const r = size / 2 - 8; const c = 2 * Math.PI * r; const pct = Math.max(0, Math.min(1, max ? value / max : 0));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={sub ? `${label} ${sub}` : label}>
      <defs><linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7DFFA3" /><stop offset="1" stopColor="#00C853" /></linearGradient></defs>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#2A2B30" strokeWidth="10" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#ringg)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${pct * c} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x={size / 2} y={size / 2 - 2} textAnchor="middle" fill="#fff" fontSize="22" fontFamily="Space Grotesk" fontWeight="700">{label}</text>
      <text x={size / 2} y={size / 2 + 18} textAnchor="middle" fill="#A1A1AA" fontSize="11">{sub}</text>
    </svg>
  );
}

export function Bar({ label, value, max, unit = 'g', color }) {
  const pct = Math.min(100, max ? (value / max) * 100 : 0);
  return (
    <div>
      <div className="row between small"><span>{label}</span><span className="muted">{Math.round(value)} / {max} {unit}</span></div>
      <div className="progress" style={{ marginTop: 4 }}><div style={{ width: pct + '%', background: color }} /></div>
    </div>
  );
}

export function Accordion({ items, defaultOpen = [] }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="card" style={{ padding: 0 }}>
      {items.filter(Boolean).map((it) => {
        const o = open.includes(it.key);
        return (
          <div className="acc" key={it.key}>
            <button aria-expanded={o} onClick={() => setOpen(o ? open.filter((k) => k !== it.key) : open.concat(it.key))}>
              <span>{it.title}</span><Icon.chevron open={o} />
            </button>
            {o && <div>{it.body}</div>}
          </div>
        );
      })}
    </div>
  );
}

// Einfaches Liniendiagramm über Datumswerte
export function LineChart({ points, unit = '', height = 150, emptyText = 'Noch keine Daten' }) {
  if (!points.length) return <div className="empty">{emptyText}</div>;
  const W = 320; const H = height; const pad = { l: 34, r: 10, t: 12, b: 24 };
  const xs = points.map((p) => new Date(p.date).getTime());
  const ys = points.map((p) => p.v);
  const x0 = Math.min(...xs); const x1 = Math.max(...xs);
  let y0 = Math.min(...ys); let y1 = Math.max(...ys);
  if (y0 === y1) { y0 -= 1; y1 += 1; }
  const sx = (t) => pad.l + (x1 === x0 ? (W - pad.l - pad.r) / 2 : ((t - x0) / (x1 - x0)) * (W - pad.l - pad.r));
  const sy = (v) => pad.t + (1 - (v - y0) / (y1 - y0)) * (H - pad.t - pad.b);
  const pts = points.map((p, i) => [sx(xs[i]), sy(p.v)]);
  const line = pts.map((p) => p.join(',')).join(' ');
  const area = `${pts[0][0]},${H - pad.b} ${line} ${pts[pts.length - 1][0]},${H - pad.b}`;
  const d = (t) => new Date(t).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
  const f = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Verlauf von ${f(ys[0])} bis ${f(ys[ys.length - 1])} ${unit}`}>
      <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2BFF6A" stopOpacity=".35" /><stop offset="1" stopColor="#2BFF6A" stopOpacity="0" /></linearGradient></defs>
      <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#2A2B30" />
      <text x={pad.l - 6} y={sy(y1) + 4} textAnchor="end" fill="#A1A1AA" fontSize="10">{f(y1)}</text>
      <text x={pad.l - 6} y={sy(y0) + 4} textAnchor="end" fill="#A1A1AA" fontSize="10">{f(y0)}</text>
      {pts.length > 1 && <polygon points={area} fill="url(#area)" />}
      {pts.length > 1 && <polyline points={line} fill="none" stroke="#2BFF6A" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />}
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={i === pts.length - 1 ? 5 : 3} fill={i === pts.length - 1 ? '#fff' : '#2BFF6A'} stroke="#2BFF6A" strokeWidth="2" />)}
      <text x={pad.l} y={H - 6} fill="#A1A1AA" fontSize="10">{d(x0)}</text>
      <text x={W - pad.r} y={H - 6} fill="#A1A1AA" fontSize="10" textAnchor="end">{d(x1)}</text>
    </svg>
  );
}

const POSES = {
  squat: [{ h: [60, 16], d: 'M60,24 L60,62 M60,62 L54,86 L54,110 M60,62 L66,86 L66,110 M60,32 L80,40' }, { h: [50, 44], d: 'M52,52 L46,80 M46,80 L72,84 L68,110 M46,80 L64,92 L60,110 M52,58 L78,62' }],
  lunge: [{ h: [60, 16], d: 'M60,24 L60,62 M60,62 L56,86 L56,110 M60,62 L64,86 L64,110 M60,32 L54,56 M60,32 L66,56' }, { h: [60, 40], d: 'M60,48 L60,80 M60,80 L82,82 L82,110 M60,80 L48,104 L30,110 M60,56 L56,78 M60,56 L64,78' }],
  hinge: [{ h: [60, 16], d: 'M60,24 L60,62 M60,62 L58,86 L58,110 M60,62 L62,86 L62,110 M60,32 L58,62 M48,62 L72,62' }, { h: [88, 40], d: 'M82,46 L52,62 M52,62 L58,86 L58,110 M52,62 L62,86 L62,110 M76,50 L76,82 M64,82 L88,82' }],
  pushup: [{ h: [24, 62], d: 'M32,66 L104,108 M32,66 L32,108' }, { h: [26, 88], d: 'M34,92 L104,108 M34,92 L22,100 L32,108' }],
  bench: [{ h: [32, 74], d: 'M28,88 L96,88 M40,80 L90,80 M90,80 L98,96 L98,110 M48,80 L48,40 M34,40 L62,40' }, { h: [32, 74], d: 'M28,88 L96,88 M40,80 L90,80 M90,80 L98,96 L98,110 M48,80 L36,68 L48,62 M34,62 L62,62' }],
  overhead: [{ h: [60, 16], d: 'M60,24 L60,62 M60,62 L56,86 L56,110 M60,62 L64,86 L64,110 M60,32 L44,38 L44,24 M60,32 L76,38 L76,24' }, { h: [60, 16], d: 'M60,24 L60,62 M60,62 L56,86 L56,110 M60,62 L64,86 L64,110 M60,30 L50,4 M60,30 L70,4' }],
  pulldown: [{ h: [60, 24], d: 'M36,6 L84,6 M60,32 L60,68 M60,68 L56,94 M60,68 L64,94 M60,38 L44,6 M60,38 L76,6' }, { h: [60, 22], d: 'M36,30 L84,30 M60,30 L60,66 M60,66 L56,92 M60,66 L64,92 M60,36 L44,46 L44,30 M60,36 L76,46 L76,30' }],
  row: [{ h: [30, 44], d: 'M36,50 L74,62 M74,62 L70,86 L70,110 M74,62 L78,86 L78,110 M44,54 L44,86' }, { h: [30, 44], d: 'M36,50 L74,62 M74,62 L70,86 L70,110 M74,62 L78,86 L78,110 M44,54 L60,44 L56,66' }],
  curl: [{ h: [60, 16], d: 'M60,24 L60,62 M60,62 L56,86 L56,110 M60,62 L64,86 L64,110 M60,32 L66,54 L68,78' }, { h: [60, 16], d: 'M60,24 L60,62 M60,62 L56,86 L56,110 M60,62 L64,86 L64,110 M60,32 L66,54 L86,42' }],
  plank: [{ h: [28, 80], d: 'M36,86 L104,106 M36,86 L36,108 L18,108' }, { h: [28, 80], d: 'M36,86 L104,106 M36,86 L36,108 L18,108' }],
  crunch: [{ h: [22, 98], d: 'M30,102 L64,104 M64,104 L80,84 L96,108 M34,100 L46,90' }, { h: [36, 82], d: 'M42,90 L64,104 M64,104 L80,84 L96,108 M44,92 L56,82' }]
};

// Zeigt die Fotos der Übung im Wechsel (wie eine Animation); ohne Foto eine Skizze.
export function ExerciseMedia({ images, pose = 'squat', name }) {
  const [failed, setFailed] = useState(false);
  if (images.length >= 2 && !failed) {
    return (
      <div className="media" role="img" aria-label={`${name}: Start- und Endposition im Wechsel`}>
        <img src={images[0]} alt="" onError={() => setFailed(true)} />
        <img className="b" src={images[1]} alt="" onError={() => setFailed(true)} />
      </div>
    );
  }
  const f = POSES[pose] || POSES.squat;
  return (
    <div className="media" style={{ background: '#0E0F11', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', padding: 12 }} role="img" aria-label={`${name}: Skizze von Start und Ende`}>
      {f.map((fr, i) => (
        <svg key={i} viewBox="0 0 120 116" style={{ width: '100%' }} aria-hidden="true">
          <line x1="4" y1="111" x2="116" y2="111" stroke="#3F3F46" strokeWidth="2" />
          <path d={fr.d} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={fr.h[0]} cy={fr.h[1]} r="7" fill="#2BFF6A" />
        </svg>
      ))}
    </div>
  );
}

export function useToast() {
  const [msg, setMsg] = useState(null);
  const show = (m) => { setMsg(m); clearTimeout(window.__toastT); window.__toastT = setTimeout(() => setMsg(null), 2200); };
  const node = msg ? <div className="toast" role="status">{msg}</div> : null;
  return [node, show];
}
