import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';

const NotesList = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchNotes = useCallback(async () => {
    try {
      const res = await api.get('/notes');
      setNotes(res.data);
    } catch (err) {
      toast.error('Failed to load notes. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const deleteNotes = async (id, title) => {
    if (!window.confirm(`Delete "${title || 'this note'}"?`)) return;
    setDeletingId(id);
    const toastId = toast.loading('Deleting note...');

    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      toast.success('Note removed.', { id: toastId });
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete note.', { id: toastId });
    } finally {
      setDeletingId(null);
    }
  };

  const filteredNotes = notes.filter((note) => {
    const titleMatch = note.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const contentMatch = note.content?.toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || contentMatch;
  });

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-1/6 -left-48 w-96 h-96 bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold tracking-tight text-white">
                Your <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Notes</span>
              </h1>
              {!loading && (
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
                  {notes.length} {notes.length === 1 ? 'item' : 'items'}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Manage study summaries, lecture materials, and AI revisions.
            </p>
          </div>

          <Link
            to="/notes/create"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/40 active:scale-95 transition-all duration-200"
          >
            <span>+ New Note</span>
          </Link>
        </div>

        {!loading && notes.length > 0 && (
          <div className="relative">
            <input
              type="text"
              placeholder="Search by note title or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 pl-11 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 backdrop-blur-md transition-all"
            />
            <svg
              className="w-5 h-5 text-slate-500 absolute left-3.5 top-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        )}

        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-5 space-y-4 animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="h-4 bg-slate-800 rounded w-2/3" />
                  <div className="w-6 h-6 bg-slate-800 rounded-lg" />
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-slate-800/60 rounded w-full" />
                  <div className="h-3 bg-slate-800/60 rounded w-4/5" />
                </div>
                <div className="h-6 bg-slate-800/40 rounded-full w-1/3 pt-2" />
              </div>
            ))}
          </div>
        )}

        {!loading && notes.length === 0 && (
          <div className="text-center py-16 bg-slate-900/40 border border-slate-800/60 rounded-2xl p-8 backdrop-blur-md">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-3xl mb-4">
              📝
            </div>
            <h3 className="text-lg font-semibold text-white">No notes created yet</h3>
            <p className="text-sm text-slate-400 max-w-sm mx-auto mt-1 mb-6">
              Create your first study note to start generating instant AI summaries, flashcards, and quizzes.
            </p>
            <Link
              to="/notes/create"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white transition-all shadow-md shadow-indigo-600/30"
            >
              <span>Create Note</span>
              <span>→</span>
            </Link>
          </div>
        )}

        {!loading && notes.length > 0 && filteredNotes.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm">
            No notes found matching &quot;<span className="text-slate-200">{searchQuery}</span>&quot;
          </div>
        )}

        {!loading && filteredNotes.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredNotes.map((note) => (
              <div
                key={note._id}
                className="group relative bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 hover:border-indigo-500/40 rounded-2xl p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <Link
                      to={`/notes/${note._id}`}
                      className="text-base font-bold text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-1 flex-1"
                    >
                      {note.title || 'Untitled Note'}
                    </Link>
                    <button
                      onClick={() => deleteNotes(note._id, note.title)}
                      disabled={deletingId === note._id}
                      title="Delete note"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all active:scale-90"
                    >
                      {deletingId === note._id ? (
                        <div className="w-4 h-4 border-2 border-rose-400/40 border-t-rose-400 rounded-full animate-spin" />
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      )}
                    </button>
                  </div>

                  <Link to={`/notes/${note._id}`} className="block">
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3 mt-2">
                      {note.content || 'No content provided.'}
                    </p>
                  </Link>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-slate-400 font-mono text-[11px]">
                      {note.updatedAt
                        ? new Date(note.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
                        : 'Draft'}
                    </span>
                  </div>

                  <Link
                    to={`/notes/${note._id}`}
                    className="text-indigo-400 group-hover:text-indigo-300 font-medium flex items-center gap-1 text-[11px] uppercase tracking-wider"
                  >
                    <span>View Note</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default NotesList;