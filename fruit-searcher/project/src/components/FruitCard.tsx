import React from 'react';
import { MapPin, Thermometer, Droplets, Sun, Leaf } from 'lucide-react';
import { Fruit } from '../types/fruit';

interface FruitCardProps {
  fruit: Fruit;
}

export const FruitCard: React.FC<FruitCardProps> = ({ fruit }) => {
  return (
    <div className="bg-gradient-to-br from-white via-green-50 to-blue-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-green-100 hover:border-green-200 transform hover:-translate-y-1">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={fruit.image} 
          alt={fruit.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        <div className="absolute top-4 left-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
          {fruit.seasonality[0]}
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent mb-1">{fruit.name}</h3>
          <p className="text-sm text-gray-500 italic">{fruit.scientificName}</p>
        </div>
        
        <p className="text-gray-600 mb-6 leading-relaxed">{fruit.description}</p>
        
        <div className="space-y-4 mb-6 bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-xl border border-blue-100">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Thermometer className="h-4 w-4 text-red-500" />
              <span className="text-sm text-gray-600">Temperature</span>
            </div>
            <span className="text-sm font-medium">{fruit.growthConditions.temperature}</span>
            
            <div className="flex items-center space-x-2">
              <Droplets className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-gray-600">Rainfall</span>
            </div>
            <span className="text-sm font-medium">{fruit.growthConditions.rainfall}</span>
            
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4 text-yellow-500" />
              <span className="text-sm text-gray-600">Sunlight</span>
            </div>
            <span className="text-sm font-medium">{fruit.growthConditions.sunlight}</span>
            
            <div className="flex items-center space-x-2">
              <Leaf className="h-4 w-4 text-green-500" />
              <span className="text-sm text-gray-600">Soil Type</span>
            </div>
            <span className="text-sm font-medium">{fruit.growthConditions.soilType}</span>
          </div>
        </div>
        
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <MapPin className="h-5 w-5 text-green-600 mr-2" />
            Best Places in Mauritius
          </h4>
          <div className="space-y-3">
            {fruit.mauritiusRegions.map((region, index) => (
              <div key={index} className="bg-gradient-to-r from-white to-green-50 border border-green-200 rounded-lg p-4 hover:border-green-400 transition-all duration-200 hover:shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold text-gray-900">{region.district}</h5>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    region.suitability === 'Excellent' ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800' :
                    region.suitability === 'Good' ? 'bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800' :
                    'bg-gradient-to-r from-orange-100 to-red-100 text-orange-800'
                  }`}>
                    {region.suitability}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  {region.locations.map((location, locIndex) => (
                    <span 
                      key={locIndex}
                      className="px-2 py-1 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-xs rounded-full font-medium shadow-sm"
                    >
                      {location}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-600">{region.notes}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mr-2"></div>
            Nutritional Benefits
          </h4>
          <ul className="space-y-2">
            {fruit.nutritionalBenefits.map((benefit, index) => (
              <li key={index} className="flex items-start">
                <div className="h-2 w-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-sm text-gray-700">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};