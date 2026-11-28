import { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { MODULE_QUICK_QUIZZES } from '../data/interactiveContent';

function isQuestionAnswered(q, answer) {
  if (q.multi) {
    return Boolean(answer?.submitted);
  }
  return answer !== undefined;
}

function isQuestionCorrect(q, answer) {
  if (q.multi) {
    if (!answer?.submitted) return false;
    const picked = answer.selected || [];
    const expected = q.correctIndices || [];
    return (
      picked.length === expected.length &&
      expected.every((idx) => picked.includes(idx))
    );
  }
  return answer === q.correctIndex;
}

export default function InlineModuleQuiz({ moduleId }) {
  const questions = MODULE_QUICK_QUIZZES[moduleId] || [];
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    setAnswers({});
  }, [moduleId]);

  if (!questions.length) return null;

  const answeredCount = questions.filter((q) => isQuestionAnswered(q, answers[q.id])).length;
  const correctCount = questions.filter((q) => isQuestionCorrect(q, answers[q.id])).length;

  const toggleMultiOption = (qId, optIdx) => {
    setAnswers((prev) => {
      const current = prev[qId] || { selected: [], submitted: false };
      if (current.submitted) return prev;
      const exists = current.selected.includes(optIdx);
      const nextSelected = exists
        ? current.selected.filter((i) => i !== optIdx)
        : [...current.selected, optIdx];
      return { ...prev, [qId]: { selected: nextSelected, submitted: false } };
    });
  };

  const submitMulti = (qId) => {
    setAnswers((prev) => {
      const current = prev[qId] || { selected: [], submitted: false };
      return { ...prev, [qId]: { ...current, submitted: true } };
    });
  };

  return (
    <section className="no-print mt-6 rounded-xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900/70">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-amber-700 dark:text-amber-400" />
          <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            Cek Pemahaman Cepat · {moduleId.toUpperCase()} ({correctCount}/{questions.length} benar)
          </h3>
        </div>
        {(answeredCount > 0 || Object.keys(answers).length > 0) && (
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

      <div className="space-y-6">
        {questions.map((q, idx) => {
          const answer = answers[q.id];
          const isAnswered = isQuestionAnswered(q, answer);

          return (
            <div key={q.id} className="space-y-2 text-xs">
              <p className="font-semibold leading-relaxed text-stone-900 dark:text-stone-100">
                {idx + 1}. {q.question}
              </p>

              {q.code && (
                <pre className="overflow-x-auto rounded-lg border border-stone-200 bg-stone-50 p-3 font-mono text-[11px] leading-relaxed text-stone-800 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200">
                  <code>{q.code}</code>
                </pre>
              )}

              <div className="space-y-1.5">
                {q.options.map((opt, optIdx) => {
                  const isPicked = q.multi
                    ? Boolean(answer?.selected?.includes(optIdx))
                    : answer === optIdx;
                  const isRight = q.multi
                    ? Boolean(q.correctIndices?.includes(optIdx))
                    : optIdx === q.correctIndex;

                  let styleClass =
                    'border-stone-200 bg-stone-50/60 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800/50 dark:text-stone-200';
                  if (isAnswered) {
                    if (isRight) {
                      styleClass =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-200';
                    } else if (isPicked) {
                      styleClass =
                        'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-500/15 dark:text-rose-200';
                    } else {
                      styleClass =
                        'border-stone-200 bg-stone-50/40 text-stone-500 dark:border-stone-800 dark:bg-stone-950/30';
                    }
                  } else if (q.multi && isPicked) {
                    styleClass =
                      'border-amber-500 bg-amber-50/80 text-stone-900 dark:border-amber-400 dark:bg-amber-500/15 dark:text-amber-100';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        q.multi
                          ? toggleMultiOption(q.id, optIdx)
                          : setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition ${styleClass}`}
                    >
                      <span className="flex items-center gap-2">
                        {q.multi && (
                          <span
                            className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                              isPicked
                                ? 'border-amber-600 bg-amber-600 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-stone-950'
                                : 'border-stone-300 bg-white dark:border-stone-600 dark:bg-stone-900'
                            }`}
                          >
                            {isPicked ? '✓' : ''}
                          </span>
                        )}
                        <span>{opt}</span>
                      </span>
                      {isAnswered && isRight && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {isAnswered && isPicked && !isRight && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {q.multi && !isAnswered && (
                <button
                  type="button"
                  disabled={!answer?.selected?.length}
                  onClick={() => submitMulti(q.id)}
                  className="rounded-lg bg-stone-900 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-amber-500 dark:text-stone-950"
                >
                  Periksa Jawaban
                </button>
              )}

              {isAnswered && (
                <p className="rounded-lg bg-stone-100 px-3 py-2 leading-relaxed text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                  <strong>Pembahasan:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
