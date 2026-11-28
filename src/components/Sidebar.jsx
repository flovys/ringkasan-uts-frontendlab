import { BookOpen, Layers, Moon, Printer, Sun, X } from 'lucide-react';

export default function Sidebar({
  modules,
  activeView,
  onSelectView,
  theme,
  onToggleTheme,
  onExportPdf,
  mobileOpen,
  onCloseMobile,
}) {
  const handleSelect = (id) => {
    onSelectView(id);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Editorial Header */}
        <div className="flex items-start justify-between border-b border-stone-200 px-5 py-5 dark:border-stone-800">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-400">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Frontend-Lab</span>
            </div>
            <h1 className="mt-1 font-serif text-lg font-semibold tracking-tight text-stone-900 dark:text-stone-100">
              Ringkasan Materi UTS
            </h1>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              Modul M1–M7 · Persiapan Ujian
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200/70 lg:hidden dark:text-stone-400 dark:hover:bg-stone-800"
            aria-label="Tutup navigasi"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="px-3 py-4" aria-label="Navigasi Modul">
          <button
            type="button"
            onClick={() => handleSelect('all')}
            className={`mb-3 flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
              activeView === 'all'
                ? 'bg-stone-900 text-stone-50 shadow-sm dark:bg-amber-500 dark:text-stone-950'
                : 'border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-100/80 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
            }`}
          >
            <span className="flex items-center gap-2">
              <Layers className="h-4 w-4 shrink-0" />
              <span>Semua Materi (M1–M7)</span>
            </span>
          </button>

          <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-400 dark:text-stone-500">
            Daftar Modul
          </p>

          <ul className="space-y-1">
            {modules.map((mod) => {
              const isActive = activeView === mod.id;
              return (
                <li key={mod.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(mod.id)}
                    className={`group flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition ${
                      isActive
                        ? 'bg-amber-100/80 text-stone-950 dark:bg-amber-500/15 dark:text-amber-200'
                        : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800/70 dark:hover:text-stone-100'
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-5 w-7 shrink-0 items-center justify-center rounded text-[11px] font-semibold ${
                        isActive
                          ? 'bg-amber-700 text-white dark:bg-amber-400 dark:text-stone-950'
                          : 'bg-stone-200/80 text-stone-700 group-hover:bg-stone-300/80 dark:bg-stone-800 dark:text-stone-300'
                      }`}
                    >
                      {mod.code}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium leading-snug">
                        {mod.shortTitle}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-stone-400 dark:text-stone-500">
                        <span>{mod.cpmk}</span>
                        <span>·</span>
                        <span
                          className={
                            mod.isUtsCore
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-stone-400 dark:text-stone-500'
                          }
                        >
                          {mod.isUtsCore ? 'Inti UTS' : 'Lanjut'}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom Action Controls */}
      <div className="space-y-2 border-t border-stone-200 p-4 dark:border-stone-800">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex w-full items-center justify-between rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
        >
          <span className="flex items-center gap-2">
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-stone-600" />
            )}
            <span>{theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}</span>
          </span>
          <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-stone-500 dark:bg-stone-800 dark:text-stone-400">
            {theme === 'dark' ? 'Dark' : 'Light'}
          </span>
        </button>

        <button
          type="button"
          onClick={onExportPdf}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-3 py-2.5 text-xs font-semibold text-stone-50 transition hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
        >
          <Printer className="h-4 w-4" />
          <span>Export PDF (A4)</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="no-print hidden w-72 shrink-0 border-r border-stone-200 bg-[#f4f2ed]/90 lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto dark:border-stone-800 dark:bg-stone-900/70">
        {navContent}
      </aside>

      {/* Mobile Drawer Backdrop + Panel */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-stone-950/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto border-r border-stone-200 bg-[#f4f2ed] shadow-xl dark:border-stone-800 dark:bg-stone-950">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
