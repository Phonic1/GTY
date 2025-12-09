import React, { useState } from 'react';
import { QUESTIONS } from '../constants';

const QuestionList: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 mb-20 px-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors text-slate-700 font-semibold text-lg"
      >
        <span>📝 See All Questions ({QUESTIONS.length})</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      <div 
        className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out ${
          isOpen ? 'max-h-[2000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <ul className="space-y-3">
            {QUESTIONS.map((q, idx) => (
              <li key={idx} className="flex items-start gap-3 text-slate-600">
                <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-sm font-bold">
                  {idx + 1}
                </span>
                <span className="text-lg leading-snug">{q}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default QuestionList;
