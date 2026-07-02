import React, { useState } from 'react';
import { generateQuiz } from '../api';

const DIFFICULTIES = [
  { value: 'simple', label: 'Simple', desc: 'Basic recall and recognition questions', color: 'green' },
  { value: 'medium', label: 'Medium', desc: 'Comprehension and application questions', color: 'yellow' },
  { value: 'complex', label: 'Complex', desc: 'Analysis and critical thinking questions', color: 'red' },
];

export default function QuizConfig({ slideContent, slideCount, onGenerateQuiz }) {
  const [questionCount, setQuestionCount] = useState(10);
  const [difficulty, setDifficulty] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await generateQuiz(slideContent, difficulty, questionCount);
      onGenerateQuiz(result.questions, difficulty);
    } catch (err) {
      const msg = err.response?.data?.detail || err.message || 'Failed to generate quiz. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/25">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Configure Your Quiz
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Customize the quiz settings for your presentation
        </p>
      </div>

      {/* Slide info */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-xl p-4 border border-primary-100 dark:border-primary-800/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/40 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              PowerPoint Content Loaded
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {slideCount} slide{slideCount !== 1 ? 's' : ''} detected • Content extracted successfully
            </p>
          </div>
        </div>
      </div>

      {/* Content preview */}
      <details className="group">
        <summary className="text-sm font-medium text-gray-600 dark:text-gray-400 cursor-pointer hover:text-gray-800 dark:hover:text-gray-200 transition-colors flex items-center gap-1">
          <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          Preview extracted content
        </summary>
        <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl max-h-40 overflow-y-auto text-xs text-gray-600 dark:text-gray-400 font-mono whitespace-pre-wrap">
          {slideContent.slice(0, 1000)}{slideContent.length > 1000 ? '...' : ''}
        </div>
      </details>

      {/* Question count */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Number of Questions
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="5"
            max="30"
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
            className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-primary-600"
          />
          <span className="w-12 h-10 flex items-center justify-center bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-bold rounded-lg text-lg">
            {questionCount}
          </span>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1 px-1">
          <span>5</span>
          <span>30</span>
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Difficulty Level
        </label>
        <div className="grid grid-cols-3 gap-3">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.value}
              onClick={() => setDifficulty(d.value)}
              className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                difficulty === d.value
                  ? `border-primary-500 bg-primary-50 dark:bg-primary-900/30 shadow-md`
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800'
              }`}
            >
              <div className={`text-sm font-bold mb-1 ${
                difficulty === d.value ? 'text-primary-700 dark:text-primary-300' : 'text-gray-700 dark:text-gray-300'
              }`}>
                {d.label}
              </div>
              <div className={`text-xs ${difficulty === d.value ? 'text-primary-500' : 'text-gray-400'}`}>
                {d.desc}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="btn-primary w-full flex items-center justify-center gap-2 text-lg py-4"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Generating Quiz with AI...
          </>
        ) : (
          <>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Generate Quiz
          </>
        )}
      </button>

      {/* Loading tips */}
      {loading && (
        <div className="text-center text-sm text-gray-400 dark:text-gray-500 animate-pulse">
          <p>Creating {questionCount} {difficulty} questions from your slides...</p>
          <p className="text-xs mt-1">This may take 15-30 seconds</p>
        </div>
      )}
    </div>
  );
}