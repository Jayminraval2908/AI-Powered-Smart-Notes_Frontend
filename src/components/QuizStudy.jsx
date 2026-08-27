import { useState } from 'react';

const QuizStudy = ({ quiz }) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!quiz || quiz.length === 0) return null;

  const question = quiz[index];
  const progressPercent = Math.round(((index + (selected ? 1 : 0)) / quiz.length) * 100);

  const handleSelect = (option) => {
    if (selected) return;
    setSelected(option);
    if (option === question.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < quiz.length) {
      setIndex((prev) => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setFinished(false);
    setScore(0);
    setSelected(null);
  };

  // Option Key Badges (A, B, C, D)
  const optionLetters = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Score Calculation & Tier Badges
  const percentage = Math.round((score / quiz.length) * 100);
  let feedbackTier = {
    emoji: '🏆',
    title: 'Mastery Achieved!',
    color: 'from-emerald-500 to-teal-400',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  };

  if (percentage < 50) {
    feedbackTier = {
      emoji: '📚',
      title: 'Keep Reviewing',
      color: 'from-amber-500 to-rose-400',
      badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    };
  } else if (percentage < 80) {
    feedbackTier = {
      emoji: '⚡',
      title: 'Solid Understanding',
      color: 'from-blue-500 to-indigo-400',
      badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    };
  }

  if (finished) {
    return (
      <div className="relative bg-slate-900/80 border border-slate-800/90 rounded-2xl p-8 sm:p-10 backdrop-blur-xl shadow-2xl shadow-indigo-950/40 text-center overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {/* Glow ambient background inside result card */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="w-20 h-20 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-4xl mx-auto shadow-inner">
            {feedbackTier.emoji}
          </div>

          <div className="space-y-2">
            <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${feedbackTier.badge}`}>
              {feedbackTier.title}
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Score: <span className={`bg-gradient-to-r ${feedbackTier.color} bg-clip-text text-transparent`}>{percentage}%</span>
            </h3>
            <p className="text-sm text-slate-400">
              You answered <span className="text-white font-bold">{score}</span> out of <span className="text-white font-bold">{quiz.length}</span> questions correctly.
            </p>
          </div>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={handleRestart}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-emerald-600/30 hover:shadow-emerald-500/40 transition-all duration-200 active:scale-95"
            >
              <span>🔄</span>
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header & Dynamic Progress Indicator */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span className="text-emerald-400 font-semibold">QUESTION {index + 1} OF {quiz.length}</span>
          <span>{progressPercent}% COMPLETE</span>
        </div>
        <div className="w-full h-1.5 bg-slate-950/80 rounded-full overflow-hidden border border-slate-800/80">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-300 ease-out"
            style={{ width: `${((index + 1) / quiz.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card Container */}
      <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-indigo-950/30 space-y-6">
        {/* Question Prompt */}
        <div className="space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
            {question.question}
          </h3>
        </div>

        {/* Answer Options Grid */}
        <div className="grid gap-3">
          {question.options.map((option, i) => {
            const isCorrect = option === question.correctAnswer;
            const isSelected = option === selected;

            let cardStyles = 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white hover:bg-slate-950/90';
            let badgeStyles = 'bg-slate-900 border-slate-800 text-slate-400';

            if (selected) {
              if (isCorrect) {
                cardStyles = 'bg-emerald-950/40 border-emerald-500/60 text-emerald-100 shadow-md shadow-emerald-950/50';
                badgeStyles = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-bold';
              } else if (isSelected) {
                cardStyles = 'bg-rose-950/40 border-rose-500/60 text-rose-200 shadow-md shadow-rose-950/50';
                badgeStyles = 'bg-rose-500/20 border-rose-500/40 text-rose-300 font-bold';
              } else {
                cardStyles = 'bg-slate-950/30 border-slate-900 text-slate-600 opacity-60';
                badgeStyles = 'bg-slate-950 border-slate-900 text-slate-600';
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(option)}
                disabled={!!selected}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 group ${cardStyles} ${
                  !selected ? 'active:scale-[0.99] cursor-pointer' : 'cursor-default'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className={`w-7 h-7 rounded-lg border text-xs font-mono flex items-center justify-center shrink-0 transition-colors ${badgeStyles}`}>
                    {optionLetters[i] || i + 1}
                  </span>
                  <span className="text-sm font-medium leading-normal">{option}</span>
                </div>

                {/* Instant Feedback Status Icon */}
                {selected && isCorrect && (
                  <span className="text-emerald-400 text-sm font-bold shrink-0">✓ Correct</span>
                )}
                {selected && isSelected && !isCorrect && (
                  <span className="text-rose-400 text-sm font-bold shrink-0">✕ Incorrect</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Next/Result Action */}
        {selected && (
          <div className="pt-2 flex justify-end animate-in fade-in slide-in-from-bottom-2 duration-200">
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-600/30 hover:shadow-emerald-500/40 transition-all duration-200 active:scale-95"
            >
              <span>{index + 1 < quiz.length ? 'Next Question' : 'View Final Score'}</span>
              <span>→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizStudy;