import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const BookCard = ({ book }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group glass-card overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1 flex-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-800">
              {book.genre || 'General'}
            </span>
            <h3 className="font-bold text-lg line-clamp-2 group-hover:text-primary-600 transition-colors">
              {book.title}
            </h3>
            <p className="text-sm text-slate-500 font-medium">by {book.author}</p>
          </div>
          
          <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-lg text-sm font-bold">
            <Star className="w-4 h-4 fill-current" />
            {book.rating === 'One' ? '1' : 
             book.rating === 'Two' ? '2' : 
             book.rating === 'Three' ? '3' : 
             book.rating === 'Four' ? '4' : '5'}
          </div>
        </div>
        
        <p className="text-sm text-slate-600 line-clamp-3">
          {book.summary || book.description}
        </p>
        
        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <Link 
            to={`/books/${book.id}`}
            className="flex items-center gap-2 text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors"
          >
            Full Analysis
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <div className="flex items-center gap-1 text-slate-400">
            <Tag className="w-3 h-3" />
            <span className="text-[10px] uppercase tracking-wider font-bold">Metadata</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookCard;
