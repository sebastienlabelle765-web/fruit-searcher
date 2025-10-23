import CombinedMap from './components/CombinedMap';
import React, { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { AuthModal } from './components/AuthModal';
import { UserProfile } from './components/UserProfile';
import { SearchBar } from './components/SearchBar';
import { FruitCard } from './components/FruitCard';
import { Header } from './components/Header';
import { SimpleOptionsMenu } from './components/SimpleOptionsMenu';
import { RegionalMapView } from './components/RegionalMapView';
import { InteractiveMap } from './components/InteractiveMap';
import { FavoritesHistory } from './components/FavoritesHistory';
import { ClimateInformation } from './components/ClimateInformation';
import { AgenticAIInterface } from './components/AgenticAIInterface';
import { AgentDashboard } from './components/AgentDashboard';
import { PlantingGuidesList } from './components/PlantingGuidesList';
import { PlantingGuideDashboard } from './components/PlantingGuideDashboard';
import { fruits } from './data/fruits';
import { Fruit } from './types/fruit';
import { agenticAI } from './lib/agenticAI';

type AppView = 'main' | 'mapview' | 'favorites' | 'climate' | 'agents' | 'interactive-map' | 'planting-guides' | 'planting-guide-detail';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>('main');
  const [selectedFruit, setSelectedFruit] = useState<Fruit | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Fruit[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Update user context for AI
    agenticAI.updateUserContext({
      searchHistory: [searchQuery].filter(Boolean),
      favorites: JSON.parse(localStorage.getItem('fruitfinder-favorites') || '[]'),
      lastActivity: new Date()
    });

    // Add search to history when a search is performed
    if (searchQuery.trim() && searchResults.length > 0) {
      const historyItem = {
        fruitId: searchResults[0].id,
        searchQuery: searchQuery,
        timestamp: new Date().toISOString()
      };
      
      const existingHistory = JSON.parse(localStorage.getItem('fruitfinder-history') || '[]');
      const updatedHistory = [historyItem, ...existingHistory.slice(0, 19)]; // Keep last 20 items
      localStorage.setItem('fruitfinder-history', JSON.stringify(updatedHistory));
    }

    if (searchQuery.trim() === '') {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    setHasSearched(true);
    const filtered = fruits.filter(fruit => 
      fruit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fruit.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fruit.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filtered);
  }, [searchQuery]);

  // Regional Map View
  if (currentView === 'mapview' && selectedFruit) {
    return (
      <RegionalMapView
        fruit={selectedFruit}
        onBack={() => {
          setSelectedFruit(null);
          setCurrentView('main');
        }}
      />
    );
  }

  // Favorites and History
  if (currentView === 'favorites') {
    return (
      <FavoritesHistory
        onBack={() => setCurrentView('main')}
        fruits={fruits}
      />
    );
  }

  // Climate Information
  if (currentView === 'climate') {
    return <ClimateInformation onBack={() => setCurrentView('main')} />;
  }

  // Agent Dashboard
  if (currentView === 'agents') {
    return <AgentDashboard onBack={() => setCurrentView('main')} />;
  }

  // Interactive Map
  if (currentView === 'interactive-map') {
    return <InteractiveMap onBack={() => setCurrentView('main')} />;
  }

  // Planting Guides List
  if (currentView === 'planting-guides') {
    return (
      <PlantingGuidesList
        onBack={() => setCurrentView('main')}
        onSelectFruit={(fruit) => {
          setSelectedFruit(fruit);
          setCurrentView('planting-guide-detail');
        }}
      />
    );
  }

  // Planting Guide Dashboard
  if (currentView === 'planting-guide-detail' && selectedFruit) {
    return (
      <PlantingGuideDashboard
        fruit={selectedFruit}
        onBack={() => {
          setSelectedFruit(null);
          setCurrentView('planting-guides');
        }}
      />
    );
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleAIAction = (action: { type: string; query?: string; destination?: string; data?: any }) => {
    switch (action.type) {
      case 'search':
        if (action.query) {
          handleSearch(action.query);
        }
        break;
      case 'navigate':
        if (action.destination === 'main') {
          setCurrentView('main');
        }
        break;
    }
  };

  // Enhanced Fruit Card with simplified actions
  const EnhancedFruitCard: React.FC<{ fruit: Fruit }> = ({ fruit }) => {
    const toggleFavorite = () => {
      const favorites = JSON.parse(localStorage.getItem('fruitfinder-favorites') || '[]');
      const isFavorite = favorites.includes(fruit.id);
      
      if (isFavorite) {
        const updatedFavorites = favorites.filter((id: string) => id !== fruit.id);
        localStorage.setItem('fruitfinder-favorites', JSON.stringify(updatedFavorites));
      } else {
        const updatedFavorites = [...favorites, fruit.id];
        localStorage.setItem('fruitfinder-favorites', JSON.stringify(updatedFavorites));
      }
    };

    const viewOnMap = () => {
      setSelectedFruit(fruit);
      setCurrentView('mapview');
    };

    return (
      <div className="relative">
        <FruitCard fruit={fruit} />
        <div className="absolute top-4 right-4 flex space-x-2">
          <button
            onClick={toggleFavorite}
            className="p-2 bg-white hover:bg-red-50 text-red-500 rounded-full shadow-lg transition-colors"
            title="Add to favorites"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={viewOnMap}
            className="p-2 bg-white hover:bg-blue-50 text-blue-500 rounded-full shadow-lg transition-colors"
            title="View on map"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <CombinedMap />
</div>
      </div>
    );
  };

  // Main Interface
  return (
    <AuthProvider>
      <div className="min-h-screen relative">
        <div className="fixed inset-0 z-0" style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.4)'
        }}></div>
        <div className="fixed inset-0 z-0 bg-gradient-to-br from-green-900/60 to-emerald-800/60"></div>
        <div className="relative z-10">
        <Header 
          onMenuClick={handleMenuClick}
          onAuthClick={() => setShowAuthModal(true)}
          onProfileClick={() => setShowUserProfile(true)}
        />
        
        <SimpleOptionsMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onMapClick={() => setCurrentView('interactive-map')}
          onFavoritesClick={() => setCurrentView('favorites')}
          onClimateClick={() => setCurrentView('climate')}
          onAgentsClick={() => setCurrentView('agents')}
          onPlantingGuidesClick={() => setCurrentView('planting-guides')}
        />
        
        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
              Find Fruits to Grow in Mauritius
            </h2>
            <p className="text-lg text-green-50 mb-6 max-w-2xl mx-auto drop-shadow">
              Discover the best places in Mauritius to grow your favorite fruits
            </p>
            
            <SearchBar onSearch={handleSearch} searchQuery={searchQuery} />
          </div>

          {hasSearched && (
            <div className="mt-8">
              {searchResults.length > 0 ? (
                <>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-semibold text-white drop-shadow-lg">
                      {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {searchResults.map((fruit) => (
                      <EnhancedFruitCard key={fruit.id} fruit={fruit} />
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-12 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">No fruits found</h3>
                  <p className="text-gray-600">
                    Try searching for "mango", "avocado", or "lychee"
                  </p>
                </div>
              )}
            </div>
          )}

          {!hasSearched && (
            <div className="text-center py-12 bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20">
              <div className="text-6xl mb-6">🥭</div>
              <h3 className="text-2xl font-semibold text-white drop-shadow-lg mb-4">
                Start exploring fruits!
              </h3>
              <p className="text-lg text-green-50 mb-8 drop-shadow">
                Search for fruits that grow well in Mauritius
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => handleSearch('mango')}
                  className="bg-white/90 hover:bg-white text-green-700 font-semibold px-6 py-3 rounded-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105 backdrop-blur-sm"
                >
                  🥭 Mango
                </button>
                <button
                  onClick={() => handleSearch('avocado')}
                  className="bg-white/90 hover:bg-white text-green-700 font-semibold px-6 py-3 rounded-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105 backdrop-blur-sm"
                >
                  🥑 Avocado
                </button>
                <button
                  onClick={() => handleSearch('lychee')}
                  className="bg-white/90 hover:bg-white text-green-700 font-semibold px-6 py-3 rounded-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105 backdrop-blur-sm"
                >
                  🍇 Lychee
                </button>
              </div>
            </div>
          )}
        </main>

        <AgenticAIInterface onAction={handleAIAction} />

        <footer className="bg-black/30 backdrop-blur-md text-white py-6 mt-12 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p className="text-green-100 drop-shadow">
              © 2025 Mauritius FruitFinder. Find the best places to grow fruits in Mauritius.
            </p>
          </div>
        </footer>

        {/* Auth Modal */}
        <AuthModal 
          isOpen={showAuthModal} 
          onClose={() => setShowAuthModal(false)} 
        />

        {/* User Profile */}
        <UserProfile
          isOpen={showUserProfile}
          onClose={() => setShowUserProfile(false)}
        />
        </div>
      </div>
    </AuthProvider>
  );
}

export default App;