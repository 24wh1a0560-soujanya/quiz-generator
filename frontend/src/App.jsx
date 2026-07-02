import React, { useState, useCallback } from 'react';
import Upload from './components/Upload';
import QuizConfig from './components/QuizConfig';
import Quiz from './components/Quiz';
import Results from './components/Results';

export default function App() {
  const [step, setStep] = useState('upload'); // upload | config | quiz | results
  const [slideContent, setSlideContent] = useState('');
  const [slideCount, setSlideCount] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [difficulty, setDifficulty] = useState('medium');
  const [answers, setAnswers] = useState({});
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  }, []);

  const handlePPTUploaded = useCallback((content, count) => {
    setSlideContent(content);
    setSlideCount(count);
    setStep('config');
  }, []);

  const handleGenerateQuiz = useCallback((quizQuestions, selectedDifficulty) => {
    // Shuffle questions for variety
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    // Shuffle options within each question
    const withShuffledOptions = shuffled.map(q => {
      const correctAnswer = q.options[q.correctAnswer];
      const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);
      const newCorrectIndex = shuffledOptions.indexOf(correctAnswer);
      return {
        ...q,
        options: shuffledOptions,
        correctAnswer: newCorrectIndex,
      };
    });
    setQuestions(withShuffledOptions);
    setDifficulty(selectedDifficulty);
    setAnswers({});
    setStep('quiz');
  }, []);

  const handleQuizComplete = useCallback((userAnswers) => {
    setAnswers(userAnswers);
    setStep('results');
  }, []);

  const handleRetake = useCallback(() => {
    setAnswers({});
    setStep('quiz');
  }, []);

  const handleUploadNew = useCallback(() => {
    setSlideContent('');
    setSlideCount(0);
    setQuestions([]);
    setAnswers({});
    setStep('upload');
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-100 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/25">
                <span className="text-white text-xl font-bold">Q</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Quiz Generator</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 -mt-0.5">AI-Powered from PowerPoint</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Step indicator */}
              <div className="hidden sm:flex items-center gap-2 text-sm">
                {['Upload', 'Configure', 'Quiz', 'Results'].map((s, i) => {
                  const steps = ['upload', 'config', 'quiz', 'results'];
                  const currentIdx = steps.indexOf(step);
                  const isActive = i <= currentIdx;
                  const isCurrent = steps[i] === step;
                  return (
                    <div key={s} className="flex items-center gap-2">
                      {i > 0 && (
                        <div className={`w-6 h-0.5 ${isActive ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`} />
                      )}
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all ${
                        isCurrent
                          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-semibold'
                          : isActive
                            ? 'text-primary-600 dark:text-primary-400'
                            : 'text-gray-400 dark:text-gray-500'
                      }`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                          isCurrent
                            ? 'bg-primary-600 text-white'
                            : isActive
                              ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                        }`}>{i + 1}</span>
                        <span className="hidden lg:inline">{s}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Dark mode toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="card p-6 sm:p-8">
          {step === 'upload' && (
            <Upload onPPTUploaded={handlePPTUploaded} />
          )}
          {step === 'config' && (
            <QuizConfig
              slideContent={slideContent}
              slideCount={slideCount}
              onGenerateQuiz={handleGenerateQuiz}
            />
          )}
          {step === 'quiz' && (
            <Quiz
              questions={questions}
              onQuizComplete={handleQuizComplete}
            />
          )}
          {step === 'results' && (
            <Results
              questions={questions}
              answers={answers}
              onRetake={handleRetake}
              onUploadNew={handleUploadNew}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-gray-400 dark:text-gray-500">
        <p>AI-Powered Quiz Generator &copy; 2026</p>
      </footer>
    </div>
  );
}