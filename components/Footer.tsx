
import React from 'react';
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-white dark:bg-slate-950 border-t dark:border-slate-900">
      <div className="container mx-auto px-4 text-center">
        <div className="text-2xl font-bold mb-6">UJT<span className="text-primary-500">.</span></div>
        
        <div className="flex justify-center gap-6 mb-8">
          <a href="#" className="p-3 bg-slate-100 dark:bg-slate-900 rounded-full hover:bg-primary-500 hover:text-white transition-all">
            <Github size={20} />
          </a>
          <a href="#" className="p-3 bg-slate-100 dark:bg-slate-900 rounded-full hover:bg-primary-500 hover:text-white transition-all">
            <Linkedin size={20} />
          </a>
          <a href="#" className="p-3 bg-slate-100 dark:bg-slate-900 rounded-full hover:bg-primary-500 hover:text-white transition-all">
            <Twitter size={20} />
          </a>
        </div>
        
        <div className="text-slate-500 dark:text-slate-500 text-sm mb-8">
          © {new Date().getFullYear()} Ujjwal Kumar Tomar. Built with React & Tailwind.
        </div>
        
        <button
          onClick={scrollToTop}
          className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-full hover:bg-primary-600 hover:text-white transition-all"
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};
