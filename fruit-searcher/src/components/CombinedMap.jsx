import React, {useEffect} from 'react';
// CombinedMap: attempts to merge features from both map projects.
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function CombinedMap() {
  useEffect(() => {
    if (!document.getElementById('combined-map')) return;
    const map = L.map('combined-map').setView([0, 0], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);

    if (window.__MAP_FEATURES_PROJECT_A) {
      window.__MAP_FEATURES_PROJECT_A.forEach(m => {
        L.marker([m.lat,m.lng]).addTo(map).bindPopup(m.label || '');
      });
    }
    if (window.__MAP_FEATURES_PROJECT_B) {
      window.__MAP_FEATURES_PROJECT_B.forEach(m => {
        L.marker([m.lat,m.lng]).addTo(map).bindPopup(m.label || '');
      });
    }

    return () => {
      map.remove();
    };
  }, []);

  return (
    <div id="combined-map" style={{height: '600px', width: '100%'}}></div>
  );
}