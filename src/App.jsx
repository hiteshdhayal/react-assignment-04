import React, { useState, useEffect } from 'react';
import { RefreshCw, Smile, Hash, AlertCircle } from 'lucide-react';

function App() {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJokes = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch a random page to ensure fresh jokes each time
      const randomPage = Math.floor(Math.random() * 100) + 1;
      const response = await fetch(`https://api.freeapi.app/api/v1/public/randomjokes?limit=10&page=${randomPage}`);
      const json = await response.json();
      if (json.success) {
        // Shuffle the array for extra randomness within the page
        const shuffled = [...json.data.data].sort(() => 0.5 - Math.random());
        setJokes(shuffled);
      } else {
        setError(json.message || 'Failed to fetch jokes');
      }
    } catch (err) {
      setError('An error occurred while fetching jokes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJokes();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 p-6 md:p-12 font-sans selection:bg-indigo-500/30">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center gap-3">
              <Smile className="w-10 h-10 text-indigo-500" />
              Jokes Vault
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl">
              A curated collection of random jokes. Proceed with a sense of humor. 
              Some jokes may be explicit.
            </p>
          </div>
          <button 
            onClick={fetchJokes}
            disabled={loading}
            className="group relative inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white transition-all duration-300 bg-indigo-600 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-95"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
            {loading ? 'Fetching...' : 'Get New Jokes'}
          </button>
        </div>

        {/* Error State */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 flex items-start gap-3 text-red-700 dark:text-red-400 animate-in fade-in slide-in-from-top-4">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold">Oops! Something went wrong.</h3>
              <p className="text-sm mt-1 opacity-90">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm animate-pulse space-y-4">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Jokes Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-max">
            {jokes.map((joke, index) => (
              <div 
                key={joke.id} 
                className="group relative flex flex-col p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Decorative background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.03] to-purple-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                <div className="flex items-center justify-between mb-4 text-slate-400 dark:text-slate-500 text-sm">
                  <span className="flex items-center gap-1 font-mono bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                    <Hash className="w-3 h-3" />
                    {joke.id}
                  </span>
                  
                  {joke.categories && joke.categories.length > 0 && (
                    <div className="flex gap-2">
                      {joke.categories.map((cat, i) => (
                        <span key={i} className="px-2.5 py-1 text-xs font-medium rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-500/20 capitalize tracking-wide">
                          {cat}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                <p className="text-lg text-slate-800 dark:text-slate-200 leading-relaxed font-medium relative z-10 flex-grow">
                  "{joke.content}"
                </p>
                
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && jokes.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center">
            <Smile className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />
            <h3 className="text-xl font-semibold text-slate-600 dark:text-slate-400">No jokes found</h3>
            <p className="text-slate-500 dark:text-slate-500 mt-2">Try refreshing to fetch a new batch.</p>
          </div>
        )}
        
      </div>
    </div>
  );
}

export default App;
