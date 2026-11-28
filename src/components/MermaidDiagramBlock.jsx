import { useState } from 'react';
import { Code2, GitBranch, Info } from 'lucide-react';

const SIAKAD_NODES = [
  {
    id: 'A',
    label: 'Mulai: Buka Halaman KRS',
    why: 'Konteks Awal (SIAKAD Kampus Cendekia)',
    detail: '58% sesi pengisian KRS berasal dari ponsel, sedangkan 42% dari desktop.',
  },
  {
    id: 'B',
    label: 'Pilih Kelas di Tabel Jadwal',
    why: 'Akar Masalah Teknis (Why #4–5)',
    detail:
      'Tabel jadwal terlalu lebar di layar kecil sehingga median waktu memilih kelas di ponsel mencapai 14 menit (desktop 6 menit), dengan drop-off 37%.',
  },
  {
    id: 'C',
    label: 'Sesi Masih Aktif? (Batas 10 Menit)',
    why: 'Bottleneck Sistem (Why #2–3)',
    detail:
      'Batas sesi login hanya 10 menit, lebih singkat dari median waktu memilih kelas di ponsel (14 menit).',
  },
  {
    id: 'D',
    label: 'Kirim KRS',
    why: 'Tingkat Keberhasilan',
    detail:
      'Hanya 29% pengguna ponsel berhasil kirim pada percobaan pertama, dibanding 58% pada pengguna desktop.',
  },
  {
    id: 'E',
    label: 'Login Ulang, Pilihan Hilang',
    why: 'Gejala Keluhan ("KRS error terus")',
    detail:
      'Menghasilkan 1.180 tiket keluhan dari 2.400 mahasiswa karena pilihan kelas tidak tersimpan ketika sesi kedaluwarsa.',
  },
  {
    id: 'F',
    label: 'Selesai',
    why: 'Target SMART Perbaikan',
    detail:
      'Menaikkan keberhasilan kirim pertama di ponsel dari 29% menjadi ≥ 80% pada periode KRS semester depan.',
  },
];

export default function MermaidDiagramBlock({ code }) {
  const [showSource, setShowSource] = useState(false);
  const [selectedId, setSelectedId] = useState('E');

  const isSiakadFlow = code.includes('buka halaman KRS') && code.includes('Sesi masih aktif');
  if (!isSiakadFlow) {
    return (
      <div className="code-block-wrap">
        <div className="no-print flex items-center justify-between border-b border-stone-200 bg-stone-100/80 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-stone-500 dark:border-stone-800 dark:bg-stone-900/90 dark:text-stone-400">
          <span>MERMAID</span>
        </div>
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    );
  }

  const selectedNode = SIAKAD_NODES.find((n) => n.id === selectedId) || SIAKAD_NODES[0];

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900/60">
      <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-stone-100/80 px-3.5 py-2 text-xs dark:border-stone-800 dark:bg-stone-900">
        <span className="inline-flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-200">
          <GitBranch className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          Diagram Alur SIAKAD (Klik tiap node untuk analisis)
        </span>
        <button
          type="button"
          onClick={() => setShowSource((prev) => !prev)}
          className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-white px-2 py-0.5 text-[11px] font-medium text-stone-600 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
        >
          <Code2 className="h-3 w-3" />
          {showSource ? 'Lihat Diagram' : 'Kode Mermaid'}
        </button>
      </div>

      {showSource ? (
        <pre className="!m-0 !p-4 text-xs">
          <code>{code}</code>
        </pre>
      ) : (
        <div className="p-4">
          <svg
            viewBox="0 0 640 350"
            className="mx-auto h-auto w-full max-w-[600px] select-none"
            role="img"
            aria-label="Diagram alur masalah KRS SIAKAD"
          >
            <defs>
              <marker
                id="siakad-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-stone-400 dark:fill-stone-500" />
              </marker>
            </defs>

            <line x1="210" y1="50" x2="210" y2="80" strokeWidth="1.6" className="stroke-stone-400" markerEnd="url(#siakad-arrow)" />
            <line x1="210" y1="126" x2="210" y2="156" strokeWidth="1.6" className="stroke-stone-400" markerEnd="url(#siakad-arrow)" />
            <line x1="210" y1="228" x2="210" y2="258" strokeWidth="1.6" className="stroke-emerald-600 dark:stroke-emerald-400" markerEnd="url(#siakad-arrow)" />
            <text x="220" y="246" className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-400">Ya</text>
            <line x1="305" y1="282" x2="418" y2="282" strokeWidth="1.6" className="stroke-stone-400" markerEnd="url(#siakad-arrow)" />
            <line x1="312" y1="192" x2="395" y2="192" strokeWidth="1.6" className="stroke-rose-600 dark:stroke-rose-400" markerEnd="url(#siakad-arrow)" />
            <text x="338" y="184" className="fill-rose-700 text-[11px] font-semibold dark:fill-rose-400">Tidak</text>
            <path d="M 505 168 L 505 103 L 332 103" fill="none" strokeWidth="1.6" strokeDasharray="5 4" className="stroke-rose-500" markerEnd="url(#siakad-arrow)" />

            <g onClick={() => setSelectedId('A')} className="cursor-pointer" role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setSelectedId('A')}>
              <rect x="90" y="12" width="240" height="38" rx="19" strokeWidth={selectedId === 'A' ? 2.5 : 1.5} className={selectedId === 'A' ? 'fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400' : 'fill-stone-50 stroke-stone-300 dark:fill-stone-800 dark:stroke-stone-600'} />
              <text x="210" y="35" textAnchor="middle" className="fill-stone-900 text-[12px] font-semibold dark:fill-stone-100">Mulai: buka halaman KRS</text>
            </g>

            <g onClick={() => setSelectedId('B')} className="cursor-pointer" role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setSelectedId('B')}>
              <rect x="90" y="82" width="240" height="44" rx="8" strokeWidth={selectedId === 'B' ? 2.5 : 1.5} className={selectedId === 'B' ? 'fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400' : 'fill-stone-50 stroke-stone-300 dark:fill-stone-800 dark:stroke-stone-600'} />
              <text x="210" y="108" textAnchor="middle" className="fill-stone-900 text-[12px] font-medium dark:fill-stone-100">Pilih kelas di tabel jadwal</text>
            </g>

            <g onClick={() => setSelectedId('C')} className="cursor-pointer" role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setSelectedId('C')}>
              <polygon points="210,156 312,192 210,228 108,192" strokeWidth={selectedId === 'C' ? 2.5 : 1.5} className={selectedId === 'C' ? 'fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400' : 'fill-amber-50/60 stroke-amber-400 dark:fill-stone-800 dark:stroke-amber-500/60'} />
              <text x="210" y="196" textAnchor="middle" className="fill-stone-900 text-[12px] font-semibold dark:fill-stone-100">Sesi masih aktif?</text>
            </g>

            <g onClick={() => setSelectedId('D')} className="cursor-pointer" role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setSelectedId('D')}>
              <rect x="115" y="260" width="190" height="44" rx="8" strokeWidth={selectedId === 'D' ? 2.5 : 1.5} className={selectedId === 'D' ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-500/20 dark:stroke-emerald-400' : 'fill-emerald-50/70 stroke-emerald-400 dark:fill-emerald-950/50 dark:stroke-emerald-600'} />
              <text x="210" y="286" textAnchor="middle" className="fill-emerald-950 text-[12px] font-semibold dark:fill-emerald-200">Kirim KRS</text>
            </g>

            <g onClick={() => setSelectedId('F')} className="cursor-pointer" role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setSelectedId('F')}>
              <rect x="420" y="263" width="140" height="38" rx="19" strokeWidth={selectedId === 'F' ? 2.5 : 1.5} className={selectedId === 'F' ? 'fill-amber-50 stroke-amber-600 dark:fill-amber-500/20 dark:stroke-amber-400' : 'fill-stone-50 stroke-stone-300 dark:fill-stone-800 dark:stroke-stone-600'} />
              <text x="490" y="286" textAnchor="middle" className="fill-stone-900 text-[12px] font-semibold dark:fill-stone-100">Selesai</text>
            </g>

            <g onClick={() => setSelectedId('E')} className="cursor-pointer" role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setSelectedId('E')}>
              <rect x="398" y="168" width="214" height="48" rx="8" strokeWidth={selectedId === 'E' ? 2.5 : 1.5} className={selectedId === 'E' ? 'fill-rose-100 stroke-rose-600 dark:fill-rose-500/25 dark:stroke-rose-400' : 'fill-rose-50 stroke-rose-400 dark:fill-rose-950/60 dark:stroke-rose-700'} />
              <text x="505" y="190" textAnchor="middle" className="fill-rose-950 text-[12px] font-semibold dark:fill-rose-200">Login ulang, pilihan hilang</text>
              <text x="505" y="205" textAnchor="middle" className="fill-rose-700 text-[10px] dark:fill-rose-300">Titik Masalah (::masalah)</text>
            </g>
          </svg>

          <div className="no-print mt-3 flex items-start gap-2 rounded-lg border border-amber-200/80 bg-amber-50/70 p-3 text-xs dark:border-amber-500/30 dark:bg-amber-500/10">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
            <div>
              <p className="font-semibold text-stone-900 dark:text-stone-100">
                {selectedNode.label} · <span className="text-amber-700 dark:text-amber-300">{selectedNode.why}</span>
              </p>
              <p className="mt-0.5 leading-relaxed text-stone-700 dark:text-stone-300">{selectedNode.detail}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
