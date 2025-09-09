import React from 'react';
import { NewsCard } from './NewsCard';

interface Article {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
  category: string;
  readTime: number;
  isBookmarked?: boolean;
}

interface NewsFeedProps {
  articles: Article[];
  isDarkMode: boolean;
  onBookmark: (id: string) => void;
  selectedCategory: string;
}

export function NewsFeed({ articles, isDarkMode, onBookmark, selectedCategory }: NewsFeedProps) {
  const getCategoryTitle = (category: string) => {
    const titles: { [key: string]: string } = {
      all: 'Latest News',
      trending: 'Trending Stories',
      technology: 'Technology News',
      business: 'Business Updates',
      sports: 'Sports Coverage',
      health: 'Health & Wellness',
      science: 'Science Discoveries',
    };
    return titles[category] || 'News';
  };

  return (
    <main className="flex-1 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {getCategoryTitle(selectedCategory)}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Stay informed with the latest stories from around the world
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📰</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No articles found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search terms or browse a different category.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {articles.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                isDarkMode={isDarkMode}
                onBookmark={onBookmark}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}