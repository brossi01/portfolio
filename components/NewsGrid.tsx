'use client';

import { useState, useEffect } from 'react';
import { NewsArticle } from '@/types/news';
import NewsCard from './NewsCard';
import SourceFilter from './SourceFilter';

const DEFAULT_SOURCES = [
  'the-wall-street-journal',
  'the-new-york-times',
  'bloomberg',
  'reuters',
  'associated-press',
  'cnn',
  'bbc-news',
  'the-washington-post',
  'financial-times',
  'cnbc'
];

export default function NewsGrid() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSources, setSelectedSources] = useState<string[]>(DEFAULT_SOURCES);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchNews = async () => {
    if (selectedSources.length === 0) {
      setArticles([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const sources = selectedSources.join(',');
      const response = await fetch(`/api/news?sources=${sources}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch news');
      }

      const data = await response.json();
      setArticles(data.articles || []);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchNews, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [selectedSources]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Daily News Aggregator
        </h1>
        <p className="text-gray-600">
          Stay updated with the latest news from WSJ, NYT, Bloomberg, and more
        </p>
        {lastUpdated && (
          <p className="text-sm text-gray-500 mt-2">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        )}
      </div>

      <SourceFilter
        selectedSources={selectedSources}
        onSourceChange={setSelectedSources}
      />

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-medium">Error loading news</p>
          <p className="text-red-600 text-sm mt-1">{error}</p>
          {error.includes('NEWS_API_KEY') && (
            <p className="text-red-600 text-sm mt-2">
              Please create a .env file and add your NewsAPI key. Get one free at{' '}
              <a
                href="https://newsapi.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium"
              >
                newsapi.org
              </a>
            </p>
          )}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-100 rounded-lg h-80 animate-pulse"
            />
          ))}
        </div>
      ) : selectedSources.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            Please select at least one news source to view articles
          </p>
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No articles found for the selected sources
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(article => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {!loading && articles.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={fetchNews}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Refresh News
          </button>
        </div>
      )}
    </div>
  );
}
