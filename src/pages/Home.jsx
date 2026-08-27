import { Link } from 'react-router-dom';


function Home() {

  const features = [
    {
      icon: '📝',
      tag: 'Input',
      tagColor: 'from-blue-500 to-cyan-400',
      title: 'Write or Paste Notes',
      desc: 'Bring in lecture slides, textbook passages, or raw study notes effortlessly.',
      gradient: 'group-hover:border-blue-500/50',
      to: '/notes/create',
    },
    {
      icon: '🧠',
      tag: 'Distill',
      tagColor: 'from-indigo-500 to-purple-400',
      title: 'AI Summaries',
      desc: 'Extract key formulas, themes, and takeaways instantly without fluff.',
      gradient: 'group-hover:border-indigo-500/50',
      to: '/notes'
    },
    {
      icon: '🎯',
      tag: 'Recall',
      tagColor: 'from-emerald-500 to-teal-400',
      title: 'Flashcards & Quizzes',
      desc: 'Lock in memory retention with auto-generated active recall tests and scoring.',
      gradient: 'group-hover:border-emerald-500/50',
      to: '/notes'
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden">
      {/* Background Ambient Glow Accents */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 left-1/3 w-[30rem] h-96 bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Overlay Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 relative z-10">
        {/* Top Feature Pill */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/60 shadow-lg shadow-indigo-950/40 backdrop-blur-md animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
            <span className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
              AI-Powered Note Synthesis
            </span>
          </div>
        </div>

        {/* Hero Headline & Subtitle */}
        <div className="text-center mt-8 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            Study{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              smarter
            </span>
            , not harder.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Paste your raw notes, and let AI transform them into bite-sized summaries,
            smart flashcards, and active-recall quizzes in seconds.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/notes"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              <span>Go to My Notes</span>
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>

            <Link
              to="/signup"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-slate-600 font-semibold px-7 py-3.5 rounded-xl shadow-sm backdrop-blur-sm transition-all duration-200 active:scale-95"
            >
              Create Free Account
            </Link>
          </div>
        </div>

        {/* Feature Interactive Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-24">
          {features.map((item, idx) => (
            <Link
              key={idx}
              to={item.to}
              className={`group relative bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 ${item.gradient} rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo-950/40 flex flex-col justify-between cursor-pointer`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gradient-to-r ${item.tagColor} text-white shadow-sm`}
                  >
                    {item.tag}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center text-xs font-medium text-indigo-400 group-hover:text-indigo-300">
                <span>Explore feature</span>
                <span className="ml-1.5 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Live Preview / Micro Mockup Card */}
        <div className="mt-16 bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs font-mono text-slate-500">smart-notes-engine.ai</span>
            </div>
            <span className="text-xs px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
              Ready
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="space-y-3 bg-slate-950/70 p-5 rounded-xl border border-slate-800/70">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Raw Input</div>
              <p className="text-xs sm:text-sm font-mono text-slate-300 leading-relaxed italic">
                &quot;Mitochondria are double-membrane-bound organelles found in most eukaryotic organisms. They generate most of the cell&apos;s ATP through cellular respiration...&quot;
              </p>
            </div>

            <div className="space-y-3 bg-indigo-950/20 p-5 rounded-xl border border-indigo-500/30 shadow-inner">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Generated Flashcard</span>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">Recall</span>
              </div>
              <div className="text-sm font-semibold text-white">Q: What is the primary cellular function of mitochondria?</div>
              <div className="text-xs text-indigo-200/90 font-medium">A: Generating ATP via cellular respiration.</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;    