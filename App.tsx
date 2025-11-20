import React, { useState } from 'react';
import { Header } from './components/Header';
import { JournalCard } from './components/JournalCard';
import { ChatInterface } from './components/ChatInterface';
import { Search, Sparkles, ArrowRight, MessageSquare, Loader2, AlertCircle, TrendingUp } from 'lucide-react';
import { searchSSCIJournals } from './services/geminiService';
import { Journal, SearchState, SearchResult } from './types';

const SUGGESTED_TOPICS = [
  "Educational Technology",
  "Clinical Psychology",
  "Environmental Sociology",
  "International Relations",
  "Public Health Policy"
];

export default function App() {
  const [query, setQuery] = useState('');
  const [searchState, setSearchState] = useState<SearchState>(SearchState.IDLE);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleSearch = async (topic: string) => {
    if (!topic.trim()) return;
    setQuery(topic);
    setSearchState(SearchState.LOADING);
    setSearchResult(null);

    try {
      const result = await searchSSCIJournals(topic);
      setSearchResult(result);
      setSearchState(SearchState.SUCCESS);
    } catch (error) {
      setSearchState(SearchState.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-slate-900 py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507842217121-9e9f147d7121?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-900"></div>
          
          <div className="relative max-w-4xl mx-auto px-4 text-center z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-900/50 border border-brand-700/50 text-brand-300 text-xs font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="w-3 h-3" /> AI-Powered SSCI Journal Finder
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif tracking-tight">
              Discover High-Impact <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-100">Social Science Journals</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Stop searching blindly. Use our AI engine to find, analyze, and compare SSCI journals tailored to your research topic instantly.
            </p>

            <div className="bg-white p-2 rounded-2xl shadow-xl max-w-2xl mx-auto flex items-center gap-2 transition-transform focus-within:scale-[1.02] duration-300">
              <Search className="w-6 h-6 text-slate-400 ml-3" />
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                placeholder="Try 'Sustainable Urban Planning' or 'Cognitive Linguistics'..." 
                className="flex-1 bg-transparent border-none focus:ring-0 text-slate-900 placeholder-slate-400 text-lg h-12"
              />
              <button 
                onClick={() => handleSearch(query)}
                disabled={searchState === SearchState.LOADING}
                className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-70 flex items-center gap-2"
              >
                {searchState === SearchState.LOADING ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>Search <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </div>

            {/* Suggestions */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {SUGGESTED_TOPICS.map((topic) => (
                <button 
                  key={topic}
                  onClick={() => handleSearch(topic)}
                  className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-sm transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          {/* Loading State */}
          {searchState === SearchState.LOADING && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-brand-600 rounded-full border-t-transparent animate-spin"></div>
                <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-brand-600 animate-pulse" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Analyzing SSCI Database</h3>
              <p className="text-slate-500">Verifying JCR Quartiles and Impact Factors via Google Search...</p>
            </div>
          )}

          {/* Error State */}
          {searchState === SearchState.ERROR && (
            <div className="text-center py-16 bg-red-50 rounded-2xl border border-red-100">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-red-800 mb-2">Search Failed</h3>
              <p className="text-red-600">Something went wrong while connecting to the AI service. Please try again.</p>
            </div>
          )}

          {/* Results */}
          {searchState === SearchState.SUCCESS && searchResult && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-900 font-serif">
                  Results for <span className="text-brand-700">"{query}"</span>
                </h2>
                <button 
                  onClick={() => setIsChatOpen(true)}
                  className="hidden md:flex items-center gap-2 text-brand-700 font-medium hover:bg-brand-50 px-4 py-2 rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4" /> Ask specific questions
                </button>
              </div>

              {/* AI Summary */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 mb-12">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 hidden sm:block">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-3">AI Executive Summary</h3>
                    <div className="prose prose-slate text-slate-600 max-w-none leading-relaxed whitespace-pre-wrap">
                      {searchResult.summary}
                    </div>
                    
                    {searchResult.groundingSources.length > 0 && (
                      <div className="mt-6 pt-6 border-t border-slate-100">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Sources Consulted</p>
                        <div className="flex flex-wrap gap-2">
                          {searchResult.groundingSources.map((source, idx) => (
                            <a 
                              key={idx} 
                              href={source.uri} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-50 text-xs text-slate-500 hover:text-brand-600 hover:bg-brand-50 transition-colors border border-slate-100 truncate max-w-[200px]"
                            >
                              <span className="truncate">{source.title}</span>
                              <ExternalLinkIcon className="w-3 h-3 flex-shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Journal Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResult.journals.length > 0 ? (
                  searchResult.journals.map((journal) => (
                    <JournalCard key={journal.id} journal={journal} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                    Could not parse structured journal data, but please check the summary above.
                  </div>
                )}
              </div>

            </div>
          )}

          {/* Empty State / Initial */}
          {searchState === SearchState.IDLE && (
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <Feature 
                icon={<Search className="w-6 h-6 text-blue-600" />}
                title="Smart Search"
                desc="Find journals by topic, scope, or methodology using natural language."
              />
              <Feature 
                icon={<TrendingUp className="w-6 h-6 text-emerald-600" />}
                title="Impact Metrics"
                desc="Get real-time insights into Impact Factors and JCR Quartile rankings."
              />
              <Feature 
                icon={<MessageSquare className="w-6 h-6 text-purple-600" />}
                title="Research Assistant"
                desc="Chat with our AI to analyze fit for your specific manuscript."
              />
            </div>
          )}

        </div>
      </main>

      {/* Floating Action Button for Chat (Mobile) */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-14 h-14 bg-brand-600 text-white rounded-full shadow-2xl hover:bg-brand-700 transition-transform hover:scale-105 flex items-center justify-center z-40"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      <ChatInterface isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-slate-200 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
  );
}