export interface Location {
  lat: number;
  lng: number;
}

export interface GeolocationResult {
  location: Location;
  accuracy: number;
  address?: string;
}

export interface NearbySearchParams {
  location: Location;
  radius: number; // in kilometers
  type: "hospital" | "pharmacy" | "clinic" | "laboratory" | "all";
  limit?: number;
}

export interface NearbyPlace {
  id: string;
  name: string;
  address: string;
  location: Location;
  distance: number;
  type: string;
  rating?: number;
  isOpen?: boolean;
  phone?: string;
  website?: string;
  services?: string[];
}

/**
 * Get user's current location using Geolocation API
 */
export const getCurrentLocation = (): Promise<GeolocationResult> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by this browser"));
      return;
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000, // 5 minutes
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const location: Location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        try {
          const address = await reverseGeocode(location);
          resolve({
            location,
            accuracy: position.coords.accuracy,
            address,
          });
        } catch (error) {
          resolve({
            location,
            accuracy: position.coords.accuracy,
          });
        }
      },
      (error) => {
        let message = "Failed to get location";
        let code = "UNKNOWN_ERROR";

        switch (error.code) {
          case GeolocationPositionError.PERMISSION_DENIED:
            message = "Location access denied by user";
            code = "PERMISSION_DENIED";
            break;
          case GeolocationPositionError.POSITION_UNAVAILABLE:
            message = "Location information unavailable";
            code = "POSITION_UNAVAILABLE";
            break;
          case GeolocationPositionError.TIMEOUT:
            message = "Location request timed out";
            code = "TIMEOUT";
            break;
          default:
            message = `Geolocation error: ${error.message || "Unknown error"}`;
            break;
        }

        console.warn(`Geolocation error (${code}): ${message}`);
        reject(new Error(message));
      },
      options,
    );
  });
};

/**
 * Calculate distance between two coordinates using Haversine formula
 */
export const calculateDistance = (
  from: Location,
  to: Location,
  unit: "km" | "miles" = "km",
): number => {
  const R = unit === "km" ? 6371 : 3959; // Earth's radius
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(from.lat)) *
      Math.cos(toRadians(to.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * Convert degrees to radians
 */
const toRadians = (degrees: number): number => {
  return degrees * (Math.PI / 180);
};

/**
 * Reverse geocoding - convert coordinates to address
 * In a real app, this would use a geocoding service like Google Maps or OpenStreetMap
 */
export const reverseGeocode = async (location: Location): Promise<string> => {
  // Mock implementation - in real app, use actual geocoding service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`);
    }, 500);
  });
};

/**
 * Forward geocoding - convert address to coordinates
 */
export const geocodeAddress = async (address: string): Promise<Location> => {
  // Mock implementation - in real app, use actual geocoding service
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Return mock coordinates for common addresses
      const mockLocations: Record<string, Location> = {
        "new york": { lat: 40.7128, lng: -74.006 },
        "los angeles": { lat: 34.0522, lng: -118.2437 },
        chicago: { lat: 41.8781, lng: -87.6298 },
        houston: { lat: 29.7604, lng: -95.3698 },
        philadelphia: { lat: 39.9526, lng: -75.1652 },
      };

      const key = address.toLowerCase();
      if (mockLocations[key]) {
        resolve(mockLocations[key]);
      } else {
        // Return random coordinates for unknown addresses
        resolve({
          lat: 40.7128 + (Math.random() - 0.5) * 0.1,
          lng: -74.006 + (Math.random() - 0.5) * 0.1,
        });
      }
    }, 1000);
  });
};

/**
 * Find nearby healthcare facilities
 */
export const findNearbyPlaces = async (
  params: NearbySearchParams,
): Promise<NearbyPlace[]> => {
  // Mock data for nearby places
  const mockPlaces: NearbyPlace[] = [
    {
      id: "1",
      name: "City General Hospital",
      address: "123 Medical Center Drive",
      location: { lat: 40.7128, lng: -74.006 },
      distance: 0,
      type: "hospital",
      rating: 4.8,
      isOpen: true,
      phone: "+1 (555) 123-4567",
      services: ["Emergency", "Surgery", "ICU", "Maternity"],
    },
    {
      id: "2",
      name: "Health Plus Clinic",
      address: "456 Wellness Street",
      location: { lat: 40.7589, lng: -73.9851 },
      distance: 0,
      type: "clinic",
      rating: 4.5,
      isOpen: true,
      phone: "+1 (555) 234-5678",
      services: ["General Practice", "Vaccinations", "Health Checkups"],
    },
    {
      id: "3",
      name: "MediCare Pharmacy",
      address: "789 Pharmacy Lane",
      location: { lat: 40.7831, lng: -73.9712 },
      distance: 0,
      type: "pharmacy",
      rating: 4.3,
      isOpen: true,
      phone: "+1 (555) 345-6789",
      services: ["Prescription", "OTC Medications", "Health Products"],
    },
    {
      id: "4",
      name: "Advanced Diagnostics Lab",
      address: "321 Laboratory Road",
      location: { lat: 40.7282, lng: -74.0776 },
      distance: 0,
      type: "laboratory",
      rating: 4.6,
      isOpen: false,
      phone: "+1 (555) 456-7890",
      services: ["Blood Tests", "X-Ray", "MRI", "CT Scan"],
    },
    {
      id: "5",
      name: "Emergency Care Center",
      address: "654 Emergency Drive",
      location: { lat: 40.7505, lng: -73.9934 },
      distance: 0,
      type: "hospital",
      rating: 4.7,
      isOpen: true,
      phone: "+1 (555) 567-8901",
      services: ["24/7 Emergency", "Urgent Care", "Trauma"],
    },
  ];

  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredPlaces = mockPlaces;

      // Filter by type
      if (params.type !== "all") {
        filteredPlaces = filteredPlaces.filter(
          (place) => place.type === params.type,
        );
      }

      // Calculate distances and filter by radius
      filteredPlaces = filteredPlaces
        .map((place) => ({
          ...place,
          distance: calculateDistance(params.location, place.location),
        }))
        .filter((place) => place.distance <= params.radius)
        .sort((a, b) => a.distance - b.distance);

      // Apply limit
      if (params.limit) {
        filteredPlaces = filteredPlaces.slice(0, params.limit);
      }

      resolve(filteredPlaces);
    }, 1000);
  });
};

/**
 * Get directions URL for navigation
 */
export const getDirectionsUrl = (
  from: Location,
  to: Location,
  mode: "driving" | "walking" | "transit" = "driving",
): string => {
  const baseUrl = "https://www.google.com/maps/dir/";
  return `${baseUrl}${from.lat},${from.lng}/${to.lat},${to.lng}/@${to.lat},${to.lng},15z/data=!3m1!4b1!4m2!4m1!3e${mode === "driving" ? "0" : mode === "walking" ? "2" : "3"}`;
};

/**
 * Check if location services are available
 */
export const isLocationServiceAvailable = (): boolean => {
  return "geolocation" in navigator;
};

/**
 * Request location permission
 */
export const requestLocationPermission = async (): Promise<PermissionState> => {
  if (!navigator.permissions) {
    return "prompt";
  }

  try {
    const permission = await navigator.permissions.query({
      name: "geolocation",
    });
    return permission.state;
  } catch (error) {
    return "prompt";
  }
};

/**
 * Format distance for display
 */
export const formatDistance = (
  distance: number,
  unit: "km" | "miles" = "km",
): string => {
  if (distance < 1) {
    const meters = Math.round(distance * (unit === "km" ? 1000 : 5280));
    const unitName = unit === "km" ? "m" : "ft";
    return `${meters} ${unitName}`;
  }
  return `${distance.toFixed(1)} ${unit}`;
};

/**
 * Get estimated travel time
 */
export const getEstimatedTravelTime = (
  distance: number,
  mode: "driving" | "walking" | "transit" = "driving",
): string => {
  let speedKmh: number;

  switch (mode) {
    case "walking":
      speedKmh = 5; // 5 km/h walking speed
      break;
    case "transit":
      speedKmh = 25; // Average public transit speed
      break;
    case "driving":
    default:
      speedKmh = 40; // Average city driving speed
      break;
  }

  const hours = distance / speedKmh;
  const minutes = Math.round(hours * 60);

  if (minutes < 60) {
    return `${minutes} min`;
  } else {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
  }
};

/**
 * Sort places by different criteria
 */
export const sortPlaces = (
  places: NearbyPlace[],
  sortBy: "distance" | "rating" | "name",
): NearbyPlace[] => {
  return [...places].sort((a, b) => {
    switch (sortBy) {
      case "distance":
        return a.distance - b.distance;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });
};

/**
 * Filter places by availability
 */
export const filterByAvailability = (
  places: NearbyPlace[],
  openOnly: boolean = false,
): NearbyPlace[] => {
  if (!openOnly) return places;
  return places.filter((place) => place.isOpen);
};
