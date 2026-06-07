import { useEffect, useRef, useState } from 'react';
import { api, type EvacCenter } from '../../utils/api';

// Map station coords
const monitoringStations = [
  { name: 'Sto. Niño', river: 'Marikina River Basin', lat: 14.6361, lng: 121.0991, level: 'HIGH', val: '20.1 m', threshold: '15.0 m', fill: 'high' },
  { name: 'San Mateo', river: 'Marikina River Basin', lat: 14.6961, lng: 121.1211, level: 'MOD', val: '18.5 m', threshold: '15.0 m', fill: 'mod' },
  { name: 'Napindan', river: 'Pasig River Basin', lat: 14.5492, lng: 121.0858, level: 'MOD', val: '12.3 m', threshold: '10.0 m', fill: 'mod' },
  { name: 'Guadalupe Bridge', river: 'Pasig River Basin', lat: 14.5686, lng: 121.0450, level: 'NORM', val: '8.2 m', threshold: '10.0 m', fill: 'norm' },
];

// Evac center coordinate mapping based on name
const evacCoords: Record<string, { lat: number; lng: number }> = {
  'Sto. Cristo': { lat: 14.6565, lng: 121.0264 },
  'Malaya': { lat: 14.6853, lng: 121.0967 },
  'Lourdes': { lat: 14.6310, lng: 121.0315 },
  'Marikina Sports Center': { lat: 14.6303, lng: 121.0974 }
};

interface LWindow extends Window {
  L?: any;
}

export function InteractiveMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [evacCenters, setEvacCenters] = useState<EvacCenter[]>([]);

  // Load Leaflet dynamically
  useEffect(() => {
    const lWin = window as LWindow;
    if (lWin.L) {
      setLeafletLoaded(true);
      return;
    }

    // Add Leaflet CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
    link.crossOrigin = '';
    document.head.appendChild(link);

    // Add Leaflet JS
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
    script.crossOrigin = '';
    script.onload = () => {
      setLeafletLoaded(true);
    };
    document.head.appendChild(script);

    return () => {
      // We keep styles/scripts in head to avoid reloading them multiple times
    };
  }, []);

  // Fetch evacuation centers capacity
  useEffect(() => {
    api.getEvacCenters()
      .then(setEvacCenters)
      .catch(err => console.error('Failed to load evac centers for map:', err));
  }, []);

  // Initialize and update Map
  useEffect(() => {
    if (!leafletLoaded || !containerRef.current) return;

    const L = (window as LWindow).L;
    if (!L) return;

    // Resolve icon assets CDN mapping
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });

    // Create Map centered on Manila / NCR
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(containerRef.current, {
        center: [14.6150, 121.0500],
        zoom: 12,
        zoomControl: false,
      });

      // Add Zoom control at bottom right
      L.control.zoom({
        position: 'bottomright'
      }).addTo(mapInstanceRef.current);

      // Add Tile Layer (OpenStreetMap CartoDB Positron for modern style matching SafeWave theme)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 20
      }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;
    
    // Clear existing markers before rendering (simplifies re-renders)
    map.eachLayer((layer: any) => {
      if (layer instanceof L.Marker || layer instanceof L.CircleMarker) {
        map.removeLayer(layer);
      }
    });

    // Color definitions matching the design theme
    const statusColors = {
      high: '#E26D5C',
      mod: '#F4A460',
      norm: '#B6E196',
    };

    // Render River/Water Monitoring Stations
    monitoringStations.forEach((station) => {
      const color = statusColors[station.fill as keyof typeof statusColors] || '#00a0ff';
      const marker = L.circleMarker([station.lat, station.lng], {
        radius: 10,
        fillColor: color,
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9,
      }).addTo(map);

      marker.bindPopup(`
        <div style="font-family: Inter, sans-serif; padding: 4px;">
          <h4 style="margin: 0 0 4px; font-weight: 700; color: #101828;">${station.name} Station</h4>
          <p style="margin: 0 0 2px; font-size: 11px; color: #6a7282;">${station.river}</p>
          <div style="display: flex; align-items: center; gap: 6px; margin-top: 8px;">
            <span style="background: ${color}; color: #ffffff; padding: 2px 8px; border-radius: 12px; font-size: 10px; font-weight: 700;">${station.level}</span>
            <span style="font-weight: 600; font-size: 12px; color: #364153;">${station.val}</span>
          </div>
          <p style="margin: 6px 0 0; font-size: 10px; color: #98a2b3;">Threshold level: ${station.threshold}</p>
        </div>
      `);
    });

    // Render Evacuation Centers with dynamic database data
    evacCenters.forEach((center) => {
      const coords = evacCoords[center.name] || { lat: 14.6000 + (Math.random() - 0.5) * 0.05, lng: 121.0500 + (Math.random() - 0.5) * 0.05 };
      
      let evacColor = '#B6E196'; // default open
      if (center.status === 'full') {
        evacColor = '#E26D5C';
      } else if (center.status === 'recommended') {
        evacColor = '#00a0ff';
      }

      // Create Custom SVG Icon for Evacuation Centers
      const evacIcon = L.divIcon({
        className: 'custom-evac-icon',
        html: `
          <div style="
            background: ${evacColor}; 
            width: 24px; 
            height: 24px; 
            border-radius: 50%; 
            border: 2px solid #ffffff; 
            box-shadow: 0 2px 5px rgba(0,0,0,0.25);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
          ">🏢</div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const marker = L.marker([coords.lat, coords.lng], { icon: evacIcon }).addTo(map);

      const capacityPct = Math.round((center.capacity_current / center.capacity_max) * 100);

      marker.bindPopup(`
        <div style="font-family: Inter, sans-serif; padding: 4px; min-width: 160px;">
          <h4 style="margin: 0 0 4px; font-weight: 700; color: #101828;">${center.name}</h4>
          <p style="margin: 0 0 6px; font-size: 11px; color: #6a7282;">${center.barangay}</p>
          <div style="margin-bottom: 6px;">
            <div style="display: flex; justify-content: space-between; font-size: 10px; font-weight: 600; color: #475467; margin-bottom: 3px;">
              <span>Capacity</span>
              <span>${center.capacity_current}/${center.capacity_max} (${capacityPct}%)</span>
            </div>
            <div style="background: #f2f4f7; height: 6px; border-radius: 3px; overflow: hidden;">
              <div style="background: ${evacColor}; width: ${capacityPct}%; height: 100%;"></div>
            </div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
            <span style="font-size: 10px; color: #6a7282;">📍 ${center.distance} away</span>
            <span style="background: ${evacColor === '#00a0ff' ? 'rgba(0, 160, 255, 0.12)' : 'rgba(0,0,0,0.05)'}; color: ${evacColor}; font-size: 9px; font-weight: 700; padding: 2px 6px; border-radius: 4px; text-transform: uppercase;">
              ${center.status}
            </span>
          </div>
        </div>
      `);
    });

  }, [leafletLoaded, evacCenters]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {!leafletLoaded && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: '#f3f9fe',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          color: '#00a0ff',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: '14px',
          zIndex: 10
        }}>
          <div style={{
            width: '28px',
            height: '28px',
            border: '3px solid rgba(0, 160, 255, 0.25)',
            borderTopColor: '#00a0ff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
          }} />
          Loading Live Map...
          <style>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      )}
      <div 
        ref={containerRef} 
        id="safewave-leaflet-map"
        style={{ width: '100%', height: '100%', borderRadius: 'inherit' }} 
      />
    </div>
  );
}
