import * as Location from 'expo-location';

export interface TrashLocation {
  id: string;
  emirate: string;
  operator: string;
  facilityName: string;
  facilityType: string;
  acceptedCategories: string;
  hours: string;
  address: string;
  latitude: number;
  longitude: number;
  notes: string;
  source: string;
  googleMapsLink: string;
  distance?: number;
}



const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const findNearestLocations = (
  locations: TrashLocation[],
  userLat: number,
  userLon: number,
  count: number = 4
): TrashLocation[] => {
  const locationsWithDistance = locations.map(location => ({
    ...location,
    distance: calculateDistance(userLat, userLon, location.latitude, location.longitude)
  }));
  
  return locationsWithDistance
    .sort((a, b) => a.distance! - b.distance!)
    .slice(0, count);
};

export const getCurrentLocation = async (): Promise<{ latitude: number; longitude: number } | null> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log('Location permission denied');
      return null;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch (error) {
    console.error('Error getting location:', error);
    return null;
  }
};

export const formatDistance = (distance: number): string => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance.toFixed(1)}km`;
};