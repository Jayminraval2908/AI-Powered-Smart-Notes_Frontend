import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchNote = useCallback(async () => {
    try {
      const res = await api.get(`/notes/${id}`);
      setTitle(res.data.title || '');
      setContent(res.data.content || '');
    } catch (err) {
      toast.error('Failed to load note content.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchNote();
  }, [fetchNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error('Title and content cannot be blank.');
      return;
    }

    setSaving(true);
    const toastId = toast.loading('Saving changes...');
    try {
      await api.put(`/notes/${id}`, { title, content });
      toast.success('Note updated successfully! 💾', { id: toastId });
      navigate(`/notes/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update note.', { id: toastId });
      setSaving(false);
    }
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-400 rounded-full animate-spin" />
          <p className="text-xs font-mono text-slate-400 tracking-wider">LOADING EDITOR...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8 flex justify-center items-start">
      <div className="absolute top-1/6 -left-48 w-96 h-96 bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to={`/notes/${id}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-indigo-300 transition-colors px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 backdrop-blur-md"
          >
            <span>←</span>
            <span>Back to Note</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-mono text-slate-400">Editing Mode</span>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-indigo-950/30">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Edit Study Note
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Update content or tweak notes for optimal AI synthesis.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-slate-500 bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800">
              <span>{wordCount} words</span>
              <span>•</span>
              <span>{charCount} chars</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="title"
                className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
              >
                Note Title
              </label>
              <input
                id="title"
                type="text"
                placeholder="e.g., Cellular Respiration & ATP Synthesis"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-sm sm:text-base font-medium text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="content"
                  className="block text-xs font-semibold text-slate-300 uppercase tracking-wider"
                >
                  Note Content
                </label>
                <span className="sm:hidden text-[11px] font-mono text-slate-500">
                  {wordCount} words
                </span>
              </div>
              <textarea
                id="content"
                placeholder="Paste or write detailed study material here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={12}
                required
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-sm font-normal text-slate-200 placeholder-slate-500 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 resize-y font-mono"
              />
            </div>

            <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
              <Link
                to={`/notes/${id}`}
                className="w-full sm:w-auto text-center px-5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-sm font-medium text-slate-300 border border-slate-700/80 transition-all active:scale-95"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={saving || !title.trim() || !content.trim()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/50 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Saving Changes...</span>
                  </>
                ) : (
                  <>
                    <span>Save Changes</span>
                    <span>✓</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default EditNote;