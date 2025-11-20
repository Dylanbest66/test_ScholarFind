import React from 'react';
import { Journal } from '../types';
import { ExternalLink, Award, TrendingUp, Book, Search } from 'lucide-react';

interface JournalCardProps {
  journal: Journal;
}

export const JournalCard: React.FC<JournalCardProps> = ({ journal }) => {
  const getQuartileColor = (q?: string) => {
    if (!q) return 'bg-gray-100 text-gray-600';
    const cleanQ = q.toUpperCase();
    if (cleanQ.includes('Q1')) return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    if (cleanQ.includes('Q2')) return 'bg-blue-100 text-blue-700 border-blue-200';
    if (cleanQ.includes('Q3')) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-orange-100 text-orange-700 border-orange-200';
  };

  // Robust logic to determine the target URL
  const getTargetUrl = () => {
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(journal.title + ' journal official website')}`;
    let url = journal.website;

    // If empty, undefined, or explicitly "N/A" / "Unknown", use fallback
    if (!url || url.length < 3 || url.toLowerCase().includes('n/a') || url.toLowerCase().includes('unknown')) {
      return { url: searchUrl, isSearch: true };
    }

    // If it looks like a sentence (contains spaces), it's bad data, use fallback
    if (url.includes(' ') && !url.includes('?')) {
       return { url: searchUrl, isSearch: true };
    }

    // Fix missing protocol
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = `https://${url}`;
    }

    return { url, isSearch: false };
  };

  const { url: targetUrl, isSearch } = getTargetUrl();

  // Helper to format quartile display
  const displayQuartile = (q?: string) => {
    if (!q || q === 'N/A') return 'N/A';
    const upperQ = q.toUpperCase();
    // If it already says SSCI or JCR, leave it, otherwise prepend SSCI for clarity
    if (upperQ.includes('SSCI') || upperQ.includes('JCR')) {
        return q;
    }
    return `SSCI ${q}`;
  };

  return (
    <div className="group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg hover:border-brand-200 transition-all duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 mr-2">
          <a 
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <h3 className="text-lg font-bold text-slate-900 font-serif leading-tight group-hover:text-brand-700 transition-colors hover:underline decoration-brand-200 underline-offset-2">
              {journal.title}
            </h3>
          </a>
          <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
            <Book className="w-3 h-3" /> {journal.publisher}
          </p>
        </div>
        {journal.quartile && journal.quartile !== 'N/A' && (
          <span 
            title="JCR Quartile Ranking"
            className={`text-xs font-extrabold px-2.5 py-1 rounded-full border shadow-sm whitespace-nowrap ${getQuartileColor(journal.quartile)}`}
          >
            {displayQuartile(journal.quartile)}
          </span>
        )}
      </div>

      <p className="text-sm text-slate-600 mb-6 line-clamp-3 flex-grow">
        {journal.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-t border-b border-slate-50">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Impact Factor
          </span>
          <span className="text-lg font-bold text-slate-800">{journal.impactFactor || "N/A"}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1 flex items-center gap-1">
            <Award className="w-3 h-3" /> ISSN
          </span>
          <span className="text-sm font-medium text-slate-800 mt-1">{journal.issn || "N/A"}</span>
        </div>
      </div>

      <div className="mt-auto">
        <div className="flex flex-wrap gap-2 mb-4">
          {journal.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
              #{tag}
            </span>
          ))}
        </div>
        
        <a 
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-all duration-300 text-sm cursor-pointer ${
            isSearch 
              ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' 
              : 'bg-slate-900 hover:bg-brand-600 text-white'
          }`}
        >
          {isSearch ? (
            <>Search on Google <Search className="w-3 h-3" /></>
          ) : (
            <>Visit Website <ExternalLink className="w-3 h-3" /></>
          )}
        </a>
      </div>
    </div>
  );
};