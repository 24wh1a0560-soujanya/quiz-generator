import React, { useMemo } from 'react';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function Results({ questions, answers, onRetake, onUploadNew }) {
  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    questions.forEach((q, idx) => {
      const userAnswer = answers[idx];
      if (userAnswer === undefined || userAnswer === -1) {
        unanswered++;
      } else if (userAnswer === q.correctAnswer) {
        correct++;
      } else {
        wrong++;
      }
    });

    const total = questions.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    return { correct, wrong, unanswered, total, percentage };
  }, [questions, answers]);

  const getScoreColor = () => {
    if (stats.percentage >= 80) return 'text-green-600 dark:text-green-400';
    if (stats.percentage >= 50) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreBg = () => {
    if (stats.percentage >= 80) return 'from-green-500 to-emerald-600';
    if (stats.percentage >= 50) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-rose-600';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className={`w-20 h-20 bg-gradient-to-br ${getScoreBg()} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
          <span className="text-3xl font-bold text-white">{stats.percentage}%</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
          Quiz Complete!
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Here's how you performed
        </p>
      </div>

      {/* Score card */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 text-center border border-green-200 dark:border-green-800/30">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.correct}</div>
          <div className="text-xs text-green-600 dark:text-green-400 font-medium mt-1">Correct</div>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 text-center border border-red-200 dark:border-red-800/30">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.wrong}</div>
          <div className="text-xs text-red-600 dark:text-red-400 font-medium mt-1">Wrong</div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">{stats.unanswered}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-1">Unanswered</div>
        </div>
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 text-center border border-primary-200 dark:border-primary-800/30">
          <div className={`text-2xl font-bold ${getScoreColor()}`}>{stats.percentage}%</div>
          <div className="text-xs text-primary-600 dark:text-primary-400 font-medium mt-1">Score</div>
        </div>
      </div>

      {/* Score bar */}
      <div className="progress-bar h-4">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${getScoreBg()} transition-all duration-1000`}
          style={{ width: `${stats.percentage}%` }}
        />
      </div>

      {/* Detailed review */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Detailed Review
        </h3>

        <div className="space-y-4">
          {questions.map((q, idx) => {
            const userAnswer = answers[idx];
            const isCorrect = userAnswer === q.correctAnswer;
            const isUnanswered = userAnswer === undefined || userAnswer === -1;

            return (
              <div
                key={idx}
                className={`rounded-xl border-2 p-4 transition-all ${
                  isUnanswered
                    ? 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50'
                    : isCorrect
                      ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10'
                      : 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/10'
                }`}
              >
                {/* Question header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-bold rounded">
                      Q{idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {q.question}
                    </span>
                  </div>
                  <div className="flex-shrink-0">
                    {isUnanswered ? (
                      <span className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs font-bold rounded">
                        Skipped
                      </span>
                    ) : isCorrect ? (
                      <span className="px-2 py-0.5 bg-green-200 dark:bg-green-800 text-green-700 dark:text-green-300 text-xs font-bold rounded flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                        Correct
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-red-200 dark:bg-red-800 text-red-700 dark:text-red-300 text-xs font-bold rounded flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Wrong
                      </span>
                    )}
                  </div>
                </div>

                {/* Options */}
                <div className="space-y-1.5 mb-3">
                  {q.options.map((option, optIdx) => {
                    const isCorrectOption = optIdx === q.correctAnswer;
                    const isUserOption = optIdx === userAnswer;
                    let optionClass = 'px-3 py-2 rounded-lg text-sm border ';

                    if (isCorrectOption) {
                      optionClass += 'border-green-300 dark:border-green-700 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200';
                    } else if (isUserOption && !isCorrect) {
                      optionClass += 'border-red-300 dark:border-red-700 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200';
                    } else {
                      optionClass += 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300';
                    }

                    return (
                      <div key={optIdx} className={optionClass}>
                        <div className="flex items-center gap-2">
                          <span className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold ${
                            isCorrectOption
                              ? 'bg-green-500 text-white'
                              : isUserOption && !isCorrect
                                ? 'bg-red-500 text-white'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                          }`}>
                            {OPTION_LABELS[optIdx]}
                          </span>
                          <span className="flex-1">{option}</span>
                          {isCorrectOption && (
                            <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                          {isUserOption && !isCorrect && (
                            <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800/30">
                  <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-0.5">Explanation</p>
                      <p className="text-xs text-blue-600 dark:text-blue-400 leading-relaxed">{q.explanation}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          onClick={onRetake}
          className="btn-primary flex-1 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Retake Quiz
        </button>
        <button
          onClick={onUploadNew}
          className="btn-secondary flex-1 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          Upload New PPT
        </button>
      </div>
    </div>
  );
}