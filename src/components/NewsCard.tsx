import React from 'react';
import { Clock, Bookmark, Share2, ExternalLink } from 'lucide-react';

interface NewsCardProps {
  article: {
    id: string;
    title: string;
    summary: string;
    source: string;
    publishedAt: string;
    imageUrl: string;
    category: string;
    readTime: number;
    isBookmarked?: boolean;
  };
  isDarkMode: boolean;
  onBookmark: (id: string) => void;
}

export function NewsCard({ article, isDarkMode, onBookmark }: NewsCardProps) {
  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const published = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - published.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <article className={`group rounded-xl border transition-all duration-300 hover:shadow-lg cursor-pointer ${
      isDarkMode
        ? 'bg-gray-800 border-gray-700 hover:border-gray-600'
        : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-xl'
    }`}>
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
            article.category === 'trending'
              ? 'bg-red-500/80 text-white'
              : 'bg-blue-500/80 text-white'
          }`}>
            {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
          </span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBookmark(article.id);
          }}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
            article.isBookmarked
              ? 'bg-blue-500 text-white'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${article.isBookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="font-medium text-blue-600 dark:text-blue-400">{article.source}</span>
            <span>•</span>
            <span>{formatTimeAgo(article.publishedAt)}</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>{article.readTime} min</span>
          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {article.title}
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 leading-relaxed">
          {article.summary}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <button className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
            <span>Read more</span>
            <ExternalLink className="w-4 h-4" />
          </button>
          
          <button className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}