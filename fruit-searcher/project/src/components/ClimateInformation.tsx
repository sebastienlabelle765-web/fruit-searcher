import React, { useState } from 'react';
import { ArrowLeft, Thermometer, Droplets, Wind, Sun, Cloud, Umbrella } from 'lucide-react';

interface ClimateInformationProps {
  onBack: () => void;
}

const climateData = {
  overview: {
    type: "Tropical Maritime",
    seasons: ["Summer (Nov-Apr)", "Winter (May-Oct)"],
    avgTemp: "20-30°C",
    avgRainfall: "1500-4000mm annually"
  },
  districts: [
    {
      name: "Port Louis",
      temperature: { min: 18, max: 30, avg: 24 },
      rainfall: 1600,
      humidity: 75,
      characteristics: "Hot and humid coastal climate, urban heat island effect"
    },
    {
      name: "Plaines Wilhems",
      temperature: { min: 16, max: 26, avg: 21 },
      rainfall: 2500,
      humidity: 80,
      characteristics: "Cool highland plateau, frequent mist and fog"
    },
    {
      name: "Moka",
      temperature: { min: 17, max: 27, avg: 22 },
      rainfall: 2800,
      humidity: 82,
      characteristics: "Highland climate with high rainfall, ideal for tropical fruits"
    },
    {
      name: "Flacq",
      temperature: { min: 20, max: 29, avg: 25 },
      rainfall: 2200,
      humidity: 78,
      characteristics: "Coastal plains with consistent rainfall, humid conditions"
    },
    {
      name: "Grand Port",
      temperature: { min: 19, max: 28, avg: 24 },
      rainfall: 1800,
      humidity: 76,
      characteristics: "Southeastern coastal area, moderate rainfall"
    },
    {
      name: "Savanne",
      temperature: { min: 18, max: 28, avg: 23 },
      rainfall: 1400,
      humidity: 72,
      characteristics: "Drier southern region, less rainfall than north"
    },
    {
      name: "Black River",
      temperature: { min: 19, max: 29, avg: 24 },
      rainfall: 1200,
      humidity: 70,
      characteristics: "Driest region, western coastal plains"
    },
    {
      name: "Rivière du Rempart",
      temperature: { min: 20, max: 30, avg: 25 },
      rainfall: 1900,
      humidity: 77,
      characteristics: "Northern coastal area, warm and humid"
    },
    {
      name: "Pamplemousses",
      temperature: { min: 19, max: 29, avg: 24 },
      rainfall: 2000,
      humidity: 78,
      characteristics: "Northern plains, good rainfall distribution"
    }
  ],
  seasons: {
    summer: {
      months: "November - April",
      temperature: "24-32°C",
      rainfall: "High (cyclone season)",
      characteristics: "Hot, humid, rainy season with potential cyclones"
    },
    winter: {
      months: "May - October",
      temperature: "18-26°C",
      rainfall: "Low to moderate",
      characteristics: "Cooler, drier season with trade winds"
    }
  }
};

export const ClimateInformation: React.FC<ClimateInformationProps> = ({ onBack }) => {
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const getTemperatureColor = (temp: number) => {
    if (temp < 20) return 'text-blue-600';
    if (temp < 25) return 'text-green-600';
    if (temp < 28) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRainfallColor = (rainfall: number) => {
    if (rainfall < 1500) return 'text-orange-600';
    if (rainfall < 2000) return 'text-yellow-600';
    if (rainfall < 2500) return 'text-blue-600';
    return 'text-indigo-600';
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
              <h1 className="text-3xl font-bold">Climate Information</h1>
              <p className="text-green-100 mt-1">
                Detailed climate data for fruit growing in Mauritius
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Climate Overview */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Mauritius Climate Overview</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Thermometer className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900">Average Temperature</h3>
              <p className="text-lg font-bold text-blue-600">{climateData.overview.avgTemp}</p>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Droplets className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900">Annual Rainfall</h3>
              <p className="text-lg font-bold text-green-600">{climateData.overview.avgRainfall}</p>
            </div>
            
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <Sun className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900">Climate Type</h3>
              <p className="text-lg font-bold text-yellow-600">{climateData.overview.type}</p>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Wind className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900">Seasons</h3>
              <p className="text-sm font-bold text-purple-600">Summer & Winter</p>
            </div>
          </div>
        </div>

        {/* Seasonal Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Sun className="h-6 w-6 text-orange-500" />
              <h3 className="text-xl font-bold text-gray-900">Summer Season</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Period:</span>
                <span className="font-semibold">{climateData.seasons.summer.months}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Temperature:</span>
                <span className="font-semibold text-red-600">{climateData.seasons.summer.temperature}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Rainfall:</span>
                <span className="font-semibold text-blue-600">{climateData.seasons.summer.rainfall}</span>
              </div>
              <p className="text-sm text-gray-700 mt-3">{climateData.seasons.summer.characteristics}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Cloud className="h-6 w-6 text-blue-500" />
              <h3 className="text-xl font-bold text-gray-900">Winter Season</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Period:</span>
                <span className="font-semibold">{climateData.seasons.winter.months}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Temperature:</span>
                <span className="font-semibold text-blue-600">{climateData.seasons.winter.temperature}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Rainfall:</span>
                <span className="font-semibold text-green-600">{climateData.seasons.winter.rainfall}</span>
              </div>
              <p className="text-sm text-gray-700 mt-3">{climateData.seasons.winter.characteristics}</p>
            </div>
          </div>
        </div>

        {/* District Climate Data */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">District Climate Data</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {climateData.districts.map((district) => (
              <div
                key={district.name}
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedDistrict === district.name
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
                onClick={() => setSelectedDistrict(
                  selectedDistrict === district.name ? null : district.name
                )}
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">{district.name}</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="h-4 w-4 text-red-500" />
                      <span className="text-sm text-gray-600">Avg Temp</span>
                    </div>
                    <span className={`font-semibold ${getTemperatureColor(district.temperature.avg)}`}>
                      {district.temperature.avg}°C
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Umbrella className="h-4 w-4 text-blue-500" />
                      <span className="text-sm text-gray-600">Rainfall</span>
                    </div>
                    <span className={`font-semibold ${getRainfallColor(district.rainfall)}`}>
                      {district.rainfall}mm
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Droplets className="h-4 w-4 text-cyan-500" />
                      <span className="text-sm text-gray-600">Humidity</span>
                    </div>
                    <span className="font-semibold text-cyan-600">{district.humidity}%</span>
                  </div>
                </div>

                {selectedDistrict === district.name && (
                  <div className="mt-4 pt-4 border-t border-green-200">
                    <p className="text-sm text-gray-700">{district.characteristics}</p>
                    <div className="mt-3 text-xs text-gray-600">
                      <span>Range: {district.temperature.min}°C - {district.temperature.max}°C</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Growing Tips */}
        <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate-Based Growing Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Highland Areas (Moka, Plaines Wilhems)</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Perfect for temperate fruits like avocado and lychee</li>
                <li>• Higher rainfall supports water-loving plants</li>
                <li>• Cooler temperatures reduce heat stress</li>
                <li>• Good for passion fruit and other climbing vines</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Coastal Areas (Flacq, Grand Port)</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Ideal for tropical fruits like mango and coconut</li>
                <li>• Consistent temperatures year-round</li>
                <li>• High humidity benefits most tropical plants</li>
                <li>• Good drainage essential due to heavy rains</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};