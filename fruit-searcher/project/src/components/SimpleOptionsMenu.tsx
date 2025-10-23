import React from 'react';
import { X, Heart, CloudRain, Bot, Map, BookOpen } from 'lucide-react';

interface SimpleOptionsMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onFavoritesClick: () => void;
  onClimateClick: () => void;
  onAgentsClick: () => void;
  onMapClick: () => void;
  onPlantingGuidesClick: () => void;
}

export const SimpleOptionsMenu: React.FC<SimpleOptionsMenuProps> = ({
  isOpen,
  onClose,
  onFavoritesClick,
  onClimateClick,
  onAgentsClick,
  onMapClick,
  onPlantingGuidesClick
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />
      
      {/* Menu */}
      <div className="fixed top-20 right-4 bg-white rounded-xl shadow-xl z-50 min-w-64 border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">More Options</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        
        <div className="p-2">
          <button
            onClick={() => {
              onPlantingGuidesClick();
              onClose();
            }}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
          >
            <BookOpen className="h-5 w-5 text-green-500" />
            <div>
              <div className="font-medium text-gray-900">Planting Guides</div>
              <div className="text-sm text-gray-600">Step-by-step growing instructions</div>
            </div>
          </button>

          <button
            onClick={() => {
              onMapClick();
              onClose();
            }}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
          >
            <Map className="h-5 w-5 text-blue-500" />
            <div>
              <div className="font-medium text-gray-900">Interactive Map</div>
              <div className="text-sm text-gray-600">View farming locations & sugarcane fields</div>
            </div>
          </button>

          <button
            onClick={() => {
              onFavoritesClick();
              onClose();
            }}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
          >
            <Heart className="h-5 w-5 text-red-500" />
            <div>
              <div className="font-medium text-gray-900">Favorites & History</div>
              <div className="text-sm text-gray-600">View saved fruits and searches</div>
            </div>
          </button>
          
          <button
            onClick={() => {
              onClimateClick();
              onClose();
            }}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
          >
            <CloudRain className="h-5 w-5 text-blue-500" />
            <div>
              <div className="font-medium text-gray-900">Climate Information</div>
              <div className="text-sm text-gray-600">Weather data for each district</div>
            </div>
          </button>
          
          <button
            onClick={() => {
              onAgentsClick();
              onClose();
            }}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
          >
            <Bot className="h-5 w-5 text-purple-500" />
            <div>
              <div className="font-medium text-gray-900">AI Agent Dashboard</div>
              <div className="text-sm text-gray-600">Monitor autonomous AI assistants</div>
            </div>
          </button>
        </div>
      </div>
    </>
  );
};