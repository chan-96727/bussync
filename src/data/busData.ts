import { Bus, BusRoute } from '../types';

// Predefined routes for Indian cities (using Bengaluru coordinates as example)
export const busRoutes: BusRoute[] = [
  {
    id: 'route1',
    name: 'City Market to Railway Station',
    coordinates: [
      [12.9716, 77.5946], // City Market
      [12.9698, 77.5986],
      [12.9667, 77.6033],
      [12.9648, 77.6087],
      [12.9634, 77.6156],
      [12.9611, 77.6208], // Railway Station
    ],
    stops: ['City Market', 'Avenue Road', 'Minerva Circle', 'Cantonment', 'Majestic', 'Railway Station']
  },
  {
    id: 'route2', 
    name: 'Koramangala to Whitefield',
    coordinates: [
      [12.9352, 77.6245], // Koramangala
      [12.9387, 77.6298],
      [12.9423, 77.6389],
      [12.9467, 77.6512],
      [12.9534, 77.6687],
      [12.9698, 77.7499], // Whitefield
    ],
    stops: ['Koramangala', 'HSR Layout', 'Silk Board', 'Marathahalli', 'Brookefield', 'Whitefield']
  },
  {
    id: 'route3',
    name: 'Jayanagar to Electronic City',
    coordinates: [
      [12.9249, 77.5838], // Jayanagar
      [12.9156, 77.5823],
      [12.9087, 77.5798],
      [12.8998, 77.5756],
      [12.8876, 77.5623],
      [12.8456, 77.5234], // Electronic City
    ],
    stops: ['Jayanagar', 'BTM Layout', 'Banashankari', 'Kumaraswamy Layout', 'Bommanahalli', 'Electronic City']
  }
];

export const commonStops = [
  'City Market',
  'Railway Station', 
  'Koramangala',
  'Whitefield',
  'Jayanagar',
  'Electronic City',
  'Majestic',
  'Silk Board',
  'BTM Layout',
  'HSR Layout',
  'Marathahalli',
  'Banashankari'
];

export const initialBuses: Bus[] = [
  {
    id: 'bus1',
    number: '21A',
    route: 'City Market ➝ Railway Station',
    from: 'City Market',
    to: 'Railway Station',
    eta: 8,
    stopsAway: 3,
    position: [12.9698, 77.5986],
    color: '#f9b234',
    isTracked: false
  },
  {
    id: 'bus2',
    number: '45G',
    route: 'Koramangala ➝ Whitefield',
    from: 'Koramangala',
    to: 'Whitefield',
    eta: 15,
    stopsAway: 5,
    position: [12.9423, 77.6389],
    color: '#6a4cdb',
    isTracked: false
  },
  {
    id: 'bus3',
    number: '12B',
    route: 'Jayanagar ➝ Electronic City',
    from: 'Jayanagar',
    to: 'Electronic City',
    eta: 22,
    stopsAway: 7,
    position: [12.9087, 77.5798],
    color: '#f76c2f',
    isTracked: false
  },
  {
    id: 'bus4',
    number: '33D',
    route: 'City Market ➝ Railway Station',
    from: 'City Market', 
    to: 'Railway Station',
    eta: 25,
    stopsAway: 8,
    position: [12.9716, 77.5946],
    color: '#f9b234',
    isTracked: false
  },
  {
    id: 'bus5',
    number: '67H',
    route: 'Koramangala ➝ Whitefield',
    from: 'Koramangala',
    to: 'Whitefield',
    eta: 35,
    stopsAway: 12,
    position: [12.9352, 77.6245],
    color: '#6a4cdb',
    isTracked: false
  }
];