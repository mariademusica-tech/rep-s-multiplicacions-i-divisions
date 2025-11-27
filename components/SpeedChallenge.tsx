import React, { useState, useEffect, useRef } from 'react';
import { Button } from './Button';
import { GameState } from '../types';

interface SpeedChallengeProps {
  onFinish: (score: number) => void;
  onExit: () => void;
}

export const SpeedChallenge: React.FC<SpeedChallengeProps> = ({ onFinish, onExit }) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [factorA, setFactorA] = useState(0);
  const [factorB, setFactorB] = useState(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');
  const [streak, setStreak] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);

  const generateProblem = () => {
    // Cicle Superior logic: Mix of simple tables and extended tables (e.g., 12x5, 15x2)
    const difficultyRoll = Math.random();
    let a, b;
    
    if (difficultyRoll > 0.7) {
      // Harder: one factor up to 15, one up to 9
      a = Math.floor(Math.random() * 14) + 2; 
      b = Math.floor(Math.random() * 8) + 2;
    } else {
      // Standard tables 2-9
      a = Math.floor(Math.random() * 8) + 2;
      b = Math.floor(Math.random() * 8) + 2;
    }
    
    setFactorA(a);
    setFactorB(b);
    setInput('');
  };

  useEffect(() => {
    generateProblem();
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Focus input on mount
    setTimeout(() => inputRef.current?.focus(), 100);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeLeft === 0) {
      onFinish(score);
    }
  }, [timeLeft, score, onFinish]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(input);
    const correct = factorA * factorB;

    if (val === correct) {
      setScore(s => s + 10 + (streak * 2));
      setStreak(s => s + 1);
      setFeedback('correct');
      setTimeout(() => setFeedback('none'), 500);
      generateProblem();
    } else {
      setStreak(0);
      setFeedback('incorrect');
      setInput('');
      setTimeout(() => setFeedback('none'), 500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-4">
      <div className="w-full flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="text-2xl font-bold text-emerald-600">Punts: {score}</div>
        <div className="text-xl font-bold text-amber-500">🔥 Ratxa: {streak}</div>
        <div className={`text-2xl font-bold ${timeLeft < 10 ? 'text-rose-500 animate-pulse' : 'text-slate-600'}`}>
          ⏳ {timeLeft}s
        </div>
      </div>

      <div className="bg-slate-800 p-8 rounded-3xl shadow-xl w-full text-center relative overflow-hidden">
        {feedback === 'correct' && (
          <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center z-10">
            <span className="text-6xl animate-bounce">✨</span>
          </div>
        )}
        {feedback === 'incorrect' && (
          <div className="absolute inset-0 bg-rose-500/20 flex items-center justify-center z-10">
            <span className="text-6xl animate-shake">❌</span>
          </div>
        )}
        
        <div className="text-white text-lg mb-4 opacity-70 handwritten">Calcula ràpid!</div>
        <div className="text-7xl font-bold text-white mb-8 tracking-wider">
          {factorA} <span className="text-emerald-400">×</span> {factorB}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-4 justify-center">
          <input
            ref={inputRef}
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-48 text-center text-5xl font-bold p-4 rounded-xl border-4 border-slate-600 focus:border-emerald-400 bg-slate-700 text-white outline-none"
            placeholder="?"
            autoFocus
          />
          <Button type="submit" variant="primary" size="lg">Envia</Button>
        </form>
      </div>

      <Button variant="outline" onClick={onExit} className="mt-8">
        Tornar al Menú
      </Button>
    </div>
  );
};