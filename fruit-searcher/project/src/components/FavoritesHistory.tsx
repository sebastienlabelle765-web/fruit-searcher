import React, { useState, useEffect } from 'react';
import { Heart, Clock, ArrowLeft, Trash2, Search } from 'lucide-react';
import { Fruit } from '../types/fruit';
import { FruitCard } from './FruitCard';

interface FavoritesHistoryProps {
  onBack: () => void;
  fruits: Fruit[];
}

interface HistoryItem {
  fruit: Fruit;
  timestamp: Date;
  searchQuery: string;
}

export const FavoritesHistory: React.FC<FavoritesHistoryProps> = ({ onBack, fruits }) => {
  const [activeTab, setActiveTab] = useState<'favorites' | 'history'>('favorites');
  const [favorites, setFavorites] = useState<Fruit[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('fruitfinder-favorites');
    if (savedFavorites) {
      const favoriteIds = JSON.parse(savedFavorites);
      const favoriteFruits = fruits.filter(fruit => favoriteIds.includes(fruit.id));
      setFavorites(favoriteFruits);
    }

    // Load history from localStorage
    const savedHistory = localStorage.getItem('fruitfinder-history');
    if (savedHistory) {
      const historyData = JSON.parse(savedHistory);
      const historyItems = historyData.map((item: any) => ({
        ...item,
        timestamp: new Date(item.timestamp),
        fruit: fruits.find(f => f.id === item.fruitId)
      })).filter((item: any) => item.fruit);
      setHistory(historyItems);
    }
  }, [fruits]);

  const removeFavorite = (fruitId: string) => {
    const updatedFavorites = favorites.filter(fruit => fruit.id !== fruitId);
    setFavorites(updatedFavorites);
    
    const favoriteIds = updatedFavorites.map(fruit => fruit.id);
    localStorage.setItem('fruitfinder-favorites', JSON.stringify(favoriteIds));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('fruitfinder-history');
  };

  const removeHistoryItem = (index: number) => {
    const updatedHistory = history.filter((_, i) => i !== index);
    setHistory(updatedHistory);
    
    const historyData = updatedHistory.map(item => ({
      fruitId: item.fruit.id,
      searchQuery: item.searchQuery,
      timestamp: item.timestamp.toISOString()
    }));
    localStorage.setItem('fruitfinder-history', JSON.stringify(historyData));
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-green-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div>
              <h1 className="text-3xl font-bold">Favorites & History</h1>
              <p className="text-green-100 mt-1">
                Your saved fruits and search history
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('favorites')}
              className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'favorites'
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Heart className="h-5 w-5" />
              <span>Favorites ({favorites.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'history'
                  ? 'text-green-600 border-b-2 border-green-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Clock className="h-5 w-5" />
              <span>History ({history.length})</span>
            </button>
          </div>
        </div>

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <div>
            {favorites.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {favorites.map((fruit) => (
                  <div key={fruit.id} className="relative">
                    <FruitCard fruit={fruit} />
                    <button
                      onClick={() => removeFavorite(fruit.id)}
                      className="absolute top-4 right-4 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-colors"
                      title="Remove from favorites"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">No favorites yet</h3>
                <p className="text-gray-600">
                  Start exploring fruits and add them to your favorites for quick access!
                </p>
              </div>
            )}
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div>
            {history.length > 0 ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-gray-900">Recent Searches</h3>
                  <button
                    onClick={clearHistory}
                    className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Clear All</span>
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-lg divide-y divide-gray-200">
                  {history.map((item, index) => (
                    <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <img
                            src={item.fruit.image}
                            alt={item.fruit.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900">{item.fruit.name}</h4>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Search className="h-4 w-4" />
                              <span>Searched: "{item.searchQuery}"</span>
                            </div>
                            <p className="text-sm text-gray-500">{formatTimeAgo(item.timestamp)}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeHistoryItem(index)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          title="Remove from history"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <Clock className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">No search history</h3>
                <p className="text-gray-600">
                  Your recent fruit searches will appear here for easy access.
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};