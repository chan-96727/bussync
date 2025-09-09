import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { Bus, BusRoute } from '../types';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapViewProps {
  buses: Bus[];
  routes: BusRoute[];
}

export const MapView: React.FC<MapViewProps> = ({ buses, routes }) => {
  const mapRef = useRef<L.Map | null>(null);

  // Create custom bus icons
  const createBusIcon = (color: string) => {
    return L.divIcon({
      html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
      className: 'custom-bus-marker',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
  };

  return (
    <div className="h-64 md:h-80 w-full rounded-xl overflow-hidden shadow-lg">
      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Render bus routes */}
        {routes.map(route => (
          <Polyline
            key={route.id}
            positions={route.coordinates}
            color="#3b82f6"
            weight={3}
            opacity={0.6}
          />
        ))}
        
        {/* Render buses */}
        {buses.map(bus => (
          <Marker
            key={bus.id}
            position={bus.position}
            icon={createBusIcon(bus.color)}
          >
            <Popup>
              <div className="text-center">
                <div className="font-bold text-lg">{bus.number}</div>
                <div className="text-sm text-gray-600">{bus.route}</div>
                <div className="text-sm text-blue-600 font-medium">
                  ETA: {bus.eta} min | {bus.stopsAway} stops
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};