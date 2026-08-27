import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import NotesList from './pages/NotesList';
import NoteDetail from './pages/NoteDetail';
import CreateNote from './pages/CreateNote';
import EditNote from './pages/EditNote';
import Login from './pages/Login';
import Signup from './pages/SignUp';
import About from './pages/About';
import Contact from './pages/Contact';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      {/* Modern Dark Glass Global Toaster */}
      <Toaster
        position="top-center"   // <-- Set to 'top-center' or 'bottom-center'
        gutter={10}
        toastOptions={{
          duration: 3500,
          style: {
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(51, 65, 85, 0.7)',
            color: '#f8fafc',
            fontSize: '13px',
            fontWeight: 500,
            borderRadius: '14px',
            padding: '12px 18px',
            boxShadow: '0 20px 25px -5px rgba(15, 23, 42, 0.6), 0 8px 10px -6px rgba(15, 23, 42, 0.6)',
          },
          success: {
            iconTheme: {
              primary: '#34d399',
              secondary: '#0f172a',
            },
            style: {
              border: '1px solid rgba(52, 211, 153, 0.3)',
            },
          },
          error: {
            iconTheme: {
              primary: '#f87171',
              secondary: '#0f172a',
            },
            style: {
              border: '1px solid rgba(248, 113, 113, 0.3)',
            },
          },
        }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<ProtectedRoute><NotesList /></ProtectedRoute>} />
        <Route path="/notes/create" element={<ProtectedRoute><CreateNote /></ProtectedRoute>} />
        <Route path="/notes/:id" element={<ProtectedRoute><NoteDetail /></ProtectedRoute>} />
        <Route path="/notes/:id/edit" element={<ProtectedRoute><EditNote /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;