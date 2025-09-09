import React, { useState } from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { commonStops } from '../data/busData';

interface SearchScreenProps {
  onSearch: (from: string, to: string) => void;
  searchFrom: string;
  searchTo: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ 
  onSearch, 
  searchFrom, 
  searchTo, 
  onFromChange, 
  onToChange 
}) => {
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  const filteredFromStops = commonStops.filter(stop => 
    stop.toLowerCase().includes(searchFrom.toLowerCase()) && stop !== searchTo
  );

  const filteredToStops = commonStops.filter(stop => 
    stop.toLowerCase().includes(searchTo.toLowerCase()) && stop !== searchFrom
  );

  const handleSearch = () => {
    if (searchFrom && searchTo) {
      onSearch(searchFrom, searchTo);
    }
  };

  const handleFromSelect = (stop: string) => {
    onFromChange(stop);
    setShowFromSuggestions(false);
  };

  const handleToSelect = (stop: string) => {
    onToChange(stop);
    setShowToSuggestions(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Plan Your Journey
      </h2>
      
      <div className="space-y-4 mb-6">
        {/* From Input */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            From
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchFrom}
              onChange={(e) => {
                onFromChange(e.target.value);
                setShowFromSuggestions(true);
              }}
              onFocus={() => setShowFromSuggestions(true)}
              placeholder="Enter starting point"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          {showFromSuggestions && filteredFromStops.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 max-h-48 overflow-y-auto">
              {filteredFromStops.map(stop => (
                <button
                  key={stop}
                  onClick={() => handleFromSelect(stop)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>{stop}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* To Input */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            To
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-600" />
            <input
              type="text"
              value={searchTo}
              onChange={(e) => {
                onToChange(e.target.value);
                setShowToSuggestions(true);
              }}
              onFocus={() => setShowToSuggestions(true)}
              placeholder="Enter destination"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          {showToSuggestions && filteredToStops.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 max-h-48 overflow-y-auto">
              {filteredToStops.map(stop => (
                <button
                  key={stop}
                  onClick={() => handleToSelect(stop)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span>{stop}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Search Button */}
      <button
        onClick={handleSearch}
        disabled={!searchFrom || !searchTo}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
      >
        <Search className="h-5 w-5" />
        Search Buses
        <ArrowRight className="h-5 w-5" />
      </button>

      {/* Quick Suggestions */}
      <div className="mt-6">
        <p className="text-sm font-medium text-gray-700 mb-3">Popular routes</p>
        <div className="grid grid-cols-1 gap-2">
          {[
            { from: 'City Market', to: 'Railway Station' },
            { from: 'Koramangala', to: 'Whitefield' },
            { from: 'Jayanagar', to: 'Electronic City' }
          ].map((route, index) => (
            <button
              key={index}
              onClick={() => {
                onFromChange(route.from);
                onToChange(route.to);
              }}
              className="text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <span className="text-sm text-gray-600">{route.from} → {route.to}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};