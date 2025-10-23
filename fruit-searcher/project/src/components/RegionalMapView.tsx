import React, { useState } from 'react';
import { MapPin, ArrowLeft, Info, Thermometer, Droplets } from 'lucide-react';
import { Fruit } from '../types/fruit';

interface RegionalMapViewProps {
  fruit: Fruit;
  onBack: () => void;
}

const mauritiusDistricts = [
  { name: 'Port Louis', x: 45, y: 35, color: '#ef4444' },
  { name: 'Pamplemousses', x: 50, y: 25, color: '#10b981' },
  { name: 'Rivière du Rempart', x: 70, y: 20, color: '#3b82f6' },
  { name: 'Flacq', x: 80, y: 45, color: '#8b5cf6' },
  { name: 'Grand Port', x: 70, y: 70, color: '#f59e0b' },
  { name: 'Savanne', x: 45, y: 80, color: '#06b6d4' },
  { name: 'Black River', x: 25, y: 65, color: '#84cc16' },
  { name: 'Plaines Wilhems', x: 45, y: 55, color: '#f97316' },
  { name: 'Moka', x: 55, y: 45, color: '#ec4899' }
];

export const RegionalMapView: React.FC<RegionalMapViewProps> = ({ fruit, onBack }) => {
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const getDistrictSuitability = (districtName: string) => {
    return fruit.mauritiusRegions.find(region => region.district === districtName);
  };

  const getSuitabilityColor = (suitability?: string) => {
    switch (suitability) {
      case 'Excellent': return '#10b981';
      case 'Good': return '#f59e0b';
      case 'Fair': return '#ef4444';
      default: return '#6b7280';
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
              <h1 className="text-3xl font-bold">{fruit.name} Growing Regions</h1>
              <p className="text-green-100 mt-1">
                Interactive map showing the best districts for growing {fruit.name.toLowerCase()}
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Mauritius Districts Map</h3>
              
              <div className="relative bg-blue-100 rounded-xl overflow-hidden" style={{ paddingBottom: '75%' }}>
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid meet"
                >
                  {/* Mauritius island outline */}
                  <path
                    d="M20 30 Q25 20 35 25 Q45 15 55 20 Q70 15 80 25 Q85 35 80 50 Q85 65 75 75 Q65 85 50 80 Q35 85 25 75 Q15 65 20 50 Q15 35 20 30 Z"
                    fill="#e5f3ff"
                    stroke="#3b82f6"
                    strokeWidth="0.5"
                  />
                  
                  {/* District markers */}
                  {mauritiusDistricts.map((district) => {
                    const suitability = getDistrictSuitability(district.name);
                    const color = getSuitabilityColor(suitability?.suitability);
                    
                    return (
                      <g key={district.name}>
                        <circle
                          cx={district.x}
                          cy={district.y}
                          r={suitability ? "4" : "2"}
                          fill={color}
                          stroke="white"
                          strokeWidth="1"
                          className="cursor-pointer hover:r-5 transition-all"
                          onClick={() => setSelectedDistrict(district.name)}
                        />
                        <text
                          x={district.x}
                          y={district.y - 6}
                          textAnchor="middle"
                          className="text-xs font-medium fill-gray-700 pointer-events-none"
                          fontSize="3"
                        >
                          {district.name.split(' ')[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span>Excellent</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <span>Good</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span>Fair</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                  <span>Not Suitable</span>
                </div>
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Growing Conditions</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Thermometer className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="font-medium text-gray-900">Temperature</p>
                    <p className="text-sm text-gray-600">{fruit.growthConditions.temperature}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Droplets className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="font-medium text-gray-900">Rainfall</p>
                    <p className="text-sm text-gray-600">{fruit.growthConditions.rainfall}</p>
                  </div>
                </div>
              </div>
            </div>

            {selectedDistrict && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{selectedDistrict}</h3>
                
                {(() => {
                  const districtInfo = getDistrictSuitability(selectedDistrict);
                  if (districtInfo) {
                    return (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Suitability:</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            districtInfo.suitability === 'Excellent' ? 'bg-green-100 text-green-800' :
                            districtInfo.suitability === 'Good' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {districtInfo.suitability}
                          </span>
                        </div>
                        
                        <div>
                          <p className="font-medium mb-2">Best Locations:</p>
                          <div className="flex flex-wrap gap-2">
                            {districtInfo.locations.map((location, index) => (
                              <span 
                                key={index}
                                className="px-2 py-1 bg-blue-50 text-blue-700 text-sm rounded font-medium"
                              >
                                {location}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <p className="font-medium mb-2">Notes:</p>
                          <p className="text-sm text-gray-600">{districtInfo.notes}</p>
                        </div>
                      </div>
                    );
                  } else {
                    return (
                      <div className="text-center py-4">
                        <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">
                          {fruit.name} is not typically grown in {selectedDistrict}. 
                          Consider other districts for better results.
                        </p>
                      </div>
                    );
                  }
                })()}
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">How to use this map:</h4>
                  <p className="text-sm text-blue-800">
                    Click on any district marker to see detailed information about growing {fruit.name.toLowerCase()} in that area.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};