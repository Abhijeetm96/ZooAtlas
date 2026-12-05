import React, { useState, useEffect } from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw, Video, ExternalLink } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function ExamQuizPanel({ questions = [], unitTitle = '', videoQuery = '' }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [questions]);

  if (!questions.length) return null;

  const score = questions.reduce(
    (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              CBT Mock Quiz &amp; 2-Mark Exam Practice
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {unitTitle ? `${unitTitle} · ` : ''}
              {questions.length} high-yield university questions
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {videoQuery && (
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(videoQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
            >
              <Video className="w-3.5 h-3.5" />
              Watch Video Lectures
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          {submitted && (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Quiz
            </button>
          )}
        </div>
      </div>

      <div className="p-5 space-y-5">
        {submitted && (
          <div className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm font-bold text-indigo-950 dark:text-indigo-200">
              Your Score: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
            </div>
            <div className="text-xs text-indigo-700 dark:text-indigo-300">
              Review the highlighted explanations below to lock in key exam facts.
            </div>
          </div>
        )}

        {questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          return (
            <div
              key={qIdx}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50/40 dark:bg-slate-950/30"
            >
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                {qIdx + 1}. <FormattedText text={q.question} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isCorrect = q.correctIndex === oIdx;

                  let optStyle =
                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-500';
                  if (!submitted && isPicked) {
                    optStyle =
                      'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-100 font-semibold';
                  } else if (submitted) {
                    if (isCorrect) {
                      optStyle =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isPicked && !isCorrect) {
                      optStyle =
                        'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                      }
                      className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${optStyle}`}
                    >
                      <span><FormattedText text={opt} /></span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {submitted && isPicked && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && q.explanation && (
                <div className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-lg px-3 py-2 border border-slate-200/80 dark:border-slate-800">
                  <strong className="text-teal-700 dark:text-teal-400">Explanation: </strong>
                  <FormattedText text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}

        {!submitted && (
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-500">
              Answered {answeredCount} of {questions.length}
            </span>
            <button
              type="button"
              disabled={answeredCount < questions.length}
              onClick={() => setSubmitted(true)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-40 cursor-pointer"
            >
              Submit &amp; Check Answers
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExamQuizPanel;
