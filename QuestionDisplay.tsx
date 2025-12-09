import React from 'react';

interface QuestionDisplayProps {
  question: string | null;
  onNext: () => void;
}

const QuestionDisplay: React.FC<QuestionDisplayProps> = ({ question, onNext }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 mb-8">
      <div 
        className="relative bg-white rounded-3xl shadow-[0_10px_20px_rgba(0,0,0,0.05)] border-4 border-blue-100 p-8 md:p-12 min-h-[300px] flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-[0_15px_30px_rgba(33,150,243,0.1)]"
      >
        {/* Decorative elements */}
        <div className="absolute top-4 left-4 text-4xl opacity-20 select-none">✨</div>
        <div className="absolute bottom-4 right-4 text-4xl opacity-20 select-none">🌟</div>

        {question ? (
          <div key={question} className="fade-in">
            <h2 className="text-3xl md:text-5xl font-semibold text-slate-800 leading-tight">
              {question}
            </h2>
          </div>
        ) : (
          <div className="fade-in flex flex-col items-center gap-4">
             <div className="text-6xl mb-2">👋</div>
            <h2 className="text-2xl md:text-4xl font-medium text-slate-500">
              Welcome to M6! <br/> Click the button below to start.
            </h2>
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={onNext}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-xl md:text-2xl font-bold text-white transition-all duration-200 bg-blue-500 rounded-full hover:bg-blue-600 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg shadow-blue-500/30"
        >
          {question ? "Next Question 🎲" : "Start Quest 🚀"}
        </button>
      </div>
    </div>
  );
};

export default QuestionDisplay;
