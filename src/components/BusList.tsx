import React from 'react';
import { BusCard } from './BusCard';
import { Bus } from '../types';

interface BusListProps {
  buses: Bus[];
  onTrackBus: (busId: string) => void;
}

export const BusList: React.FC<BusListProps> = ({ buses, onTrackBus }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Available Buses</h2>
      {buses.map(bus => (
        <BusCard 
          key={bus.id} 
          bus={bus} 
          onTrack={onTrackBus}
        />
      ))}
    </div>
  );
};