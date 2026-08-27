import { useState, useEffect } from 'react';

const FlashCardStudy = ({ flashcards }) => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!flashcards || flashcards.length === 0) return null;

  const card = flashcards[index];
  const progressPercent = Math.round(((index + 1) / flashcards.length) * 100);

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const handleShuffle = () => {
    setFlipped(false);
    const randomIndex = Math.floor(Math.random() * flashcards.length);
    setIndex(randomIndex);
  };

  // Keyboard Navigation: Space to Flip, Arrows to Navigate
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [flashcards.length]);

  return (
    <div className="space-y-6">
      {/* Top Header & Dynamic Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-purple-400 font-semibold">CARD {index + 1} OF {flashcards.length}</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-500 hidden sm:inline">Press Space to Flip</span>
          </div>
          <span>{progressPercent}% REVIEWED</span>
        </div>
        <div className="w-full h-1.5 bg-slate-950/80 rounded-full overflow-hidden border border-slate-800/80">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 3D Flip Card Container */}
      <div
        className="w-full h-72 sm:h-80 [perspective:1000px] cursor-pointer select-none group"
        onClick={() => setFlipped(!flipped)}
      >
        <div
          className={`relative w-full h-full duration-500 [transform-style:preserve-3d] transition-transform rounded-2xl ${
            flipped ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          {/* FRONT SIDE: QUESTION */}
          <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-slate-900/80 border border-slate-800/90 group-hover:border-purple-500/50 rounded-2xl p-7 sm:p-9 flex flex-col justify-between backdrop-blur-xl shadow-xl shadow-purple-950/20 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
                Question
              </span>
              <span className="text-xs font-mono text-slate-500 group-hover:text-purple-400 transition-colors">
                Click to flip ↷
              </span>
            </div>

            <div className="my-auto py-4 text-center">
              <p className="text-lg sm:text-xl md:text-2xl font-semibold text-white leading-relaxed">
                {card.question}
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800/60 pt-3">
              <span>Active Recall</span>
              <span className="font-mono">Side 1 / 2</span>
            </div>
          </div>

          {/* BACK SIDE: ANSWER */}
          <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-slate-900/95 via-purple-950/30 to-slate-900/95 border border-purple-500/40 rounded-2xl p-7 sm:p-9 flex flex-col justify-between backdrop-blur-xl shadow-2xl shadow-purple-950/40">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                Answer
              </span>
              <span className="text-xs font-mono text-slate-400">
                Click to flip back ↺
              </span>
            </div>

            <div className="my-auto py-4 text-center">
              <p className="text-base sm:text-lg md:text-xl font-medium text-slate-100 leading-relaxed">
                {card.answer}
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-purple-300/80 border-t border-purple-500/20 pt-3">
              <span>Verified AI Solution</span>
              <span className="font-mono">Side 2 / 2</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action & Navigation Toolbar */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handlePrev}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs sm:text-sm font-semibold transition-all active:scale-95 shadow-sm"
        >
          <span>←</span>
          <span>Previous</span>
        </button>

        <button
          onClick={handleShuffle}
          title="Shuffle cards"
          className="p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-purple-300 border border-slate-800/80 hover:border-purple-500/30 transition-all active:scale-95 text-xs font-mono flex items-center gap-1.5"
        >
          <span>🔀</span>
          <span className="hidden sm:inline">Shuffle</span>
        </button>

        <button
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-purple-600/25 hover:shadow-purple-500/40 transition-all active:scale-95"
        >
          <span>Next</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default FlashCardStudy;