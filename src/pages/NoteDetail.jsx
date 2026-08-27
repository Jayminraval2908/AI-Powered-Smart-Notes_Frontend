import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import FlashCardStudy from '../components/FlashCardStudy';
import QuizStudy from '../components/QuizStudy';
import ReactMarkdown from 'react-markdown';

const NoteDetail = () => {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loadingAction, setLoadingAction] = useState('');
  const [activeTab, setActiveTab] = useState('raw'); // 'raw' | 'summary' | 'viva' | 'flashcards' | 'quiz'
  const [studyMode, setStudyMode] = useState('standard'); // 'eli5' | 'standard' | 'cram'
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    fetchNote();
  }, [id]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const fetchNote = async () => {
    try {
      const res = await api.get(`/notes/${id}`);
      setNote(res.data);
    } catch (err) {
      console.error('Failed to load note', err);
    }
  };

  // Small helper: merges new AI result into the correct mode slot only
  const updateModeResult = (mode, field, value) => {
    setNote((prev) => ({
      ...prev,
      results: {
        ...prev.results,
        [mode]: {
          ...prev.results[mode],
          [field]: value,
        },
      },
    }));
  };

  // 1. Summarize with Study Mode (ELI5 / Standard / Cram)
  const handleSummarize = async () => {
    setLoadingAction('summary');
    try {
      const res = await api.post(`/ai/summarize/${id}`, { mode: studyMode });
      updateModeResult(studyMode, 'summary', res.data.summary);
      setActiveTab('summary');
    } catch (err) {
      alert('Failed to generate summary');
    } finally {
      setLoadingAction('');
    }
  };

  // 2. Viva / 2-Mark Questions Generator
  const handleViva = async () => {
    setLoadingAction('viva');
    try {
      const res = await api.post(`/ai/viva/${id}`, { mode: studyMode });
      updateModeResult(studyMode, 'viva', res.data.viva);
      setActiveTab('viva');
    } catch (err) {
      alert('Failed to generate viva questions');
    } finally {
      setLoadingAction('');
    }
  };

  // 3. Flashcards Generator
  const handleFlashCards = async () => {
    setLoadingAction('flashcards');
    try {
      const res = await api.post(`/ai/flashcards/${id}`, { mode: studyMode });
      updateModeResult(studyMode, 'flashcards', res.data.flashcards);
      setActiveTab('flashcards');
    } catch (err) {
      alert('Failed to generate flashcards');
    } finally {
      setLoadingAction('');
    }
  };

  // 4. Quiz Generator
  const handleQuiz = async () => {
    setLoadingAction('quiz');
    try {
      const res = await api.post(`/ai/quiz/${id}`, { mode: studyMode });
      updateModeResult(studyMode, 'quiz', res.data.quiz);
      setActiveTab('quiz');
    } catch (err) {
      alert('Failed to generate quiz');
    } finally {
      setLoadingAction('');
    }
  };

  // 5. Native Browser Text-to-Speech
  const handleToggleAudio = () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported by your browser.');
      return;
    }

    const currentSummary = note.results?.[studyMode]?.summary;

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    } else {
      if (!currentSummary) return;
      const utterance = new SpeechSynthesisUtterance(currentSummary);
      utterance.rate = 1.0;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      window.speechSynthesis.speak(utterance);
      setIsPlayingAudio(true);
    }
  };

  if (!note) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-400 rounded-full animate-spin" />
          <p className="text-xs font-mono text-slate-400 tracking-wider">RETRIEVING NOTE...</p>
        </div>
      </main>
    );
  }

  const wordCount = note.content ? note.content.trim().split(/\s+/).length : 0;

  // Current mode's results — the single source of truth for all tabs below
  const current = note.results?.[studyMode] || {};

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-1/6 -left-48 w-96 h-96 bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/notes"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-indigo-300 transition-colors px-3.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 backdrop-blur-md"
          >
            <span>←</span>
            <span>Back to Notes</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-500 hidden sm:inline-block">
              {wordCount} words
            </span>
            <Link
              to={`/notes/${id}/edit`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white px-3.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-all active:scale-95 shadow-sm"
            >
              <span>Edit Note</span>
            </Link>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-indigo-950/30">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              <span>Smart Study Assistant</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {note.title || 'Untitled Note'}
            </h1>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/80 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Target Mode:
                </span>
                <div className="inline-flex bg-slate-950/80 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setStudyMode('eli5')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${studyMode === 'eli5'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                      }`}
                  >
                    👶 Simple (ELI5)
                  </button>
                  <button
                    onClick={() => setStudyMode('standard')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${studyMode === 'standard'
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                      }`}
                  >
                    📘 Standard
                  </button>
                  <button
                    onClick={() => setStudyMode('cram')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${studyMode === 'cram'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                      }`}
                  >
                    ⚡ Exam Cram
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleSummarize}
                  disabled={loadingAction === 'summary'}
                  className="inline-flex items-center gap-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all active:scale-95 disabled:opacity-50"
                >
                  {loadingAction === 'summary' ? (
                    <div className="w-3 h-3 border-2 border-indigo-300/40 border-t-indigo-300 rounded-full animate-spin" />
                  ) : (
                    <span>✨</span>
                  )}
                  <span>Summarize</span>
                </button>

                <button
                  onClick={handleViva}
                  disabled={loadingAction === 'viva'}
                  className="inline-flex items-center gap-1.5 bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all active:scale-95 disabled:opacity-50"
                >
                  {loadingAction === 'viva' ? (
                    <div className="w-3 h-3 border-2 border-amber-300/40 border-t-amber-300 rounded-full animate-spin" />
                  ) : (
                    <span>🎓</span>
                  )}
                  <span>Viva (2-Mark)</span>
                </button>

                <button
                  onClick={handleFlashCards}
                  disabled={loadingAction === 'flashcards'}
                  className="inline-flex items-center gap-1.5 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all active:scale-95 disabled:opacity-50"
                >
                  {loadingAction === 'flashcards' ? (
                    <div className="w-3 h-3 border-2 border-purple-300/40 border-t-purple-300 rounded-full animate-spin" />
                  ) : (
                    <span>🗂️</span>
                  )}
                  <span>Flashcards</span>
                </button>

                <button
                  onClick={handleQuiz}
                  disabled={loadingAction === 'quiz'}
                  className="inline-flex items-center gap-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all active:scale-95 disabled:opacity-50"
                >
                  {loadingAction === 'quiz' ? (
                    <div className="w-3 h-3 border-2 border-emerald-300/40 border-t-emerald-300 rounded-full animate-spin" />
                  ) : (
                    <span>🎯</span>
                  )}
                  <span>Quiz</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('raw')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeTab === 'raw'
                ? 'bg-slate-800 text-white border border-slate-700'
                : 'text-slate-400 hover:text-slate-200'
              }`}
          >
            Raw Note
          </button>
          <button
            onClick={() => setActiveTab('summary')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${activeTab === 'summary'
                ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40'
                : 'text-slate-400 hover:text-indigo-300'
              }`}
          >
            <span>Summary</span>
            {current.summary && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
          </button>
          <button
            onClick={() => setActiveTab('viva')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${activeTab === 'viva'
                ? 'bg-amber-600/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-amber-300'
              }`}
          >
            <span>Viva & 2-Mark</span>
            {current.viva?.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-500/30 text-amber-300 font-mono">
                {current.viva.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${activeTab === 'flashcards'
                ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                : 'text-slate-400 hover:text-purple-300'
              }`}
          >
            <span>Flashcards</span>
            {current.flashcards?.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-purple-500/30 text-purple-300 font-mono">
                {current.flashcards.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${activeTab === 'quiz'
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-emerald-300'
              }`}
          >
            <span>Quiz</span>
            {current.quiz?.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-500/30 text-emerald-300 font-mono">
                {current.quiz.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'raw' && (
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-wrap font-sans">
              {note.content}
            </p>
          </div>
        )}

        {activeTab === 'summary' && (
          <div className="bg-slate-900/60 border border-indigo-500/20 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-sm">
                  🧠
                </div>
                <h2 className="text-base font-bold text-white tracking-tight">Key Takeaways</h2>
              </div>

              {current.summary && (
                <button
                  onClick={handleToggleAudio}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${isPlayingAudio
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/30 animate-pulse'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                >
                  <span>{isPlayingAudio ? '⏹ Stop' : '🔊 Listen'}</span>
                </button>
              )}
            </div>

            {current.summary ? (
              <div className="bg-slate-950/70 border border-indigo-500/10 rounded-xl p-5 text-sm sm:text-base text-slate-200 leading-relaxed prose prose-invert prose-sm sm:prose-base max-w-none prose-strong:text-white prose-ul:my-2 prose-li:my-0.5">
                <ReactMarkdown>{current.summary}</ReactMarkdown>
              </div>
            ) : (
              <div className="text-center py-10 space-y-3">
                <p className="text-xs text-slate-400">No summary generated yet for this mode.</p>
                <button
                  onClick={handleSummarize}
                  disabled={loadingAction === 'summary'}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 hover:bg-indigo-500 transition-all"
                >
                  Generate Summary Now
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'viva' && (
          <div className="bg-slate-900/60 border border-amber-500/20 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-sm">
                  🎓
                </div>
                <div>
                  <h2 className="text-base font-bold text-white tracking-tight">
                    Viva Voce & 2-Mark Prep
                  </h2>
                  <p className="text-xs text-slate-400">
                    High-probability technical questions professors ask in lab vivas and internals.
                  </p>
                </div>
              </div>
            </div>

            {current.viva?.length > 0 ? (
              <div className="grid gap-3 pt-2">
                {current.viva.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2 hover:border-amber-500/30 transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono flex items-center justify-center shrink-0 mt-0.5">
                        Q{idx + 1}
                      </span>
                      <p className="text-sm font-semibold text-slate-100">{item.question}</p>
                    </div>
                    <div className="pl-7 text-xs sm:text-sm text-slate-300 leading-relaxed prose prose-invert prose-sm max-w-none prose-strong:text-white inline">
                      <span className="text-amber-400 font-mono font-medium">Answer: </span>
                      <ReactMarkdown>{item.answer}</ReactMarkdown>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 space-y-3">
                <p className="text-xs text-slate-400">No viva questions generated yet for this mode.</p>
                <button
                  onClick={handleViva}
                  disabled={loadingAction === 'viva'}
                  className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold shadow-md shadow-amber-600/30 hover:bg-amber-500 transition-all"
                >
                  Generate 2-Mark Questions
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'flashcards' && (
          <div className="bg-slate-900/60 border border-purple-500/20 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            {current.flashcards?.length > 0 ? (
              <FlashCardStudy flashcards={current.flashcards} />
            ) : (
              <div className="text-center py-10 space-y-3">
                <p className="text-xs text-slate-400">No flashcards created yet for this mode.</p>
                <button
                  onClick={handleFlashCards}
                  disabled={loadingAction === 'flashcards'}
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold shadow-md shadow-purple-600/30 hover:bg-purple-500 transition-all"
                >
                  Generate Flashcards
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="bg-slate-900/60 border border-emerald-500/20 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            {current.quiz?.length > 0 ? (
              <QuizStudy quiz={current.quiz} />
            ) : (
              <div className="text-center py-10 space-y-3">
                <p className="text-xs text-slate-400">No quiz questions generated yet for this mode.</p>
                <button
                  onClick={handleQuiz}
                  disabled={loadingAction === 'quiz'}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-md shadow-emerald-600/30 hover:bg-emerald-500 transition-all"
                >
                  Generate Quiz
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
};

export default NoteDetail;