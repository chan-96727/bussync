import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { Bus } from '../types';

interface BusCardProps {
  bus: Bus;
  onTrack: (busId: string) => void;
}

export const BusCard: React.FC<BusCardProps> = ({ bus, onTrack }) => {
  return (
    <div 
      className={`p-4 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl cursor-pointer ${
        bus.isTracked ? 'ring-2 ring-blue-500' : ''
      }`}
      style={{ backgroundColor: bus.color }}
      onClick={() => onTrack(bus.id)}
    >
      <div className="flex justify-between items-start mb-2">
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
        {bus.isTracked && (
          <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full font-medium">
            Tracking
          </span>
        )}
      </div>
    </div>
  );
};