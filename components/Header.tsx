import React from 'react';
import { BookOpen, Search, Menu } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer select-none" onClick={() => window.location.reload()}>
          <div className="bg-brand-600 p-1.5 rounded-lg">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 font-serif tracking-tight">ScholarScope</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">Browse</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">Categories</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">About SSCI</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 md:hidden text-slate-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};