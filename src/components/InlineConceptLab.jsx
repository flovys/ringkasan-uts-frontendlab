import { useRef, useState } from 'react';
import { FlaskConical } from 'lucide-react';

function hexToRgb(hex) {
  const c = String(hex || '').replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(c)) return { r: 0, g: 0, b: 0 };
  return {
    r: parseInt(c.slice(0, 2), 16),
    g: parseInt(c.slice(2, 4), 16),
    b: parseInt(c.slice(4, 6), 16),
  };
}

function getContrastRatio(fg, bg) {
  const lum = (hex) => {
    const { r, g, b } = hexToRgb(hex);
    const chan = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
  };
  const l1 = lum(fg);
  const l2 = lum(bg);
  return Math.round(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) * 100) / 100;
}

function parseSpecificity(selector) {
  let s = String(selector || '').trim();
  if (!s) return [0, 0, 0];
  let b = 0;
  s = s.replace(/\[[^\]]+\]/g, () => { b += 1; return ' '; });
  let a = 0;
  s = s.replace(/#[a-zA-Z_-][a-zA-Z0-9_-]*/g, () => { a += 1; return ' '; });
  let c = 0;
  s = s.replace(/::[a-zA-Z_-][a-zA-Z0-9_-]*/g, () => { c += 1; return ' '; });
  s = s.replace(/\.[a-zA-Z_-][a-zA-Z0-9_-]*/g, () => { b += 1; return ' '; });
  s = s.replace(/:[a-zA-Z_-][a-zA-Z0-9_-]*(?:\([^)]*\))?/g, () => { b += 1; return ' '; });
  s = s.replace(/[*>+~]/g, ' ');
  const elems = s.match(/\b[a-zA-Z][a-zA-Z0-9-]*\b/g);
  if (elems) c += elems.length;
  return [a, b, c];
}

function M1Lab() {
  const [fg, setFg] = useState('#78716c');
  const [bg, setBg] = useState('#faf9f6');
  const ratio = getContrastRatio(fg, bg);
  const passAA = ratio >= 4.5;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="space-y-2.5 text-xs">
        <p className="font-medium text-stone-700 dark:text-stone-300">
          Uji Rasio Kontras WCAG 2.2 AA (minimal 4,5:1):
        </p>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5">
            <span>Teks</span>
            <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-7 w-9 cursor-pointer rounded border border-stone-300 bg-transparent" />
          </label>
          <label className="flex items-center gap-1.5">
            <span>Latar</span>
            <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-7 w-9 cursor-pointer rounded border border-stone-300 bg-transparent" />
          </label>
        </div>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => { setFg('#a8a29e'); setBg('#ffffff'); }} className="rounded border border-stone-200 bg-white px-2 py-1 text-[11px] dark:border-stone-700 dark:bg-stone-800">
            Contoh Gagal
          </button>
          <button type="button" onClick={() => { setFg('#1c1917'); setBg('#faf9f6'); }} className="rounded border border-stone-200 bg-white px-2 py-1 text-[11px] dark:border-stone-700 dark:bg-stone-800">
            Contoh Lulus
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-stone-200 p-3 dark:border-stone-700" style={{ backgroundColor: bg, color: fg }}>
        <p className="text-xs font-semibold">Pratinjau Keterbacaan Teks Normal</p>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="font-mono font-bold">{ratio} : 1</span>
          <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${passAA ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}`}>
            {passAA ? 'LULUS AA (≥4,5:1)' : 'GAGAL AA (<4,5:1)'}
          </span>
        </div>
      </div>
    </div>
  );
}

function M2Lab() {
  const [reach, setReach] = useState(500);
  const [impact, setImpact] = useState(2);
  const [confidence, setConfidence] = useState(80);
  const [effort, setEffort] = useState(2);
  const score = Math.round(((reach * impact * (confidence / 100)) / Math.max(0.5, effort)) * 10) / 10;

  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <label className="space-y-1">
          <span className="text-stone-500">Reach ({reach})</span>
          <input type="number" min="0" step="50" value={reach} onChange={(e) => setReach(Number(e.target.value))} className="w-full rounded border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-900" />
        </label>
        <label className="space-y-1">
          <span className="text-stone-500">Impact</span>
          <select value={impact} onChange={(e) => setImpact(Number(e.target.value))} className="w-full rounded border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-900">
            <option value={0.25}>0.25 (Minimal)</option>
            <option value={0.5}>0.5 (Rendah)</option>
            <option value={1}>1 (Sedang)</option>
            <option value={2}>2 (Tinggi)</option>
            <option value={3}>3 (Masif)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-stone-500">Confidence ({confidence}%)</span>
          <input type="range" min="20" max="100" step="10" value={confidence} onChange={(e) => setConfidence(Number(e.target.value))} className="mt-1.5 w-full accent-amber-600" />
        </label>
        <label className="space-y-1">
          <span className="text-stone-500">Effort (pw)</span>
          <input type="number" min="0.5" step="0.5" value={effort} onChange={(e) => setEffort(Number(e.target.value))} className="w-full rounded border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-900" />
        </label>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 font-mono dark:bg-stone-900">
        <span>({reach} × {impact} × {(confidence / 100).toFixed(1)}) ÷ {effort}</span>
        <strong className="text-sm text-amber-700 dark:text-amber-400">RICE = {score}</strong>
      </div>
    </div>
  );
}

function M3Lab() {
  const [selA, setSelA] = useState('#nav .item a');
  const [selB, setSelB] = useState('ul li.aktif:hover');
  const specA = parseSpecificity(selA);
  const specB = parseSpecificity(selB);

  let winner = 'Seri (aturan terakhir menang)';
  for (let i = 0; i < 3; i += 1) {
    if (specA[i] > specB[i]) { winner = `Selektor A (${specA.join(', ')}) menang`; break; }
    if (specB[i] > specA[i]) { winner = `Selektor B (${specB.join(', ')}) menang`; break; }
  }

  return (
    <div className="space-y-2.5 text-xs">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-lg bg-white p-2.5 dark:bg-stone-900">
          <span className="text-[11px] text-stone-500">Selektor A · Tuple ({specA.join(', ')})</span>
          <input type="text" value={selA} onChange={(e) => setSelA(e.target.value)} className="mt-1 w-full rounded border border-stone-200 bg-stone-50 px-2 py-1 font-mono dark:border-stone-700 dark:bg-stone-950" />
        </div>
        <div className="rounded-lg bg-white p-2.5 dark:bg-stone-900">
          <span className="text-[11px] text-stone-500">Selektor B · Tuple ({specB.join(', ')})</span>
          <input type="text" value={selB} onChange={(e) => setSelB(e.target.value)} className="mt-1 w-full rounded border border-stone-200 bg-stone-50 px-2 py-1 font-mono dark:border-stone-700 dark:bg-stone-950" />
        </div>
      </div>
      <p className="font-medium text-amber-800 dark:text-amber-300">Hasil: {winner}</p>
    </div>
  );
}

function M4Lab() {
  const [direction, setDirection] = useState('row');
  const [justify, setJustify] = useState('space-between');
  const [align, setAlign] = useState('center');

  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-3 gap-2">
        <select aria-label="flex-direction" value={direction} onChange={(e) => setDirection(e.target.value)} className="rounded border border-stone-200 bg-white px-2 py-1 font-mono dark:border-stone-700 dark:bg-stone-900">
          <option value="row">row</option>
          <option value="column">column</option>
        </select>
        <select aria-label="justify-content" value={justify} onChange={(e) => setJustify(e.target.value)} className="rounded border border-stone-200 bg-white px-2 py-1 font-mono dark:border-stone-700 dark:bg-stone-900">
          <option value="flex-start">flex-start</option>
          <option value="center">center</option>
          <option value="space-between">space-between</option>
          <option value="space-around">space-around</option>
        </select>
        <select aria-label="align-items" value={align} onChange={(e) => setAlign(e.target.value)} className="rounded border border-stone-200 bg-white px-2 py-1 font-mono dark:border-stone-700 dark:bg-stone-900">
          <option value="stretch">stretch</option>
          <option value="flex-start">flex-start</option>
          <option value="center">center</option>
          <option value="flex-end">flex-end</option>
        </select>
      </div>
      <div
        className="min-h-[110px] rounded-lg border border-dashed border-stone-300 bg-white p-2.5 dark:border-stone-700 dark:bg-stone-900"
        style={{ display: 'flex', flexDirection: direction, justifyContent: justify, alignItems: align, gap: '8px' }}
      >
        {['Item 1', 'Item 2', 'Item 3'].map((t) => (
          <div key={t} className="rounded bg-amber-100 px-3 py-1.5 font-semibold text-amber-950 dark:bg-amber-500/25 dark:text-amber-200">
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function M5Lab() {
  const [minWidth, setMinWidth] = useState(140);
  const [gestaltOn, setGestaltOn] = useState(true);

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2 font-mono">
          <span>minmax({minWidth}px, 1fr)</span>
          <input type="range" min="90" max="220" step="10" value={minWidth} onChange={(e) => setMinWidth(Number(e.target.value))} className="accent-amber-600" />
        </label>
        <button
          type="button"
          onClick={() => setGestaltOn((p) => !p)}
          className="rounded border border-stone-300 bg-white px-2.5 py-1 font-semibold dark:border-stone-700 dark:bg-stone-900"
        >
          {gestaltOn ? 'Gestalt Proximity: Aktif' : 'Gestalt Proximity: Mati'}
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}px, 1fr))`, gap: gestaltOn ? '16px' : '4px' }}>
        {[{ n: 'Nasi Ayam', p: 'Rp18.000' }, { n: 'Soto Kampus', p: 'Rp15.000' }, { n: 'Es Teh', p: 'Rp5.000' }].map((item) => (
          <div key={item.n} className="rounded-lg border border-stone-200 bg-white p-3 dark:border-stone-700 dark:bg-stone-900">
            <div className={gestaltOn ? 'space-y-0.5' : 'space-y-4'}>
              <p className="font-semibold">{item.n}</p>
              <p className="text-amber-700 dark:text-amber-400">{item.p}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function M6Lab() {
  const [maxPrice, setMaxPrice] = useState(15000);
  const MENU = [
    { nama: 'Nasi Ayam', harga: 18000 },
    { nama: 'Soto Ayam', harga: 14000 },
    { nama: 'Es Teh', harga: 5000 },
  ];
  const filtered = MENU.filter((m) => m.harga <= maxPrice);
  const total = filtered.reduce((acc, m) => acc + m.harga, 0);

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex items-center justify-between">
        <span>Filter harga maksimal: <strong>Rp{maxPrice.toLocaleString('id-ID')}</strong></span>
        <input type="range" min="5000" max="20000" step="1000" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="accent-amber-600" />
      </div>
      <div className="rounded-lg bg-white p-3 font-mono text-[11px] dark:bg-stone-900">
        <div>filter → map(nama): {JSON.stringify(filtered.map((m) => m.nama))}</div>
        <div className="mt-1">reduce(total): Rp{total.toLocaleString('id-ID')}</div>
      </div>
    </div>
  );
}

function M7Lab() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('Belum ada aksi');
  const dialogRef = useRef(null);

  const runSave = () => {
    setLoading(true);
    setStatus('Menyimpan… (aria-busy="true")');
    setTimeout(() => {
      setLoading(false);
      setStatus('Tersimpan! Diumumkan via role="status".');
    }, 1000);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 text-xs">
      <button
        type="button"
        disabled={loading}
        aria-busy={loading}
        onClick={runSave}
        className="min-h-[40px] rounded-lg bg-stone-900 px-3 py-1.5 font-semibold text-white disabled:opacity-60 dark:bg-amber-500 dark:text-stone-950"
      >
        {loading ? 'Menyimpan…' : 'Uji Loading Button'}
      </button>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="min-h-[40px] rounded-lg border border-stone-300 bg-white px-3 py-1.5 font-semibold dark:border-stone-700 dark:bg-stone-900"
      >
        Buka &lt;dialog&gt; Modal
      </button>
      <span role="status" className="text-stone-600 dark:text-stone-300">{status}</span>

      <dialog ref={dialogRef} className="m-auto max-w-xs rounded-xl border border-stone-200 bg-white p-4 text-stone-900 shadow-xl backdrop:bg-stone-950/50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100">
        <p className="font-semibold">Dialog Semantik Native</p>
        <p className="mt-1 text-xs text-stone-600 dark:text-stone-300">Tekan Esc atau tombol di bawah untuk menutup.</p>
        <button type="button" onClick={() => dialogRef.current?.close()} className="mt-3 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-amber-500 dark:text-stone-950">
          Tutup
        </button>
      </dialog>
    </div>
  );
}

const LAB_TITLES = {
  m1: 'Coba Langsung: Uji Kontras WCAG 2.2',
  m2: 'Coba Langsung: Kalkulator Skor RICE',
  m3: 'Coba Langsung: Duel Spesifisitas CSS',
  m4: 'Coba Langsung: Flexbox Playground',
  m5: 'Coba Langsung: CSS Grid & Gestalt',
  m6: 'Coba Langsung: Array filter/map/reduce',
  m7: 'Coba Langsung: Komponen Aksesibel',
};

export default function InlineConceptLab({ moduleId }) {
  const renderContent = () => {
    switch (moduleId) {
      case 'm1': return <M1Lab />;
      case 'm2': return <M2Lab />;
      case 'm3': return <M3Lab />;
      case 'm4': return <M4Lab />;
      case 'm5': return <M5Lab />;
      case 'm6': return <M6Lab />;
      case 'm7': return <M7Lab />;
      default: return null;
    }
  };

  return (
    <section className="no-print mt-8 rounded-xl border border-stone-200 bg-[#f4f2ed]/75 p-4 dark:border-stone-800 dark:bg-stone-900/60">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-stone-800 dark:text-stone-100">
        <FlaskConical className="h-4 w-4 text-amber-700 dark:text-amber-400" />
        <span>{LAB_TITLES[moduleId]}</span>
      </div>
      {renderContent()}
    </section>
  );
}
