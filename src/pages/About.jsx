function About() {
  const stackItems = [
    {
      category: 'Frontend',
      title: 'React (Vite) & Tailwind CSS',
      desc: 'High-performance interactive client interface and responsive styling.',
      icon: '⚛️',
      badge: 'Client',
      badgeColor: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10',
    },
    {
      category: 'Backend',
      title: 'Node.js & Express',
      desc: 'Robust RESTful API architecture and secure routing pipelines.',
      icon: '⚙️',
      badge: 'Server',
      badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
    },
    {
      category: 'Database',
      title: 'MongoDB & Mongoose',
      desc: 'Flexible NoSQL document store with structured data schemas.',
      icon: '🍃',
      badge: 'Database',
      badgeColor: 'border-green-500/30 text-green-400 bg-green-500/10',
    },
    {
      category: 'Intelligence',
      title: 'Google Gemini API',
      desc: 'Context-aware summarization, flashcard synthesis, and quiz generation.',
      icon: '🧠',
      badge: 'AI Engine',
      badgeColor: 'border-purple-500/30 text-purple-400 bg-purple-500/10',
    },
    {
      category: 'Security',
      title: 'JWT Authentication',
      desc: 'Stateless session authorization and encrypted user identity protection.',
      icon: '🔒',
      badge: 'Auth',
      badgeColor: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
      {/* Ambient background light leaks */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-indigo-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-12">
        {/* Header Section */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold text-indigo-400 tracking-wide uppercase">
            <span>Project Overview</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            About{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              Smart Notes
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed pt-2">
            Smart Notes is an intelligent study workspace engineered to eliminate
            repetitive manual note processing. It condenses lecture notes, textbook
            excerpts, and study materials into actionable summaries, flashcards, and
            targeted quizzes in real time.
          </p>
        </div>

        {/* Core Mission Banner */}
        <div className="relative rounded-2xl bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-slate-900/40 border border-indigo-500/20 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-xl shrink-0">
              💡
            </div>
            <div className="space-y-2">
              <h2 className="text-base font-semibold text-white">The Core Philosophy</h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Spend less time reorganizing syntax and formatting, and more time mastering
                difficult concepts through immediate active recall and retrieval practice.
              </p>
            </div>
          </div>
        </div>

        {/* Tech Stack Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Architecture & Tech Stack
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Full-stack MERN implementation integrated with modern LLM APIs.
              </p>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-400">
              v1.0.0
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {stackItems.map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 hover:border-indigo-500/40 rounded-xl p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-950/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-2xl">{item.icon}</div>
                    <span
                      className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-slate-100 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1.5">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>LAYER</span>
                  <span className="text-slate-400 uppercase">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default About;