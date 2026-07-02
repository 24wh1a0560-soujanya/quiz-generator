import React, { useState, useEffect, useCallback, useRef } from 'react';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const TIMER_MINUTES = 30;

export default function Quiz({ questions, onQuizComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submittedQuestions, setSubmittedQuestions] = useState({});
  const [timeLeft, setTimeLeft] = useState(TIMER_MINUTES * 60);
  const [quizComplete, setQuizComplete] = useState(false);
  const timerRef = useRef(null);

  const totalQuestions = questions.length;

  // Timer
  useEffect(() => {
    if (quizComplete) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [quizComplete]);

  const handleFinish = useCallback(() => {
    clearInterval(timerRef.current);
    setQuizComplete(true);
    // Submit all unanswered as empty
    const finalAnswers = { ...answers };
    for (let i = 0; i < totalQuestions; i++) {
      if (!finalAnswers[i]) {
        finalAnswers[i] = -1; // unanswered
      }
    }
    onQuizComplete(finalAnswers);
  }, [answers, totalQuestions, onQuizComplete]);

  const handleAnswerSelect = (optionIndex) => {
    if (submittedQuestions[currentIndex]) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: optionIndex }));
  };

  const handleSubmitAnswer = () => {
    if (answers[currentIndex] === undefined) return;
    setSubmittedQuestions((prev) => ({ ...prev, [currentIndex]: true }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;
  const answeredCount = Object.keys(submittedQuestions).length;
  const timerWarning = timeLeft < 300; // less than 5 minutes

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Question {currentIndex + 1} of {totalQuestions}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {answeredCount} of {totalQuestions} answered
          </p>
        </div>
        {/* Timer */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 ${
          timerWarning
            ? 'timer-warning bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700'
            : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
        }`}>
          <svg className={`w-5 h-5 ${timerWarning ? 'text-red-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className={`font-bold text-lg ${timerWarning ? 'text-red-600 dark:text-red-400' : 'text-gray-700 dark:text-gray-300'}`}>
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question number badge */}
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-lg">
          Q{currentIndex + 1}
        </span>
        {submittedQuestions[currentIndex] && (
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-semibold rounded-lg flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            Answered
          </span>
        )}
      </div>

      {/* Question text */}
      <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-5 border border-gray-100 dark:border-gray-700/50">
        <p className="text-lg font-medium text-gray-900 dark:text-white leading-relaxed">
          {currentQ.question}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {currentQ.options.map((option, idx) => {
          const isSelected = answers[currentIndex] === idx;
          let btnClass = 'option-btn';
          if (submittedQuestions[currentIndex]) {
            btnClass += ' option-btn-disabled';
            if (idx === currentQ.correctAnswer) {
              btnClass += ' option-btn-correct';
            } else if (isSelected && idx !== currentQ.correctAnswer) {
              btnClass += ' option-btn-wrong';
            }
          } else if (isSelected) {
            btnClass += ' option-btn-selected';
          }

          return (
            <button
              key={idx}
              onClick={() => handleAnswerSelect(idx)}
              className={btnClass}
              disabled={!!submittedQuestions[currentIndex]}
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                  submittedQuestions[currentIndex] && idx === currentQ.correctAnswer
                    ? 'bg-green-500 text-white'
                    : submittedQuestions[currentIndex] && isSelected && idx !== currentQ.correctAnswer
                      ? 'bg-red-500 text-white'
                      : isSelected
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}>
                  {OPTION_LABELS[idx]}
                </span>
                <span className="flex-1">{option}</span>
                {submittedQuestions[currentIndex] && idx === currentQ.correctAnswer && (
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {submittedQuestions[currentIndex] && isSelected && idx !== currentQ.correctAnswer && (
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation (shown after submit) */}
      {submittedQuestions[currentIndex] && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <div className="flex items-start gap-2">
            <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-300 mb-1">Explanation</p>
              <p className="text-sm text-blue-600 dark:text-blue-400">{currentQ.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="btn-secondary flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Previous
        </button>

        <div className="flex items-center gap-3">
          {!submittedQuestions[currentIndex] ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={answers[currentIndex] === undefined}
              className="px-5 py-2.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Submit Answer
            </button>
          ) : currentIndex === totalQuestions - 1 ? (
            <button
              onClick={handleFinish}
              className="btn-primary flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Finish Quiz
            </button>
          ) : null}
        </div>

        <button
          onClick={handleNext}
          disabled={currentIndex === totalQuestions - 1}
          className="btn-secondary flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Quick navigation dots */}
      <div className="flex items-center justify-center gap-1.5 pt-4">
        {questions.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === currentIndex
                ? 'bg-primary-600 scale-125'
                : submittedQuestions[idx]
                  ? 'bg-green-500'
                  : answers[idx] !== undefined
                    ? 'bg-primary-300 dark:bg-primary-600'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
            }`}
            title={`Question ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}