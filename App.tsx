import React, { useState } from 'react';
import { Button } from './components/Button';
import { SpeedChallenge } from './components/SpeedChallenge';
import { MarketProblems } from './components/MarketProblems';
import { MysteryGrid } from './components/MysteryGrid';
import { GameState } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [lastScore, setLastScore] = useState(0);

  const handleGameFinish = (score: number) => {
    setLastScore(score);
    setGameState(GameState.RESULTS);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.MENU:
        return (
          <div className="flex flex-col items-center gap-6 animate-fade-in-up">
            <div className="text-center mb-8">
              <h1 className="text-5xl md:text-6xl font-black text-emerald-600 drop-shadow-sm mb-2 handwritten tracking-wide">
                El Mercat Matemàtic
              </h1>
              <p className="text-slate-500 text-xl font-light">
                Aprèn, calcula i resol problemes rurals!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
              <div className="bg-white p-6 rounded-3xl shadow-lg border-b-8 border-emerald-500 flex flex-col items-center hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="text-6xl mb-4">⚡</div>
                <h3 className="text-2xl font-bold text-slate-700 mb-2">Càlcul Ràpid</h3>
                <p className="text-slate-500 text-center mb-6 flex-grow">
                  Demostra la teva velocitat amb les taules de multiplicar.
                </p>
                <Button onClick={() => setGameState(GameState.SPEED_CHALLENGE)} className="w-full">
                  Jugar
                </Button>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg border-b-8 border-amber-500 flex flex-col items-center hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="text-6xl mb-4">🛒</div>
                <h3 className="text-2xl font-bold text-slate-700 mb-2">Problemes</h3>
                <p className="text-slate-500 text-center mb-6 flex-grow">
                  Resol situacions reals del mercat: preus, quilos i més.
                </p>
                <Button onClick={() => setGameState(GameState.MARKET_PROBLEMS)} variant="secondary" className="w-full">
                  Començar
                </Button>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg border-b-8 border-sky-500 flex flex-col items-center hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="text-6xl mb-4">🧩</div>
                <h3 className="text-2xl font-bold text-slate-700 mb-2">Enigmes</h3>
                <p className="text-slate-500 text-center mb-6 flex-grow">
                  Descobreix els números amagats a la graella lògica.
                </p>
                <Button onClick={() => setGameState(GameState.MYSTERY_GRID)} variant="outline" className="w-full !bg-sky-50 hover:!bg-sky-100 !border-sky-300 !text-sky-700">
                  Investigar
                </Button>
              </div>
            </div>
            
            <div className="mt-12 p-4 bg-emerald-100 rounded-xl text-emerald-800 text-center max-w-md">
              <p className="font-bold">Docent:</p>
              <p className="text-sm">Activitat dissenyada per a Cicle Superior (10-12 anys) fomentant l'agilitat mental i la comprensió lectora.</p>
            </div>
          </div>
        );

      case GameState.SPEED_CHALLENGE:
        return <SpeedChallenge onFinish={handleGameFinish} onExit={() => setGameState(GameState.MENU)} />;

      case GameState.MARKET_PROBLEMS:
        return <MarketProblems onFinish={handleGameFinish} onExit={() => setGameState(GameState.MENU)} />;
        
      case GameState.MYSTERY_GRID:
        return <MysteryGrid onFinish={handleGameFinish} onExit={() => setGameState(GameState.MENU)} />;

      case GameState.RESULTS:
        return (
          <div className="flex flex-col items-center bg-white p-10 rounded-3xl shadow-2xl max-w-md w-full mx-4 text-center animate-pop-in">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-4xl font-bold text-slate-800 mb-2">Gran Treball!</h2>
            <p className="text-slate-500 mb-8">Has completat l'activitat.</p>
            
            <div className="bg-emerald-50 w-full py-6 rounded-xl mb-8 border-2 border-emerald-100">
              <span className="text-slate-500 text-sm uppercase font-bold tracking-wider">Puntuació Final</span>
              <div className="text-5xl font-black text-emerald-600">{lastScore}</div>
            </div>

            <Button onClick={() => setGameState(GameState.MENU)} size="lg" className="w-full">
              Tornar al Menú
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-emerald-50 flex flex-col">
      <nav className="w-full bg-white shadow-sm p-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span 
            onClick={() => setGameState(GameState.MENU)}
            className="font-bold text-xl text-emerald-700 cursor-pointer flex items-center gap-2 handwritten"
          >
            <span>🍏</span> El Mercat Matemàtic
          </span>
          {gameState !== GameState.MENU && gameState !== GameState.RESULTS && (
             <button 
               onClick={() => setGameState(GameState.MENU)}
               className="text-sm font-semibold text-slate-400 hover:text-rose-500 transition-colors"
             >
               Sortir
             </button>
          )}
        </div>
      </nav>

      <main className="flex-grow flex items-center justify-center p-4">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;