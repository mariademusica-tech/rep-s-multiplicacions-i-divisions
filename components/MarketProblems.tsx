import React, { useState } from 'react';
import { Button } from './Button';
import { MARKET_PROBLEMS } from '../constants';
import { MarketProblem } from '../types';

interface MarketProblemsProps {
  onFinish: (score: number) => void;
  onExit: () => void;
}

export const MarketProblems: React.FC<MarketProblemsProps> = ({ onFinish, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const problem: MarketProblem = MARKET_PROBLEMS[currentIndex];

  const handleOptionClick = (option: number) => {
    if (showExplanation) return;
    
    setSelectedOption(option);
    const correct = option === problem.correctAnswer;
    setIsCorrect(correct);
    setShowExplanation(true);
    
    if (correct) {
      setScore(s => s + 50);
    }
  };

  const nextProblem = () => {
    if (currentIndex < MARKET_PROBLEMS.length - 1) {
      setCurrentIndex(c => c + 1);
      setShowExplanation(false);
      setSelectedOption(null);
    } else {
      onFinish(score);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto p-4">
      <div className="w-full mb-4 flex justify-between items-end">
        <h2 className="text-2xl font-bold text-slate-700 handwritten">El Mercat de la Vila</h2>
        <span className="text-emerald-600 font-bold bg-emerald-100 px-3 py-1 rounded-full">
          Problema {currentIndex + 1}/{MARKET_PROBLEMS.length}
        </span>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg w-full border-b-8 border-emerald-100 relative">
        <div className="absolute -top-6 -left-6 bg-amber-400 text-5xl p-4 rounded-full shadow-lg transform rotate-12">
          {problem.imageEmoji}
        </div>
        
        <div className="mt-8 mb-8 text-2xl font-medium text-slate-700 leading-relaxed">
          {problem.text}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {problem.options.map((opt, idx) => {
            let btnVariant: 'outline' | 'primary' | 'danger' = 'outline';
            if (showExplanation) {
              if (opt === problem.correctAnswer) btnVariant = 'primary';
              else if (opt === selectedOption) btnVariant = 'danger';
            }

            return (
              <Button
                key={idx}
                variant={btnVariant}
                onClick={() => handleOptionClick(opt)}
                disabled={showExplanation}
                className="w-full text-xl"
              >
                {opt} {problem.unit}
              </Button>
            );
          })}
        </div>

        {showExplanation && (
          <div className={`mt-6 p-4 rounded-xl ${isCorrect ? 'bg-emerald-50' : 'bg-rose-50'} border-l-4 ${isCorrect ? 'border-emerald-500' : 'border-rose-500'} animate-fade-in`}>
            <h3 className={`font-bold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'} mb-2`}>
              {isCorrect ? 'Molt bé! 🎉' : 'Vaja... Repassem-ho 🤔'}
            </h3>
            <p className="text-slate-700">{problem.explanation}</p>
            <div className="mt-4 flex justify-end">
              <Button onClick={nextProblem} size="sm" variant="secondary">
                {currentIndex === MARKET_PROBLEMS.length - 1 ? 'Acabar' : 'Següent'}
              </Button>
            </div>
          </div>
        )}
      </div>
      
      <Button variant="outline" onClick={onExit} className="mt-8 text-sm">
        Sortir
      </Button>
    </div>
  );
};