import React from 'react';
import { Bell, X, Navigation } from 'lucide-react';
import { Bus } from '../types';

interface TrackingCardProps {
  trackedBus: Bus | null;
  onNotify: () => void;
  onEndTrip: () => void;
}

export const TrackingCard: React.FC<TrackingCardProps> = ({ 
  trackedBus, 
  onNotify, 
  onEndTrip 
}) => {
  if (!trackedBus) return null;

  return (
    <div className="bg-gray-900 text-white p-4 rounded-xl shadow-lg border-t-4 border-green-400">
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Navigation className="h-5 w-5 text-green-400" />
            <span className="text-lg font-bold">{trackedBus.number}</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          <p className="text-gray-300 text-sm">{trackedBus.route}</p>
        </div>
        <button
          onClick={onEndTrip}
          className="p-1 hover:bg-gray-700 rounded-full transition-colors duration-200"
        >
          <X className="h-5 w-5 text-gray-400" />
        </button>
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">{trackedBus.eta}</div>
          <div className="text-xs text-gray-400">minutes</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-400">{trackedBus.stopsAway}</div>
          <div className="text-xs text-gray-400">stops away</div>
        </div>
      </div>
      
      <button
        onClick={onNotify}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
      >
        <Bell className="h-4 w-4" />
        Notify Me
      </button>
    </div>
  );
};