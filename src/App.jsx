import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Menu, Moon, Printer, RotateCcw, Sun } from 'lucide-react';
import { MODULES } from './data/modules';
import Sidebar from './components/Sidebar';
import MarkdownRenderer from './components/MarkdownRenderer';
import InlineConceptLab from './components/InlineConceptLab';
import InlineModuleQuiz from './components/InlineModuleQuiz';

const THEME_STORAGE_KEY = 'frontendlab-uts-theme';

function getInitialView() {
  if (typeof window === 'undefined') return 'm1';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'all' || MODULES.some((m) => m.id === hash)) {
    return hash;
  }
  return 'm1';
}

function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [activeView, setActiveView] = useState(getInitialView);
  const [theme, setTheme] = useState(getInitialTheme);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [recallMode, setRecallMode] = useState(false);
  const [recallResetSeed, setRecallResetSeed] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'all' || MODULES.some((m) => m.id === hash)) {
        setActiveView(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectView = (viewId) => {
    setActiveView(viewId);
    window.history.replaceState(null, '', `#${viewId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleExportPdf = () => {
    window.print();
  };

  const currentIndex = MODULES.findIndex((m) => m.id === activeView);
  const activeModule = currentIndex >= 0 ? MODULES[currentIndex] : null;
  const prevModule = currentIndex > 0 ? MODULES[currentIndex - 1] : null;
  const nextModule =
    currentIndex >= 0 && currentIndex < MODULES.length - 1 ? MODULES[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-stone-950 dark:text-stone-100 lg:flex">
      <Sidebar
        modules={MODULES}
        activeView={activeView}
        onSelectView={handleSelectView}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onExportPdf={handleExportPdf}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="min-w-0 flex-1">
        {/* Mobile Top Bar */}
        <header className="no-print sticky top-0 z-30 flex items-center justify-between border-b border-stone-200 bg-[#faf9f6]/90 px-4 py-3 backdrop-blur lg:hidden dark:border-stone-800 dark:bg-stone-950/90">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-stone-200 bg-white p-1.5 text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
              aria-label="Buka menu modul"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                {activeModule ? `${activeModule.code} · ${activeModule.cpmk}` : 'M1–M7'}
              </p>
              <p className="truncate text-sm font-medium text-stone-900 dark:text-stone-100">
                {activeModule ? activeModule.shortTitle : 'Semua Materi UTS'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleTheme}
              className="rounded-lg border border-stone-200 bg-white p-2 text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
              aria-label="Ubah tema terang atau gelap"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={handleExportPdf}
              className="rounded-lg bg-stone-900 p-2 text-stone-50 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900"
              aria-label="Export ke PDF"
            >
              <Printer className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Main Reading Canvas */}
        <main className="mx-auto max-w-[74ch] px-5 py-8 sm:px-8 sm:py-12">
          {/* Print-Only Document Header */}
          <div className="print-only mb-5 border-b border-black pb-2 text-xs text-black">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Ringkasan Materi UTS · FrontendLab</span>
              <span>
                {activeView === 'all'
                  ? 'Kompilasi Lengkap Modul M1–M7'
                  : `${activeModule?.code} · ${activeModule?.cpmk}`}
              </span>
            </div>
          </div>

          {/* Subtle Editorial Context Bar (Screen Only) */}
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
            <div className="flex items-center gap-2">
              {activeModule ? (
                <>
                  <span className="rounded-full border border-stone-200 bg-white px-2.5 py-0.5 font-medium text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
                    Modul {activeModule.code} dari 7
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-medium ${
                      activeModule.isUtsCore
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300'
                        : 'bg-stone-200/70 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    {activeModule.isUtsCore ? 'Lingkup Inti UTS (M1–M5)' : 'Materi Lanjut (M6–M7)'}
                  </span>
                </>
              ) : (
                <span className="rounded-full border border-stone-200 bg-white px-2.5 py-0.5 font-medium text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
                  Tampilan Kompilasi · Seluruh Modul (M1–M7)
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setRecallMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition ${
                  recallMode
                    ? 'border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-500/60 dark:bg-amber-500/20 dark:text-amber-200'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300'
                }`}
                title="Biarkan istilah terlihat dan buramkan penjelasannya untuk latihan hafalan"
              >
                {recallMode ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                <span>{recallMode ? 'Uji Hafalan: Aktif' : 'Mode Uji Hafalan'}</span>
              </button>

              {recallMode && (
                <button
                  type="button"
                  onClick={() => setRecallResetSeed((s) => s + 1)}
                  className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-2.5 py-0.5 font-medium text-stone-600 transition hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
                  title="Buramkan kembali semua penjelasan yang sudah dibuka"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Tutup Lagi</span>
                </button>
              )}

              {activeView !== 'all' && (
                <button
                  type="button"
                  onClick={() => handleSelectView('all')}
                  className="font-medium text-amber-700 underline-offset-4 hover:underline dark:text-amber-400"
                >
                  Lihat Semua Materi dalam Satu Halaman
                </button>
              )}
            </div>
          </div>

          {/* Article Content */}
          {activeView === 'all' ? (
            <div className="space-y-16">
              {MODULES.map((mod, idx) => (
                <article
                  key={mod.id}
                  id={mod.id}
                  className={idx > 0 ? 'print-module-break border-t border-stone-200 pt-12 dark:border-stone-800' : ''}
                >
                  <MarkdownRenderer
                    key={`${mod.id}-${recallMode}-${recallResetSeed}`}
                    content={mod.content}
                    recallMode={recallMode}
                  />
                </article>
              ))}
            </div>
          ) : (
            activeModule && (
              <>
                <article id={activeModule.id}>
                  <MarkdownRenderer
                    key={`${activeModule.id}-${recallMode}-${recallResetSeed}`}
                    content={activeModule.content}
                    recallMode={recallMode}
                  />
                </article>
                <InlineConceptLab moduleId={activeModule.id} />
                <InlineModuleQuiz moduleId={activeModule.id} />
              </>
            )
          )}

          {/* Previous / Next Module Footer Navigation */}
          {activeModule && (
            <nav
              className="no-print mt-12 grid grid-cols-1 gap-3 border-t border-stone-200 pt-6 sm:grid-cols-2 dark:border-stone-800"
              aria-label="Navigasi antarmodul"
            >
              <div>
                {prevModule && (
                  <button
                    type="button"
                    onClick={() => handleSelectView(prevModule.id)}
                    className="group flex w-full items-center gap-3 rounded-xl border border-stone-200 bg-white p-4 text-left transition hover:border-stone-300 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-700 dark:hover:bg-stone-800/80"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0 text-stone-400 transition group-hover:-translate-x-0.5 group-hover:text-stone-700 dark:group-hover:text-stone-200" />
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-stone-400">
                        Sebelumnya · {prevModule.code}
                      </span>
                      <span className="block truncate text-sm font-semibold text-stone-800 dark:text-stone-100">
                        {prevModule.shortTitle}
                      </span>
                    </div>
                  </button>
                )}
              </div>

              <div>
                {nextModule && (
                  <button
                    type="button"
                    onClick={() => handleSelectView(nextModule.id)}
                    className="group flex w-full items-center justify-end gap-3 rounded-xl border border-stone-200 bg-white p-4 text-right transition hover:border-stone-300 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-700 dark:hover:bg-stone-800/80"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-stone-400">
                        Berikutnya · {nextModule.code}
                      </span>
                      <span className="block truncate text-sm font-semibold text-stone-800 dark:text-stone-100">
                        {nextModule.shortTitle}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-stone-700 dark:group-hover:text-stone-200" />
                  </button>
                )}
              </div>
            </nav>
          )}
        </main>
      </div>
    </div>
  );
}
