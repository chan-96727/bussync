import React, { useState, useEffect } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SearchScreen } from './components/SearchScreen';
import { MapView } from './components/MapView';
import { BusList } from './components/BusList';
import { BusesScreen } from './components/BusesScreen';
import { TrackingCard } from './components/TrackingCard';
import { AIDrawer } from './components/AIDrawer';
import { BottomNavigation } from './components/BottomNavigation';
import { AccountScreen } from './components/AccountScreen';
import { BusSimulator } from './utils/busSimulation';
import { initialBuses, busRoutes } from './data/busData';
import { Bus, UserProfile, AppState } from './types';
import 'leaflet/dist/leaflet.css';

function App() {
  const [appState, setAppState] = useState<AppState>({
    currentScreen: 'welcome',
    isFirstTime: true,
    searchFrom: '',
    searchTo: ''
  });
  
  const [buses, setBuses] = useState<Bus[]>(initialBuses);
  const [isAIDrawerOpen, setIsAIDrawerOpen] = useState(false);
  const [notifyBuses, setNotifyBuses] = useState<Set<string>>(new Set());
  const [hasSearched, setHasSearched] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Bus Traveler',
    notifications: true,
    language: 'en'
  });
  
  const [simulator] = useState(() => new BusSimulator(initialBuses, busRoutes));

  // Check if user has visited before
  useEffect(() => {
    const hasVisited = localStorage.getItem('busync_visited');
    const savedLanguage = localStorage.getItem('busync_language');
    
    if (hasVisited) {
      setAppState(prev => ({ ...prev, currentScreen: 'main', isFirstTime: false }));
    }
    
    if (savedLanguage) {
      setUserProfile(prev => ({ ...prev, language: savedLanguage as 'en' | 'hi' | 'mr' }));
    }
  }, []);

  const trackedBus = buses.find(bus => bus.isTracked);

  useEffect(() => {
    simulator.setUpdateCallback(setBuses);
    simulator.start();
  }, [simulator]);

  const handleWelcomeContinue = (language: string) => {
    localStorage.setItem('busync_visited', 'true');
    localStorage.setItem('busync_language', language);
    setUserProfile(prev => ({ ...prev, language: language as 'en' | 'hi' | 'mr' }));
    setAppState(prev => ({ ...prev, currentScreen: 'main', isFirstTime: false }));
  };

  const handleSearch = (from: string, to: string) => {
    setAppState(prev => ({ ...prev, searchFrom: from, searchTo: to }));
    setHasSearched(true);
  };

  const handleTrackBus = (busId: string) => {
    const isCurrentlyTracked = buses.find(b => b.id === busId)?.isTracked;
    simulator.updateBusTracking(busId, !isCurrentlyTracked);
  };

  const handleToggleNotify = (busId: string) => {
    setNotifyBuses(prev => {
      const newSet = new Set(prev);
      if (newSet.has(busId)) {
        newSet.delete(busId);
      } else {
        newSet.add(busId);
      }
      return newSet;
    });
  };

  const handleNotify = () => {
    if (trackedBus) {
      alert(`🚌 Bus ${trackedBus.number} is ${trackedBus.stopsAway} stops away! Get ready to board.`);
    }
  };

  const handleEndTrip = () => {
    if (trackedBus) {
      simulator.updateBusTracking(trackedBus.id, false);
    }
  };

  const handleLogout = () => {
    setAppState({ currentScreen: 'welcome', isFirstTime: true, searchFrom: '', searchTo: '' });
    setHasSearched(false);
    setNotifyBuses(new Set());
    if (trackedBus) {
      simulator.updateBusTracking(trackedBus.id, false);
    }
  };

  // Filter buses based on search criteria
  const filteredBuses = hasSearched ? buses.filter(bus => {
    const routeMatch = bus.from.toLowerCase().includes(appState.searchFrom.toLowerCase()) ||
                     bus.to.toLowerCase().includes(appState.searchTo.toLowerCase());
    return routeMatch;
  }) : buses;

  // Show welcome screen for first-time users
  if (appState.currentScreen === 'welcome') {
    return <WelcomeScreen onContinue={handleWelcomeContinue} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Bus<span className="text-blue-600">Sync</span>
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto p-4 gap-6">
        {/* Left Column - Content based on current screen */}
        <div className="flex-1 space-y-6">
          {appState.currentScreen === 'main' && (
            <>
              {/* Search Section */}
              <SearchScreen
                onSearch={handleSearch}
                searchFrom={appState.searchFrom}
                searchTo={appState.searchTo}
                onFromChange={(value) => setAppState(prev => ({ ...prev, searchFrom: value }))}
                onToChange={(value) => setAppState(prev => ({ ...prev, searchTo: value }))}
              />
              
              {hasSearched && (
                <>
                  {/* Map Section */}
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Live Bus Tracking</h2>
                    <MapView buses={filteredBuses} routes={busRoutes} />
                  </div>

                  {/* Bus List Section */}
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <BusList buses={filteredBuses} onTrackBus={handleTrackBus} />
                  </div>
                </>
              )}
            </>
          )}
          
          {appState.currentScreen === 'buses' && (
            <BusesScreen
              buses={filteredBuses}
              onTrackBus={handleTrackBus}
              notifyBuses={notifyBuses}
              onToggleNotify={handleToggleNotify}
            />
          )}
          
          {appState.currentScreen === 'account' && (
            <AccountScreen
              profile={userProfile}
              onProfileUpdate={setUserProfile}
              onLogout={handleLogout}
            />
          )}
        </div>

        {/* Right Column - AI Assistant */}
        <div className="hidden md:block w-80">
          <AIDrawer isOpen={true} onToggle={() => {}} />
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation
        currentScreen={appState.currentScreen}
        onScreenChange={(screen) => setAppState(prev => ({ ...prev, currentScreen: screen }))}
      />

      {/* Mobile AI Assistant */}
      <div className="md:hidden">
        <AIDrawer isOpen={isAIDrawerOpen} onToggle={() => setIsAIDrawerOpen(!isAIDrawerOpen)} />
      </div>

      {/* Bottom Tracking Card */}
      {trackedBus && (
        <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:w-80 z-20">
          <TrackingCard
            trackedBus={trackedBus}
            onNotify={handleNotify}
            onEndTrip={handleEndTrip}
          />
        </div>
      )}
    </div>
  );
}

export default App;