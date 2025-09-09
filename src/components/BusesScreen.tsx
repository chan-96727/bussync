import React from 'react';
import { Bell, BellRing, Clock, MapPin } from 'lucide-react';
import { Bus } from '../types';

interface BusesScreenProps {
  buses: Bus[];
  onTrackBus: (busId: string) => void;
  notifyBuses: Set<string>;
  onToggleNotify: (busId: string) => void;
}

export const BusesScreen: React.FC<BusesScreenProps> = ({ 
  buses, 
  onTrackBus, 
  notifyBuses, 
  onToggleNotify 
}) => {
  const handleNotifyToggle = (busId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    onToggleNotify(busId);
    
    // Show toast notification
    const isNotifying = !notifyBuses.has(busId);
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
    toast.textContent = isNotifying ? 'Notifications enabled for this bus' : 'Notifications disabled';
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">All Buses</h2>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {buses.map(bus => (
          <div
            key={bus.id}
            onClick={() => onTrackBus(bus.id)}
            className={`p-4 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl cursor-pointer relative ${
              bus.isTracked ? 'ring-2 ring-blue-500' : ''
            }`}
            style={{ backgroundColor: bus.color }}
          >
            {/* Notify Button */}
            <button
              onClick={(e) => handleNotifyToggle(bus.id, e)}
              className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
                notifyBuses.has(bus.id) 
                  ? 'bg-white/30 text-white' 
                  : 'bg-white/20 text-white/70 hover:bg-white/30'
              }`}
              aria-label="Toggle notifications"
            >
              {notifyBuses.has(bus.id) ? (
                <BellRing className="h-4 w-4" />
              ) : (
                <Bell className="h-4 w-4" />
              )}
            </button>

            <div className="flex justify-between items-start mb-2 pr-12">
              <div className="text-white">
                <h3 className="text-2xl font-bold">{bus.number}</h3>
                <p className="text-white/90 text-sm font-medium">{bus.route}</p>
              </div>
              <div className="text-right text-white">
                <div className="flex items-center gap-1 mb-1">
                  <Clock className="h-4 w-4" />
                  <span className="text-lg font-bold">{bus.eta} min</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{bus.stopsAway} stops</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-white/80 text-xs">{bus.from} → {bus.to}</span>
              <div className="flex items-center gap-2">
                {notifyBuses.has(bus.id) && (
                  <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full font-medium">
                    Notify On
                  </span>
                )}
                {bus.isTracked && (
                  <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full font-medium">
                    Tracking
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};