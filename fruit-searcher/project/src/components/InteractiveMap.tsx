import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon, useMap } from 'react-leaflet';
import { Icon, LatLngExpression } from 'leaflet';
import { ArrowLeft, MapPin, Sprout, Info } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

interface InteractiveMapProps {
  onBack: () => void;
}

const mauritiusCenter: LatLngExpression = [-20.2, 57.5];

const sugarcaneLands = [
  {
    id: 1,
    name: 'Northern Plains',
    area: 'Pamplemousses',
    coordinates: [
      [-20.05, 57.55],
      [-20.05, 57.65],
      [-20.15, 57.65],
      [-20.15, 57.55],
    ] as LatLngExpression[],
    acres: 450,
    soilType: 'Clay loam',
    lastCrop: 2020,
  },
  {
    id: 2,
    name: 'Central Plateau',
    area: 'Flacq',
    coordinates: [
      [-20.2, 57.7],
      [-20.2, 57.8],
      [-20.3, 57.8],
      [-20.3, 57.7],
    ] as LatLngExpression[],
    acres: 620,
    soilType: 'Sandy loam',
    lastCrop: 2019,
  },
  {
    id: 3,
    name: 'Southern Fields',
    area: 'Savanne',
    coordinates: [
      [-20.45, 57.45],
      [-20.45, 57.55],
      [-20.55, 57.55],
      [-20.55, 57.45],
    ] as LatLngExpression[],
    acres: 380,
    soilType: 'Red volcanic',
    lastCrop: 2021,
  },
  {
    id: 4,
    name: 'Coastal Strip',
    area: 'Grand Port',
    coordinates: [
      [-20.35, 57.65],
      [-20.35, 57.75],
      [-20.45, 57.75],
      [-20.45, 57.65],
    ] as LatLngExpression[],
    acres: 290,
    soilType: 'Alluvial',
    lastCrop: 2020,
  },
  {
    id: 5,
    name: 'Western Highlands',
    area: 'Black River',
    coordinates: [
      [-20.3, 57.35],
      [-20.3, 57.45],
      [-20.4, 57.45],
      [-20.4, 57.35],
    ] as LatLngExpression[],
    acres: 510,
    soilType: 'Basaltic clay',
    lastCrop: 2018,
  },
];

const fruitLocations = [
  { id: 1, name: 'Mango Grove', fruit: 'Mango', position: [-20.1, 57.6] as LatLngExpression, acres: 25 },
  { id: 2, name: 'Lychee Orchard', fruit: 'Lychee', position: [-20.15, 57.5] as LatLngExpression, acres: 18 },
  { id: 3, name: 'Avocado Farm', fruit: 'Avocado', position: [-20.25, 57.55] as LatLngExpression, acres: 30 },
  { id: 4, name: 'Pineapple Fields', fruit: 'Pineapple', position: [-20.35, 57.7] as LatLngExpression, acres: 45 },
  { id: 5, name: 'Banana Plantation', fruit: 'Banana', position: [-20.4, 57.4] as LatLngExpression, acres: 35 },
  { id: 6, name: 'Papaya Estate', fruit: 'Papaya', position: [-20.5, 57.5] as LatLngExpression, acres: 22 },
  { id: 7, name: 'Coconut Grove', fruit: 'Coconut', position: [-20.2, 57.75] as LatLngExpression, acres: 40 },
  { id: 8, name: 'Passion Fruit Farm', fruit: 'Passion Fruit', position: [-20.3, 57.65] as LatLngExpression, acres: 15 },
];

const createFruitIcon = () => {
  return new Icon({
    iconUrl: 'data:image/svg+xml;base64,' + btoa(`
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#10b981" stroke="#ffffff" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
      </svg>
    `),
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

function MapLegend() {
  return (
    <div className="absolute top-4 right-4 z-[1000] bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-4 max-w-xs">
      <h3 className="font-bold text-gray-900 mb-3 flex items-center space-x-2">
        <Info className="h-5 w-5 text-blue-600" />
        <span>Map Legend</span>
      </h3>
      <div className="space-y-2 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-amber-500/60 border-2 border-amber-600 rounded"></div>
          <span className="text-gray-700">Former Sugarcane Fields</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow"></div>
          <span className="text-gray-700">Active Fruit Farms</span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-600">
          Click on highlighted areas or markers for detailed information
        </p>
      </div>
    </div>
  );
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ onBack }) => {
  const [selectedLand, setSelectedLand] = useState<typeof sugarcaneLands[0] | null>(null);
  const [selectedFarm, setSelectedFarm] = useState<typeof fruitLocations[0] | null>(null);

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 z-0" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.4)'
      }}></div>
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-green-900/60 to-emerald-800/60"></div>

      <div className="relative z-10">
        <header className="bg-black/30 backdrop-blur-md text-white shadow-lg border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                title="Go back"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>
              <div>
                <h1 className="text-3xl font-bold drop-shadow-lg">Interactive Mauritius Map</h1>
                <p className="text-green-100 mt-1 drop-shadow">
                  Explore fruit farming locations and available former sugarcane fields
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden" style={{ height: '600px' }}>
                <MapContainer
                  center={mauritiusCenter}
                  zoom={10}
                  style={{ height: '100%', width: '100%' }}
                  className="z-0"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {sugarcaneLands.map((land) => (
                    <Polygon
                      key={land.id}
                      positions={land.coordinates}
                      pathOptions={{
                        fillColor: '#f59e0b',
                        fillOpacity: 0.4,
                        color: '#d97706',
                        weight: 2,
                      }}
                      eventHandlers={{
                        click: () => {
                          setSelectedLand(land);
                          setSelectedFarm(null);
                        },
                      }}
                    >
                      <Popup>
                        <div className="p-2">
                          <h3 className="font-bold text-lg text-gray-900">{land.name}</h3>
                          <p className="text-sm text-gray-600">{land.area}</p>
                          <div className="mt-2 space-y-1 text-sm">
                            <p><strong>Size:</strong> {land.acres} acres</p>
                            <p><strong>Soil:</strong> {land.soilType}</p>
                            <p><strong>Last harvest:</strong> {land.lastCrop}</p>
                          </div>
                          <p className="mt-2 text-xs text-green-700 font-medium">
                            Available for conversion to fruit farming
                          </p>
                        </div>
                      </Popup>
                    </Polygon>
                  ))}

                  {fruitLocations.map((location) => (
                    <Marker
                      key={location.id}
                      position={location.position}
                      icon={createFruitIcon()}
                      eventHandlers={{
                        click: () => {
                          setSelectedFarm(location);
                          setSelectedLand(null);
                        },
                      }}
                    >
                      <Popup>
                        <div className="p-2">
                          <h3 className="font-bold text-lg text-gray-900">{location.name}</h3>
                          <div className="mt-2 space-y-1 text-sm">
                            <p><strong>Fruit:</strong> {location.fruit}</p>
                            <p><strong>Size:</strong> {location.acres} acres</p>
                          </div>
                          <p className="mt-2 text-xs text-green-700 font-medium">
                            Active fruit production
                          </p>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  <MapLegend />
                </MapContainer>
              </div>
            </div>

            <div className="space-y-6">
              {selectedLand && (
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-amber-100 rounded-lg">
                      <Sprout className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{selectedLand.name}</h3>
                      <p className="text-sm text-gray-600">{selectedLand.area} District</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 uppercase font-medium mb-1">Land Size</p>
                      <p className="text-2xl font-bold text-gray-900">{selectedLand.acres} acres</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 uppercase font-medium mb-1">Soil Type</p>
                        <p className="text-sm font-semibold text-gray-900">{selectedLand.soilType}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 uppercase font-medium mb-1">Last Harvest</p>
                        <p className="text-sm font-semibold text-gray-900">{selectedLand.lastCrop}</p>
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-semibold text-green-900 mb-2">Recommended Fruits</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full font-medium">Mango</span>
                        <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full font-medium">Lychee</span>
                        <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full font-medium">Avocado</span>
                      </div>
                      <p className="text-xs text-green-700 mt-2">
                        This land is ideal for converting to fruit orchards based on soil composition and climate.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedFarm && (
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <MapPin className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{selectedFarm.name}</h3>
                      <p className="text-sm text-gray-600">{selectedFarm.fruit} Farm</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 uppercase font-medium mb-1">Farm Size</p>
                      <p className="text-2xl font-bold text-gray-900">{selectedFarm.acres} acres</p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-900 mb-2">Active Production</h4>
                      <p className="text-sm text-blue-800">
                        This farm is currently in active production, successfully growing {selectedFarm.fruit} in Mauritius.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {!selectedLand && !selectedFarm && (
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6">
                  <div className="text-center py-8">
                    <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Explore the Map</h3>
                    <p className="text-gray-600">
                      Click on any highlighted area or marker to see detailed information about fruit farming opportunities.
                    </p>
                  </div>
                </div>
              )}

              <div className="bg-gradient-to-br from-green-500/90 to-emerald-600/90 backdrop-blur-sm rounded-2xl shadow-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">Available Land Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Total Former Sugarcane Fields</span>
                    <span className="text-2xl font-bold">{sugarcaneLands.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Total Available Acres</span>
                    <span className="text-2xl font-bold">
                      {sugarcaneLands.reduce((sum, land) => sum + land.acres, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Active Fruit Farms</span>
                    <span className="text-2xl font-bold">{fruitLocations.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
