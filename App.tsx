import React, { useState, useCallback } from 'react';
import { QUESTIONS } from './constants';
import QuestionDisplay from './components/QuestionDisplay';
import QuestionList from './components/QuestionList';

// Lucide icons for visual flair (simulated with SVG if not available, but using text/emoji for simplicity as per requirements)

const App: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  // Set of indices that have been shown
  const [shownIndices, setShownIndices] = useState<Set<number>>(new Set());

  const pickRandomQuestion = useCallback(() => {
    // Basic randomization logic
    // We want to avoid immediate repetition if possible
    let newIndex = Math.floor(Math.random() * QUESTIONS.length);

    // If we have seen at least one question and the list has more than 1 item,
    // ensure we don't pick the exact same one again immediately.
    if (QUESTIONS.length > 1 && currentQuestionIndex !== null) {
      while (newIndex === currentQuestionIndex) {
        newIndex = Math.floor(Math.random() * QUESTIONS.length);
      }
    }

    setCurrentQuestionIndex(newIndex);
    setShownIndices(prev => {
      const newSet = new Set(prev);
      newSet.add(newIndex);
      return newSet;
    });
  }, [currentQuestionIndex]);

  return (
    <div className="min-h-screen flex flex-col bg-yellow-50">
      {/* Header */}
      <header className="pt-8 pb-4 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-500 tracking-tight drop-shadow-sm mb-2">
          M6 Question Quest
        </h1>
        <p className="text-slate-500 text-lg md:text-xl font-medium">
          Let's get to know each other! 🎈
        </p>
      </header>

      {/* Main Content Area - Pushes footer down */}
      <main className="flex-grow flex flex-col items-center justify-center py-6">
        
        {/* Stats Counter (Optional but Nice) */}
        <div className="mb-6 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-slate-600 font-semibold text-sm border border-slate-200">
          <span>📊 Questions used:</span>
          <span className="text-blue-500">{shownIndices.size}</span>
          <span>/</span>
          <span>{QUESTIONS.length}</span>
        </div>

        <QuestionDisplay 
          question={currentQuestionIndex !== null ? QUESTIONS[currentQuestionIndex] : null}
          onNext={pickRandomQuestion}
        />
        
        <QuestionList />

      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-400 text-sm font-medium">
        <p>Made with 💙 for M6</p>
      </footer>
    </div>
  );
};

export default App;
