import React from 'react';
import { TrendingUp, Globe, Laptop, DollarSign, Trophy, Heart, Zap } from 'lucide-react';

interface SidebarProps {
  isDarkMode: boolean;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  isMobileMenuOpen: boolean;
}

const categories = [
  { id: 'all', name: 'All News', icon: Globe, count: 247 },
  { id: 'trending', name: 'Trending', icon: TrendingUp, count: 42 },
  { id: 'technology', name: 'Technology', icon: Laptop, count: 89 },
  { id: 'business', name: 'Business', icon: DollarSign, count: 156 },
  { id: 'sports', name: 'Sports', icon: Trophy, count: 73 },
  { id: 'health', name: 'Health', icon: Heart, count: 91 },
  { id: 'science', name: 'Science', icon: Zap, count: 34 },
];

export function Sidebar({ isDarkMode, selectedCategory, onCategorySelect, isMobileMenuOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden" />
      )}

      {/* Sidebar */}
      <aside className={`fixed left-0 top-16 z-40 w-64 h-[calc(100vh-4rem)] transform transition-transform duration-300 ease-in-out md:relative md:top-0 md:h-full md:translate-x-0 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-r overflow-y-auto`}>
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Categories
          </h2>
          
          <nav className="space-y-2">
            {categories.map((category) => {
              const IconComponent = category.icon;
              const isSelected = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => onCategorySelect(category.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    isSelected
                      ? isDarkMode
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-600 text-white'
                      : isDarkMode
                        ? 'text-gray-300 hover:bg-gray-800 hover:text-white'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <IconComponent className="w-5 h-5" />
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    isSelected
                      ? 'bg-white bg-opacity-20'
                      : isDarkMode
                        ? 'bg-gray-700 text-gray-400'
                        : 'bg-gray-200 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Trending Topics */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
              Trending Topics
            </h3>
            <div className="space-y-2">
              {['AI Innovation', 'Climate Summit', 'Space Exploration', 'Cryptocurrency'].map((topic, index) => (
                <button
                  key={topic}
                  className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                    isDarkMode
                      ? 'text-gray-400 hover:text-white hover:bg-gray-800'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  #{topic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}