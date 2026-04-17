import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { bookService } from '../services/api';
import BookCard from '../components/BookCard';
import { ChevronLeft, Info, Sparkles, LayoutGrid, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [similarBooks, setSimilarBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [bookRes, recRes] = await Promise.all([
          bookService.getBook(id),
          bookService.getRecommendations(id)
        ]);
        setBook(bookRes.data);
        setSimilarBooks(recRes.data);
      } catch (err) {
        console.error("Failed to fetch detail", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
    </div>
  );

  if (!book) return <div>Book not found</div>;

  return (
    <div className="space-y-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors mb-4">
        <ChevronLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                {book.genre}
              </span>
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-current" />
                {book.rating}
              </div>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">
              {book.title}
            </h1>
            <p className="text-xl text-slate-500 italic">by {book.author}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-3xl space-y-4 shadow-sm"
          >
            <div className="flex items-center gap-2 text-indigo-700 font-bold">
              <Sparkles className="w-5 h-5" />
              AI Insight Summary
            </div>
            <p className="text-slate-700 leading-relaxed text-lg">
              {book.summary || "Summary generation in progress..."}
            </p>
          </motion.div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold">
              <Info className="w-5 h-5 text-slate-400" />
              Original Description
            </div>
            <div className="text-slate-600 whitespace-pre-wrap leading-relaxed">
              {book.description}
            </div>
          </div>
        </div>

        {/* Right Column: Recommendations */}
        <div className="space-y-8">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-xl px-2">
            <LayoutGrid className="w-5 h-5 text-primary-500" />
            Similar Books
          </div>

          <div className="space-y-6">
            {similarBooks.length > 0 ? (
              similarBooks.map(rec => (
                <BookCard key={rec.id} book={rec} />
              ))
            ) : (
              <p className="text-slate-400 text-sm px-2">No similar books found in the collection.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
