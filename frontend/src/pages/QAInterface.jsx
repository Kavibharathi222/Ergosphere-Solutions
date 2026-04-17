import React, { useState, useRef, useEffect } from 'react';
import { bookService } from '../services/api';
import { Send, User, Bot, BookOpen, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const QAInterface = () => {
  const [question, setQuestion] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    const userMsg = { role: 'user', content: question, id: Date.now() };
    setHistory(prev => [...prev, userMsg]);
    setQuestion('');
    setLoading(true);

    try {
      const res = await bookService.askQuestion(question);
      const aiMsg = { 
        role: 'bot', 
        content: res.data.answer, 
        context: res.data.context,
        id: Date.now() + 1 
      };
      setHistory(prev => [...prev, aiMsg]);
    } catch (err) {
      setHistory(prev => [...prev, { 
        role: 'bot', 
        content: "Sorry, I encountered an error while processing your request.", 
        id: Date.now() + 1 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => setHistory([]);

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary-100 p-2.5 rounded-2xl">
            <Bot className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Ask Book AI</h2>
            <p className="text-sm text-slate-500">Query your collection using RAG power</p>
          </div>
        </div>
        
        {history.length > 0 && (
          <button 
            onClick={clearChat}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-rose-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Clear Chat
          </button>
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-card overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence initial={false}>
            {history.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="bg-slate-50 p-6 rounded-full">
                  <BookOpen className="w-12 h-12 text-slate-300" />
                </div>
                <div className="max-w-xs">
                  <p className="text-slate-900 font-medium">No questions yet</p>
                  <p className="text-slate-500 text-sm">Ask anything about the books you've scraped! e.g., "Find me a dark mystery book."</p>
                </div>
              </motion.div>
            ) : (
              history.map((msg) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}
                >
                  {msg.role === 'bot' && (
                    <div className="w-9 h-9 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  )}
                  
                  <div className={`max-w-[80%] space-y-2`}>
                    <div className={`p-4 rounded-2xl ${
                      msg.role === 'user' 
                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-100 rounded-tr-none' 
                        : 'bg-slate-100 text-slate-800 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                    {msg.context && (
                      <details className="text-[10px] text-slate-400 cursor-pointer">
                        <summary className="hover:text-slate-600 transition-colors">View Retrieved Context</summary>
                        <div className="mt-2 p-2 bg-slate-50 border border-slate-100 rounded-lg italic">
                          {msg.context}
                        </div>
                      </details>
                    )}
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-slate-600" />
                    </div>
                  )}
                </motion.div>
              ))
            )}
            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4"
              >
                <div className="w-9 h-9 bg-primary-600 rounded-full flex items-center justify-center animate-pulse">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleAsk} className="p-4 bg-white border-t border-slate-100 flex gap-3">
          <input 
            type="text" 
            placeholder="Type your question about the books..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button 
            type="submit" 
            disabled={loading}
            className="bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-xl shadow-lg shadow-primary-200 transition-all disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default QAInterface;
