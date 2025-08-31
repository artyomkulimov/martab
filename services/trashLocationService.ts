import { TrashLocation, findNearestLocations, getCurrentLocation, formatDistance } from '../utils/locationUtils';
import { trashLocationsData } from '../data/trashLocationsData';

class TrashLocationService {
  private locations: TrashLocation[] = [];
  private isLoaded = false;

  async loadLocations(): Promise<void> {
    if (this.isLoaded) return;

    try {
      this.locations = trashLocationsData;
      this.isLoaded = true;
    } catch (error) {
      console.error('Error loading trash locations:', error);
      this.locations = [];
    }
  }

  async getNearestLocations(count: number = 4): Promise<TrashLocation[]> {
    await this.loadLocations();
    
    const userLocation = await getCurrentLocation();
    if (!userLocation || this.locations.length === 0) {
      return this.getFallbackLocations(count);
    }

    const nearestLocations = findNearestLocations(
      this.locations,
      userLocation.latitude,
      userLocation.longitude,
      count
    );

    return nearestLocations;
  }

  private getFallbackLocations(count: number): TrashLocation[] {
    return this.locations.slice(0, count).map(location => ({
      ...location,
      distance: 0
    }));
  }

  getAllLocations(): TrashLocation[] {
    return this.locations;
  }
}

export default new TrashLocationService();