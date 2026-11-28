import { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { MODULE_QUICK_QUIZZES } from '../data/interactiveContent';

export default function InlineModuleQuiz({ moduleId }) {
  const questions = MODULE_QUICK_QUIZZES[moduleId] || [];
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    setAnswers({});
  }, [moduleId]);

  if (!questions.length) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <section className="no-print mt-6 rounded-xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900/70">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-amber-700 dark:text-amber-400" />
          <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            Cek Pemahaman Cepat ({correctCount}/{questions.length} benar)
          </h3>
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Ulangi
          </button>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          return (
            <div key={q.id} className="space-y-2 text-xs">
              <p className="font-semibold text-stone-900 dark:text-stone-100">
                {idx + 1}. {q.question}
              </p>
              <div className="space-y-1.5">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRight = optIdx === q.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition ${
                        isAnswered
                          ? isRight
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-200'
                            : isPicked
                              ? 'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-500/15 dark:text-rose-200'
                              : 'border-stone-200 bg-stone-50/40 text-stone-500 dark:border-stone-800 dark:bg-stone-950/30'
                          : 'border-stone-200 bg-stone-50/60 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800/50 dark:text-stone-200'
                      }`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                      {isAnswered && isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <p className="rounded-lg bg-stone-100 px-3 py-2 text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
