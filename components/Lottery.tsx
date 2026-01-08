
import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCwIcon, CheckIcon } from './icons';

interface LotteryProps {
  names: string[];
}

const Lottery: React.FC<LotteryProps> = ({ names }) => {
  const [winner, setWinner] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [allowRepeats, setAllowRepeats] = useState(false);
  const [drawnNames, setDrawnNames] = useState<string[]>([]);
  const [currentName, setCurrentName] = useState('');

  const availableNames = allowRepeats ? names : names.filter(name => !drawnNames.includes(name));

  const resetLottery = useCallback(() => {
    setWinner(null);
    setDrawnNames([]);
    setIsDrawing(false);
    setCurrentName('');
  }, []);

  useEffect(() => {
    resetLottery();
  }, [names, allowRepeats, resetLottery]);

  const startDraw = () => {
    if (availableNames.length === 0) {
      setWinner('All names have been drawn!');
      return;
    }
    setIsDrawing(true);
    setWinner(null);

    let drawCount = 0;
    const totalDuration = 3000; // 3 seconds
    const intervalTime = 50;
    const maxDraws = totalDuration / intervalTime;

    const interval = setInterval(() => {
      drawCount++;
      const randomIndex = Math.floor(Math.random() * availableNames.length);
      setCurrentName(availableNames[randomIndex]);

      if (drawCount > maxDraws) {
        clearInterval(interval);
        const finalWinner = availableNames[Math.floor(Math.random() * availableNames.length)];
        setWinner(finalWinner);
        setCurrentName(finalWinner);
        setDrawnNames(prev => [...prev, finalWinner]);
        setIsDrawing(false);
      }
    }, intervalTime);
  };
  
  const winnerDisplayClass = isDrawing ? 'text-4xl md:text-5xl font-bold text-indigo-400 transition-all duration-100' : 'text-4xl md:text-5xl font-bold text-yellow-400 scale-110 transition-all duration-300';

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      <div className="relative w-full h-40 bg-slate-900 rounded-lg flex items-center justify-center overflow-hidden border-2 border-slate-700">
        <div className="absolute inset-0 bg-grid-slate-700/30 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0))]"></div>
        {winner || isDrawing ? (
           <h2 className={winnerDisplayClass} style={{textShadow: '0 0 15px rgba(250, 204, 21, 0.5)'}}>
             {isDrawing ? currentName : winner}
           </h2>
        ) : (
          <p className="text-slate-400 text-lg">Click "Start Draw" to begin!</p>
        )}
      </div>

      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4">
        <button
          onClick={startDraw}
          disabled={isDrawing || names.length === 0 || availableNames.length === 0}
          className="w-full md:w-auto flex-grow bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isDrawing ? 'Drawing...' : 'Start Draw'}
        </button>

        <div className="flex items-center gap-4">
            <label className="flex items-center cursor-pointer select-none">
              <span className="mr-3 text-slate-300">Allow Repeats</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={allowRepeats}
                  onChange={(e) => setAllowRepeats(e.target.checked)}
                  className="sr-only"
                  disabled={isDrawing}
                />
                <div className={`block w-14 h-8 rounded-full transition-colors ${allowRepeats ? 'bg-indigo-500' : 'bg-slate-700'}`}></div>
                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${allowRepeats ? 'transform translate-x-6' : ''}`}></div>
              </div>
            </label>
            <button
              onClick={resetLottery}
              className="p-3 bg-slate-700 rounded-lg text-slate-300 hover:bg-slate-600 hover:text-white transition-colors"
              aria-label="Reset Lottery"
            >
              <RefreshCwIcon className="h-5 w-5" />
            </button>
        </div>
      </div>

      {drawnNames.length > 0 && (
        <div className="w-full pt-6 border-t border-slate-700">
          <h3 className="text-lg font-semibold text-slate-300 mb-3">Draw History:</h3>
          <div className="flex flex-wrap gap-2">
            {drawnNames.map((name, index) => (
              <span key={index} className="flex items-center gap-2 bg-slate-700/50 text-slate-300 text-sm px-3 py-1 rounded-full">
                <CheckIcon className="h-4 w-4 text-green-400"/>
                {name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Lottery;
