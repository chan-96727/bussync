export interface Bus {
  id: string;
  number: string;
  route: string;
  from: string;
  to: string;
  eta: number;
  stopsAway: number;
  position: [number, number];
  color: string;
  isTracked: boolean;
}

export interface BusRoute {
  id: string;
  name: string;
  coordinates: [number, number][];
  stops: string[];
}

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export interface UserProfile {
  name: string;
  profileImage?: string;
  notifications: boolean;
  language: 'en' | 'hi' | 'mr';
}

export interface AppState {
  currentScreen: 'welcome' | 'main' | 'buses' | 'account';
  isFirstTime: boolean;
  searchFrom: string;
  searchTo: string;
}