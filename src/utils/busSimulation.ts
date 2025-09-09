import { Bus, BusRoute } from '../types';
import { busRoutes } from '../data/busData';

export class BusSimulator {
  private buses: Bus[] = [];
  private routes: BusRoute[] = [];
  private updateCallback: (buses: Bus[]) => void = () => {};

  constructor(initialBuses: Bus[], routes: BusRoute[]) {
    this.buses = [...initialBuses];
    this.routes = routes;
  }

  setUpdateCallback(callback: (buses: Bus[]) => void) {
    this.updateCallback = callback;
  }

  start() {
    setInterval(() => {
      this.updateBusPositions();
      this.updateCallback([...this.buses]);
    }, 3000); // Update every 3 seconds
  }

  private updateBusPositions() {
    this.buses.forEach(bus => {
      const route = this.routes.find(r => 
        r.name === bus.route.replace(' ➝ ', ' to ')
      );
      
      if (!route) return;

      // Simulate bus movement along route
      const currentIndex = this.findNearestPointIndex(bus.position, route.coordinates);
      const nextIndex = (currentIndex + 1) % route.coordinates.length;
      
      // Move towards next point
      const current = route.coordinates[currentIndex];
      const next = route.coordinates[nextIndex];
      
      const progress = Math.random() * 0.3; // Random progress between points
      bus.position = [
        current[0] + (next[0] - current[0]) * progress,
        current[1] + (next[1] - current[1]) * progress
      ];

      // Update ETA and stops (simulate decreasing values)
      if (Math.random() > 0.7) {
        bus.eta = Math.max(1, bus.eta - 1);
        bus.stopsAway = Math.max(1, bus.stopsAway - (Math.random() > 0.8 ? 1 : 0));
      }
    });
  }

  private findNearestPointIndex(position: [number, number], coordinates: [number, number][]): number {
    let minDistance = Infinity;
    let nearestIndex = 0;

    coordinates.forEach((coord, index) => {
      const distance = Math.sqrt(
        Math.pow(position[0] - coord[0], 2) + Math.pow(position[1] - coord[1], 2)
      );
      if (distance < minDistance) {
        minDistance = distance;
        nearestIndex = index;
      }
    });

    return nearestIndex;
  }

  updateBusTracking(busId: string, isTracked: boolean) {
    const bus = this.buses.find(b => b.id === busId);
    if (bus) {
      // Clear tracking from all buses first
      this.buses.forEach(b => b.isTracked = false);
      // Set tracking for selected bus
      bus.isTracked = isTracked;
      this.updateCallback([...this.buses]);
    }
  }

  getBuses(): Bus[] {
    return [...this.buses];
  }
}