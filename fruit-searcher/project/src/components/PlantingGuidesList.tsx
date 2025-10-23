import React, { useState } from 'react';
import { ArrowLeft, Sprout, Clock, TrendingUp } from 'lucide-react';
import { fruits } from '../data/fruits';
import { Fruit } from '../types/fruit';

interface PlantingGuidesListProps {
  onBack: () => void;
  onSelectFruit: (fruit: Fruit) => void;
}

export const PlantingGuidesList: React.FC<PlantingGuidesListProps> = ({ onBack, onSelectFruit }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFruits = fruits.filter(fruit =>
    fruit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fruit.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Challenging':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
              <h1 className="text-3xl font-bold">Planting Guides</h1>
              <p className="text-green-100 mt-1">
                Step-by-step instructions for growing fruits in Mauritius
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search for a fruit..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:outline-none text-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFruits.map((fruit) => (
            <div
              key={fruit.id}
              onClick={() => onSelectFruit(fruit)}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={fruit.image}
                  alt={fruit.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
                  {fruit.name}
                </h3>
              </div>

              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {fruit.description}
                </p>

                {fruit.plantingGuide ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Sprout className="h-4 w-4 text-green-600" />
                        <span>{fruit.plantingGuide.steps.length} steps</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(fruit.plantingGuide.difficulty)}`}>
                        {fruit.plantingGuide.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span>Harvest in {fruit.plantingGuide.timeToHarvest}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 italic">
                    Guide coming soon...
                  </div>
                )}

                <button className="mt-4 w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300">
                  View Guide
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredFruits.length === 0 && (
          <div className="text-center py-16">
            <Sprout className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No fruits found</h3>
            <p className="text-gray-600">Try adjusting your search terms</p>
          </div>
        )}
      </main>
    </div>
  );
};
