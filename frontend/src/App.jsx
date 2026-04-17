import { Routes, Route, Link } from 'react-router-dom';
import { BookOpen, MessageSquare, LayoutDashboard } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import BookDetail from './pages/BookDetail';
import QAInterface from './pages/QAInterface';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">

      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
                BookInsight AI
              </span>
            </div>

            <div className="flex gap-6">
              <Link to="/" className="flex items-center gap-1.5 text-sm font-medium hover:text-primary-600 transition-colors">
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link to="/ask" className="flex items-center gap-1.5 text-sm font-medium hover:text-primary-600 transition-colors">
                <MessageSquare className="w-4 h-4" />
                Ask AI
              </Link>
            </div>
          </div>
        </div>
      </nav>


      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/ask" element={<QAInterface />} />
        </Routes>
      </main>

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-200 mt-20">

      </footer>
    </div>
  );
}

export default App;
