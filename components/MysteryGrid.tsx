import React, { useState, useEffect } from 'react';
import { Button } from './Button';

interface MysteryGridProps {
  onFinish: (score: number) => void;
  onExit: () => void;
}

export const MysteryGrid: React.FC<MysteryGridProps> = ({ onFinish, onExit }) => {
  // A 3x3 grid logic where outer numbers are factors and inner are products
  // Simplified for UI: Missing Factor Logic
  // Structure: 
  //   X  |  A  |  B  
  //  --------------
  //   C  | CA  | CB
  //   D  | DA  | DB
  // We hide some A, B, C, D or inner products.

  const [cells, setCells] = useState<any[]>([]);
  const [selectedCell, setSelectedCell] = useState<number | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);

  const generateLevel = (lvl: number) => {
    // Generate factors
    const f1 = Math.floor(Math.random() * 8) + 2;
    const f2 = Math.floor(Math.random() * 8) + 2;
    const f3 = Math.floor(Math.random() * 8) + 2;
    const f4 = Math.floor(Math.random() * 8) + 2;

    // Grid layout:
    // [X] [f1] [f2]
    // [f3] [p1] [p2]
    // [f4] [p3] [p4]
    
    const p1 = f1 * f3;
    const p2 = f2 * f3;
    const p3 = f1 * f4;
    const p4 = f2 * f4;

    const data = [
      { id: 0, val: 'X', type: 'label', locked: true }, 
      { id: 1, val: f1, type: 'factor', locked: Math.random() > 0.5 },
      { id: 2, val: f2, type: 'factor', locked: Math.random() > 0.5 },
      { id: 3, val: f3, type: 'factor', locked: Math.random() > 0.5 },
      { id: 4, val: p1, type: 'product', locked: true }, // Products usually visible to find factors
      { id: 5, val: p2, type: 'product', locked: Math.random() > 0.4 },
      { id: 6, val: f4, type: 'factor', locked: Math.random() > 0.5 },
      { id: 7, val: p3, type: 'product', locked: Math.random() > 0.4 },
      { id: 8, val: p4, type: 'product', locked: true },
    ];

    // Ensure at least one is hidden
    if (data.every(d => d.locked)) {
      data[1].locked = false;
    }

    setCells(data);
    setFeedbackMsg('');
    setSelectedCell(null);
  };

  useEffect(() => {
    generateLevel(level);
  }, [level]);

  const handleNumClick = (num: number) => {
    if (selectedCell === null) return;

    const newCells = [...cells];
    const target = newCells[selectedCell];
    
    if (target.val === num) {
      target.locked = true; // Reveal/Lock it
      target.isCorrect = true;
      setScore(s => s + 20);
      setFeedbackMsg('Correcte!');
      setSelectedCell(null);
      
      // Check win
      if (newCells.every(c => c.locked)) {
        setTimeout(() => {
            if (level < 5) {
                setLevel(l => l + 1);
            } else {
                onFinish(score + 100);
            }
        }, 1000);
      }
    } else {
      setScore(s => Math.max(0, s - 5));
      setFeedbackMsg('Prova una altra vegada...');
    }
    setCells(newCells);
  };

  const numberPad = Array.from({ length: 10 }, (_, i) => i + 1).concat(Array.from({length: 8}, (_, i) => (i+2)*10)); // 1-10 + 20,30..90

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-slate-700 handwritten">Repta de la Graella (Nivell {level}/5)</h2>
      
      <div className="grid grid-cols-3 gap-2 bg-slate-200 p-4 rounded-xl mb-6 shadow-inner">
        {cells.map((cell, idx) => {
            const isHeader = idx < 3 || idx % 3 === 0;
            const bgColor = isHeader ? 'bg-amber-200' : 'bg-white';
            
            return (
              <div 
                key={idx}
                onClick={() => !cell.locked && setSelectedCell(idx)}
                className={`
                  w-20 h-20 flex items-center justify-center text-2xl font-bold rounded-lg cursor-pointer transition-all
                  ${cell.locked ? `${bgColor} text-slate-800` : 'bg-slate-700 text-white animate-pulse'}
                  ${selectedCell === idx ? 'ring-4 ring-emerald-400 transform scale-105' : ''}
                `}
              >
                {cell.locked ? cell.val : '?'}
              </div>
            );
        })}
      </div>

      <div className="h-8 text-lg font-bold text-emerald-600 mb-4">{feedbackMsg}</div>

      <div className="bg-white p-4 rounded-xl shadow-md">
        <p className="text-center mb-2 text-sm text-slate-500">Selecciona una casella '?' i tria el número:</p>
        <div className="flex flex-wrap gap-2 justify-center max-w-md">
          {[...Array(12).keys()].map(n => n + 2).map((num) => (
             <button
               key={num}
               onClick={() => handleNumClick(num)}
               className="w-12 h-12 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold shadow-sm"
             >
               {num}
             </button>
          ))}
          {/* Add larger numbers often found in products */}
          {[15, 16, 18, 20, 24, 25, 30, 32, 35, 36, 40, 42, 45, 48, 49, 50, 56, 60, 64, 72, 81].map(num => (
              <button
              key={num}
              onClick={() => handleNumClick(num)}
              className="w-12 h-12 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold shadow-sm text-sm"
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <Button variant="outline" onClick={onExit} className="mt-8">
        Abandonar
      </Button>
    </div>
  );
};