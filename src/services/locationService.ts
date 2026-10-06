export interface UserLocationState {
  enabled: boolean;
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  error: string | null;
  isRequesting: boolean;
}

export function requestUserLocation(
  onSuccess: (pos: GeolocationPosition) => void,
  onError: (err: GeolocationPositionError | { message: string }) => void
): void {
  if (!navigator.geolocation) {
    onError({ message: 'Geolocation is not supported by your browser.' });
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => onSuccess(pos),
    (err) => onError(err),
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 30000
    }
  );
}
