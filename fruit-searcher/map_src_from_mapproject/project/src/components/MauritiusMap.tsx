import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polygon, useMap } from 'react-leaflet';
import { supabase, LandParcel, LandOwner } from '../lib/supabase';
import { X } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

const MAURITIUS_CENTER: [number, number] = [-20.2, 57.5];
const DEFAULT_ZOOM = 10;

interface ParcelWithOwners extends LandParcel {
  owners: LandOwner[];
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);

  return null;
}

export default function MauritiusMap() {
  const [selectedParcel, setSelectedParcel] = useState<ParcelWithOwners | null>(null);
  const [parcels, setParcels] = useState<LandParcel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mapCenter, setMapCenter] = useState<[number, number]>(MAURITIUS_CENTER);
  const [mapZoom, setMapZoom] = useState(DEFAULT_ZOOM);

  useEffect(() => {
    loadParcels();
  }, []);

  const loadParcels = async () => {
    try {
      const { data, error } = await supabase
        .from('land_parcels')
        .select('*')
        .eq('is_unused', true);

      if (error) throw error;
      setParcels(data || []);
    } catch (error) {
      console.error('Error loading parcels:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleParcelClick = async (parcel: LandParcel) => {
    try {
      const { data: owners, error } = await supabase
        .from('land_owners')
        .select('*')
        .eq('parcel_id', parcel.id);

      if (error) throw error;

      setSelectedParcel({
        ...parcel,
        owners: owners || []
      });

      setMapCenter([parcel.center_lat, parcel.center_lng]);
      setMapZoom(14);
    } catch (error) {
      console.error('Error loading parcel owners:', error);
    }
  };

  const closePanel = () => {
    setSelectedParcel(null);
    setMapCenter(MAURITIUS_CENTER);
    setMapZoom(DEFAULT_ZOOM);
  };

  return (
    <div className="relative h-screen w-full">
      <MapContainer
        center={MAURITIUS_CENTER}
        zoom={DEFAULT_ZOOM}
        className="h-full w-full"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController center={mapCenter} zoom={mapZoom} />

        {parcels.map((parcel) => {
          if (!parcel.geometry || !parcel.geometry.coordinates) return null;

          const positions: [number, number][] = parcel.geometry.coordinates[0].map(
            (coord: number[]) => [coord[1], coord[0]] as [number, number]
          );

          return (
            <Polygon
              key={parcel.id}
              positions={positions}
              pathOptions={{
                color: '#dc2626',
                fillColor: '#dc2626',
                fillOpacity: 0.35,
                weight: 2,
              }}
              eventHandlers={{
                click: () => handleParcelClick(parcel),
                mouseover: (e) => {
                  const layer = e.target;
                  layer.setStyle({
                    fillOpacity: 0.6,
                    weight: 3,
                  });
                },
                mouseout: (e) => {
                  const layer = e.target;
                  layer.setStyle({
                    fillOpacity: 0.35,
                    weight: 2,
                  });
                },
              }}
            />
          );
        })}
      </MapContainer>

      {isLoading && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-6 py-3 rounded-lg shadow-lg z-[1000]">
          <p className="text-gray-700">Loading land parcels...</p>
        </div>
      )}

      {parcels.length === 0 && !isLoading && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-yellow-50 border border-yellow-200 px-6 py-3 rounded-lg shadow-lg z-[1000]">
          <p className="text-yellow-800">No unused land parcels found. Add some data to get started.</p>
        </div>
      )}

      {selectedParcel && (
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-2xl w-96 max-h-[80vh] overflow-y-auto z-[1000]">
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-t-lg flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold">{selectedParcel.parcel_name}</h2>
              <p className="text-blue-100 text-sm">{selectedParcel.region}</p>
            </div>
            <button
              onClick={closePanel}
              className="p-1 hover:bg-blue-800 rounded transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-4">
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Land Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Area:</span>
                  <span className="font-semibold">{selectedParcel.area_sqm.toLocaleString()} m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-semibold capitalize">{selectedParcel.land_type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-sm rounded">
                    {selectedParcel.is_unused ? 'Unused' : 'In Use'}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
                Ownership Information ({selectedParcel.owners.length})
              </h3>
              {selectedParcel.owners.length > 0 ? (
                <div className="space-y-3">
                  {selectedParcel.owners.map((owner) => (
                    <div key={owner.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="font-semibold text-gray-900 mb-2">{owner.owner_name}</div>
                      {owner.ownership_percentage < 100 && (
                        <div className="text-sm text-gray-600 mb-2">
                          Ownership: {owner.ownership_percentage}%
                        </div>
                      )}
                      <div className="space-y-1">
                        {owner.contact_phone && (
                          <div className="text-sm">
                            <span className="text-gray-500">Phone:</span>{' '}
                            <a href={`tel:${owner.contact_phone}`} className="text-blue-600 hover:underline">
                              {owner.contact_phone}
                            </a>
                          </div>
                        )}
                        {owner.contact_email && (
                          <div className="text-sm">
                            <span className="text-gray-500">Email:</span>{' '}
                            <a href={`mailto:${owner.contact_email}`} className="text-blue-600 hover:underline">
                              {owner.contact_email}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No ownership information available</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg z-[1000]">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">{parcels.length}</span> unused land parcels
        </p>
      </div>
    </div>
  );
}
